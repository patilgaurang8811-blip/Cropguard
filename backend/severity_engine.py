"""
CropGuard Foliar Severity & Economic Threshold Level (ETL) Engine
==================================================================
Agronomic computer vision engine that segments foliar leaf lamina,
computes necrotic lesion and chlorotic halo areas, calculates the
Percent Disease Index (PDI), maps to the ICAR 5-Grade Phytopathological Scale,
and derives action thresholds (Sub-ETL vs ETL Breached).

Mathematical Model:
1. Excess Green Index (ExG):
   ExG = 2*g - r - b, where r, g, b are normalized chromaticities
2. Percent Disease Index (PDI):
   PDI = ( Area(Lesions) / Area(Leaf Lamina) ) * 100
3. ICAR 5-Grade Foliar Scale (Standard Indian Council of Agricultural Research):
   - Grade 0: 0% (Immune / Completely Healthy)
   - Grade 1: 1% - 5% (Trace / Very Mild Infection)
   - Grade 2: 6% - 15% (Mild Infection)
   - Grade 3: 16% - 25% (Moderate Infection)
   - Grade 4: 26% - 50% (Severe Infection)
   - Grade 5: > 50% (Very Severe / Destructive)
4. Economic Threshold Level (ETL):
   Determines whether the marginal economic benefit of curative chemical
   application outweighs total application cost, or if biocontrol is indicated.
"""

import io
import base64
import numpy as np
from PIL import Image
import scipy.ndimage as ndi


# Agronomic ETL Thresholds (in PDI %) by Crop / Pathogen Group
CROP_ETL_THRESHOLDS = {
    "Soybean": 5.0,     # Rust / Anthracnose threshold
    "Tomato": 10.0,    # Early / Late Blight threshold
    "Rice": 5.0,       # Blast / Sheath Blight threshold
    "Wheat": 5.0,      # Yellow / Brown Rust threshold
    "Corn (Maize)": 8.0,
    "Corn": 8.0,       # Northern Leaf Blight / Gray Leaf Spot
    "Cotton": 8.0,     # Bacterial Blight / Alternaria
    "Potato": 7.0,     # Late Blight / Early Blight
    "Pepper, bell": 10.0,
    "Pepper": 10.0,
    "Grape": 6.0,      # Black Rot / Esca
    "Apple": 6.0,      # Apple Scab / Black Rot
    "Default": 10.0
}


def _rgb_to_hsv_numpy(rgb: np.ndarray) -> np.ndarray:
    """
    Pure NumPy implementation of RGB to HSV conversion.
    Input: RGB float [0, 1], shape (H, W, 3)
    Output: HSV float [0, 1], shape (H, W, 3)
    """
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    maxc = np.maximum(np.maximum(r, g), b)
    minc = np.minimum(np.minimum(r, g), b)
    v = maxc
    deltac = maxc - minc

    s = np.zeros_like(v)
    mask = maxc > 1e-6
    s[mask] = deltac[mask] / maxc[mask]

    h = np.zeros_like(v)
    # R is max
    rc = np.zeros_like(v)
    gc = np.zeros_like(v)
    bc = np.zeros_like(v)
    nonzero = deltac > 1e-6

    rc[nonzero] = (maxc[nonzero] - r[nonzero]) / deltac[nonzero]
    gc[nonzero] = (maxc[nonzero] - g[nonzero]) / deltac[nonzero]
    bc[nonzero] = (maxc[nonzero] - b[nonzero]) / deltac[nonzero]

    h_r = (bc - gc) / 6.0
    h_g = (2.0 + rc - bc) / 6.0
    h_b = (4.0 + gc - rc) / 6.0

    mask_r = (r == maxc) & nonzero
    mask_g = (g == maxc) & ~mask_r & nonzero
    mask_b = (b == maxc) & ~mask_r & ~mask_g & nonzero

    h[mask_r] = h_r[mask_r]
    h[mask_g] = h_g[mask_g]
    h[mask_b] = h_b[mask_b]
    h = h % 1.0

    return np.stack([h, s, v], axis=-1)


