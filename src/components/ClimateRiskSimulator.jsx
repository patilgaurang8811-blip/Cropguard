import React, { useMemo, useState } from "react";
import "./ClimateRiskSimulator.css";

const ALL_CROPS = [
  "Tomato",
  "Rice (Paddy)",
  "Cotton",
  "Wheat",
  "Potato",
  "Corn (Maize)",
  "Soybean",
  "Sugarcane",
  "Chilli",
  "Onion",
  "Groundnut",
  "Chickpea",
  "Mustard",
  "Okra",
  "Mango",
  "Grape",
  "Apple",
  "Pepper (Bell)",
  "Strawberry"
];

const CROP_DISEASE_MAP = {
  Tomato: ["Late Blight", "Early Blight", "Bacterial Spot", "Leaf Curl / Spider Mites"],
  "Rice (Paddy)": ["Rice Blast", "Bacterial Leaf Blight", "Brown Spot", "Sheath Blight"],
  Cotton: ["Bacterial Blight", "Alternaria Leaf Spot", "Grey Mildew", "Whitefly / Boll Rot"],
  Wheat: ["Yellow Rust", "Brown Rust", "Powdery Mildew", "Karnal Bunt / Heat Stress"],
  Potato: ["Late Blight", "Early Blight", "Black Scurf / Wilt", "Aphid Vector Stress"],
  "Corn (Maize)": ["Northern Leaf Blight", "Common Rust", "Gray Leaf Spot", "Stalk Rot / Stress"],
  Soybean: ["Soybean Rust", "Anthracnose / Pod Blight", "Bacterial Pustule", "Yellow Mosaic Vector"],
  Default: ["Fungal Blight / Leaf Spot", "Bacterial Spot / Blight", "Powdery Mildew / Rust", "Mites & Sap-Sucking Vectors"]
};

/**
 * Home Page Interactive "What-If" Microclimate & Field Condition Risk Simulator
 * Takes all crop & agronomic parameters used during scanning and computes
 * normalized probabilities (%) of Healthy Plant vs. Specific Crop Diseases.
 */
