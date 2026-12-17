import React, { useState } from "react";
import "./AskCropGuardBubble.css";

const QUICK_QUESTIONS = [
  "Safe to spray before rain?",
  "Organic / Bio-control alternative?",
  "Harvest safe waiting period?",
  "How does Grad-CAM verify this?"
];

/**
 * Floating AI Agronomist Quick-Helper Bubble
 * Contextualized to the active scan result, ETL status, and weather.
 */
export default function AskCropGuardBubble({ result, rx, weatherData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I'm CropGuard Assistant 🌱 Ask me about spray timing, organic options, ETL thresholds, or your scan results."
    }
  ]);

  const buildAnswer = (question) => {
    const q = question.toLowerCase();
    const crop = result?.crop || "your crop";
    const disease = result?.disease || "the detected condition";
    const pdi = result?.severity_assessment?.pdi_percentage;
    const etlStatus = result?.severity_assessment?.etl_analysis?.status;
    const rain = weatherData?.precipitation;

    if (q.includes("rain") || q.includes("weather") || q.includes("spray")) {
      if (rain && rain > 0.5) {
        return `⚠️ Rain (${rain} mm) is currently detected. Do NOT spray systemic chemicals right now—it will wash off. Open the 🔔 Alert Center to check the Best Spray Window.`;
      }
      return `Spray during calm, dry morning hours (6:00–9:00 AM) or late afternoon when wind is below 15 km/h and no rain is expected for at least 4–6 hours. Check the 🔔 Climate Alert Center for your exact 48h Safe Spray Window.`;
    }

    if (q.includes("organic") || q.includes("bio") || q.includes("neem")) {
      return `For ${crop} (${disease}), recommended eco-friendly bio-control options are Trichoderma viride (5 g/L), Pseudomonas fluorescens (10 g/L), or Neem Seed Kernel Extract (NSKE 5%). ${
        etlStatus === "SUB_ETL"
          ? "Since your scan is Sub-ETL, bio-control is strongly preferred over chemicals!"
          : ""
      }`;
    }

    if (q.includes("harvest") || q.includes("wait") || q.includes("phi")) {
      return `Always observe a Pre-Harvest Interval (PHI) of 7–14 days after chemical fungicide application (or 2–3 days for organic bio-controls like Neem/Trichoderma). Wash produce thoroughly before market dispatch.`;
    }

    if (q.includes("grad") || q.includes("xai") || q.includes("verify") || q.includes("how")) {
      return `Grad-CAM computes gradients of the predicted class w.r.t. MobileNetV2's final convolutional layer (out_relu) to highlight the exact lesion pixels that drove the diagnosis—proving the AI isn't guessing from the background. Use the interactive ◀ ▶ swipe slider on the leaf photo to inspect it!`;
    }

    if (q.includes("dosage") || q.includes("mix") || q.includes("tank") || q.includes("acre")) {
      const firstDose = rx?.schedule?.[0]?.dosage || "2.0 ml / Liter";
      const firstMol = rx?.schedule?.[0]?.molecule || "Recommended formulation";
      return `Primary formulation for ${disease}: ${firstMol} at ${firstDose}. Use the 🧮 Smart Tank-Mix Calculator inside the Severity & ETL card to compute exact total ml/grams for your acreage!`;
    }

    if (result) {
      return `Active Diagnosis: ${crop} — ${disease} (${result.confidence}% confidence${
        pdi !== undefined ? `, ${pdi}% PDI` : ""
      }). You can download the full CIBRC Prescription Slip PDF or ask about spray timing, organic alternatives, or harvest waiting period.`;
    }

    return "Upload or capture a leaf photo first, or ask me about spray timing before rain, organic bio-controls, dosage calculation, or Grad-CAM explainability!";
  };

  const handleAsk = (qText) => {
    const clean = (qText || inputText).trim();
    if (!clean) return;
    const reply = buildAnswer(clean);
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: clean },
      { sender: "bot", text: reply }
    ]);
    setInputText("");
  };

  return (
    <div className="ask-cg-root">
      {isOpen && (
        <div className="ask-cg-drawer" role="dialog" aria-label="Ask CropGuard Assistant">
          <div className="ask-cg-header">
            <div>
              <strong>🤖 Ask CropGuard AI</strong>
              <span>{result ? `${result.crop} • ${result.disease}` : "Agronomy & XAI Helper"}</span>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close helper">
              ✕
            </button>
          </div>

          <div className="ask-cg-messages">
            {messages.map((m, idx) => (
              <div key={idx} className={`ask-msg ${m.sender}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="ask-cg-pills">
            {QUICK_QUESTIONS.map((q) => (
              <button key={q} type="button" onClick={() => handleAsk(q)}>
                {q}
              </button>
            ))}
          </div>

          <form
            className="ask-cg-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
          >
            <input
              type="text"
              placeholder="Ask about spray, organic, PHI..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="ask-cg-fab"
        onClick={() => setIsOpen((o) => !o)}
        title="Ask CropGuard AI Assistant"
        aria-label="Ask CropGuard AI Assistant"
      >
        <span>🤖</span>
        <span className="ask-cg-fab-label">Ask CropGuard</span>
      </button>
    </div>
  );
}
