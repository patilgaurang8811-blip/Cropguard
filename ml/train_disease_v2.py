import os
import math
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

# ============================================================
# SETTINGS
# ============================================================

TRAIN_DIR = "ml/dataset/v2_split/train"
VAL_DIR = "ml/dataset/v2_split/val"

MODEL_DIR = "ml/models"

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 32

WARMUP_EPOCHS = 5
FINETUNE_EPOCHS = 10

SEED = 42

# Number of MobileNetV2 layers to fine-tune
FINE_TUNE_LAYERS = 40

# ============================================================
# RANDOM SEED
# ============================================================

tf.random.set_seed(SEED)

# ============================================================
# CREATE MODEL DIRECTORY
# ============================================================

os.makedirs(MODEL_DIR, exist_ok=True)

# ============================================================
# LOAD V2 DATASET
# ============================================================

print("\n==============================")
print("CropDoc AI V2 Training")
print("==============================")

print("\nLoading training dataset...")

train_ds = tf.keras.utils.image_dataset_from_directory(
    TRAIN_DIR,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    shuffle=True,
    seed=SEED
)

print("\nLoading validation dataset...")

val_ds = tf.keras.utils.image_dataset_from_directory(
    VAL_DIR,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    shuffle=False
)

class_names = train_ds.class_names

print("\n==============================")
print("DATASET INFORMATION")
print("==============================")

print("Number of classes:", len(class_names))

for i, name in enumerate(class_names):
    print(i, name)

# ============================================================
# PERFORMANCE
# ============================================================

AUTOTUNE = tf.data.AUTOTUNE

train_ds = train_ds.prefetch(AUTOTUNE)
val_ds = val_ds.prefetch(AUTOTUNE)

# ============================================================
# CLASS WEIGHTS
# ============================================================

print("\n==============================")
print("CALCULATING CLASS WEIGHTS")
print("==============================")

class_counts = {}

for class_index, class_name in enumerate(class_names):

    class_dir = os.path.join(TRAIN_DIR, class_name)

    count = 0

    for file in os.listdir(class_dir):
        if file.lower().endswith((
            ".jpg",
            ".jpeg",
            ".png",
            ".bmp"
        )):
            count += 1

    class_counts[class_index] = count

max_count = max(class_counts.values())

class_weights = {}

for class_index, count in class_counts.items():

    # Controlled weighting using square-root scaling.
    # This prevents very small classes from receiving
    # excessively large weights.

    weight = math.sqrt(max_count / count)

    # Cap extreme weights
    weight = min(weight, 4.0)

    class_weights[class_index] = weight

    print(
        f"{class_index:2d} | "
        f"{class_names[class_index]:55s} | "
        f"Images={count:5d} | "
        f"Weight={weight:.3f}"
    )

# ============================================================
# DATA AUGMENTATION
# ============================================================

data_augmentation = keras.Sequential([
    layers.RandomFlip("horizontal"),
    layers.RandomRotation(0.12),
    layers.RandomZoom(0.15),
    layers.RandomContrast(0.10),
], name="data_augmentation")

# ============================================================
# MOBILE NET V2
# ============================================================

print("\nLoading MobileNetV2...")