def segment_leaf_and_lesions(pil_img: Image.Image, is_healthy: bool = False):
    """
    Segments the leaf lamina and foliar lesions from a leaf image.
    Returns:
        leaf_mask: boolean 2D array
        lesion_mask: boolean 2D array
        pdi_pct: float percentage
    """
    orig_w, orig_h = pil_img.size
    # Work on a standard analysis resolution (up to 512 for fast processing)
    scale = min(1.0, 512.0 / max(orig_w, orig_h))
    proc_w = int(orig_w * scale)
    proc_h = int(orig_h * scale)
    img_res = pil_img.resize((proc_w, proc_h), Image.Resampling.BILINEAR)

    rgb = np.array(img_res.convert("RGB"), dtype=np.float32) / 255.0
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    total_rgb = r + g + b + 1e-6
    norm_r, norm_g, norm_b = r / total_rgb, g / total_rgb, b / total_rgb

    # Excess Green Index (ExG)
    exg = 2.0 * norm_g - norm_r - norm_b

    # HSV color analysis
    hsv = _rgb_to_hsv_numpy(rgb)
    hue = hsv[..., 0]        # [0, 1] (0 to 360 deg)
    sat = hsv[..., 1]
    val = hsv[..., 2]

    # Leaf Lamina Segmentation:
    # Captures green, yellow-green, and necrotic brown foliage while rejecting neutral background
    is_not_neutral_bg = (sat > 0.12) & (val > 0.08) & (val < 0.96)
    is_greenish = (hue >= 0.14) & (hue <= 0.48) & (sat > 0.10)
    is_foliar_exg = exg > -0.05

    leaf_candidate = is_not_neutral_bg & (is_greenish | (is_foliar_exg & (val > 0.10)))

    # Apply morphological cleaning to fill small holes inside leaf
    leaf_mask = ndi.binary_fill_holes(leaf_candidate)
    leaf_mask = ndi.binary_opening(leaf_mask, structure=np.ones((3, 3)))

    total_leaf_pixels = int(np.sum(leaf_mask))
    if total_leaf_pixels < 200:
        # Fallback if background segmentation failed: assume central region is leaf
        leaf_mask = np.ones((proc_h, proc_w), dtype=bool)
        total_leaf_pixels = proc_h * proc_w

    if is_healthy:
        # If classifier declared sample healthy with high confidence
        lesion_mask = np.zeros_like(leaf_mask)
        pdi = 0.0
    else:
        # Diseased Foliar Lesion Segmentation within Leaf Lamina:
        # 1. Necrotic spots / dark lesions: low value or high red/brown chromaticity
        is_necrotic = leaf_mask & (val < 0.32) & (exg < 0.02)

        # 2. Chlorotic halos / blight margins: yellowish / brownish (hue < 0.15 or hue > 0.88), low ExG
        is_chlorotic = leaf_mask & (hue < 0.15) & (sat > 0.18) & (val > 0.22) & (exg < 0.05)

        # 3. Rust pustules / orange-brown spots: hue in [0.03, 0.12], sat > 0.25
        is_rust = leaf_mask & (hue >= 0.02) & (hue <= 0.12) & (sat > 0.20)

        # 4. Ash/Mildew gray-white patches: low saturation, moderate-high value, negative ExG
        is_mildew = leaf_mask & (sat < 0.15) & (val > 0.45) & (exg < -0.02)

        raw_lesions = is_necrotic | is_chlorotic | is_rust | is_mildew
        # Clean isolated noise pixels with morphological opening
        lesion_mask = ndi.binary_opening(raw_lesions, structure=np.ones((2, 2)))
        lesion_pixels = int(np.sum(lesion_mask))

        pdi = (lesion_pixels / max(1, total_leaf_pixels)) * 100.0
        pdi = min(100.0, max(0.0, pdi))

    return leaf_mask, lesion_mask, round(float(pdi), 1), (proc_w, proc_h)


