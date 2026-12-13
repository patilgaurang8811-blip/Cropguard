import os
import shutil

PLANTVILLAGE = r"ml\dataset\plantvillage\raw\color"
OUTPUT = r"ml\dataset\combined"

# PlantVillage folder name -> our standard crop name
CROP_MAP = {
    "Tomato": "Tomato",
    "Potato": "Potato",
    "Corn_(maize)": "Maize",
    "Pepper,_bell": "Pepper",
    "Soybean": "Soybean",
    "Strawberry": "Strawberry",
    "Squash": "Squash",
}

os.makedirs(OUTPUT, exist_ok=True)

for folder in os.listdir(PLANTVILLAGE):
    source_folder = os.path.join(PLANTVILLAGE, folder)

    if not os.path.isdir(source_folder):
        continue

    crop_prefix = folder.split("___")[0]

    if crop_prefix not in CROP_MAP:
        continue

    crop_name = CROP_MAP[crop_prefix]
    destination = os.path.join(OUTPUT, crop_name)

    os.makedirs(destination, exist_ok=True)

    for filename in os.listdir(source_folder):
        if filename.lower().endswith((".jpg", ".jpeg", ".png")):
            source = os.path.join(source_folder, filename)

            # Prefix prevents filename collisions between folders
            new_name = folder.replace("___", "_") + "_" + filename
            target = os.path.join(destination, new_name)

            shutil.copy2(source, target)

    print(f"Processed: {folder} -> {crop_name}")

print("\nDataset preparation complete.")
print(f"Output: {OUTPUT}")