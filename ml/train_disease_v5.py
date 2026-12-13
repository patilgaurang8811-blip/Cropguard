import os
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

# ============================================================
# CropGuard AI V5
# FINAL CONTROLLED STREAMING VERSION
#
# V3 -> V5
#
# V1 / V2 / V3 / V4 are NOT modified.
# ============================================================

MODEL_DIR = "ml/models"

V3_MODEL_PATH = os.path.join(
    MODEL_DIR,
    "crop_disease_v3_best.keras"
)

V5_BEST_PATH = os.path.join(
    MODEL_DIR,
    "crop_disease_v5_best.keras"
)

V5_FINAL_PATH = os.path.join(
    MODEL_DIR,
    "crop_disease_v5_model.keras"
)

V5_CLASS_PATH = os.path.join(
    MODEL_DIR,
    "disease_classes_v5.txt"
)

# ============================================================
# DATA
# ============================================================

ORIGINAL_TRAIN_DIR = "ml/dataset/v2_split/train"
ORIGINAL_VAL_DIR = "ml/dataset/v2_split/val"

REAL_TRAIN_DIR = "ml/dataset/v5_real_world/train"
REAL_VAL_DIR = "ml/dataset/v5_real_world/val"

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 16

SEED = 42

EPOCHS = 5

FINE_TUNE_LAYERS = 40

AUTOTUNE = tf.data.AUTOTUNE

tf.random.set_seed(SEED)

# ============================================================
# REAL-WORLD CLASS MAPPING
# ============================================================

REAL_CLASS_TO_MODEL_CLASS = {

    "Tomato___Early_blight":
        "Tomato___Early_blight",

    "Tomato___healthy":
        "Tomato___healthy",

    "Tomato___Late_blight":
        "Tomato___Late_blight",

    "Tomato___Leaf_Mold":
        "Tomato___Leaf_Mold",

    "Tomato___Septoria_leaf_spot":
        "Tomato___Septoria_leaf_spot",

    "Tomato___Tomato_Yellow_Leaf_Curl_Virus":
        "Tomato___Tomato_Yellow_Leaf_Curl_Virus"
}

# ============================================================
# START
# ============================================================

print("\n========================================")
print("CropGuard AI V5")
print("FINAL CONTROLLED STREAMING TRAINING")
print("========================================")

# ============================================================
# LOAD V3
# ============================================================

print("\nLoading V3 model...")

v3_model = keras.models.load_model(
    V3_MODEL_PATH
)

print("V3 loaded successfully.")

print(
    "\nV3 input:",
    v3_model.input_shape
)

print(
    "V3 output:",
    v3_model.output_shape
)

# ============================================================
# ABSOLUTE SAFETY CHECK
# ============================================================

if v3_model.input_shape != (
    None,
    128,
    128,
    3
):

    raise RuntimeError(
        "ERROR: V3 input shape is incorrect."
    )

if v3_model.output_shape != (
    None,
    38
):

    raise RuntimeError(
        "ERROR: V3 output must be exactly (None, 38)."
    )

print(
    "\nV3 shape verified."
)

# ============================================================
# LOAD CLASSES
# ============================================================

V3_CLASS_PATH = os.path.join(
    MODEL_DIR,
    "disease_classes_v3.txt"
)

with open(
    V3_CLASS_PATH,
    "r"
) as f:

    class_names = [
        line.strip()
        for line in f
        if line.strip()
    ]

if len(class_names) != 38:

    raise RuntimeError(
        "ERROR: Expected 38 classes."
    )

print(
    "Number of classes:",
    len(class_names)
)

# ============================================================
# REAL-WORLD CLASS CHECK
# ============================================================

print("\n========================================")
print("REAL-WORLD CLASS CHECK")
print("========================================")

for real_class, model_class in REAL_CLASS_TO_MODEL_CLASS.items():

    if model_class not in class_names:

        raise RuntimeError(
            "Missing model class: " + model_class
        )

    print(
        "OK:",
        model_class
    )

# ============================================================
# LOAD ORIGINAL DATA
# ============================================================

print("\n========================================")
print("LOADING ORIGINAL DATA")
print("========================================")

original_train = tf.keras.utils.image_dataset_from_directory(

    ORIGINAL_TRAIN_DIR,

    image_size=IMAGE_SIZE,

    batch_size=BATCH_SIZE,

    shuffle=True,

    seed=SEED
)

original_val = tf.keras.utils.image_dataset_from_directory(

    ORIGINAL_VAL_DIR,

    image_size=IMAGE_SIZE,

    batch_size=BATCH_SIZE,

    shuffle=False
)