base_model = tf.keras.applications.MobileNetV2(
    input_shape=(128, 128, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False

# ============================================================
# BUILD MODEL
# ============================================================

inputs = keras.Input(shape=(128, 128, 3))

x = data_augmentation(inputs)

# IMPORTANT:
# Preprocessing is embedded inside the model.
x = tf.keras.applications.mobilenet_v2.preprocess_input(x)

x = base_model(x, training=False)

x = layers.GlobalAveragePooling2D()(x)

x = layers.Dropout(0.30)(x)

outputs = layers.Dense(
    len(class_names),
    activation="softmax"
)(x)

model = keras.Model(inputs, outputs)

# ============================================================
# COMPILE - STAGE 1
# ============================================================

model.compile(
    optimizer=keras.optimizers.Adam(
        learning_rate=1e-3
    ),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

print("\n==============================")
print("MODEL")
print("==============================")

model.summary()

# ============================================================
# CALLBACKS - STAGE 1
# ============================================================

best_model_path = os.path.join(
    MODEL_DIR,
    "crop_disease_v2_best.keras"
)

checkpoint = keras.callbacks.ModelCheckpoint(
    best_model_path,
    monitor="val_accuracy",
    mode="max",
    save_best_only=True,
    save_weights_only=False,
    verbose=1
)

reduce_lr = keras.callbacks.ReduceLROnPlateau(
    monitor="val_loss",
    factor=0.3,
    patience=2,
    min_lr=1e-6,
    verbose=1
)

early_stopping = keras.callbacks.EarlyStopping(
    monitor="val_accuracy",
    mode="max",
    patience=3,
    restore_best_weights=True,
    verbose=1
)

# ============================================================
# STAGE 1 - CLASSIFIER WARMUP
# ============================================================

print("\n==============================")
print("STAGE 1")
print("Training classifier")
print("==============================")

history_stage1 = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=WARMUP_EPOCHS,
    class_weight=class_weights,
    callbacks=[
        checkpoint,
        reduce_lr,
        early_stopping
    ]
)

# ============================================================
# STAGE 2 - FINE TUNING
# ============================================================

print("\n==============================")
print("STAGE 2")
print("Fine-tuning MobileNetV2")
print("==============================")

# Unfreeze the MobileNetV2 backbone
base_model.trainable = True

# Freeze lower layers
for layer in base_model.layers[:-FINE_TUNE_LAYERS]:
    layer.trainable = False

# Keep BatchNormalization layers frozen.
for layer in base_model.layers:

    if isinstance(layer, layers.BatchNormalization):
        layer.trainable = False

trainable_count = sum(
    1 for layer in base_model.layers
    if layer.trainable
)

print(
    "\nTrainable MobileNetV2 layers:",
    trainable_count
)

# Recompile with a very small learning rate.
model.compile(
    optimizer=keras.optimizers.Adam(
        learning_rate=1e-5
    ),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

# ============================================================
# FINE-TUNING CALLBACKS
# ============================================================

fine_tune_checkpoint = keras.callbacks.ModelCheckpoint(
    best_model_path,
    monitor="val_accuracy",
    mode="max",
    save_best_only=True,
    save_weights_only=False,
    verbose=1
)

fine_tune_reduce_lr = keras.callbacks.ReduceLROnPlateau(
    monitor="val_loss",
    factor=0.3,
    patience=2,
    min_lr=1e-7,
    verbose=1
)

fine_tune_early_stopping = keras.callbacks.EarlyStopping(
    monitor="val_accuracy",
    mode="max",
    patience=4,
    restore_best_weights=True,
    verbose=1
)

# ============================================================
# TRAIN STAGE 2
# ============================================================

history_stage2 = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=FINETUNE_EPOCHS,
    class_weight=class_weights,
    callbacks=[
        fine_tune_checkpoint,
        fine_tune_reduce_lr,
        fine_tune_early_stopping
    ]
)

# ============================================================
# LOAD BEST V2 MODEL
# ============================================================

print("\nLoading best V2 model...")

best_model = keras.models.load_model(
    best_model_path
)

# ============================================================
# SAVE FINAL V2 MODEL
# ============================================================

final_model_path = os.path.join(
    MODEL_DIR,
    "crop_disease_v2_model.keras"
)

best_model.save(final_model_path)

# ============================================================
# SAVE CLASS NAMES
# ============================================================

class_path = os.path.join(
    MODEL_DIR,
    "disease_classes_v2.txt"
)

with open(class_path, "w") as f:

    for name in class_names:
        f.write(name + "\n")

# ============================================================
# COMPLETE
# ============================================================

print("\n==============================")
print("V2 TRAINING COMPLETE")
print("==============================")

print("\nBest model:")
print(best_model_path)

print("\nFinal model:")
print(final_model_path)

print("\nClasses:")
print(class_path)

print("\nNumber of classes:")
print(len(class_names))

print("\nIMPORTANT:")
print("V1 models were NOT modified.")
print("V2 models are saved separately.")