export default function ClimateRiskSimulator({ defaultCrop = "Tomato" }) {
  const [simCrop, setSimCrop] = useState(defaultCrop);
  const [temp, setTemp] = useState(26);
  const [humidity, setHumidity] = useState(72);
  const [rainfall, setRainfall] = useState("Medium");
  const [soilType, setSoilType] = useState("Loamy");
  const [soilMoisture, setSoilMoisture] = useState("Optimal");
  const [growthStage, setGrowthStage] = useState("Vegetative");
  const [wateringMethod, setWateringMethod] = useState("Drip");
  const [fertilizer, setFertilizer] = useState("Balanced NPK");
  const [region, setRegion] = useState("Maharashtra (Western / Deccan)");

  const analysis = useMemo(() => {
    const names = CROP_DISEASE_MAP[simCrop] || CROP_DISEASE_MAP.Default;

    // Score weights (later normalized to sum = 100%)
    let wFungal1 = 10; // Primary fungal blight / blast / rust
    let wFungal2 = 8;  // Secondary leaf spot / blight
    let wBacterial = 7; // Bacterial / splash disease
    let wVector = 6;   // Hot/dry mites, whitefly, heat stress
    let wHealthy = 35; // Baseline healthy vigor

    // Temperature effects
    if (temp >= 15 && temp <= 24) {
      wFungal1 += 24;
    } else if (temp > 24 && temp <= 32) {
      wFungal2 += 20;
      wBacterial += 16;
    } else if (temp > 34) {
      wVector += 34;
      wHealthy -= 10;
    } else if (temp < 12) {
      wFungal1 += 15;
      wHealthy -= 6;
    }

    // Humidity effects
    if (humidity >= 80) {
      wFungal1 += (humidity - 75) * 2.2;
      wFungal2 += (humidity - 75) * 1.4;
      wBacterial += (humidity - 75) * 1.3;
      wHealthy -= 18;
    } else if (humidity <= 45) {
      wVector += (50 - humidity) * 1.3;
      wFungal1 -= 6;
    } else {
      wHealthy += 14;
    }

    // Rainfall effects
    if (rainfall === "High") {
      wFungal1 += 22;
      wBacterial += 26;
      wVector -= 5;
      wHealthy -= 14;
    } else if (rainfall === "Medium") {
      wFungal2 += 10;
      wBacterial += 8;
    } else {
      wHealthy += 10;
      if (temp > 31) wVector += 10;
    }

    // Soil Moisture & Type
    if (soilMoisture === "Wet") {
      wFungal1 += 16;
      wBacterial += 12;
      wHealthy -= 10;
    } else if (soilMoisture === "Dry") {
      wVector += 16;
      wHealthy -= 8;
    } else {
      wHealthy += 12;
    }

    if (soilType === "Clay" && (soilMoisture === "Wet" || rainfall === "High")) {
      wFungal1 += 8;
      wHealthy -= 5;
    } else if (soilType === "Loamy") {
      wHealthy += 6;
    }

    // Watering Method
    if (wateringMethod === "Sprinkler" || wateringMethod === "Flood Irrigation") {
      wBacterial += 16;
      wFungal2 += 10;
      wHealthy -= 8;
    } else if (wateringMethod === "Drip") {
      wHealthy += 12;
    }

    // Growth Stage
    if (growthStage === "Fruiting" || growthStage === "Mature") {
      wFungal1 += 10;
      wFungal2 += 10;
    } else if (growthStage === "Seedling") {
      wBacterial += 8;
    }

    // Fertilizer
    if (fertilizer === "High Nitrogen / Urea") {
      wFungal1 += 14;
      wBacterial += 10;
      wHealthy -= 8;
    } else if (fertilizer === "Balanced NPK" || fertilizer === "Organic / Compost") {
      wHealthy += 10;
    }

    // Clamp positive weights
    wHealthy = Math.max(4, wHealthy);
    wFungal1 = Math.max(2, wFungal1);
    wFungal2 = Math.max(2, wFungal2);
    wBacterial = Math.max(2, wBacterial);
    wVector = Math.max(2, wVector);

    const total = wHealthy + wFungal1 + wFungal2 + wBacterial + wVector;
    const healthyProb = Math.round((wHealthy / total) * 100);
    const p1 = Math.round((wFungal1 / total) * 100);
    const p2 = Math.round((wFungal2 / total) * 100);
    const p3 = Math.round((wBacterial / total) * 100);
    const p4 = Math.max(1, 100 - healthyProb - p1 - p2 - p3);

    const diseaseProbs = [
      { name: names[0], prob: p1, color: "#ef4444" },
      { name: names[1], prob: p2, color: "#f97316" },
      { name: names[2], prob: p3, color: "#eab308" },
      { name: names[3], prob: p4, color: "#8b5cf6" }
    ].sort((a, b) => b.prob - a.prob);

    const diseaseTotalProb = 100 - healthyProb;
    const topDisease = diseaseProbs[0];

    let verdict = "LOW RISK — LIKELY HEALTHY";
    let verdictClass = "healthy";
    let advice = `Conditions in ${region} are favorable for healthy ${simCrop} growth (${healthyProb}% Healthy probability). Continue routine scouting.`;

    if (healthyProb < 35) {
      verdict = "HIGH OUTBREAK PROBABILITY";
      verdictClass = "high";
      advice = `High risk of ${topDisease.name} (${topDisease.prob}%) under ${temp}°C, ${humidity}% RH, ${rainfall} rain, and ${wateringMethod}. Switch to drip irrigation if possible, avoid excess Urea, and apply prophylactic bio-control (Trichoderma viride 5 g/L).`;
    } else if (healthyProb < 55) {
      verdict = "MODERATE DISEASE WATCH";
      verdictClass = "moderate";
      advice = `Elevated chance of ${topDisease.name} (${topDisease.prob}%). Ensure good field drainage and monitor lower leaves closely over the next 48 hours.`;
    }

    return {
      healthyProb,
      diseaseTotalProb,
      diseaseProbs,
      topDisease,
      verdict,
      verdictClass,
      advice
    };
  }, [simCrop, temp, humidity, rainfall, soilType, soilMoisture, growthStage, wateringMethod, fertilizer, region]);

  return (
    <section className="simulator-section" id="simulator">
      <div className="sim-container">
        <div className="sim-header">
          <div>
            <span className="sim-badge">INTERACTIVE AGRONOMIC SIMULATOR</span>
            <h2>🧪 "What-If" Crop Disease &amp; Health Probability Simulator</h2>
            <p>
              Choose any crop and adjust weather, soil, irrigation, growth stage, and fertilizer parameters to predict the probability of a healthy plant vs. specific diseases—even before scanning a leaf.
            </p>
          </div>
          <div className="sim-crop-picker">
            <label htmlFor="sim-crop-main">Select Crop</label>
            <select
              id="sim-crop-main"
              value={simCrop}
              onChange={(e) => setSimCrop(e.target.value)}
              className="sim-crop-select"
            >
              {ALL_CROPS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="sim-grid">
          {/* LEFT: ALL FIELD & CLIMATE PARAMETERS */}
          <div className="sim-controls">
            <div className="sim-slider">
              <div className="sim-lbl-row">
                <span>🌡️ Temperature</span>
                <strong>{temp}°C</strong>
              </div>
              <input type="range" min={5} max={45} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
            </div>

            <div className="sim-slider">
              <div className="sim-lbl-row">
                <span>💧 Relative Humidity</span>
                <strong>{humidity}%</strong>
              </div>
              <input type="range" min={15} max={98} value={humidity} onChange={(e) => setHumidity(Number(e.target.value))} />
            </div>

            <div className="sim-rain-row">
              <span>🌧️ Rainfall:</span>
              {["Low", "Medium", "High"].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className={`sim-rain-btn ${rainfall === lvl ? "active" : ""}`}
                  onClick={() => setRainfall(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="sim-selects-grid">
              <div className="sim-field">
                <label htmlFor="sim-soil">Soil Type</label>
                <select id="sim-soil" value={soilType} onChange={(e) => setSoilType(e.target.value)}>
                  <option value="Loamy">Loamy</option>
                  <option value="Clay">Clay</option>
                  <option value="Sandy">Sandy</option>
                  <option value="Black Cotton">Black Cotton</option>
                  <option value="Alluvial">Alluvial</option>
                  <option value="Red">Red</option>
                </select>
              </div>

              <div className="sim-field">
                <label htmlFor="sim-moisture">Soil Moisture</label>
                <select id="sim-moisture" value={soilMoisture} onChange={(e) => setSoilMoisture(e.target.value)}>
                  <option value="Dry">Dry</option>
                  <option value="Optimal">Optimal / Moist</option>
                  <option value="Wet">Wet / Waterlogged</option>
                </select>
              </div>

              <div className="sim-field">
                <label htmlFor="sim-stage">Growth Stage</label>
                <select id="sim-stage" value={growthStage} onChange={(e) => setGrowthStage(e.target.value)}>
                  <option value="Seedling">Seedling</option>
                  <option value="Vegetative">Vegetative</option>
                  <option value="Flowering">Flowering</option>
                  <option value="Fruiting">Fruiting</option>
                  <option value="Mature">Mature</option>
                </select>
              </div>

              <div className="sim-field">
                <label htmlFor="sim-water">Watering Method</label>
                <select id="sim-water" value={wateringMethod} onChange={(e) => setWateringMethod(e.target.value)}>
                  <option value="Drip">Drip</option>
                  <option value="Sprinkler">Sprinkler</option>
                  <option value="Flood Irrigation">Flood Irrigation</option>
                  <option value="Rainfed">Rainfed</option>
                </select>
              </div>

              <div className="sim-field">
                <label htmlFor="sim-fert">Fertilizer</label>
                <select id="sim-fert" value={fertilizer} onChange={(e) => setFertilizer(e.target.value)}>
                  <option value="Balanced NPK">Balanced NPK</option>
                  <option value="High Nitrogen / Urea">High Nitrogen / Urea</option>
                  <option value="Organic / Compost">Organic / Compost</option>
                  <option value="None">None</option>
                </select>
              </div>

              <div className="sim-field">
                <label htmlFor="sim-region">Region</label>
                <select id="sim-region" value={region} onChange={(e) => setRegion(e.target.value)}>
                  <option value="Maharashtra (Western / Deccan)">Maharashtra (Western / Deccan)</option>
                  <option value="Northern Plains (Punjab, Haryana, UP)">Northern Plains (Punjab, Haryana, UP)</option>
                  <option value="Central India (MP, Chhattisgarh)">Central India (MP, Chhattisgarh)</option>
                  <option value="Gujarat & Western Arid">Gujarat &amp; Western Arid</option>
                  <option value="South India (Karnataka, AP, TN)">South India (Karnataka, AP, TN)</option>
                </select>
              </div>
            </div>
          </div>

          {/* RIGHT: HEALTHY VS DISEASE PROBABILITIES */}
          <div className="sim-results">
            <div className={`sim-verdict-banner verdict-${analysis.verdictClass}`}>
              <div>
                <span className="verdict-tag">{analysis.verdict}</span>
                <h3>
                  Healthy Plant Probability: <strong>{analysis.healthyProb}%</strong>
                  <span className="verdict-sub"> • Overall Disease Risk: {analysis.diseaseTotalProb}%</span>
                </h3>
              </div>
              <div className="healthy-meter-track">
                <div className="healthy-meter-fill" style={{ width: `${analysis.healthyProb}%` }} />
              </div>
            </div>

            <div className="sim-probs-list">
              <div className="sim-bar-item">
                <div className="sim-bar-top">
                  <span>✅ Healthy {simCrop} Foliage</span>
                  <strong style={{ color: "#15803d" }}>{analysis.healthyProb}%</strong>
                </div>
                <div className="sim-bar-track">
                  <div className="sim-bar-fill" style={{ width: `${analysis.healthyProb}%`, backgroundColor: "#16a34a" }} />
                </div>
              </div>

              {analysis.diseaseProbs.map((item) => (
                <div key={item.name} className="sim-bar-item">
                  <div className="sim-bar-top">
                    <span>⚠️ {item.name}</span>
                    <strong style={{ color: item.prob >= 25 ? "#dc2626" : "#0f172a" }}>{item.prob}%</strong>
                  </div>
                  <div className="sim-bar-track">
                    <div
                      className="sim-bar-fill"
                      style={{ width: `${item.prob}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="sim-advice-box">
              <strong>Agronomic Assessment:</strong> {analysis.advice}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
