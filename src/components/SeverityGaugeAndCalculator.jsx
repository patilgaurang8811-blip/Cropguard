import React, { useMemo, useState } from "react";

/**
 * Animated Semi-Circular PDI Speedometer Gauge + Smart Tank-Mix Calculator
 */
export default function SeverityGaugeAndCalculator({
  pdi = 0,
  icarDescription = "",
  etlStatus = "NORMAL",
  dosageString = "2.0 ml / Liter"
}) {
  const [acres, setAcres] = useState(2);
  const [tankSize, setTankSize] = useState(15);

  // Map PDI [0..50+] onto angle [-90deg .. +90deg]
  const clampedForGauge = Math.min(50, Math.max(0, Number(pdi) || 0));
  const needleAngle = -90 + (clampedForGauge / 50) * 180;

  const gaugeColor =
    pdi <= 5 ? "#10b981" : pdi <= 15 ? "#eab308" : pdi <= 30 ? "#f97316" : "#ef4444";

  // Parse numeric dosage per liter (e.g. "2.5 g / Liter" -> 2.5, "g")
  const mixCalc = useMemo(() => {
    const match = (dosageString || "").match(/([\d.]+)\s*(ml|g|gm|grams?)/i);
    const ratePerLiter = match ? parseFloat(match[1]) : 2.0;
    const unit = match ? (match[2].toLowerCase().startsWith("g") ? "g" : "ml") : "ml";

    const totalLiters = Math.round(acres * 200); // Standard 200L/acre knapsack spray volume
    const totalTanks = Math.ceil(totalLiters / tankSize);
    const totalProduct = Math.round(totalLiters * ratePerLiter * 10) / 10;
    const perTankDose = Math.round(tankSize * ratePerLiter * 10) / 10;
    const estCostSaved = Math.round(acres * 850); // Avg ₹850/acre saved when Sub-ETL avoids unnecessary chemical spray

    return {
      ratePerLiter,
      unit,
      totalLiters,
      totalTanks,
      totalProduct,
      perTankDose,
      estCostSaved
    };
  }, [acres, tankSize, dosageString]);

  return (
    <div className="severity-gauge-and-calc">
      {/* Semi-Circular Speedometer Gauge */}
      <div className="speedometer-wrap">
        <svg viewBox="0 0 220 128" className="speedometer-svg" aria-label={`PDI Gauge ${pdi}%`}>
          <defs>
            <linearGradient id="pdiArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="35%" stopColor="#eab308" />
              <stop offset="70%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>

          {/* Background track arc */}
          <path
            d="M 22 108 A 88 88 0 0 1 198 108"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Colored gradient arc */}
          <path
            d="M 22 108 A 88 88 0 0 1 198 108"
            fill="none"
            stroke="url(#pdiArcGrad)"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.92"
          />

          {/* Tick labels */}
          <text x="16" y="124" fontSize="9" className="speedo-tick-label" fontWeight="700">0%</text>
          <text x="102" y="14" fontSize="9" className="speedo-tick-label" fontWeight="700">25%</text>
          <text x="184" y="124" fontSize="9" className="speedo-tick-label" fontWeight="700">50%+</text>

          {/* Animated Needle */}
          <g
            transform={`translate(110, 108) rotate(${needleAngle})`}
            style={{ transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }}
          >
            <polygon points="-3.5,0 0,-74 3.5,0" className="speedo-needle" />
            <circle cx="0" cy="0" r="7" fill={gaugeColor} stroke="#ffffff" strokeWidth="2.5" />
          </g>
        </svg>

        <div className="speedometer-readout">
          <span className="speedo-val" style={{ color: gaugeColor }}>
            {pdi}%
          </span>
          <span className="speedo-sub">Foliar Damage Index (PDI)</span>
        </div>
        {icarDescription && <p className="gauge-desc">{icarDescription}</p>}
      </div>

      {/* Interactive Smart Tank-Mix & Cost Calculator */}
      <div className="tank-calc-card">
        <div className="tank-calc-header">
          <span>🧮 Smart Tank-Mix & Cost Calculator</span>
          {(etlStatus === "SUB_ETL" || etlStatus === "HEALTHY") && (
            <span className="cost-saved-pill">💰 Save ~₹{mixCalc.estCostSaved.toLocaleString("en-IN")}</span>
          )}
        </div>

        <div className="tank-calc-controls">
          <div className="calc-slider-group">
            <label>
              Farm Area: <strong>{acres} {acres === 1 ? "Acre" : "Acres"}</strong>
            </label>
            <input
              type="range"
              min={0.5}
              max={15}
              step={0.5}
              value={acres}
              onChange={(e) => setAcres(parseFloat(e.target.value))}
            />
          </div>

          <div className="calc-tank-pills">
            <span>Pump Tank:</span>
            {[15, 16, 20].map((size) => (
              <button
                key={size}
                type="button"
                className={`tank-pill-btn ${tankSize === size ? "active" : ""}`}
                onClick={() => setTankSize(size)}
              >
                {size}L
              </button>
            ))}
          </div>
        </div>

        <div className="tank-calc-results">
          <div className="calc-stat">
            <span>Water Needed</span>
            <strong>{mixCalc.totalLiters} L</strong>
          </div>
          <div className="calc-stat">
            <span>Total Tanks</span>
            <strong>{mixCalc.totalTanks} × {tankSize}L</strong>
          </div>
          <div className="calc-stat">
            <span>Dose / Tank</span>
            <strong>{mixCalc.perTankDose} {mixCalc.unit}</strong>
          </div>
          <div className="calc-stat highlight">
            <span>Total Qty</span>
            <strong>{mixCalc.totalProduct} {mixCalc.unit}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
