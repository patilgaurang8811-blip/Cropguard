import os
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from collections import Counter

DATASET_DIR = "ml/dataset/combined"
MODEL_DIR = "ml/models"

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 16
EPOCHS = 10
SEED = 42

# Load dataset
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

print("\nClasses:")
for i, name in enumerate(class_names):
    print(i, name)

# Calculate class weights
class_counts = Counter()

for labels in train_ds.unbatch().map(lambda x, y: y).as_numpy_iterator():
    class_counts[int(labels)] += 1

total_samples = sum(class_counts.values())
num_classes = len(class_names)

class_weights = {}

for class_index in range(num_classes):
    count = class_counts[class_index]
    class_weights[class_index] = total_samples / (num_classes * count)

print("\nClass weights:")
for i, name in enumerate(class_names):
    print(name, ":", round(class_weights[i], 3))

# Performance
AUTOTUNE = tf.data.AUTOTUNE

train_ds = train_ds.prefetch(AUTOTUNE)
val_ds = val_ds.prefetch(AUTOTUNE)

# Data augmentation
data_augmentation = keras.Sequential([
    layers.RandomFlip("horizontal"),
    layers.RandomRotation(0.1),
    layers.RandomZoom(0.1),
])

# MobileNetV2
base_model = tf.keras.applications.MobileNetV2(
    input_shape=(128, 128, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False

# Model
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

model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=0.001),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

# Train
history = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=EPOCHS,
    class_weight=class_weights
)

# Save model
os.makedirs(MODEL_DIR, exist_ok=True)

model_path = os.path.join(
    MODEL_DIR,
    "crop_classifier.keras"
)

model.save(model_path)

# Save class names
class_path = os.path.join(
    MODEL_DIR,
    "crop_classes.txt"
)

with open(class_path, "w") as f:
    for name in class_names:
        f.write(name + "\n")

print("\nTRAINING COMPLETE!")
print("Model saved to:", model_path)
print("Classes saved to:", class_path)