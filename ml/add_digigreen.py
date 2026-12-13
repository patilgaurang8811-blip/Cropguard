import os
import shutil
from datasets import load_from_disk

SOURCE = r"ml\dataset\digigreen"
OUTPUT = r"ml\dataset\combined"

CROP_MAP = {
    "Tomato": "Tomato",
    "Potato": "Potato",
    "Maize": "Maize",
    "Pepper": "Pepper",
    "Capsicum": "Pepper",
    "Soybean": "Soybean",
    "Strawberry": "Strawberry",
    "Squash": "Squash",
}

ds = load_from_disk(SOURCE)

added = 0
skipped = 0

for i, row in enumerate(ds):
    crop = row["crop"]

    if crop not in CROP_MAP:
        skipped += 1
        continue

    standard_crop = CROP_MAP[crop]

    image_path = os.path.join(SOURCE, row["image_file"])

    if not os.path.exists(image_path):
        print(f"Missing image: {image_path}")
        continue

    destination_folder = os.path.join(OUTPUT, standard_crop)
    os.makedirs(destination_folder, exist_ok=True)

    filename = f"digigreen_{i}_{os.path.basename(image_path)}"
    destination = os.path.join(destination_folder, filename)

    shutil.copy2(image_path, destination)
    added += 1

print()
print("Digital Green integration complete.")
print(f"Images added: {added}")
print(f"Images skipped: {skipped}")
print(f"Output: {OUTPUT}")