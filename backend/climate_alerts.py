"""
CropGuard Proactive Geo-Climatic Shift & Crop Protection Engine
================================================================
Monitors 48-hour hourly & 3-day weather forecasts from Open-Meteo for a
farmer's live GPS coordinates, detects sudden climatic anomalies
(humidity surges, heavy rain, heatwaves, cold snaps, high winds),
computes the Optimal Spray Window, and generates crop-specific
protective actions + notification payloads.
"""

import json
import urllib.request
from datetime import datetime


# ============================================================
# CROP-SPECIFIC PROTECTIVE ACTION RULES
# ============================================================

CROP_DISEASE_PROFILES = {
    "Tomato": {
        "humid_rain": {
            "threat": "Late Blight & Early Blight (Phytophthora / Alternaria)",
            "actions": [
                "Clear field drainage channels immediately to prevent waterlogging.",
                "Apply prophylactic Copper Oxychloride 50% WP (2.5 g/L) or Trichoderma viride (5 g/L) BEFORE rain begins.",
                "Avoid overhead irrigation and prune lower touching leaves for airflow."
            ]
        },
        "hot_dry": {
            "threat": "Whitefly Vector (Leaf Curl Virus) & Red Spider Mites",
            "actions": [
                "Schedule drip irrigation during early morning or late evening to cool the root zone.",
                "Install 15-20 yellow sticky traps per acre to capture whitefly vectors.",
                "Spray Neem Seed Kernel Extract (NSKE 5%) or Wettable Sulphur (2 g/L) in cool hours."
            ]
        },
        "cold_dew": {
            "threat": "Late Blight & Powdery Mildew",
            "actions": [
                "Inspect undersides of lower leaves for water-soaked lesions or white powdery patches.",
                "Avoid late-evening watering to reduce overnight leaf wetness.",
                "Keep preventive bio-fungicide ready if morning dew persists."
            ]
        }
    },
    "Potato": {
        "humid_rain": {
            "threat": "Late Blight Outbreak (Phytophthora infestans)",
            "actions": [
                "Ensure ridge-and-furrow drainage is clear so tubers do not sit in standing water.",
                "Spray preventive Mancozeb 75% WP (2.5 g/L) or Cymoxanil + Mancozeb before rain onset.",
                "Monitor shaded lower canopy every 24 hours."
            ]
        },
        "hot_dry": {
            "threat": "Aphids & Early Blight Heat Stress",
            "actions": [
                "Maintain uniform soil moisture via light, frequent irrigation.",
                "Mulch ridges with straw to keep soil temperature below 28°C.",
                "Spray Neem oil (3 ml/L) if sucking pests appear."
            ]
        },
        "cold_dew": {
            "threat": "Severe Late Blight & Frost Injury",
            "actions": [
                "Apply light evening irrigation if night temperature drops below 6°C to protect foliage.",
                "Scout for dark water-soaked blight margins on young leaves.",
                "Use preventive contact fungicide during dry midday hours."
            ]
        }
    },
    "Rice": {
        "humid_rain": {
            "threat": "Rice Blast & Bacterial Leaf Blight",
            "actions": [
                "Drain excess standing water temporarily if bacterial ooze is observed.",
                "Hold Urea/Nitrogen top-dressing until heavy rain and high humidity pass.",
                "Apply Tricyclazole 75% WP (0.6 g/L) or Pseudomonas fluorescens (10 g/L) in a dry window."
            ]
        },
        "hot_dry": {
            "threat": "Brown Spot & Stem Borer Stress",
            "actions": [
                "Maintain 2-5 cm shallow water level in paddy bunds to prevent moisture stress.",
                "Install pheromone traps (5/acre) for stem borer monitoring.",
                "Apply foliar Potassium Silicate or balanced micronutrients if leaf tips scorch."
            ]
        },
        "cold_dew": {
            "threat": "Neck Blast & Sheath Blight",
            "actions": [
                "Inspect panicle neck and lower sheaths for spindle-shaped lesions.",
                "Avoid excess nitrogen; supplement with Potash for stalk strength.",
                "Spray preventive carbendazim/tricyclazole only during calm dry hours."
            ]
        }
    },
    "Cotton": {
        "humid_rain": {
            "threat": "Bacterial Blight & Boll Rot",
            "actions": [
                "Open inter-row drainage furrows to prevent root asphyxiation and boll rot.",
                "Spray Copper Oxychloride (2.5 g/L) + Streptocycline (0.1 g/L) after rain clears.",
                "Remove and destroy fallen infected squares/bolls."
            ]
        },
        "hot_dry": {
            "threat": "Whitefly, Thrips & Bollworm Surge",
            "actions": [
                "Provide protective irrigation if soil cracking begins.",
                "Erect yellow sticky traps and spray Neem oil (5 ml/L) early morning.",
                "Monitor leaf undersides for aphids and whitefly nymphs."
            ]
        },
        "cold_dew": {
            "threat": "Alternaria Leaf Spot & Grey Mildew",
            "actions": [
                "Check lower leaves for concentric brown spots or frosty grey patches.",
                "Spray Wettable Sulphur (2 g/L) or Propiconazole (1 ml/L) if spread exceeds 5%."
            ]
        }
    },
    "Wheat": {
        "humid_rain": {
            "threat": "Yellow / Brown Rust & Karnal Bunt",
            "actions": [
                "Avoid irrigation right before forecasted rain to prevent lodging.",
                "Scout leaves for yellow-orange powdery rust stripes.",
                "Keep Propiconazole 25% EC (1 ml/L) ready if rust pustules appear."
            ]
        },
        "hot_dry": {
            "threat": "Terminal Heat Stress & Shrivelled Grain",
            "actions": [
                "Give a light sprinkler/surface irrigation during cool evening hours to lower canopy temperature.",
                "Avoid midday irrigation during strong hot winds to prevent lodging."
            ]
        },
        "cold_dew": {
            "threat": "Yellow Rust (Puccinia striiformis)",
            "actions": [
                "Inspect field borders and shaded patches for yellow rust stripes.",
                "Avoid excess nitrogen top-dressing during foggy cold mornings."
            ]
        }
    },
    "Default": {
        "humid_rain": {
            "threat": "Fungal Blight, Leaf Spot & Root Rot Risk",
            "actions": [
                "Ensure field drainage channels are open before rainfall begins.",
                "Do NOT spray systemic pesticides right before rain to avoid chemical wash-off.",
                "Apply prophylactic Trichoderma viride (5 g/L) or Copper Oxychloride (2.5 g/L) in a dry window."
            ]
        },
        "hot_dry": {
            "threat": "Heat Stress, Spider Mites & Sucking Pest Vectors",
            "actions": [
                "Schedule irrigation early morning or late evening to minimize evaporation.",
                "Use organic mulching around roots to conserve soil moisture.",
                "Monitor leaf undersides for mites/whiteflies and spray Neem oil (3-5 ml/L)."
            ]
        },
        "cold_dew": {
            "threat": "Rust, Downy Mildew & Cold Dew Stress",
            "actions": [
                "Avoid evening irrigation so leaves stay dry overnight.",
                "Inspect lower canopy for fungal pustules or chlorotic patches.",
                "Hold excess nitrogen fertilizer until temperatures stabilize."
            ]
        }
    }
}