if original_train.class_names != class_names:

    raise RuntimeError(
        "ERROR: Original class order does not match V3."
    )

print(
    "\nOriginal classes:",
    len(original_train.class_names)
)

# ============================================================
# LOAD REAL-WORLD DATA
# ============================================================

print("\n========================================")
print("LOADING REAL-WORLD DATA")
print("========================================")

real_train = tf.keras.utils.image_dataset_from_directory(

    REAL_TRAIN_DIR,

    image_size=IMAGE_SIZE,

    batch_size=BATCH_SIZE,

    shuffle=True,

    seed=SEED
)

real_val = tf.keras.utils.image_dataset_from_directory(

    REAL_VAL_DIR,

    image_size=IMAGE_SIZE,

    batch_size=BATCH_SIZE,

    shuffle=False
)

print(
    "\nReal-world classes:",
    real_train.class_names
)

# ============================================================
# REMAP REAL-WORLD LABELS
# ============================================================

model_class_to_index = {
    name: index
    for index, name in enumerate(class_names)
}

real_lookup = []

for name in real_train.class_names:

    if name not in REAL_CLASS_TO_MODEL_CLASS:

        raise RuntimeError(
            "Unknown real-world class: " + name
        )

    model_class = REAL_CLASS_TO_MODEL_CLASS[name]

    real_lookup.append(
        model_class_to_index[model_class]
    )

real_lookup = tf.constant(
    real_lookup,
    dtype=tf.int32
)


def remap_labels(images, labels):

    labels = tf.gather(
        real_lookup,
        labels
    )

    return images, labels


real_train = real_train.map(
    remap_labels,
    num_parallel_calls=AUTOTUNE
)

real_val = real_val.map(
    remap_labels,
    num_parallel_calls=AUTOTUNE
)

# ============================================================
# REPEAT DATA
#
# Prevents:
# "Your input ran out of data"
# ============================================================

original_train = original_train.repeat()

real_train = real_train.repeat()

# ============================================================
# COMBINE DATA
#
# 80% original
# 20% real-world
# ============================================================

combined_train = tf.data.Dataset.sample_from_datasets(

    [
        original_train,
        real_train
    ],

    weights=[
        0.80,
        0.20
    ],

    seed=SEED

).prefetch(AUTOTUNE)

original_val = original_val.prefetch(
    AUTOTUNE
)

real_val = real_val.prefetch(
    AUTOTUNE
)

# ============================================================
# TRAINING STEPS
# ============================================================

ORIGINAL_TRAIN_IMAGES = 43456

ORIGINAL_VAL_IMAGES = 10849

steps_per_epoch = (
    ORIGINAL_TRAIN_IMAGES + BATCH_SIZE - 1
) // BATCH_SIZE

validation_steps = (
    ORIGINAL_VAL_IMAGES + BATCH_SIZE - 1
) // BATCH_SIZE

print("\n========================================")
print("STREAMING PIPELINE")
print("========================================")

print(
    "Original training:",
    ORIGINAL_TRAIN_IMAGES
)

print(
    "Real-world training:",
    662
)

print(
    "Real-world validation:",
    168
)

print(
    "Batch size:",
    BATCH_SIZE
)

print(
    "Steps per epoch:",
    steps_per_epoch
)

print(
    "Validation steps:",
    validation_steps
)

# ============================================================
# V5 = V3
#
# DO NOT REBUILD THE NETWORK.
# DO NOT SEARCH FOR MOBILE NET.
# DO NOT CREATE A NEW OUTPUT.
#
# V3 already has the correct 38-class classifier.
# ============================================================

print("\n========================================")
print("CREATING V5")
print("========================================")

v5_model = v3_model

print(
    "V5 input:",
    v5_model.input_shape
)

print(
    "V5 output:",
    v5_model.output_shape
)

if v5_model.output_shape != (
    None,
    38
):

    raise RuntimeError(
        "ERROR: V5 output changed."
    )

print(
    "\nV5 architecture verified."
)

# ============================================================
# GET ALL INTERNAL LAYERS
# ============================================================

all_layers = []


def collect_layers(model):

    result = []

    for layer in model.layers:

        if isinstance(
            layer,
            keras.Model
        ):

            result.extend(
                collect_layers(layer)
            )

        else:

            result.append(layer)

    return result


all_layers = collect_layers(
    v5_model
)

print(
    "\nTotal internal layers:",
    len(all_layers)
)

# ============================================================
# FREEZE EVERYTHING
# ============================================================

for layer in all_layers:

    layer.trainable = False

# ============================================================
# UNFREEZE LAST 40 INTERNAL LAYERS
# ============================================================

