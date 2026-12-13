import os
import random
import shutil

# ============================================================
# SETTINGS
# ============================================================

SOURCE_DIR = "ml/dataset/v3_source/Tomato Dataset/Dataset (raw)"

OUTPUT_DIR = "ml/dataset/real_world_v3"

SEED = 42

TRAIN_RATIO = 0.70
VAL_RATIO = 0.15
TEST_RATIO = 0.15

# ============================================================
# CLASS MAPPING
# ============================================================

CLASS_MAPPING = {
    "Tomato_Healthy_leaf": "healthy",
    "Tomato_Early_blight_leaf": "early_blight",
    "Tomato_leaf_late_blight": "late_blight",
    "Tomato_Septoria_leaf_spot": "septoria_leaf_spot"
}

# ============================================================
# RANDOM SEED
# ============================================================

random.seed(SEED)

# ============================================================
# CREATE OUTPUT DIRECTORIES
# ============================================================

for split in ["train", "val", "test"]:

    for class_name in CLASS_MAPPING.values():

        folder = os.path.join(
            OUTPUT_DIR,
            split,
            class_name
        )

        os.makedirs(folder, exist_ok=True)

# ============================================================
# PROCESS EACH CLASS
# ============================================================

print("\n==============================")
print("CropGuard V3 Dataset Preparation")
print("==============================")

for source_class, output_class in CLASS_MAPPING.items():

    source_folder = os.path.join(
        SOURCE_DIR,
        source_class
    )

    print("\nProcessing:", source_class)

    if not os.path.exists(source_folder):

        print("ERROR: Source folder not found!")
        continue

    # --------------------------------------------------------
    # Get image files
    # --------------------------------------------------------

    images = []

    for filename in os.listdir(source_folder):

        if filename.lower().endswith(
            (".jpg", ".jpeg", ".png", ".bmp")
        ):
            images.append(filename)

    # --------------------------------------------------------
    # Shuffle
    # --------------------------------------------------------

    random.shuffle(images)

    total = len(images)

    train_end = int(total * TRAIN_RATIO)

    val_end = train_end + int(total * VAL_RATIO)

    train_images = images[:train_end]

    val_images = images[train_end:val_end]

    test_images = images[val_end:]

    # --------------------------------------------------------
    # Copy function
    # --------------------------------------------------------

    def copy_images(image_list, split):

        destination = os.path.join(
            OUTPUT_DIR,
            split,
            output_class
        )

        for filename in image_list:

            source = os.path.join(
                source_folder,
                filename
            )

            target = os.path.join(
                destination,
                filename
            )

            shutil.copy2(source, target)

    # --------------------------------------------------------
    # Copy datasets
    # --------------------------------------------------------

    copy_images(train_images, "train")
    copy_images(val_images, "val")
    copy_images(test_images, "test")

    # --------------------------------------------------------
    # Print results
    # --------------------------------------------------------

    print("Total :", total)
    print("Train :", len(train_images))
    print("Val   :", len(val_images))
    print("Test  :", len(test_images))

# ============================================================
# COMPLETE
# ============================================================

print("\n==============================")
print("V3 DATASET PREPARATION COMPLETE")
print("==============================")

print("\nDataset created at:")

print(OUTPUT_DIR)

print("\nOriginal dataset was NOT modified.")
print("V1 and V2 datasets were NOT modified.")