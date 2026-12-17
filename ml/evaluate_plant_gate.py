"""
Evaluate Plant-vs-Non-Plant Gate Classifier (Segmented FPR & Crop Recall)
=========================================================================
Measures:
  1. Genuine crop/leaf images (val/plant): Recall & Accuracy
  2. (a) Creatures / animals / people (val_negatives/creatures): False-Positive Rate
  3. (b) Non-plant subjects with background greenery (val_negatives/greenery_background): False-Positive Rate
  4. (c) General / easy non-plants (val_negatives/easy_negatives): False-Positive Rate
  5. Threshold sweep (0.50, 0.60, 0.65, 0.70, 0.80) + Precision, Recall, F1, ROC-AUC
"""

from pathlib import Path
import numpy as np
import tensorflow as tf
from PIL import Image
from sklearn.metrics import precision_recall_fscore_support, roc_auc_score, accuracy_score

DATA_DIR = Path("ml/dataset/plant_gate")
MODEL_PATH = Path("ml/models/plant_gate_model.keras")
REPORT_PATH = Path("ml/models/plant_gate_eval_report.txt")
IMAGE_SIZE = (128, 128)


def predict_folder(model, folder: Path) -> np.ndarray:
    files = sorted([p for p in folder.glob("*") if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg", ".png"}])
    if not files:
        return np.array([], dtype=np.float32)
    imgs = []
    for p in files:
        with Image.open(p) as im:
            arr = np.array(im.convert("RGB").resize(IMAGE_SIZE, Image.Resampling.BILINEAR), dtype=np.float32)
            imgs.append(arr)
    batch = np.stack(imgs, axis=0)
    probs = model.predict(batch, batch_size=64, verbose=0).reshape(-1)
    return probs


def main():
    if not MODEL_PATH.exists():
        raise FileNotFoundError(f"Model not found at {MODEL_PATH}. Run ml/train_plant_gate.py first.")

    model = tf.keras.models.load_model(MODEL_PATH)

    p_plant = predict_folder(model, DATA_DIR / "val" / "plant")
    p_creat = predict_folder(model, DATA_DIR / "val_negatives" / "creatures")
    p_green = predict_folder(model, DATA_DIR / "val_negatives" / "greenery_background")
    p_easy = predict_folder(model, DATA_DIR / "val_negatives" / "easy_negatives")

    y_true = np.concatenate([
        np.ones(len(p_plant)),
        np.zeros(len(p_creat) + len(p_green) + len(p_easy)),
    ])
    y_prob = np.concatenate([p_plant, p_creat, p_green, p_easy])
    auc = roc_auc_score(y_true, y_prob)

    lines = [
        "=== CROPGUARD PLANT GATE EVALUATION REPORT ===",
        f"Counts -> Plant: {len(p_plant)}, Creatures: {len(p_creat)}, Greenery-BG: {len(p_green)}, Easy-Neg: {len(p_easy)}",
        f"Overall ROC-AUC: {auc:.4f}",
        "",
        "Threshold Sweep (predict Plant if prob >= T):",
        "Thresh | Crop Recall | Overall Acc | Precision |   F1   | FPR(Creatures) | FPR(Greenery-BG) | FPR(Easy-Neg)",
        "-" * 105,
    ]

    for thr in [0.50, 0.60, 0.65, 0.70, 0.80]:
        y_pred = (y_prob >= thr).astype(int)
        acc = accuracy_score(y_true, y_pred) * 100.0
        prec, rec, f1, _ = precision_recall_fscore_support(y_true, y_pred, average="binary", zero_division=0)
        fpr_c = float(np.mean(p_creat >= thr) * 100.0) if len(p_creat) else 0.0
        fpr_g = float(np.mean(p_green >= thr) * 100.0) if len(p_green) else 0.0
        fpr_e = float(np.mean(p_easy >= thr) * 100.0) if len(p_easy) else 0.0
        lines.append(
            f" {thr:4.2f}  |   {rec*100:6.2f}%   |   {acc:6.2f}%   |  {prec*100:6.2f}%  | {f1*100:5.2f}% |     {fpr_c:6.2f}%    |      {fpr_g:6.2f}%     |    {fpr_e:6.2f}%"
        )

    report_text = "\n".join(lines)
    print("\n" + report_text)
    REPORT_PATH.write_text(report_text, encoding="utf-8")
    print(f"\nReport saved to {REPORT_PATH}")


if __name__ == "__main__":
    main()
