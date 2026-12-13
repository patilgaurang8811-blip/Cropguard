import os
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

# ============================================================
# CropGuard AI V3
# Controlled Real-World Tomato Fine-Tuning
# ============================================================

MODEL_DIR = "ml/models"

V2_MODEL_PATH = os.path.join(
    MODEL_DIR,
    "crop_disease_v2_best.keras"
)

V3_MODEL_PATH = os.path.join(
    MODEL_DIR,
    "crop_disease_v3_best.keras"
)

V3_FINAL_MODEL_PATH = os.path.join(
    MODEL_DIR,
    "crop_disease_v3_model.keras"
)

V3_CLASS_PATH = os.path.join(
    MODEL_DIR,
    "disease_classes_v3.txt"
)

# ============================================================
# REAL-WORLD DATA
# ============================================================

TRAIN_DIR = "ml/dataset/real_world_v3/train"
VAL_DIR = "ml/dataset/real_world_v3/val"

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 16

WARMUP_EPOCHS = 3
FINETUNE_EPOCHS = 7

SEED = 42

# Only the upper part of MobileNetV2 will be fine-tuned.
FINE_TUNE_LAYERS = 40

# ============================================================
# REAL-WORLD CLASS MAPPING
# ============================================================

REAL_CLASS_TO_MODEL_CLASS = {
    "healthy": "Tomato___healthy",
    "early_blight": "Tomato___Early_blight",
    "late_blight": "Tomato___Late_blight",
    "septoria_leaf_spot": "Tomato___Septoria_leaf_spot"
}

# ============================================================
# RANDOM SEED
# ============================================================

tf.random.set_seed(SEED)

# ============================================================
# START
# ============================================================

print("\n==============================")
print("CropGuard AI V3")
print("Controlled Real-World Fine-Tuning")
print("==============================")

# ============================================================
# LOAD V2 MODEL
# ============================================================

print("\nLoading V2 model...")

model = keras.models.load_model(
    V2_MODEL_PATH
)

print("V2 model loaded successfully.")

print("\nModel input :", model.input_shape)
print("Model output:", model.output_shape)

if model.output_shape[-1] != 38:

    raise RuntimeError(
        "ERROR: V2 model does not have 38 outputs."
    )

# ============================================================
# LOAD CLASS NAMES
# ============================================================

V2_CLASS_PATH = os.path.join(
    MODEL_DIR,
    "disease_classes_v2.txt"
)

with open(V2_CLASS_PATH, "r") as f:

    class_names = [
        line.strip()
        for line in f
        if line.strip()
    ]

print("\nNumber of model classes:", len(class_names))

if len(class_names) != 38:

    raise RuntimeError(
        "ERROR: Expected exactly 38 classes."
    )

# ============================================================
# VERIFY REAL-WORLD CLASS MAPPING
# ============================================================

print("\n==============================")
print("REAL-WORLD CLASS MAPPING")
print("==============================")

for real_class, model_class in REAL_CLASS_TO_MODEL_CLASS.items():

    if model_class not in class_names:

        raise RuntimeError(
            f"Missing model class: {model_class}"
        )

    print(
        f"{real_class:25s} -> {model_class}"
    )

# ============================================================
# LOAD REAL-WORLD TRAINING DATA
# ============================================================

print("\nLoading real-world training dataset...")

train_ds = tf.keras.utils.image_dataset_from_directory(
    TRAIN_DIR,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    shuffle=True,
    seed=SEED
)

print("\nLoading real-world validation dataset...")

val_ds = tf.keras.utils.image_dataset_from_directory(
    VAL_DIR,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    shuffle=False
)

print("\nReal-world folder classes:")

for i, name in enumerate(train_ds.class_names):

    print(i, name)

# ============================================================
# CONVERT LABELS
# ============================================================

model_class_to_index = {
    name: index
    for index, name in enumerate(class_names)
}


def convert_dataset(dataset):

    images_all = []
    labels_all = []

    real_class_names = dataset.class_names

    for images, labels in dataset:

        converted_labels = []

        for label in labels:

            real_class = real_class_names[
                int(label.numpy())
            ]

            if real_class not in REAL_CLASS_TO_MODEL_CLASS:

                raise RuntimeError(
                    f"Unknown real-world class: {real_class}"
                )

            model_class = REAL_CLASS_TO_MODEL_CLASS[
                real_class
            ]

            model_index = model_class_to_index[
                model_class
            ]

            converted_labels.append(
                model_index
            )

        images_all.append(images)

        labels_all.append(
            tf.convert_to_tensor(
                converted_labels,
                dtype=tf.int32
            )
        )

    return (
        tf.concat(images_all, axis=0),
        tf.concat(labels_all, axis=0)
    )


print("\nConverting real-world labels...")

train_images, train_labels = convert_dataset(
    train_ds
)

val_images, val_labels = convert_dataset(
    val_ds
)

print(
    "\nTraining images:",
    train_images.shape[0]
)

print(
    "Validation images:",
    val_images.shape[0]
)

# ============================================================
# BUILD CONTROLLED DATASET
# ============================================================

train_data = tf.data.Dataset.from_tensor_slices(
    (
        train_images,
        train_labels
    )
)

val_data = tf.data.Dataset.from_tensor_slices(
    (
        val_images,
        val_labels
    )
)