for layer in all_layers[
    -FINE_TUNE_LAYERS:
]:

    layer.trainable = True

# ============================================================
# KEEP BATCH NORMALIZATION FROZEN
# ============================================================

for layer in all_layers:

    if isinstance(
        layer,
        layers.BatchNormalization
    ):

        layer.trainable = False

trainable_count = sum(

    1

    for layer in all_layers

    if layer.trainable
)

print(
    "\nTrainable internal layers:",
    trainable_count
)

# ============================================================
# IMPORTANT:
# The outer V3 model must remain trainable so Keras
# includes the selected nested layers.
# ============================================================

v5_model.trainable = True

# Re-apply individual layer settings.
for layer in all_layers:

    if isinstance(
        layer,
        layers.BatchNormalization
    ):

        layer.trainable = False

# ============================================================
# COMPILE
# ============================================================

print("\n========================================")
print("COMPILING V5")
print("========================================")

v5_model.compile(

    optimizer=keras.optimizers.Adam(
        learning_rate=1e-6
    ),

    loss="sparse_categorical_crossentropy",

    metrics=["accuracy"]
)

# ============================================================
# CALLBACKS
# ============================================================

checkpoint = keras.callbacks.ModelCheckpoint(

    V5_BEST_PATH,

    monitor="val_accuracy",

    mode="max",

    save_best_only=True,

    save_weights_only=False,

    verbose=1
)

reduce_lr = keras.callbacks.ReduceLROnPlateau(

    monitor="val_loss",

    factor=0.3,

    patience=1,

    min_lr=1e-8,

    verbose=1
)

early_stop = keras.callbacks.EarlyStopping(

    monitor="val_accuracy",

    mode="max",

    patience=2,

    restore_best_weights=True,

    verbose=1
)

# ============================================================
# TRAIN
# ============================================================

print("\n========================================")
print("V5 TRAINING STARTING")
print("========================================")

history = v5_model.fit(

    combined_train,

    validation_data=original_val,

    epochs=EPOCHS,

    steps_per_epoch=steps_per_epoch,

    validation_steps=validation_steps,

    callbacks=[
        checkpoint,
        reduce_lr,
        early_stop
    ]
)

# ============================================================
# LOAD BEST
# ============================================================

print("\n========================================")
print("LOADING BEST V5")
print("========================================")

best_model = keras.models.load_model(
    V5_BEST_PATH
)

print(
    "Best V5 loaded."
)

print(
    "Input:",
    best_model.input_shape
)

print(
    "Output:",
    best_model.output_shape
)

if best_model.output_shape != (
    None,
    38
):

    raise RuntimeError(
        "ERROR: Saved V5 does not have 38 outputs."
    )

# ============================================================
# SAVE FINAL
# ============================================================

print(
    "\nSaving final V5..."
)

best_model.save(
    V5_FINAL_PATH
)

# ============================================================
# SAVE CLASSES
# ============================================================

with open(
    V5_CLASS_PATH,
    "w"
) as f:

    for name in class_names:

        f.write(
            name + "\n"
        )

# ============================================================
# TEST REAL-WORLD DATA
# ============================================================

print("\n========================================")
print("REAL-WORLD VALIDATION")
print("========================================")

real_loss, real_accuracy = best_model.evaluate(
    real_val,
    verbose=1
)

print(
    "\nReal-world accuracy:",
    f"{real_accuracy * 100:.2f}%"
)

# ============================================================
# TEST ORIGINAL DATA
# ============================================================

print("\n========================================")
print("ORIGINAL 38-CLASS VALIDATION")
print("========================================")

original_loss, original_accuracy = best_model.evaluate(

    original_val,

    steps=validation_steps,

    verbose=1
)

print(
    "\nOriginal accuracy:",
    f"{original_accuracy * 100:.2f}%"
)

# ============================================================
# COMPLETE
# ============================================================

print("\n========================================")
print("V5 TRAINING COMPLETE")
print("========================================")

print(
    "\nBest model:"
)

print(
    V5_BEST_PATH
)

print(
    "\nFinal model:"
)

print(
    V5_FINAL_PATH
)

print(
    "\nClasses:"
)

print(
    V5_CLASS_PATH
)

print(
    "\nReal-world accuracy:",
    f"{real_accuracy * 100:.2f}%"
)

print(
    "Original accuracy:",
    f"{original_accuracy * 100:.2f}%"
)

print(
    "\nV1/V2/V3/V4 were NOT modified."
)

print(
    "V5 saved separately."
)

print("\n========================================")
print("V5 COMPLETE")
print("========================================")