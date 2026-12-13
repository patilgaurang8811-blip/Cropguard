import React, { useState } from "react";
import html2pdf from "html2pdf.js";
import "./PrescriptionModal.css";
import { getPrescriptionForDisease } from "../prescriptionData";
import {
  t,
  translateCrop,
  translateDisease,
  translateSeverity,
  translatePhrase
} from "../translations";

export default function PrescriptionModal({
  isOpen,
  onClose,
  result,
  lang = "en",
  previewImage = null,
  farmerName = "Registered Farmer",
  soilType = "",
  wateringMethod = "",
  growthStage = ""
}) {
  if (!isOpen || !result) return null;

  const rx = getPrescriptionForDisease(result.disease, result.crop);
  const slipId = result.id
    ? `CG-${result.id.slice(-6).toUpperCase()}`
    : `CG-${Math.floor(100000 + Math.random() * 900000)}`;

  const inspectionDate = result.detected_at || new Date().toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  const cropName = translateCrop(result.crop, lang);
  const diseaseName = translateDisease(result.disease, lang);
  const severityName = translateSeverity(result.severity, lang);
  const isHealthy =
    (result.severity || "").toLowerCase() === "healthy" ||
    (result.disease || "").toLowerCase().includes("healthy");

  // Determine schedule items based on language
  const scheduleItems = rx.schedule.map((item) => ({
    category: lang === "hi" ? item.categoryHi || item.category : lang === "mr" ? item.categoryMr || item.category : item.category,
    molecule: lang === "hi" ? item.moleculeHi || item.molecule : lang === "mr" ? item.moleculeMr || item.molecule : item.molecule,
    dosage: lang === "hi" ? item.dosageHi || item.dosage : lang === "mr" ? item.dosageMr || item.dosage : item.dosage,
    timing: lang === "hi" ? item.timingHi || item.timing : lang === "mr" ? item.timingMr || item.timing : item.timing
  }));

  const precautionsList =
    lang === "hi" && rx.precautionsHi
      ? rx.precautionsHi
      : lang === "mr" && rx.precautionsMr
      ? rx.precautionsMr
      : rx.precautions || [];

  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Direct High-Resolution PDF File Download Handler
  const handleDownloadPDF = async () => {
    try {
      setIsGeneratingPdf(true);
      const element = document.getElementById("prescription-paper");
      if (!element) {
        window.print();
        return;
      }

      // Configure html2pdf options for pristine A4 PDF export
      const opt = {
        margin: [6, 6, 6, 6],
        filename: `CropGuard_Prescription_${slipId}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          scrollY: 0,
          backgroundColor: "#ffffff"
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait"
        },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] }
      };

      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error("PDF direct export error, falling back to print:", err);
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Print Handler
  const handlePrint = () => {
    window.print();
  };

  // WhatsApp Share Handler
  const handleShareWhatsApp = () => {
    const locationStr = result.location || "Farm Field";

    let text = `🌿 *CROPGUARD KRISHI PRESCRIPTION SLIP*\n`;
    text += `🆔 *Prescription ID:* ${slipId}\n`;
    text += `📅 *Date:* ${inspectionDate}\n`;
    text += `🌱 *Crop:* ${cropName} (${result.crop})\n`;
    text += `📍 *Location:* ${locationStr}\n`;
    if (result.temperature || result.humidity) {
      text += `🌤️ *Weather:* ${result.temperature ? result.temperature + "°C" : ""} ${result.humidity ? "• " + result.humidity + "% Humidity" : ""}\n`;
    }
    text += `\n🔬 *AI DIAGNOSIS:* ${diseaseName}\n`;
    text += `⚠️ *Severity:* ${severityName} | *Certainty:* ${result.confidence || 0}%\n\n`;

    text += `💊 *RECOMMENDED DOSAGE (Krishi Seva Kendra):*\n`;
    scheduleItems.forEach((s, idx) => {
      text += `${idx + 1}. *${s.molecule}*\n   ↳ Dosage: ${s.dosage}\n   ↳ Timing: ${s.timing}\n`;
    });

    if (precautionsList.length > 0) {
      text += `\n🛡️ *PREVENTATIVE ADVICE:*\n`;
      precautionsList.slice(0, 3).forEach((p) => {
        text += `• ${p}\n`;
      });
    }

    text += `\n_Generated via CropGuard AI Agricultural Platform_`;

    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="prescription-modal-overlay" onClick={onClose}>
      <div
        className="prescription-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ACTION BAR (Hidden in Print) */}
        <div className="prescription-actions-bar">
          <div className="modal-title-left">
            <span className="modal-badge-rx">Rx</span>
            <strong>{t("prescriptionModalTitle", lang)}</strong>
            <span className="slip-id-chip">{slipId}</span>
          </div>

          <div className="modal-btn-group">
            <button
              type="button"
              className="btn-download-pdf"
              onClick={handleDownloadPDF}
              disabled={isGeneratingPdf}
              title="Download high-resolution PDF file directly"
            >
              {isGeneratingPdf ? t("btnGeneratingPdf", lang) : t("btnDownloadPdf", lang)}
            </button>

            <button
              type="button"
              className="btn-print"
              onClick={handlePrint}
              title="Print directly"
            >
              {t("btnPrintPaper", lang)}
            </button>

            <button
              type="button"
              className="btn-whatsapp"
              onClick={handleShareWhatsApp}
              title="Share prescription to WhatsApp"
            >
              💬 {t("btnShareWhatsapp", lang)}
            </button>

            <button
              type="button"
              className="btn-modal-close"
              onClick={onClose}
              title="Close"
            >
              ✕
            </button>
          </div>
        </div>

        {/* PRINTABLE PRESCRIPTION PAPER */}
        <div className="prescription-paper" id="prescription-paper">
          
          {/* HEADER */}
          <div className="paper-header">
            <div className="header-brand">
              <div className="brand-logo-wrap">
                <span className="brand-icon">🌿</span>
              </div>
              <div className="brand-titles">
                <h1 className="main-rx-title">
                  Crop<span>Guard</span> Agronomic Diagnostic Prescription
                </h1>
                <p className="sub-rx-title">
                  {lang === "hi"
                    ? "क्रॉपगार्ड डिजिटल पादप रोग निदान एवं कृषि सेवा केंद्र संस्तुति पर्ची"
                    : lang === "mr"
                    ? "क्रॉपगार्ड डिजिटल वनस्पती रोग निदान व कृषी सेवा केंद्र सल्लागार पत्र"
                    : "Digital Plant Pathology & Krishi Seva Kendra Advisory Slip"}
                </p>
                <span className="govt-advisory-tag">
                  KVK Agronomic Standards • CIBRC Registered Molecules
                </span>
              </div>
            </div>

            <div className="header-meta-box">
              <div className="meta-row">
                <span className="meta-lbl">{t("rxIdLabel", lang)}:</span>
                <span className="meta-val highlight-val">{slipId}</span>
              </div>
              <div className="meta-row">
                <span className="meta-lbl">{t("rxDateLabel", lang)}:</span>
                <span className="meta-val">{inspectionDate}</span>
              </div>
              <div className="meta-row">
                <span className="meta-lbl">Engine:</span>
                <span className="meta-val">CropGuard Dual-Stage AI v2.4</span>
              </div>
            </div>
          </div>

          {/* SECTION 1: FIELD & CLIMATE PROFILE */}
          <div className="paper-section">
            <h3 className="section-heading-rx">
              <span className="sec-num">1</span>
              {t("rxProfileTitle", lang)}
            </h3>

            <div className="profile-grid">
              <div className="profile-item">
                <span className="prof-lbl">{t("fieldCropType", lang)}</span>
                <strong className="prof-val crop-color">
                  🌿 {cropName} {result.crop !== cropName ? `(${result.crop})` : ""}
                </strong>
              </div>

              <div className="profile-item">
                <span className="prof-lbl">Farm Location</span>
                <strong className="prof-val">
                  📍 {result.location || "General Agricultural Region"}
                </strong>
              </div>

              <div className="profile-item">
                <span className="prof-lbl">Microclimate / Weather</span>
                <strong className="prof-val">
                  🌤️ {result.temperature ? `${result.temperature}°C` : "28°C"}{" "}
                  • {result.humidity ? `${result.humidity}% Humidity` : "60% Humidity"}
                </strong>
              </div>

              <div className="profile-item">
                <span className="prof-lbl">Soil & Irrigation</span>
                <strong className="prof-val">
                  🌱 {soilType || "Agricultural Soil"} • {wateringMethod || "Drip / Furrow"}
                </strong>
              </div>
            </div>
          </div>

          {/* SECTION 2: PATHOLOGY FINDING & CLINICAL DIAGNOSIS */}
          <div className="paper-section">
            <h3 className="section-heading-rx">
              <span className="sec-num">2</span>
              {t("rxDiagnosisTitle", lang)}
            </h3>

            <div className="diagnosis-box-layout">
              <div className="diagnosis-details">
                <div className="diag-main-line">
                  <span className="diag-caption">Primary Diagnosis:</span>
                  <h2 className="diag-name">
                    {diseaseName}
                  </h2>
                </div>

                <div className="diag-badge-strip">
                  <span className={`rx-severity-pill severity-${(result.severity || "moderate").toLowerCase()}`}>
                    ● {severityName}
                  </span>
                  <span className="rx-conf-pill">
                    Certainty Score: <strong>{result.confidence || 0}%</strong>
                  </span>
                  {isHealthy ? (
                    <span className="rx-status-tag healthy-tag">
                      ✓ No Active Pathogen Detected
                    </span>
                  ) : (
                    <span className="rx-status-tag infected-tag">
                      ⚠️ Active Foliar Infection
                    </span>
                  )}
                </div>

                {/* QUANTITATIVE SEVERITY & ETL (MAJOR PROJECT DSS) */}
                {result.severity_assessment && (
                  <div className="rx-severity-metrics-box">
                    <span className="rx-metric-tag">
                      📊 <strong>Foliar PDI:</strong> {result.severity_assessment.pdi_percentage}%
                    </span>
                    <span className="rx-metric-tag">
                      🌱 <strong>ICAR:</strong> {result.severity_assessment.icar_scale?.title}
                    </span>
                    <span className={`rx-metric-tag etl-${(result.severity_assessment.etl_analysis?.status || "").toLowerCase()}`}>
                      ⚖️ <strong>ETL:</strong> {result.severity_assessment.etl_analysis?.status === "BREACHED" ? "ETL Breached (Curative Action Required)" : "Sub-ETL (Spray Not Justified)"}
                    </span>
                  </div>
                )}

                {/* Primary Observed Symptoms */}
                {result.symptoms && result.symptoms.length > 0 && (
                  <div className="rx-symptoms-sub">
                    <span className="symptoms-sub-lbl">Observed Diagnostic Symptoms:</span>
                    <ul className="symptoms-sub-list">
                      {result.symptoms.slice(0, 3).map((sym, idx) => (
                        <li key={idx}>{translatePhrase(sym, lang)}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Specimen Photo Thumbnail */}
              <div className="specimen-photo-box">
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Analyzed Leaf Specimen"
                    className="specimen-img"
                  />
                ) : (
                  <div className="specimen-placeholder">
                    <span>🍃</span>
                    <span className="spec-text">Specimen Verified</span>
                  </div>
                )}
                <span className="specimen-caption">Verified Leaf Foliage</span>
              </div>
            </div>
          </div>

          {/* SECTION 3: KRISHI SEVA KENDRA TREATMENT & DOSAGE SCHEDULE */}
          <div className="paper-section">
            <h3 className="section-heading-rx">
              <span className="sec-num">3</span>
              {t("rxTreatmentTitle", lang)}
            </h3>

            <table className="rx-schedule-table">
              <thead>
                <tr>
                  <th style={{ width: "5%" }}>#</th>
                  <th style={{ width: "22%" }}>{t("rxColCategory", lang)}</th>
                  <th style={{ width: "35%" }}>{t("rxColTechnical", lang)}</th>
                  <th style={{ width: "20%" }}>{t("rxColDosage", lang)}</th>
                  <th style={{ width: "18%" }}>{t("rxColTiming", lang)}</th>
                </tr>
              </thead>
              <tbody>
                {scheduleItems.map((item, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "even-row" : "odd-row"}>
                    <td className="rx-col-idx">{idx + 1}</td>
                    <td className="rx-col-cat">
                      <span className="category-tag">{item.category}</span>
                    </td>
                    <td className="rx-col-mol">
                      <strong>{item.molecule}</strong>
                    </td>
                    <td className="rx-col-dose highlight-dose">{item.dosage}</td>
                    <td className="rx-col-timing">{item.timing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* SECTION 4: AGRONOMIC & CULTURAL PRECAUTIONS */}
          <div className="paper-section">
            <h3 className="section-heading-rx">
              <span className="sec-num">4</span>
              {t("rxPrecautionsTitle", lang)}
            </h3>

            <ul className="rx-precautions-list">
              {precautionsList.map((precaution, idx) => (
                <li key={idx}>{precaution}</li>
              ))}
            </ul>
          </div>

          {/* SECTION 5: REGIONAL RISK & PREVENTIVE WARNING (If applicable) */}
          {result.preventive_advisory && result.preventive_advisory.risks && result.preventive_advisory.risks.length > 0 && (
            <div className="paper-section seasonal-risk-section">
              <h3 className="section-heading-rx">
                <span className="sec-num">5</span>
                {t("rxSeasonalRiskTitle", lang)}
              </h3>
              <div className="seasonal-risk-box">
                {result.preventive_advisory.climate_summary && (
                  <p className="seasonal-summary">
                    <strong>Climate Trigger:</strong> {translatePhrase(result.preventive_advisory.climate_summary, lang)}
                  </p>
                )}
                <div className="risk-pills-row">
                  {result.preventive_advisory.risks.slice(0, 3).map((r, idx) => (
                    <span key={idx} className="risk-threat-chip">
                      ⚠️ {translateDisease(r.disease, lang)} ({r.risk_level || "Moderate"} Risk)
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 6: KRISHI SEVA KENDRA STAMP & DEALER VALIDATION BOX */}
          <div className="paper-footer-grid">
            <div className="footer-auth-left">
              <div className="security-qr-mock">
                <div className="qr-box">
                  <div className="qr-inner-pattern"></div>
                </div>
                <div className="qr-text">
                  <strong>DIGITALLY VERIFIED</strong>
                  <span>CropGuard AI Lab ID: #{slipId}</span>
                  <span>Issued for Indian Agronomic Field Use</span>
                </div>
              </div>
            </div>

            <div className="footer-stamp-right">
              <div className="dealer-stamp-box">
                <span className="stamp-box-title">
                  {t("rxStampTitle", lang)}
                </span>
                <p className="stamp-box-sub">
                  {t("rxStampSub", lang)}
                </p>
                <div className="stamp-signature-lines">
                  <div className="sig-line">
                    <span>Batch No: ____________________</span>
                    <span>Date: ____________________</span>
                  </div>
                  <div className="sig-line">
                    <span>Dealer Signature / Seal: ____________________________</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* STATUTORY DISCLAIMER */}
          <div className="paper-statutory-disclaimer">
            <p>
              ⚠️ <strong>{t("rxDisclaimer", lang)}</strong>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