def generate_severity_assessment(pil_img: Image.Image, crop_name: str, disease_name: str):
    """
    Computes complete quantitative severity profile, ICAR scale grade,
    and agronomic Economic Threshold Level (ETL) recommendation.
    """
    is_healthy = "healthy" in disease_name.lower() or "healthy" in crop_name.lower()

    leaf_mask, lesion_mask, pdi_pct, (proc_w, proc_h) = segment_leaf_and_lesions(pil_img, is_healthy=is_healthy)

    # 1. Map to ICAR 5-Grade Foliar Phytopathological Scale
    if is_healthy or pdi_pct == 0.0:
        icar_grade = 0
        icar_title = "Grade 0: Immune / Completely Healthy"
        icar_description = "Pristine leaf canopy with no visible foliar necrosis or pathogen lesions."
        icar_badge_color = "#10b981"  # Emerald
    elif pdi_pct <= 5.0:
        icar_grade = 1
        icar_title = "Grade 1: Trace / Very Mild (<5%)"
        icar_description = "Localized pinpoint spotting; negligible foliar photosynthetic inhibition."
        icar_badge_color = "#84cc16"  # Lime
    elif pdi_pct <= 15.0:
        icar_grade = 2
        icar_title = "Grade 2: Mild Infection (6-15%)"
        icar_description = "Scattered necrotic lesions; physiological compensation active in surrounding tissue."
        icar_badge_color = "#eab308"  # Yellow
    elif pdi_pct <= 25.0:
        icar_grade = 3
        icar_title = "Grade 3: Moderate Infection (16-25%)"
        icar_description = "Confluent lesions expanding across leaf lamina; photosynthetic capacity compromised."
        icar_badge_color = "#f97316"  # Orange
    elif pdi_pct <= 50.0:
        icar_grade = 4
        icar_title = "Grade 4: Severe Infection (26-50%)"
        icar_description = "Extensive foliar necrosis, chlorotic margin collapse, high spore dispersal threat."
        icar_badge_color = "#ef4444"  # Red
    else:
        icar_grade = 5
        icar_title = "Grade 5: Very Severe / Destructive (>50%)"
        icar_description = "Complete canopy defoliation or desiccation; severe systemic yield loss underway."
        icar_badge_color = "#b91c1c"  # Dark Red

    # 2. Determine Crop-Specific ETL Threshold
    etl_threshold = CROP_ETL_THRESHOLDS.get(crop_name, CROP_ETL_THRESHOLDS["Default"])

    if is_healthy:
        etl_status = "HEALTHY"
        etl_title = "Healthy Foliage — No Treatment Needed"
        etl_action = "Pristine crop canopy. Continue routine scouting and standard cultural irrigation."
        etl_urgency = "LOW"
    elif pdi_pct < etl_threshold:
        etl_status = "SUB_ETL"
        etl_title = f"Sub-ETL Level ({pdi_pct}% < {etl_threshold}% Threshold)"
        etl_action = (
            f"Foliar damage ({pdi_pct}%) is currently below the economic threshold of {etl_threshold}%. "
            "Chemical spray is NOT economically justified at this stage. "
            "Apply prophylactic biocontrol agents (Trichoderma viride or Pseudomonas fluorescens @ 5g/L) "
            "and optimize aeration to arrest spread while protecting beneficial bio-fauna and input costs."
        )
        etl_urgency = "MODERATE"
    else:
        etl_status = "BREACHED"
        etl_title = f"ETL Breached ({pdi_pct}% >= {etl_threshold}% Threshold)"
        etl_action = (
            f"CRITICAL: Foliar damage ({pdi_pct}%) has surpassed the economic threshold ({etl_threshold}%). "
            "Curative chemical intervention is strongly indicated to arrest exponential foliar colonization "
            "and preserve economic harvest yield. Apply recommended systemic fungicide/bactericide "
            "within 24-48 hours. Ensure complete canopy coverage with a hollow-cone nozzle."
        )
        etl_urgency = "CRITICAL"

    # 3. Create Annotated Lesion Contour Overlay
    orig_rgb = np.array(pil_img.resize((proc_w, proc_h), Image.Resampling.BILINEAR).convert("RGB"), dtype=np.uint8)
    overlay = orig_rgb.copy()

    # Highlight lesions in bright amber-red with semi-transparent tint
    lesion_pixels = np.where(lesion_mask)
    if len(lesion_pixels[0]) > 0:
        # Amber-red highlight: [240, 80, 50]
        tint_color = np.array([245, 85, 45], dtype=np.float32)
        blended_lesions = (0.35 * orig_rgb[lesion_pixels].astype(np.float32) + 0.65 * tint_color).astype(np.uint8)
        overlay[lesion_pixels] = blended_lesions

        # Add a glowing contour edge
        dilated = ndi.binary_dilation(lesion_mask, iterations=1)
        boundary = dilated & (~lesion_mask)
        overlay[np.where(boundary)] = [255, 230, 0]  # Bright yellow contour stroke

    # Upsample overlay back to original image size
    overlay_img = Image.fromarray(overlay).resize(pil_img.size, Image.Resampling.BILINEAR)
    buf = io.BytesIO()
    overlay_img.save(buf, format="JPEG", quality=88)
    overlay_b64 = "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode("utf-8")

    return {
        "pdi_percentage": pdi_pct,
        "icar_scale": {
            "grade": icar_grade,
            "title": icar_title,
            "description": icar_description,
            "badge_color": icar_badge_color
        },
        "etl_analysis": {
            "status": etl_status,
            "threshold_pct": etl_threshold,
            "current_pdi_pct": pdi_pct,
            "title": etl_title,
            "action_recommendation": etl_action,
            "urgency": etl_urgency
        },
        "severity_overlay_base64": overlay_b64,
        "metrics": {
            "leaf_lamina_area_px": int(np.sum(leaf_mask)),
            "lesion_area_px": int(np.sum(lesion_mask)),
            "analysis_dimensions": f"{proc_w}x{proc_h}"
        }
    }