def _match_crop_profile(crop_name: str):
    c = (crop_name or "").lower()
    if "tomato" in c:
        return CROP_DISEASE_PROFILES["Tomato"]
    if "potato" in c:
        return CROP_DISEASE_PROFILES["Potato"]
    if "rice" in c or "paddy" in c:
        return CROP_DISEASE_PROFILES["Rice"]
    if "cotton" in c:
        return CROP_DISEASE_PROFILES["Cotton"]
    if "wheat" in c:
        return CROP_DISEASE_PROFILES["Wheat"]
    return CROP_DISEASE_PROFILES["Default"]


def _format_hour_label(iso_str: str) -> str:
    try:
        dt = datetime.fromisoformat(iso_str)
        return dt.strftime("%a %I:%M %p")
    except Exception:
        return iso_str


def evaluate_climate_shifts(lat: float, lon: float, crop: str = "Tomato", place_name: str = ""):
    """
    Fetches live + 48h/3-day forecast from Open-Meteo for (lat, lon),
    detects climatic changes, finds the optimal spray window, and returns
    crop-specific protective actions and notification metadata.
    """
    url = (
        f"https://api.open-meteo.com/v1/forecast"
        f"?latitude={lat}&longitude={lon}"
        f"&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m"
        f"&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,wind_speed_10m"
        f"&daily=temperature_2m_max,temperature_2m_min,precipitation_sum"
        f"&timezone=auto&forecast_days=3"
    )
    req = urllib.request.Request(url, headers={"User-Agent": "CropGuardApp/1.0"})
    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    curr = data.get("current", {})
    hourly = data.get("hourly", {})

    curr_temp = float(curr.get("temperature_2m", 26.0))
    curr_rh = float(curr.get("relative_humidity_2m", 60.0))
    curr_wind = float(curr.get("wind_speed_10m", 5.0))
    curr_rain = float(curr.get("precipitation", 0.0))

    times = hourly.get("time", [])[:48]
    temps = hourly.get("temperature_2m", [])[:48]
    rhs = hourly.get("relative_humidity_2m", [])[:48]
    rain_probs = hourly.get("precipitation_probability", [])[:48]
    rains = hourly.get("precipitation", [])[:48]
    winds = hourly.get("wind_speed_10m", [])[:48]

    max_temp_48 = max(temps) if temps else curr_temp
    min_temp_48 = min(temps) if temps else curr_temp
    max_rh_48 = max(rhs) if rhs else curr_rh
    max_rain_prob_48 = max(rain_probs) if rain_probs else 0
    total_rain_48 = sum(rains) if rains else curr_rain
    max_wind_48 = max(winds) if winds else curr_wind

    # 1. Detect Climatic Shifts
    shifts = []
    profile = _match_crop_profile(crop)
    primary_category = None

    rh_delta = round(max_rh_48 - curr_rh, 1)
    if max_rh_48 >= 82.0 and (rh_delta >= 12.0 or curr_rh >= 80.0):
        shifts.append({
            "type": "HUMIDITY_SURGE",
            "title": "Sudden Humidity Surge",
            "detail": f"Relative humidity rising from {round(curr_rh)}% to {round(max_rh_48)}% in the next 48h.",
            "severity": "HIGH" if max_rh_48 >= 88.0 else "MODERATE"
        })
        primary_category = "humid_rain"

    if total_rain_48 >= 5.0 or max_rain_prob_48 >= 65:
        shifts.append({
            "type": "HEAVY_RAIN",
            "title": "Impending Rainfall Alert",
            "detail": f"Forecast shows {round(total_rain_48, 1)} mm rain (up to {round(max_rain_prob_48)}% probability) in 48h.",
            "severity": "HIGH" if total_rain_48 >= 15.0 or max_rain_prob_48 >= 80 else "MODERATE"
        })
        primary_category = "humid_rain"

    temp_rise = round(max_temp_48 - curr_temp, 1)
    if max_temp_48 >= 35.0 or temp_rise >= 6.0:
        shifts.append({
            "type": "HEATWAVE",
            "title": "Heat / Thermal Spike",
            "detail": f"Temperature expected to climb to {round(max_temp_48, 1)}°C (+{max(0, temp_rise)}°C shift).",
            "severity": "HIGH" if max_temp_48 >= 38.0 else "MODERATE"
        })
        if primary_category is None:
            primary_category = "hot_dry"

    temp_drop = round(curr_temp - min_temp_48, 1)
    if min_temp_48 <= 13.0 or (temp_drop >= 8.0 and max_rh_48 >= 75.0):
        shifts.append({
            "type": "COLD_DEW",
            "title": "Cold Drop & Heavy Dew",
            "detail": f"Night temperature dropping to {round(min_temp_48, 1)}°C with {round(max_rh_48)}% peak humidity.",
            "severity": "HIGH" if min_temp_48 <= 8.0 else "MODERATE"
        })
        if primary_category is None:
            primary_category = "cold_dew"

    if max_wind_48 >= 18.0:
        shifts.append({
            "type": "HIGH_WIND",
            "title": "High Wind / Spray Drift Risk",
            "detail": f"Wind gusts up to {round(max_wind_48, 1)} km/h expected — avoid foliar spraying during peak wind.",
            "severity": "MODERATE"
        })

    # 2. Compute Optimal Spray Window (3 consecutive safe daytime hours)
    spray_window = "Next 24h conditions look safe for spraying."
    spray_safe_now = (curr_rain < 0.2 and curr_wind < 15.0)
    for i in range(len(times) - 2):
        # Check daytime hours roughly (06:00 to 18:00)
        try:
            hr = datetime.fromisoformat(times[i]).hour
        except Exception:
            hr = 9
        if 6 <= hr <= 17:
            ok_rain = all((rain_probs[j] if j < len(rain_probs) else 0) < 30 and (rains[j] if j < len(rains) else 0) < 0.2 for j in range(i, i + 3))
            ok_wind = all((winds[j] if j < len(winds) else 0) < 15.0 for j in range(i, i + 3))
            if ok_rain and ok_wind:
                spray_window = f"{_format_hour_label(times[i])} – {_format_hour_label(times[i + 2])}"
                break
    else:
        if total_rain_48 >= 5.0 or max_wind_48 >= 18.0:
            spray_window = "No safe 3-hour dry/calm window in next 48h — delay chemical spray."

    # 3. Determine Urgency & Protective Actions
    has_high = any(s["severity"] == "HIGH" for s in shifts)
    if has_high:
        urgency = "URGENT"
    elif len(shifts) > 0:
        urgency = "WATCH"
    else:
        urgency = "NORMAL"

    if primary_category and primary_category in profile:
        threat = profile[primary_category]["threat"]
        actions = list(profile[primary_category]["actions"])
    elif shifts:
        threat = "Spray Drift & Mechanical Canopy Stress"
        actions = [
            "Reschedule foliar spraying to the recommended calm spray window.",
            "Check stakes/trellising for tall crops before wind gusts arrive."
        ]
    else:
        threat = "No Immediate Climatic Disease Trigger"
        actions = [
            "Weather is stable for your crop. Continue routine field scouting every 3-4 days.",
            "Follow normal drip/root-zone irrigation schedule."
        ]

    if not spray_safe_now and urgency != "NORMAL":
        actions.insert(0, f"Spray Advisory: Hold spray right now. Best window: {spray_window}.")

    loc_label = place_name or f"{lat:.2f}°, {lon:.2f}°"
    if urgency == "URGENT":
        notif_title = f"🚨 Urgent Crop Alert ({crop}) — {loc_label}"
        notif_body = f"{shifts[0]['title']}: {shifts[0]['detail']} Threat: {threat}."
    elif urgency == "WATCH":
        notif_title = f"⚠️ Weather Shift Watch ({crop}) — {loc_label}"
        notif_body = f"{shifts[0]['title']}: {shifts[0]['detail']} Check protective steps."
    else:
        notif_title = f"🟢 Climate Stable ({crop}) — {loc_label}"
        notif_body = f"Current {round(curr_temp)}°C, {round(curr_rh)}% RH. No sudden climatic threats in the next 48h."

    alert_key = f"{crop}|{urgency}|{'-'.join(s['type'] for s in shifts) or 'STABLE'}"

    return {
        "success": True,
        "location": loc_label,
        "coords": {"lat": lat, "lon": lon},
        "crop": crop,
        "urgency": urgency,
        "alert_key": alert_key,
        "notification": {
            "title": notif_title,
            "body": notif_body
        },
        "current": {
            "temperature": round(curr_temp, 1),
            "humidity": round(curr_rh, 1),
            "wind_speed": round(curr_wind, 1),
            "precipitation": round(curr_rain, 1)
        },
        "forecast_48h": {
            "max_temp": round(max_temp_48, 1),
            "min_temp": round(min_temp_48, 1),
            "max_humidity": round(max_rh_48, 1),
            "total_rain_mm": round(total_rain_48, 1),
            "max_rain_prob": round(max_rain_prob_48),
            "max_wind_kmh": round(max_wind_48, 1)
        },
        "shifts": shifts,
        "predicted_threat": threat,
        "protective_actions": actions,
        "optimal_spray_window": spray_window,
        "checked_at": datetime.utcnow().isoformat() + "Z"
    }
