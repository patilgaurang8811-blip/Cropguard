import os
import numpy as np
import tensorflow as tf

from tensorflow import keras
from tensorflow.keras.utils import load_img, img_to_array

from sklearn.metrics import (
    classification_report,
    confusion_matrix
)

# ============================================================
# SETTINGS
# ============================================================

VAL_DIR = "ml/dataset/v2_split/val"
MODEL_PATH = "ml/models/crop_disease_v2_best.keras"

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 32

# ============================================================
# LOAD MODEL
# ============================================================

print("\n==============================")
print("CropDoc AI V2 Evaluation")
print("==============================")

print("\nLoading model...")

model = keras.models.load_model(MODEL_PATH)

print("Model loaded successfully.")

# ============================================================
# GET CLASSES
# ============================================================

class_names = sorted([
    name for name in os.listdir(VAL_DIR)
    if os.path.isdir(os.path.join(VAL_DIR, name))
])

print("\nNumber of classes:", len(class_names))

# ============================================================
# COLLECT VALIDATION IMAGES
# ============================================================

image_paths = []
true_labels = []

print("\nCollecting validation images...")

for class_index, class_name in enumerate(class_names):

    class_dir = os.path.join(VAL_DIR, class_name)

    for file in os.listdir(class_dir):

        if file.lower().endswith((
            ".jpg",
            ".jpeg",
            ".png",
            ".bmp"
        )):

            image_paths.append(
                os.path.join(class_dir, file)
            )

            true_labels.append(class_index)

true_labels = np.array(true_labels)

print("Total validation images:", len(image_paths))

# ============================================================
# LOAD IMAGES IN BATCHES
# ============================================================

def load_batch(paths):

    images = []

    for path in paths:

        image = load_img(
            path,
            target_size=IMAGE_SIZE
        )

        image_array = img_to_array(image)

        images.append(image_array)

    return np.array(images, dtype=np.float32)


# ============================================================
# PREDICTIONS
# ============================================================

print("\nRunning predictions...")
print("Batch size:", BATCH_SIZE)

predicted_labels = []

total = len(image_paths)

for start in range(0, total, BATCH_SIZE):

    end = min(start + BATCH_SIZE, total)

    batch_paths = image_paths[start:end]

    batch_images = load_batch(batch_paths)

    # IMPORTANT:
    # Do NOT call MobileNetV2 preprocess_input here.
    # Preprocessing is already inside the trained model.

    predictions = model.predict(
        batch_images,
        verbose=0
    )

    batch_predictions = np.argmax(
        predictions,
        axis=1
    )

    predicted_labels.extend(
        batch_predictions
    )

    if end % 1000 == 0 or end == total:
        print(
            f"Processed {end}/{total}"
        )

predicted_labels = np.array(predicted_labels)

# ============================================================
# OVERALL ACCURACY
# ============================================================

accuracy = np.mean(
    predicted_labels == true_labels
)

print("\n==============================")
print("OVERALL RESULTS")
print("==============================")

print(
    f"Accuracy: {accuracy * 100:.2f}%"
)

# ============================================================
# CLASSIFICATION REPORT
# ============================================================

print("\n==============================")
print("CLASSIFICATION REPORT")
print("==============================")

report = classification_report(
    true_labels,
    predicted_labels,
    labels=list(range(len(class_names))),
    target_names=class_names,
    digits=4,
    zero_division=0
)

print(report)

# ============================================================
# CONFUSION MATRIX
# ============================================================

cm = confusion_matrix(
    true_labels,
    predicted_labels,
    labels=list(range(len(class_names)))
)

# ============================================================
# TOMATO EARLY BLIGHT ANALYSIS
# ============================================================

target_class = "Tomato___Early_blight"

print("\n==============================")
print("TOMATO EARLY BLIGHT ANALYSIS")
print("==============================")

if target_class in class_names:

    target_index = class_names.index(
        target_class
    )

    total_early = np.sum(
        true_labels == target_index
    )

    correct_early = np.sum(
        (true_labels == target_index) &
        (predicted_labels == target_index)
    )

    recall = (
        correct_early / total_early
        if total_early > 0
        else 0
    )

    print(
        "Validation images:",
        total_early
    )

    print(
        "Correct predictions:",
        correct_early
    )

    print(
        f"Recall: {recall * 100:.2f}%"
    )

    # --------------------------------------------------------
    # Most common incorrect predictions
    # --------------------------------------------------------

    incorrect_predictions = predicted_labels[
        true_labels == target_index
    ]

    incorrect_predictions = incorrect_predictions[
        incorrect_predictions != target_index
    ]

    print("\nMost common incorrect predictions:")

    if len(incorrect_predictions) == 0:

        print("None!")

    else:

        counts = np.bincount(
            incorrect_predictions,
            minlength=len(class_names)
        )

        sorted_indices = np.argsort(
            counts
        )[::-1]

        shown = 0

        for index in sorted_indices:

            if counts[index] > 0:

                print(
                    f"{class_names[index]}: "
                    f"{counts[index]}"
                )

                shown += 1

                if shown >= 10:
                    break

# ============================================================
# COMPLETE
# ============================================================

print("\n==============================")
print("EVALUATION COMPLETE")
print("==============================")