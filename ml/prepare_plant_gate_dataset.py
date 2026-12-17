"""
Prepare Plant-vs-Non-Plant Gate Dataset with Hard Negatives
===========================================================
Builds `ml/dataset/plant_gate/` with:
  - train/plant, train/non_plant
  - val/plant (genuine crop/leaf images from PlantVillage + Real-World Tomato)
  - val_negatives/creatures (animals, insects, birds, pets, people)
  - val_negatives/greenery_background (non-plant foreground over green foliage/grass)
  - val_negatives/easy_negatives (indoor/urban objects, vehicles, furniture)

Supports optional user-supplied photos in:
  ml/dataset/hard_negatives/{creatures,greenery_background,easy_negatives}/
and bootstraps real CIFAR-100 images + composited greenery-background hard negatives
automatically so training & segmented evaluation work out of the box.
"""

import os
import glob
import random
import shutil
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
import tensorflow as tf

SEED = 42
random.seed(SEED)
np.random.seed(SEED)

ROOT = Path("ml/dataset")
OUT = ROOT / "plant_gate"
USER_HARD_NEG = ROOT / "hard_negatives"

IMG_SIZE = (128, 128)
MAX_POS_TRAIN = 3600
MAX_POS_VAL = 900

# CIFAR-100 fine class indices:
# Creatures (insects, birds, mammals, reptiles, people)
CREATURE_LABELS = {
    2, 4, 6, 7, 11, 14, 15, 18, 19, 21, 24, 26, 27, 29, 31, 32,
    34, 35, 36, 38, 42, 43, 44, 45, 46, 50, 55, 63, 64, 65, 66,
    72, 74, 75, 77, 78, 79, 80, 88, 91, 93, 97, 98, 99
}
# Easy/general non-plant objects & urban/indoor scenes (exclude forest/tree/palm/willow/etc.)
EASY_NEG_LABELS = {
    5, 8, 9, 10, 12, 13, 16, 17, 20, 22, 25, 28, 37, 39, 40, 41,
    48, 58, 61, 69, 76, 81, 84, 85, 86, 87, 89, 90, 94
}


def save_pil(img: Image.Image, path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").resize(IMG_SIZE, Image.Resampling.BILINEAR).save(path, "JPEG", quality=92)


def make_greenery_bg_composite(fg_arr: np.ndarray, bg_img: Image.Image) -> Image.Image:
    """
    Composite a non-plant subject (person/animal/object) in the center over a
    real leaf/greenery background so the model must inspect the central subject
    rather than green background pixels.
    """
    bg = bg_img.convert("RGB").resize(IMG_SIZE, Image.Resampling.BILINEAR)
    bg_arr = np.array(bg, dtype=np.uint8)

    fg = Image.fromarray(fg_arr).convert("RGB")
    scale = random.uniform(0.54, 0.76)
    fw = max(48, int(IMG_SIZE[0] * scale))
    fh = max(48, int(IMG_SIZE[1] * scale))
    fg_resized = fg.resize((fw, fh), Image.Resampling.BICUBIC)

    # Soft elliptical alpha mask to blend subject naturally onto greenery
    yy, xx = np.mgrid[0:fh, 0:fw]
    cy, cx = fh / 2.0, fw / 2.0
    dist = ((xx - cx) / (fw * 0.48)) ** 2 + ((yy - cy) / (fh * 0.48)) ** 2
    alpha = np.clip(1.0 - np.maximum(0.0, dist - 0.55) / 0.45, 0.0, 1.0)
    alpha_img = Image.fromarray((alpha * 255).astype(np.uint8), mode="L").filter(
        ImageFilter.GaussianBlur(radius=2.0)
    )

    x0 = (IMG_SIZE[0] - fw) // 2 + random.randint(-8, 8)
    y0 = (IMG_SIZE[1] - fh) // 2 + random.randint(-8, 8)
    x0 = max(0, min(IMG_SIZE[0] - fw, x0))
    y0 = max(0, min(IMG_SIZE[1] - fh, y0))

    canvas = Image.fromarray(bg_arr)
    canvas.paste(fg_resized, (x0, y0), alpha_img)
    return canvas


def collect_plant_positives():
    """Collect balanced genuine crop/leaf images from v2_split + v5_real_world."""
    train_imgs, val_imgs = [], []
    for base in [ROOT / "v2_split", ROOT / "v5_real_world"]:
        tr_dir = base / "train"
        va_dir = base / "val"
        if tr_dir.exists():
            for p in tr_dir.rglob("*"):
                if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg", ".png"}:
                    train_imgs.append(p)
        if va_dir.exists():
            for p in va_dir.rglob("*"):
                if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg", ".png"}:
                    val_imgs.append(p)

    random.shuffle(train_imgs)
    random.shuffle(val_imgs)
    return train_imgs[:MAX_POS_TRAIN], val_imgs[:MAX_POS_VAL]


def copy_user_hard_negatives(bucket: str, split_ratio=0.8):
    src = USER_HARD_NEG / bucket
    if not src.exists():
        return 0, 0
    files = [p for p in src.rglob("*") if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}]
    random.shuffle(files)
    cut = int(len(files) * split_ratio)
    tr_n, va_n = 0, 0
    for i, p in enumerate(files[:cut]):
        try:
            save_pil(Image.open(p), OUT / "train" / "non_plant" / f"user_{bucket}_{i}.jpg")
            tr_n += 1
        except Exception:
            pass
    for i, p in enumerate(files[cut:]):
        try:
            save_pil(Image.open(p), OUT / "val_negatives" / bucket / f"user_{bucket}_{i}.jpg")
            va_n += 1
        except Exception:
            pass
    return tr_n, va_n


