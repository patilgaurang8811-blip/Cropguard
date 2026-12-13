import os
import random
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras.utils import load_img, img_to_array
from sklearn.metrics import classification_report, confusion_matrix

# ============================================================
# SETTINGS
# ============================================================

DATASET_DIR = "ml/dataset/plantvillage/raw/color"
MODEL_PATH = "ml/models/crop_disease_best.keras"

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 32
SEED = 42
VALIDATION_PERCENTAGE = 0.20

# ============================================================
# REPRODUCIBILITY
# ============================================================

random.seed(SEED)
np.random.seed(SEED)
tf.random.set_seed(SEED)

# ============================================================
# FIND CLASSES
# ============================================================

class_names = sorted([
    folder
    for folder in os.listdir(DATASET_DIR)
    if os.path.isdir(os.path.join(DATASET_DIR, folder))
])

print("\nNumber of classes:", len(class_names))

# ============================================================
# CREATE VALIDATION FILE LIST
# ============================================================

print("\nCreating validation split...")

validation_files = []
validation_labels = []

for class_index, class_name in enumerate(class_names):

    class_dir = os.path.join(DATASET_DIR, class_name)

    images = [
        os.path.join(class_dir, filename)
        for filename in os.listdir(class_dir)
        if filename.lower().endswith(
            (".jpg", ".jpeg", ".png", ".bmp", ".webp")
        )
    ]

    # Deterministic shuffle
    rng = random.Random(SEED)
    rng.shuffle(images)

    # 20% validation, minimum 1 image
    validation_count = max(
        1,
        int(len(images) * VALIDATION_PERCENTAGE)
    )

    selected_images = images[:validation_count]

    validation_files.extend(selected_images)
    validation_labels.extend(
        [class_index] * len(selected_images)
    )

    print(
        f"{class_name}: "
        f"{len(images)} total -> "
        f"{validation_count} validation"
    )

# ============================================================
# SHUFFLE VALIDATION SET
# ============================================================

combined = list(zip(validation_files, validation_labels))

rng = random.Random(SEED)
rng.shuffle(combined)

validation_files, validation_labels = zip(*combined)

validation_files = list(validation_files)
validation_labels = np.array(validation_labels)

print(
    "\nTotal validation images:",
    len(validation_files)
)

# ============================================================
# LOAD MODEL
# ============================================================

print("\nLoading trained model...")

model = keras.models.load_model(MODEL_PATH)

print("Model loaded successfully.")
print("Input shape :", model.input_shape)
print("Output shape:", model.output_shape)

# ============================================================
# BATCHED PREDICTION
# ============================================================

print("\nRunning batched predictions...")
print(f"Batch size: {BATCH_SIZE}")

y_true = []
y_pred = []

total_images = len(validation_files)

for start in range(0, total_images, BATCH_SIZE):

    batch_files = validation_files[
        start:start + BATCH_SIZE
    ]

    batch_labels = validation_labels[
        start:start + BATCH_SIZE
    ]

    batch_images = []

    for image_path in batch_files:

        try:

            image = load_img(
                image_path,
                target_size=IMAGE_SIZE
            )

            image_array = img_to_array(image)

            # IMPORTANT:
            # The trained model already contains
            # MobileNetV2 preprocessing.
            #
            # Therefore DO NOT call:
            # mobilenet_v2.preprocess_input()

            batch_images.append(image_array)

        except Exception as e:

            print(
                f"\nError loading: {image_path}"
            )

            print(e)

    if not batch_images:
        continue

    batch_images = np.array(
        batch_images,
        dtype=np.float32
    )

    predictions = model.predict(
        batch_images,
        verbose=0
    )

    predicted_labels = np.argmax(
        predictions,
        axis=1
    )

    y_true.extend(batch_labels)
    y_pred.extend(predicted_labels)

    processed = min(
        start + len(batch_files),
        total_images
    )

    print(
        f"\rProcessed {processed}/{total_images}",
        end=""
    )

print("\n\nPrediction completed.")

y_true = np.array(y_true)
y_pred = np.array(y_pred)

# ============================================================
# CLASSIFICATION REPORT
# ============================================================

print("\n" + "=" * 90)
print("CLASSIFICATION REPORT")
print("=" * 90)

report = classification_report(
    y_true,
    y_pred,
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
    y_true,
    y_pred,
    labels=list(range(len(class_names)))
)

print("\n" + "=" * 90)
print("IMPORTANT MISCLASSIFICATIONS")
print("=" * 90)

for i, class_name in enumerate(class_names):

    wrong_predictions = []

    for j, count in enumerate(cm[i]):

        if i != j and count > 0:

            wrong_predictions.append(
                (count, class_names[j])
            )

    wrong_predictions.sort(
        reverse=True
    )

    if wrong_predictions:

        print(f"\n{class_name}")
        print("  Most confused with:")

        for count, predicted_class in wrong_predictions[:5]:

            print(
                f"    {predicted_class}: {count}"
            )

# ============================================================
# TOMATO EARLY BLIGHT ANALYSIS
# ============================================================

print("\n" + "=" * 90)
print("TOMATO EARLY BLIGHT ANALYSIS")
print("=" * 90)

target_class = "Tomato___Early_blight"

if target_class in class_names:

    early_blight_index = class_names.index(
        target_class
    )

    total_early_blight = cm[
        early_blight_index
    ].sum()

    correct_early_blight = cm[
        early_blight_index,
        early_blight_index
    ]

    if total_early_blight > 0:

        recall = (
            correct_early_blight /
            total_early_blight
        ) * 100

        print(
            f"\nValidation images: "
            f"{total_early_blight}"
        )

        print(
            f"Correctly classified: "
            f"{correct_early_blight}"
        )

        print(
            f"Recall: {recall:.2f}%"
        )

        print("\nMost common incorrect predictions:")

        confused = []

        for j, count in enumerate(
            cm[early_blight_index]
        ):

            if (
                j != early_blight_index
                and count > 0
            ):

                confused.append(
                    (count, class_names[j])
                )

        confused.sort(reverse=True)

        for count, name in confused[:10]:

            print(
                f"  {name}: {count}"
            )

    else:

        print(
            "\nNo Tomato Early Blight images "
            "were found in validation."
        )

# ============================================================
# FINAL
# ============================================================

print("\n" + "=" * 90)
print("EVALUATION COMPLETE")
print("=" * 90)