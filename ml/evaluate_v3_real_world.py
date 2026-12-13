import os
import numpy as np
from tensorflow import keras
from tensorflow.keras.utils import load_img, img_to_array
from sklearn.metrics import classification_report, confusion_matrix

# ============================================================
# SETTINGS
# ============================================================

MODEL_PATH = "ml/models/crop_disease_v3_best.keras"
CLASS_PATH = "ml/models/disease_classes_v3.txt"

TEST_DIR = "ml/dataset/real_world_v3/test"

IMAGE_SIZE = (128, 128)

# Only these four real-world tomato classes are being tested.
REAL_CLASSES = [
    "healthy",
    "early_blight",
    "late_blight",
    "septoria_leaf_spot"
]

MODEL_CLASSES = {
    "healthy": "Tomato___healthy",
    "early_blight": "Tomato___Early_blight",
    "late_blight": "Tomato___Late_blight",
    "septoria_leaf_spot": "Tomato___Septoria_leaf_spot"
}

# ============================================================
# LOAD MODEL
# ============================================================

print("\n==============================")
print("CropGuard V3 Real-World Analysis")
print("==============================")

print("\nLoading V3 model...")

model = keras.models.load_model(MODEL_PATH)

print("V3 loaded.")

# ============================================================
# LOAD MODEL CLASS NAMES
# ============================================================

with open(CLASS_PATH, "r") as f:
    class_names = [
        line.strip()
        for line in f
        if line.strip()
    ]

class_to_index = {
    name: index
    for index, name in enumerate(class_names)
}

# ============================================================
# PREDICTION
# ============================================================

y_true = []
y_pred = []

print("\nAnalyzing test images...")

for real_class in REAL_CLASSES:

    folder = os.path.join(
        TEST_DIR,
        real_class
    )

    expected_model_class = MODEL_CLASSES[
        real_class
    ]

    expected_index = class_to_index[
        expected_model_class
    ]

    image_files = [
        f for f in os.listdir(folder)
        if f.lower().endswith(
            (".jpg", ".jpeg", ".png", ".bmp")
        )
    ]

    print(
        f"{real_class}: "
        f"{len(image_files)} images"
    )

    for filename in image_files:

        image_path = os.path.join(
            folder,
            filename
        )

        image = load_img(
            image_path,
            target_size=IMAGE_SIZE
        )

        image_array = img_to_array(image)

        image_array = np.expand_dims(
            image_array,
            axis=0
        )

        prediction = model.predict(
            image_array,
            verbose=0
        )[0]

        predicted_index = int(
            np.argmax(prediction)
        )

        y_true.append(
            expected_index
        )

        y_pred.append(
            predicted_index
        )

# ============================================================
# FILTER TO FOUR TOMATO CLASSES
# ============================================================

tomato_indices = [
    class_to_index[
        MODEL_CLASSES[name]
    ]
    for name in REAL_CLASSES
]

# ============================================================
# CONFUSION MATRIX
# ============================================================

print("\n==============================")
print("CONFUSION MATRIX")
print("==============================")

cm = confusion_matrix(
    y_true,
    y_pred,
    labels=tomato_indices
)

print("\nRows = Actual")
print("Columns = Predicted\n")

print(
    "                    ",
    end=""
)

for name in REAL_CLASSES:
    print(
        f"{name[:12]:>14}",
        end=""
    )

print()

for i, name in enumerate(REAL_CLASSES):

    print(
        f"{name[:18]:18}",
        end=""
    )

    for j in range(len(REAL_CLASSES)):

        print(
            f"{cm[i][j]:>14}",
            end=""
        )

    print()

# ============================================================
# CLASSIFICATION REPORT
# ============================================================

print("\n==============================")
print("CLASSIFICATION REPORT")
print("==============================")

report = classification_report(
    y_true,
    y_pred,
    labels=tomato_indices,
    target_names=REAL_CLASSES,
    zero_division=0
)

print(report)

# ============================================================
# TOP WRONG PREDICTIONS
# ============================================================

print("==============================")
print("MOST COMMON WRONG PREDICTIONS")
print("==============================")

for i, actual_name in enumerate(REAL_CLASSES):

    actual_index = tomato_indices[i]

    wrong_predictions = []

    for j, predicted_name in enumerate(REAL_CLASSES):

        if i != j:

            predicted_index = tomato_indices[j]

            count = cm[i][j]

            if count > 0:

                wrong_predictions.append(
                    (count, predicted_name)
                )

    wrong_predictions.sort(
        reverse=True
    )

    print(
        f"\n{actual_name}:"
    )

    if not wrong_predictions:

        print("  No wrong predictions.")

    else:

        for count, predicted_name in wrong_predictions:

            print(
                f"  {count} -> {predicted_name}"
            )

# ============================================================
# COMPLETE
# ============================================================

print("\n==============================")
print("ANALYSIS COMPLETE")
print("==============================")