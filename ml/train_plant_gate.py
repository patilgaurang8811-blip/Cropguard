"""
Train Plant-vs-Non-Plant Gate Classifier (MobileNetV2 + Anti-Green-Bias Augmentations)
======================================================================================
Trains a binary detector (`0 = non_plant`, `1 = plant`) using:
  - Color jitter (hue, saturation, brightness, contrast) + random crop/scale
    so the network cannot rely solely on green background pixels
  - Binary Focal Loss + non-plant class weighting to suppress false positives
    on creatures/animals and non-plant objects with greenery backgrounds
  - Two-stage controlled transfer learning with frozen BatchNormalization
"""

import os
import shutil
from pathlib import Path
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

SEED = 42
tf.random.set_seed(SEED)
np.random.seed(SEED)

DATA_DIR = Path("ml/dataset/plant_gate")
TRAIN_DIR = DATA_DIR / "train"
VAL_PLANT_DIR = DATA_DIR / "val" / "plant"
VAL_NEG_ROOT = DATA_DIR / "val_negatives"

MODEL_OUT = Path("ml/models/plant_gate_model.keras")
BACKEND_OUT = Path("backend/models/plant_gate_model.keras")

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 32
WARMUP_EPOCHS = 3
FINETUNE_EPOCHS = 5


def augment_anti_green_bias(images, labels):
    """Apply color jitter, hue shifts, and random crop/scale so green color alone is insufficient."""
    x = tf.cast(images, tf.float32) / 255.0
    x = tf.image.random_flip_left_right(x)
    x = tf.image.random_flip_up_down(x)
    x = tf.image.random_hue(x, max_delta=0.08)
    x = tf.image.random_saturation(x, lower=0.65, upper=1.35)
    x = tf.image.random_brightness(x, max_delta=0.15)
    x = tf.image.random_contrast(x, lower=0.75, upper=1.25)

    # Random crop & resize back to 128x128 to focus on central subject/leaf texture
    crop_frac = tf.random.uniform([], 0.72, 1.0)
    crop_size = tf.cast(crop_frac * 128.0, tf.int32)
    b = tf.shape(x)[0]
    cropped = tf.image.random_crop(x, size=[b, crop_size, crop_size, 3])
    x = tf.image.resize(cropped, IMAGE_SIZE, method="bilinear")
    x = tf.clip_by_value(x, 0.0, 1.0) * 255.0
    return x, labels


def build_val_dataset():
    """Combine val/plant (label=1) and all val_negatives/* buckets (label=0)."""
    paths, labels = [], []
    for p in sorted(VAL_PLANT_DIR.glob("*.jpg")):
        paths.append(str(p))
        labels.append(1.0)
    for bucket in ["creatures", "greenery_background", "easy_negatives"]:
        bdir = VAL_NEG_ROOT / bucket
        if bdir.exists():
            for p in sorted(bdir.glob("*.jpg")):
                paths.append(str(p))
                labels.append(0.0)

    ds = tf.data.Dataset.from_tensor_slices((paths, labels))

    def _load(path, label):
        raw = tf.io.read_file(path)
        img = tf.image.decode_jpeg(raw, channels=3)
        img = tf.image.resize(img, IMAGE_SIZE)
        return tf.cast(img, tf.float32), tf.cast(label, tf.float32)

    return ds.map(_load, num_parallel_calls=tf.data.AUTOTUNE).batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE)


def main():
    MODEL_OUT.parent.mkdir(parents=True, exist_ok=True)
    BACKEND_OUT.parent.mkdir(parents=True, exist_ok=True)

    # Explicit class order: non_plant = 0, plant = 1
    train_raw = tf.keras.utils.image_dataset_from_directory(
        TRAIN_DIR,
        class_names=["non_plant", "plant"],
        label_mode="binary",
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        shuffle=True,
        seed=SEED,
    )
    train_ds = train_raw.map(augment_anti_green_bias, num_parallel_calls=tf.data.AUTOTUNE).prefetch(tf.data.AUTOTUNE)
    val_ds = build_val_dataset()

    base_model = tf.keras.applications.MobileNetV2(
        input_shape=(128, 128, 3), include_top=False, weights="imagenet"
    )
    base_model.trainable = False

    inputs = keras.Input(shape=(128, 128, 3))
    x = tf.keras.applications.mobilenet_v2.preprocess_input(inputs)
    x = base_model(x, training=False)
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dropout(0.30)(x)
    outputs = layers.Dense(1, activation="sigmoid")(x)
    model = keras.Model(inputs, outputs, name="cropguard_plant_gate")

    # Non-plant false positives are weighted 1.4x higher than plant misses
    class_weight = {0: 1.4, 1: 1.0}
    focal_loss = keras.losses.BinaryFocalCrossentropy(gamma=2.0)

    print("\n--- Stage 1: Frozen MobileNetV2 Warmup ---")
    model.compile(
        optimizer=keras.optimizers.Adam(1e-3),
        loss=focal_loss,
        metrics=["accuracy", keras.metrics.Precision(name="precision"), keras.metrics.Recall(name="recall")],
    )
    model.fit(train_ds, validation_data=val_ds, epochs=WARMUP_EPOCHS, class_weight=class_weight)

    print("\n--- Stage 2: Controlled Fine-Tuning (Top 30 Layers, BN Frozen) ---")
    base_model.trainable = True
    for layer in base_model.layers[:-30]:
        layer.trainable = False
    for layer in base_model.layers:
        if isinstance(layer, layers.BatchNormalization):
            layer.trainable = False

    model.compile(
        optimizer=keras.optimizers.Adam(3e-5),
        loss=focal_loss,
        metrics=["accuracy", keras.metrics.Precision(name="precision"), keras.metrics.Recall(name="recall")],
    )
    ckpt = keras.callbacks.ModelCheckpoint(str(MODEL_OUT), monitor="val_accuracy", save_best_only=True, verbose=1)
    early = keras.callbacks.EarlyStopping(monitor="val_accuracy", patience=2, restore_best_weights=True)
    model.fit(train_ds, validation_data=val_ds, epochs=FINETUNE_EPOCHS, class_weight=class_weight, callbacks=[ckpt, early])

    shutil.copy2(MODEL_OUT, BACKEND_OUT)
    print(f"\nSaved Plant Gate model to:\n  - {MODEL_OUT}\n  - {BACKEND_OUT}")


if __name__ == "__main__":
    main()
