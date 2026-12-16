import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../config";
import "./RecoveryCheckModal.css";

function deriveBaselinePdi(item) {
  if (!item) return 15;
  if (typeof item.pdi === "number" && item.pdi > 0) return item.pdi;
  const s = (item.severity || "").toLowerCase();
  if (s === "healthy" || item.is_healthy) return 0;
  if (s.includes("mild") || s.includes("low")) return 5;
  if (s.includes("moderate")) return 15;
  if (s.includes("high") || s.includes("severe")) return 28;
  return 12;
}

function deriveBaselineGrade(item, pdiVal) {
  if (item && typeof item.icar_grade === "number" && item.icar_grade > 0) {
    return item.icar_grade;
  }
  if (pdiVal === 0) return 0;
  if (pdiVal <= 5) return 1;
  if (pdiVal <= 15) return 2;
  if (pdiVal <= 25) return 3;
  if (pdiVal <= 50) return 4;
  return 5;
}

export default function RecoveryCheckModal({
  isOpen,
  onClose,
  baseline,
  infectedScans = [],
  userEmail,
  onSuccess,
}) {
  const [selectedBaseline, setSelectedBaseline] = useState(baseline);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState(null);
  const [viewTab, setViewTab] = useState("original");

  useEffect(() => {
    setSelectedBaseline(baseline);
    setFile(null);
    setPreviewUrl("");
    setError("");
    setReport(null);
    setViewTab("original");
  }, [baseline, isOpen]);

  if (!isOpen || !selectedBaseline) return null;

  const basePdi = deriveBaselinePdi(selectedBaseline);
  const baseGrade = deriveBaselineGrade(selectedBaseline, basePdi);
  const baseEtl = selectedBaseline.etl_status || (basePdi >= 10 ? "BREACHED" : "SUB_ETL");

  function handleBaselineSwitch(id) {
    const found = infectedScans.find((s) => s.id === id);
    if (found) {
      setSelectedBaseline(found);
      setReport(null);
      setError("");
    }
  }

  function handleFileChange(e) {
    const chosen = e.target.files?.[0];
    if (!chosen) return;
    setFile(chosen);
    setPreviewUrl(URL.createObjectURL(chosen));
    setError("");
    setReport(null);
  }

  async function handleAnalyzeRecovery() {
    if (!file) {
      setError("Please upload a follow-up leaf photo first.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("crop", selectedBaseline.crop || "Auto-Detect");
      formData.append("baseline_scan_id", selectedBaseline.id || "");
      formData.append("baseline_pdi", String(basePdi));
      formData.append("baseline_icar_grade", String(baseGrade));
      formData.append("baseline_etl_status", baseEtl);
      formData.append("baseline_disease", selectedBaseline.disease || "");
      if (userEmail) formData.append("user_email", userEmail);

      const res = await fetch(`${API_BASE_URL}/check-recovery`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Recovery analysis failed.");
      }
      setReport(data);
      setViewTab("original");
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || "Could not connect to AI server.");
    } finally {
      setLoading(false);
    }
  }

  const rec = report?.recovery;
  const res = report?.result;
  const activeImg =
    viewTab === "gradcam" && res?.xai?.heatmap_base64
      ? res.xai.heatmap_base64
      : viewTab === "lesions" && res?.severity_assessment?.lesion_overlay_base64
      ? res.severity_assessment.lesion_overlay_base64
      : previewUrl;

  const barPct = rec
    ? Math.max(0, Math.min(100, Math.round(rec.recovery_pct || 0)))
    : 0;

  return (
    <div className="rcm-overlay" onClick={onClose}>
      <div className="rcm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="rcm-header">
          <div>
            <span className="rcm-badge">LONGITUDINAL RECOVERY CHECK</span>
            <h3>🔄 Follow-Up Crop Recovery Analysis</h3>
          </div>
          <button type="button" className="rcm-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="rcm-body">
          {/* Baseline Selector + Day 0 Summary */}
          <div className="rcm-baseline-box">
            {infectedScans.length > 1 && (
              <div className="rcm-baseline-select-row">
                <label htmlFor="rcm-baseline-select">Compare Against Saved Infected Scan:</label>
                <select
                  id="rcm-baseline-select"
                  value={selectedBaseline.id || ""}
                  onChange={(e) => handleBaselineSwitch(e.target.value)}
                >
                  {infectedScans.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.crop} — {s.disease} ({s.detected_at || "Recorded"})
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="rcm-baseline-title">
              <strong>Baseline (Day 0):</strong> {selectedBaseline.crop} — {selectedBaseline.disease}
            </div>
            <div className="rcm-baseline-metrics">
              <span>Date: <strong>{selectedBaseline.detected_at || "Recorded"}</strong></span>
              <span>PDI: <strong>{basePdi}%</strong></span>
              <span>ICAR: <strong>Grade {baseGrade}</strong></span>
              <span>ETL: <strong>{baseEtl}</strong></span>
            </div>
          </div>

          {/* Upload Control */}
          <div className="rcm-upload-row">
            <label className="rcm-file-label">
              <input type="file" accept="image/*" onChange={handleFileChange} />
              <span>{file ? `📷 ${file.name}` : "📁 Choose Follow-Up Leaf Photo (After Treatment)"}</span>
            </label>
            <button
              type="button"
              className="rcm-analyze-btn"
              onClick={handleAnalyzeRecovery}
              disabled={loading || !file}
            >
              {loading ? "⏳ Analyzing..." : "🔍 Check Recovery"}
            </button>
          </div>

          {error && <div className="rcm-error">⚠️ {error}</div>}

          {/* Preview Before Analysis */}
          {previewUrl && !report && (
            <div className="rcm-preview-only">
              <img src={previewUrl} alt="Follow-up leaf preview" />
            </div>
          )}

          {/* Recovery Report */}
          {report && rec && res && (
            <div className="rcm-report">
              <div className={`rcm-status-banner status-${rec.status.toLowerCase()}`}>
                <span className="rcm-status-tag">{rec.status}</span>
                <strong>{rec.headline}</strong>
              </div>

              {rec.pdi_delta > 0 && (
                <div className="rcm-progress-wrap">
                  <div className="rcm-progress-labels">
                    <span>Lesion Recovery Progress</span>
                    <strong>{barPct}% Recovered</strong>
                  </div>
                  <div className="rcm-progress-track">
                    <div className="rcm-progress-fill" style={{ width: `${barPct}%` }} />
                  </div>
                </div>
              )}

              <div className="rcm-grid">
                {/* Left: Visual Evidence with XAI / Lesion Toggles */}
                <div className="rcm-visual-col">
                  <div className="rcm-tabs">
                    <button
                      type="button"
                      className={viewTab === "original" ? "active" : ""}
                      onClick={() => setViewTab("original")}
                    >
                      🌿 Leaf
                    </button>
                    {res?.xai?.heatmap_base64 && (
                      <button
                        type="button"
                        className={viewTab === "gradcam" ? "active" : ""}
                        onClick={() => setViewTab("gradcam")}
                      >
                        🔬 Grad-CAM
                      </button>
                    )}
                    {res?.severity_assessment?.lesion_overlay_base64 && (
                      <button
                        type="button"
                        className={viewTab === "lesions" ? "active" : ""}
                        onClick={() => setViewTab("lesions")}
                      >
                        🎯 Lesions
                      </button>
                    )}
                  </div>
                  <img src={activeImg} alt="Follow-up leaf analysis" className="rcm-result-img" />
                  <div className="rcm-new-diag">
                    Follow-Up AI: <strong>{res.crop} — {res.disease}</strong> ({res.confidence}%)
                  </div>
                </div>

                {/* Right: Before vs After Metrics */}
                <div className="rcm-metrics-col">
                  <div className="rcm-metric-card">
                    <span>Foliar Damage (PDI %)</span>
                    <div className="rcm-before-after">
                      <strong>{rec.pdi_before}%</strong>
                      <span>→</span>
                      <strong>{rec.pdi_after}%</strong>
                    </div>
                    <small>
                      {rec.pdi_delta > 0
                        ? `-${rec.pdi_delta}% (${rec.recovery_pct}% lesion reduction)`
                        : rec.pdi_delta < 0
                        ? `+${Math.abs(rec.pdi_delta)}% lesion expansion`
                        : "No PDI change"}
                    </small>
                  </div>

                  <div className="rcm-metric-card">
                    <span>ICAR Severity Grade</span>
                    <div className="rcm-before-after">
                      <strong>Grade {rec.icar_before}</strong>
                      <span>→</span>
                      <strong>Grade {rec.icar_after}</strong>
                    </div>
                  </div>

                  <div className="rcm-metric-card">
                    <span>Economic Threshold (ETL)</span>
                    <div className="rcm-before-after">
                      <strong>{rec.etl_before}</strong>
                      <span>→</span>
                      <strong>{rec.etl_after}</strong>
                    </div>
                  </div>

                  <div className="rcm-advice-box">
                    <strong>Agronomic Recommendation:</strong>
                    <p>{rec.advice}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