# ============================================================
# DATA AUGMENTATION
# ============================================================

augmentation = keras.Sequential(
    [
        layers.RandomFlip(
            "horizontal"
        ),

        layers.RandomRotation(
            0.08
        ),

        layers.RandomZoom(
            0.10
        ),

        layers.RandomContrast(
            0.08
        )
    ],
    name="v3_augmentation"
)

# ============================================================
# FIND MOBILENETV2
# ============================================================

base_model = None

for layer in model.layers:

    if "mobilenetv2" in layer.name.lower():

        base_model = layer
        break

if base_model is None:

    raise RuntimeError(
        "ERROR: MobileNetV2 backbone not found."
    )

print(
    "\nMobileNetV2 backbone:",
    base_model.name
)

# ============================================================
# CREATE V3 MODEL
# ============================================================

inputs = model.input

x = augmentation(inputs)

# V2 already contains preprocessing.
x = model(x)

v3_model = keras.Model(
    inputs,
    x,
    name="CropGuard_V3"
)

# ============================================================
# PIPELINE
# ============================================================

train_data = train_data.shuffle(
    buffer_size=train_images.shape[0],
    seed=SEED
)

train_data = train_data.batch(
    BATCH_SIZE
)

val_data = val_data.batch(
    BATCH_SIZE
)

train_data = train_data.prefetch(
    tf.data.AUTOTUNE
)

val_data = val_data.prefetch(
    tf.data.AUTOTUNE
)

# ============================================================
# STAGE 1
# ============================================================

print("\n==============================")
print("STAGE 1")
print("Real-world adaptation")
print("==============================")

base_model.trainable = False

v3_model.compile(
    optimizer=keras.optimizers.Adam(
        learning_rate=1e-5
    ),

    loss="sparse_categorical_crossentropy",

    metrics=["accuracy"]
)

checkpoint = keras.callbacks.ModelCheckpoint(
    V3_MODEL_PATH,

    monitor="val_accuracy",

    mode="max",

    save_best_only=True,

    verbose=1
)

reduce_lr = keras.callbacks.ReduceLROnPlateau(
    monitor="val_loss",

    factor=0.3,

    patience=2,

    min_lr=1e-7,

    verbose=1
)

early_stopping = keras.callbacks.EarlyStopping(
    monitor="val_accuracy",

    mode="max",

    patience=3,

    restore_best_weights=True,

    verbose=1
)

v3_model.fit(
    train_data,

    validation_data=val_data,

    epochs=WARMUP_EPOCHS,

    callbacks=[
        checkpoint,
        reduce_lr,
        early_stopping
    ]
)

# ============================================================
# STAGE 2
# ============================================================

print("\n==============================")
print("STAGE 2")
print("Controlled MobileNetV2 fine-tuning")
print("==============================")

base_model.trainable = True

for layer in base_model.layers[
    :-FINE_TUNE_LAYERS
]:

    layer.trainable = False

for layer in base_model.layers:

    if isinstance(
        layer,
        layers.BatchNormalization
    ):

        layer.trainable = False

trainable_count = sum(
    1
    for layer in base_model.layers

    if layer.trainable
)

print(
    "\nTrainable MobileNetV2 layers:",
    trainable_count
)

v3_model.compile(
    optimizer=keras.optimizers.Adam(
        learning_rate=1e-6
    ),

    loss="sparse_categorical_crossentropy",

    metrics=["accuracy"]
)

fine_checkpoint = keras.callbacks.ModelCheckpoint(
    V3_MODEL_PATH,

    monitor="val_accuracy",

    mode="max",

    save_best_only=True,

    verbose=1
)

fine_reduce_lr = keras.callbacks.ReduceLROnPlateau(
    monitor="val_loss",

    factor=0.3,

    patience=2,

    min_lr=1e-8,

    verbose=1
)

fine_early_stopping = keras.callbacks.EarlyStopping(
    monitor="val_accuracy",

    mode="max",

    patience=3,

    restore_best_weights=True,

    verbose=1
)

v3_model.fit(
    train_data,

    validation_data=val_data,

    epochs=FINETUNE_EPOCHS,

    callbacks=[
        fine_checkpoint,
        fine_reduce_lr,
        fine_early_stopping
    ]
)

# ============================================================
# LOAD BEST V3
# ============================================================

print("\nLoading best V3 model...")

best_model = keras.models.load_model(
    V3_MODEL_PATH
)

# ============================================================
# SAVE FINAL V3
# ============================================================

best_model.save(
    V3_FINAL_MODEL_PATH
)

# ============================================================
# SAVE CLASS NAMES
# ============================================================

with open(
    V3_CLASS_PATH,
    "w"
) as f:

    for name in class_names:

        f.write(
            name + "\n"
        )

# ============================================================
# COMPLETE
# ============================================================

print("\n==============================")
print("V3 TRAINING COMPLETE")
print("==============================")

print(
    "\nBest model:",
    V3_MODEL_PATH
)

print(
    "Final model:",
    V3_FINAL_MODEL_PATH
)

print(
    "Classes:",
    V3_CLASS_PATH
)

print(
    "\nNumber of classes:",
    len(class_names)
)

print("\nIMPORTANT:")
print("V1 models were NOT modified.")
print("V2 models were NOT modified.")
print("V3 was saved separately.")