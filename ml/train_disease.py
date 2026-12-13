import os
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

# =========================
# SETTINGS
# =========================
DATASET_DIR = "ml/dataset/plantvillage/raw/color"
MODEL_DIR = "ml/models"

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 32
EPOCHS = 10
SEED = 42

# =========================
# LOAD DATASET
# =========================
print("Loading dataset...")

train_ds = tf.keras.utils.image_dataset_from_directory(
    DATASET_DIR,
    validation_split=0.2,
    subset="training",
    seed=SEED,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE
)

val_ds = tf.keras.utils.image_dataset_from_directory(
    DATASET_DIR,
    validation_split=0.2,
    subset="validation",
    seed=SEED,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE
)

class_names = train_ds.class_names

print("\nNumber of classes:", len(class_names))
print("Classes:")

for i, name in enumerate(class_names):
    print(i, name)

# =========================
# PERFORMANCE
# =========================
AUTOTUNE = tf.data.AUTOTUNE

train_ds = train_ds.prefetch(AUTOTUNE)
val_ds = val_ds.prefetch(AUTOTUNE)

# =========================
# DATA AUGMENTATION
# =========================
data_augmentation = keras.Sequential([
    layers.RandomFlip("horizontal"),
    layers.RandomRotation(0.1),
    layers.RandomZoom(0.1),
])

# =========================
# MOBILE NET V2
# =========================
base_model = tf.keras.applications.MobileNetV2(
    input_shape=(128, 128, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False

# =========================
# BUILD MODEL
# =========================
inputs = keras.Input(shape=(128, 128, 3))

x = data_augmentation(inputs)

x = tf.keras.applications.mobilenet_v2.preprocess_input(x)

x = base_model(x, training=False)

x = layers.GlobalAveragePooling2D()(x)

x = layers.Dropout(0.2)(x)

outputs = layers.Dense(
    len(class_names),
    activation="softmax"
)(x)

model = keras.Model(inputs, outputs)

# =========================
# COMPILE
# =========================
model.compile(
    optimizer="adam",
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

model.summary()

# =========================
# CREATE MODEL DIRECTORY
# =========================
os.makedirs(MODEL_DIR, exist_ok=True)

# =========================
# BEST MODEL CHECKPOINT
# =========================
best_model_path = os.path.join(
    MODEL_DIR,
    "crop_disease_best.keras"
)

checkpoint = keras.callbacks.ModelCheckpoint(
    best_model_path,
    monitor="val_accuracy",
    mode="max",
    save_best_only=True,
    save_weights_only=False,
    verbose=1
)

# =========================
# EARLY STOPPING
# =========================
early_stopping = keras.callbacks.EarlyStopping(
    monitor="val_accuracy",
    mode="max",
    patience=3,
    restore_best_weights=True,
    verbose=1
)

# =========================
# TRAIN
# =========================
print("\nStarting training...\n")

history = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=EPOCHS,
    callbacks=[
        checkpoint,
        early_stopping
    ]
)

# =========================
# SAVE FINAL MODEL
# =========================
final_model_path = os.path.join(
    MODEL_DIR,
    "crop_disease_model.keras"
)

model.save(final_model_path)

# =========================
# SAVE CLASS NAMES
# =========================
class_path = os.path.join(
    MODEL_DIR,
    "disease_classes.txt"
)

with open(class_path, "w") as f:
    for name in class_names:
        f.write(name + "\n")

# =========================
# COMPLETE
# =========================
print("\n==============================")
print("TRAINING COMPLETE")
print("==============================")
print("Best model:", best_model_path)
print("Final model:", final_model_path)
print("Classes:", class_path)
print("Number of classes:", len(class_names))