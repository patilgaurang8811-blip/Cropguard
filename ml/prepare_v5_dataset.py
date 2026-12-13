import os
import random
import shutil
from pathlib import Path

# ============================================================
# SETTINGS
# ============================================================

SOURCE_DIR = Path(
    "ml/dataset/v3_source/Tomato Dataset/Dataset (raw)"
)

OUTPUT_DIR = Path(
    "ml/dataset/v5_real_world"
)

TRAIN_RATIO = 0.80
SEED = 42

# ============================================================
# CLASS MAPPING
# ============================================================

CLASS_MAPPING = {
    "Tomato_Early_blight_leaf":
        "Tomato___Early_blight",

    "Tomato_Healthy_leaf":
        "Tomato___healthy",

    "Tomato_leaf_late_blight":
        "Tomato___Late_blight",

    "Tomato_leaf_yellow_curl_virus":
        "Tomato___Tomato_Yellow_Leaf_Curl_Virus",

    "Tomato_mold_leaf":
        "Tomato___Leaf_Mold",

    "Tomato_Septoria_leaf_spot":
        "Tomato___Septoria_leaf_spot"
}

# ============================================================
# CREATE OUTPUT FOLDERS
# ============================================================

for class_name in CLASS_MAPPING.values():

    (OUTPUT_DIR / "train" / class_name).mkdir(
        parents=True,
        exist_ok=True
    )

    (OUTPUT_DIR / "val" / class_name).mkdir(
        parents=True,
        exist_ok=True
    )

# ============================================================
# RANDOM SEED
# ============================================================

random.seed(SEED)

# ============================================================
# BUILD DATASET
# ============================================================

total_train = 0
total_val = 0

print("\n========================================")
print("CropGuard V5 Dataset Preparation")
print("========================================")

for source_class, model_class in CLASS_MAPPING.items():

    source_folder = SOURCE_DIR / source_class

    images = [
        p for p in source_folder.iterdir()
        if p.suffix.lower() in
        [".jpg", ".jpeg", ".png", ".bmp"]
    ]

    random.shuffle(images)

    split_index = int(
        len(images) * TRAIN_RATIO
    )

    train_images = images[:split_index]
    val_images = images[split_index:]

    # -------------------------
    # TRAIN
    # -------------------------

    for index, image in enumerate(train_images):

        destination = (
            OUTPUT_DIR /
            "train" /
            model_class /
            f"realworld_{index:04d}{image.suffix.lower()}"
        )

        shutil.copy2(
            image,
            destination
        )

    # -------------------------
    # VALIDATION
    # -------------------------

    for index, image in enumerate(val_images):

        destination = (
            OUTPUT_DIR /
            "val" /
            model_class /
            f"realworld_{index:04d}{image.suffix.lower()}"
        )

        shutil.copy2(
            image,
            destination
        )

    total_train += len(train_images)
    total_val += len(val_images)

    print(
        f"\n{source_class}"
    )

    print(
        f"  Train: {len(train_images)}"
    )

    print(
        f"  Val:   {len(val_images)}"
    )

# ============================================================
# FINAL SUMMARY
# ============================================================

print("\n========================================")
print("V5 DATASET READY")
print("========================================")

print(
    f"\nTraining images:   {total_train}"
)

print(
    f"Validation images: {total_val}"
)

print(
    f"Total images:      {total_train + total_val}"
)

print("\nOutput:")
print(OUTPUT_DIR)

print("\n========================================")
print("IMPORTANT")
print("========================================")

print(
    "\nOriginal dataset was NOT modified."
)

print(
    "Existing V1/V2/V3/V4 models were NOT modified."
)

print(
    "\nV5 dataset preparation complete."
)