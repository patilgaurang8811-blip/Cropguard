import os
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

# ============================================================
# SETTINGS
# ============================================================

TRAIN_DIR = "ml/dataset/v4_tomato/train"
VAL_DIR = "ml/dataset/v4_tomato/val"

MODEL_DIR = "ml/models"

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 32
SEED = 42

EPOCHS = 15

# ============================================================
# SETUP
# ============================================================

os.makedirs(MODEL_DIR, exist_ok=True)

tf.random.set_seed(SEED)

print("\n========================================")
print("CropGuard V4 - Tomato Disease Model")
print("========================================")

# ============================================================
# DATASET
# ============================================================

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

print("\nClasses:")
for i, name in enumerate(class_names):
    print(i, name)

print("\nNumber of classes:", len(class_names))

# ============================================================
# PERFORMANCE
# ============================================================

AUTOTUNE = tf.data.AUTOTUNE

train_ds = train_ds.prefetch(AUTOTUNE)
val_ds = val_ds.prefetch(AUTOTUNE)

# ============================================================
# DATA AUGMENTATION
# ============================================================

augmentation = keras.Sequential([
    layers.RandomFlip("horizontal"),
    layers.RandomRotation(0.10),
    layers.RandomZoom(0.15),
    layers.RandomContrast(0.10),
], name="augmentation")

# ============================================================
# MOBILENETV2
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

inputs = keras.Input(
    shape=(128, 128, 3)
)

x = augmentation(inputs)

x = tf.keras.applications.mobilenet_v2.preprocess_input(x)

x = base_model(
    x,
    training=False
)

x = layers.GlobalAveragePooling2D()(x)

x = layers.Dropout(0.30)(x)

outputs = layers.Dense(
    4,
    activation="softmax"
)(x)

model = keras.Model(
    inputs,
    outputs
)

# ============================================================
# COMPILE
# ============================================================

model.compile(
    optimizer=keras.optimizers.Adam(
        learning_rate=1e-3
    ),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

print("\n========================================")
print("V4 MODEL")
print("========================================")

model.summary()

# ============================================================
# CALLBACKS
# ============================================================

best_path = os.path.join(
    MODEL_DIR,
    "crop_disease_v4_best.keras"
)

checkpoint = keras.callbacks.ModelCheckpoint(
    best_path,
    monitor="val_accuracy",
    mode="max",
    save_best_only=True,
    verbose=1
)

reduce_lr = keras.callbacks.ReduceLROnPlateau(
    monitor="val_loss",
    factor=0.3,
    patience=2,
    min_lr=1e-6,
    verbose=1
)

early_stop = keras.callbacks.EarlyStopping(
    monitor="val_accuracy",
    mode="max",
    patience=4,
    restore_best_weights=True,
    verbose=1
)

# ============================================================
# STAGE 1
# ============================================================

print("\n========================================")
print("STAGE 1")
print("Training tomato classifier")
print("========================================")

model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=EPOCHS,
    callbacks=[
        checkpoint,
        reduce_lr,
        early_stop
    ]
)

# ============================================================
# LOAD BEST MODEL
# ============================================================

print("\nLoading best V4 model...")

best_model = keras.models.load_model(
    best_path
)

# ============================================================
# SAVE FINAL MODEL
# ============================================================

final_path = os.path.join(
    MODEL_DIR,
    "crop_disease_v4_model.keras"
)

best_model.save(final_path)

# ============================================================
# SAVE CLASS NAMES
# ============================================================

class_path = os.path.join(
    MODEL_DIR,
    "disease_classes_v4.txt"
)

with open(class_path, "w") as f:
    for name in class_names:
        f.write(name + "\n")

# ============================================================
# COMPLETE
# ============================================================

print("\n========================================")
print("V4 TRAINING COMPLETE")
print("========================================")

print("\nBest model:")
print(best_path)

print("\nFinal model:")
print(final_path)

print("\nClasses:")
print(class_path)

print("\nV1, V2 and V3 were NOT modified.")