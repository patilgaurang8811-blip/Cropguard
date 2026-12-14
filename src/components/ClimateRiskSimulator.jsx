import React, { useMemo, useState } from "react";
import "./ClimateRiskSimulator.css";

/**
 * Interactive "What-If" Microclimate Disease Risk Simulator
 * Demonstrates how environmental priors (Temp, RH, Rain) shift pathogen risks live.
 */
export default function ClimateRiskSimulator({ defaultCrop = "Tomato" }) {
  const [simCrop, setSimCrop] = useState(defaultCrop);
  const [temp, setTemp] = useState(26);
  const [humidity, setHumidity] = useState(78);
  const [rainfall, setRainfall] = useState("Medium");

  const risks = useMemo(() => {
    const rainBoost = rainfall === "High" ? 25 : rainfall === "Medium" ? 12 : 0;

    // 1. Fungal Blight (Late/Early Blight, Rice Blast)
    let fungal = 15 + Math.max(0, (humidity - 55) * 1.4) + rainBoost;
    if (temp >= 16 && temp <= 28) fungal += 18;
    if (temp > 35) fungal -= 15;
    fungal = Math.min(98, Math.max(5, Math.round(fungal)));

    // 2. Bacterial Spot / Blight (water-splash + warm humid)
    let bacterial = 10 + Math.max(0, (humidity - 60) * 1.1) + (rainfall === "High" ? 30 : rainfall === "Medium" ? 15 : 0);
    if (temp >= 24 && temp <= 34) bacterial += 16;
    bacterial = Math.min(96, Math.max(5, Math.round(bacterial)));

    // 3. Rust / Powdery Mildew (cool-moderate + morning dew / moderate RH)
    let rust = 12 + (humidity >= 50 && humidity <= 85 ? 25 : 10);
    if (temp >= 12 && temp <= 24) rust += 26;
    rust = Math.min(94, Math.max(6, Math.round(rust)));

    // 4. Spider Mites & Whitefly Vectors (hot & dry!)
    let vectors = 15 + Math.max(0, (temp - 25) * 2.8) + Math.max(0, (65 - humidity) * 1.3);
    if (rainfall === "High") vectors -= 25;
    vectors = Math.min(97, Math.max(5, Math.round(vectors)));

    const items = [
      { name: simCrop === "Rice" ? "Rice Blast / Sheath Blight" : "Fungal Blight (Early / Late)", score: fungal, color: "#ef4444" },
      { name: "Bacterial Spot / Blight", score: bacterial, color: "#f97316" },
      { name: "Rust & Powdery Mildew", score: rust, color: "#eab308" },
      { name: "Spider Mites & Whitefly Vectors", score: vectors, color: "#8b5cf6" }
    ];

    const topThreat = [...items].sort((a, b) => b.score - a.score)[0];
    let advice = "Conditions are balanced. Continue routine 4-day canopy scouting.";
    if (topThreat.score >= 70) {
      if (topThreat.name.includes("Mites")) {
        advice = `High hot/dry vector pressure (${temp}°C, ${humidity}% RH) on ${simCrop}. Schedule dawn drip irrigation, set yellow sticky traps, and apply Neem oil (5 ml/L).`;
      } else if (topThreat.name.includes("Bacterial")) {
        advice = `Splash-borne bacterial risk is high (${rainfall} rain, ${humidity}% RH). Avoid overhead sprinklers and apply prophylactic Copper Oxychloride (2.5 g/L).`;
      } else {
        advice = `High fungal outbreak probability (${humidity}% RH, ${temp}°C) on ${simCrop}. Ensure drainage and apply Trichoderma viride (5 g/L) before rain.`;
      }
    }

    return { items, topThreat, advice };
  }, [simCrop, temp, humidity, rainfall]);

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <span className="sim-badge">INTERACTIVE PATHOLOGY LAB</span>
          <h4>🧪 "What-If" Microclimate Disease Risk Simulator</h4>
          <p>Drag sliders to see how temperature, humidity, and rainfall shift pathogen risk for your crop.</p>
        </div>
        <select
          value={simCrop}
          onChange={(e) => setSimCrop(e.target.value)}
          className="sim-crop-select"
          aria-label="Simulator Crop"
        >
          <option value="Tomato">Tomato</option>
          <option value="Rice">Rice (Paddy)</option>
          <option value="Cotton">Cotton</option>
          <option value="Wheat">Wheat</option>
          <option value="Potato">Potato</option>
        </select>
      </div>

      <div className="sim-grid">
        {/* Controls */}
        <div className="sim-controls">
          <div className="sim-slider">
            <div className="sim-lbl-row">
              <span>🌡️ Temperature</span>
              <strong>{temp}°C</strong>
            </div>
            <input type="range" min={10} max={45} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
          </div>

          <div className="sim-slider">
            <div className="sim-lbl-row">
              <span>💧 Relative Humidity</span>
              <strong>{humidity}%</strong>
            </div>
            <input type="range" min={20} max={98} value={humidity} onChange={(e) => setHumidity(Number(e.target.value))} />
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
        </div>

        {/* Live Risk Bars */}
        <div className="sim-results">
          {risks.items.map((item) => (
            <div key={item.name} className="sim-bar-item">
              <div className="sim-bar-top">
                <span>{item.name}</span>
                <strong style={{ color: item.score >= 70 ? "#dc2626" : "#0f172a" }}>{item.score}%</strong>
              </div>
              <div className="sim-bar-track">
                <div
                  className="sim-bar-fill"
                  style={{ width: `${item.score}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          ))}
          <div className="sim-advice-box">
            <strong>Primary Threat ({risks.topThreat.score}%):</strong> {risks.advice}
          </div>
        </div>
      </div>
    </div>
  );
}