def main():
    if OUT.exists():
        shutil.rmtree(OUT)

    pos_train, pos_val = collect_plant_positives()
    print(f"Collected genuine plant positives: train={len(pos_train)}, val={len(pos_val)}")

    for i, p in enumerate(pos_train):
        save_pil(Image.open(p), OUT / "train" / "plant" / f"pos_{i}.jpg")
    for i, p in enumerate(pos_val):
        save_pil(Image.open(p), OUT / "val" / "plant" / f"pos_{i}.jpg")

    # Load CIFAR-100 (real photos of creatures, people, objects)
    (x_tr, y_tr), (x_te, y_te) = tf.keras.datasets.cifar100.load_data(label_mode="fine")
    y_tr = y_tr.flatten()
    y_te = y_te.flatten()

    tr_creatures = [x_tr[i] for i in range(len(x_tr)) if int(y_tr[i]) in CREATURE_LABELS]
    te_creatures = [x_te[i] for i in range(len(x_te)) if int(y_te[i]) in CREATURE_LABELS]
    tr_easy = [x_tr[i] for i in range(len(x_tr)) if int(y_tr[i]) in EASY_NEG_LABELS]
    te_easy = [x_te[i] for i in range(len(x_te)) if int(y_te[i]) in EASY_NEG_LABELS]

    random.shuffle(tr_creatures)
    random.shuffle(te_creatures)
    random.shuffle(tr_easy)
    random.shuffle(te_easy)

    # 1. Creatures (train=1400, val=350)
    for i, arr in enumerate(tr_creatures[:1400]):
        save_pil(Image.fromarray(arr), OUT / "train" / "non_plant" / f"creature_{i}.jpg")
    for i, arr in enumerate(te_creatures[:350]):
        save_pil(Image.fromarray(arr), OUT / "val_negatives" / "creatures" / f"creature_{i}.jpg")

    # 2. Hard negatives: Non-plant subject with incidental greenery background (train=1200, val=300)
    fg_tr_pool = tr_creatures[1400:2200] + tr_easy[:400]
    fg_te_pool = te_creatures[350:550] + te_easy[:100]
    for i, fg_arr in enumerate(fg_tr_pool):
        bg_img = Image.open(random.choice(pos_train))
        comp = make_greenery_bg_composite(fg_arr, bg_img)
        save_pil(comp, OUT / "train" / "non_plant" / f"greenery_bg_{i}.jpg")
    for i, fg_arr in enumerate(fg_te_pool):
        bg_img = Image.open(random.choice(pos_val))
        comp = make_greenery_bg_composite(fg_arr, bg_img)
        save_pil(comp, OUT / "val_negatives" / "greenery_background" / f"greenery_bg_{i}.jpg")

    # 3. Easy / general non-plants (train=1000, val=250)
    for i, arr in enumerate(tr_easy[400:1400]):
        save_pil(Image.fromarray(arr), OUT / "train" / "non_plant" / f"easy_{i}.jpg")
    for i, arr in enumerate(te_easy[100:350]):
        save_pil(Image.fromarray(arr), OUT / "val_negatives" / "easy_negatives" / f"easy_{i}.jpg")

    # 4. Also merge any user-supplied hard negative folders
    for bucket in ["creatures", "greenery_background", "easy_negatives"]:
        utr, uva = copy_user_hard_negatives(bucket)
        if utr or uva:
            print(f"Added user hard negatives ({bucket}): train={utr}, val={uva}")

    print("\n=== PLANT GATE DATASET SUMMARY ===")
    print("train/plant:", len(list((OUT / "train" / "plant").glob("*.jpg"))))
    print("train/non_plant:", len(list((OUT / "train" / "non_plant").glob("*.jpg"))))
    print("val/plant:", len(list((OUT / "val" / "plant").glob("*.jpg"))))
    for b in ["creatures", "greenery_background", "easy_negatives"]:
        print(f"val_negatives/{b}:", len(list((OUT / "val_negatives" / b).glob("*.jpg"))))


if __name__ == "__main__":
    main()
