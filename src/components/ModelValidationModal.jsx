import React from "react";
import "./ModelValidationModal.css";

/**
 * Examiner-Ready AI Model Performance, Architecture & Validation Modal
 */
export default function ModelValidationModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="mv-overlay" onClick={onClose}>
      <div className="mv-modal" onClick={(e) => e.stopPropagation()}>
        <div className="mv-header">
          <div>
            <span className="mv-badge">TECHNICAL VALIDATION & ARCHITECTURE</span>
            <h3>📊 CropGuard AI Model Performance & Benchmarks</h3>
          </div>
          <button type="button" className="mv-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="mv-body">
          {/* Top KPI Cards */}
          <div className="mv-kpi-grid">
            <div className="mv-kpi">
              <span>Primary Backbone</span>
              <strong>MobileNetV2</strong>
              <small>128×128×3 • out_relu (4×4×1280)</small>
            </div>
            <div className="mv-kpi">
              <span>Model Footprint</span>
              <strong>35.1 + 21.5 + 21.0 + 9.3 MB</strong>
              <small>General + Indian + Regional + Tomato</small>
            </div>
            <div className="mv-kpi">
              <span>CNN Pathology Classes</span>
              <strong>101 Classes (22 Crops)</strong>
              <small>4 MobileNetV2 Models + 3-Crop Fallback</small>
            </div>
            <div className="mv-kpi">
              <span>Inference Pipeline</span>
              <strong>4-View TTA + XAI</strong>
              <small>Grad-CAM + ExG PDI/ICAR/ETL</small>
            </div>
          </div>

          {/* Architecture Pipeline */}
          <div className="mv-section">
            <h4>🔬 Multi-Stage Inference & Explainability Pipeline</h4>
            <div className="mv-pipeline-flow">
              <div className="mv-pipe-step">
                <strong>1. Multi-Scale TTA</strong>
                <span>Base + Mirror Flip + 80% Center Zoom + 1.15× Contrast</span>
              </div>
              <div className="mv-pipe-arrow">→</div>
              <div className="mv-pipe-step">
                <strong>2. Multi-Model MobileNetV2</strong>
                <span>38-Class General + 224×224 Rice &amp; Wheat (80.0%) + Indian + Regional (Chilli, Groundnut, Onion) + Tomato</span>
              </div>
              <div className="mv-pipe-arrow">→</div>
              <div className="mv-pipe-step">
                <strong>3. Bayesian Priors</strong>
                <span>Temp, RH, Rain, Irrigation &amp; Foliar Coherence Filter</span>
              </div>
              <div className="mv-pipe-arrow">→</div>
              <div className="mv-pipe-step">
                <strong>4. XAI &amp; ICAR ETL</strong>
                <span>Grad-CAM Saliency + ExG Lesion PDI + Economic Threshold</span>
              </div>
            </div>
          </div>

          {/* Ablation & Comparison Table */}
          <div className="mv-section">
            <h4>📈 Architectural Comparison (Ablation Summary)</h4>
            <div className="mv-table-wrap">
              <table className="mv-table">
                <thead>
                  <tr>
                    <th>Configuration</th>
                    <th>Input Views</th>
                    <th>Interpretability</th>
                    <th>Severity &amp; DSS</th>
                    <th>Field Robustness</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Baseline Single-View CNN</td>
                    <td>1 (Resized)</td>
                    <td>Black-box</td>
                    <td>Label Only</td>
                    <td>Sensitive to glare &amp; angle</td>
                  </tr>
                  <tr>
                    <td>MobileNetV2 + 4-View TTA</td>
                    <td>4 (TTA Batch)</td>
                    <td>Logit Averaging</td>
                    <td>Label + Confidence</td>
                    <td>Reduced orientation bias</td>
                  </tr>
                  <tr className="mv-highlight-row">
                    <td><strong>CropGuard PRO (Full System)</strong></td>
                    <td><strong>4-View TTA + Priors</strong></td>
                    <td><strong>Grad-CAM (out_relu)</strong></td>
                    <td><strong>PDI % + ICAR + ETL</strong></td>
                    <td><strong>Background &amp; Climate Aware</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Mathematical Formulations */}
          <div className="mv-section">
            <h4>📐 Core Mathematical Formulations</h4>
            <div className="mv-formula-grid">
              <div className="mv-formula-card">
                <strong>Grad-CAM Saliency</strong>
                <code>L^c = ReLU( Σ_k α_k^c · A^k )</code>
                <small>where α_k^c = (1/Z) Σ_i Σ_j (∂Y^c / ∂A_ij^k)</small>
              </div>
              <div className="mv-formula-card">
                <strong>Excess Green &amp; PDI</strong>
                <code>ExG = 2g − r − b | PDI = (A_lesion / A_leaf) × 100</code>
                <small>Maps foliar necrosis to ICAR Grades 0–5 &amp; Crop ETL</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
