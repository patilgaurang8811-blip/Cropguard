import React, { useState } from "react";
import "./ClimateAlertCenter.css";

const CROP_CHOICES = [
  "Tomato",
  "Potato",
  "Rice (Paddy)",
  "Cotton",
  "Wheat",
  "Corn (Maize)",
  "Soybean",
  "Sugarcane",
  "Chilli",
  "Onion",
  "Groundnut",
  "Mustard",
  "Chickpea",
  "Okra",
  "Mango"
];

export default function ClimateAlertCenter({
  isOpen,
  onClose,
  alertConfig,
  assessment,
  alertHistory,
  deliveryStatus,
  loading,
  error,
  onEnableAlerts,
  onDisableAlerts,
  onCheckNow,
  onTestAlert,
  onDetectGps,
  detectingGps,
  lang = "en"
}) {
  const [selectedCrop, setSelectedCrop] = useState(alertConfig?.crop || "Tomato");
  const [waApiKey, setWaApiKey] = useState(alertConfig?.callmebotApikey || "");

  if (!isOpen) return null;

  const isEnabled = Boolean(alertConfig?.alertsEnabled);
  const urgency = assessment?.urgency || "NORMAL";

  let registeredUser = null;
  try {
    const rawUser = localStorage.getItem("cropguardUser");
    if (rawUser) registeredUser = JSON.parse(rawUser);
  } catch {
    registeredUser = null;
  }

  const speakAlert = () => {
    if (!assessment || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const actionsText = (assessment.protective_actions || []).slice(0, 3).join(". ");
    const text = `${assessment.notification?.title || "CropGuard Climate Alert"}. ${assessment.notification?.body || ""}. Protective actions: ${actionsText}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
    window.speechSynthesis.speak(utter);
  };

  const shareOnWhatsApp = () => {
    if (!assessment) return;
    const actionsStr = (assessment.protective_actions || [])
      .map((a, i) => `${i + 1}. ${a}`)
      .join("\n");
    const msg =
      `🌿 *CROPGUARD CLIMATE PROTECTION ALERT*\n` +
      `📍 *Location:* ${assessment.location}\n` +
      `🌱 *Crop:* ${assessment.crop}\n` +
      `⚠️ *Status:* ${assessment.urgency} — ${assessment.predicted_threat}\n\n` +
      `*Details:* ${assessment.notification?.body}\n\n` +
      `🛡️ *Protective Actions:*\n${actionsStr}\n\n` +
      `🕒 *Best Spray Window:* ${assessment.optimal_spray_window}`;
    const phoneParam = registeredUser?.phone ? `phone=91${registeredUser.phone}&` : "";
    window.open(`https://api.whatsapp.com/send?${phoneParam}text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="climate-modal-overlay" onClick={onClose}>
      <div className="climate-modal-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="climate-modal-header">
          <div className="climate-header-left">
            <span className="climate-bell-badge">🔔</span>
            <div>
              <h3>Live Climate-Shift Alert & Protection Center</h3>
              <p>
                Automatic weather-change monitoring & crop protection notifications for your live farm location
              </p>
            </div>
          </div>
          <button
            type="button"
            className="climate-close-btn"
            onClick={onClose}
            aria-label="Close Climate Alerts"
          >
            ✕
          </button>
        </div>

        <div className="climate-modal-body">
          {/* Setup / Activation Bar */}
          <div className="climate-setup-card">
            {registeredUser && (registeredUser.email || registeredUser.phone) && (
              <div className="climate-contact-strip">
                <span>📩 Linked Alert Contacts:</span>
                {registeredUser.email && <strong>{registeredUser.email}</strong>}
                {registeredUser.phone && <strong>📱 +91 {registeredUser.phone}</strong>}
              </div>
            )}
            <div className="climate-setup-row">
              <div className="climate-field">
                <label htmlFor="alert-crop-select">Active Farm Crop</label>
                <select
                  id="alert-crop-select"
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                >
                  {CROP_CHOICES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="climate-field location-field">
                <label>Monitored Farm Location</label>
                <div className="location-pill-row">
                  <span className="location-value-pill">
                    📍 {alertConfig?.location || "Not set — click Use Live GPS"}
                  </span>
                  <button
                    type="button"
                    className="btn-gps-mini"
                    onClick={onDetectGps}
                    disabled={detectingGps}
                  >
                    {detectingGps ? "Locating..." : "📍 Use Live GPS"}
                  </button>
                </div>
              </div>
            </div>

            <div className="climate-wa-setup-row">
              <div className="climate-field">
                <label htmlFor="wa-apikey-input">Free WhatsApp Auto-Message Key (CallMeBot)</label>
                <input
                  id="wa-apikey-input"
                  type="text"
                  className="climate-wa-input"
                  placeholder="Optional: Paste CallMeBot API key (e.g. 1234567)"
                  value={waApiKey}
                  onChange={(e) => setWaApiKey(e.target.value)}
                />
                <span className="climate-wa-hint">
                  To get your free key in 10 sec: send <code>I allow callmebot to send me messages</code> to <strong>+34 644 71 81 99</strong> on WhatsApp.
                </span>
              </div>
            </div>

            <div className="climate-action-bar">
              {!isEnabled ? (
                <button
                  type="button"
                  className="btn-enable-alerts"
                  onClick={() => onEnableAlerts(selectedCrop, waApiKey)}
                  disabled={loading}
                >
                  {loading ? "⏳ Activating..." : "🔔 Enable Automatic Live Alerts"}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn-alerts-active"
                    onClick={() => onEnableAlerts(selectedCrop, waApiKey)}
                    disabled={loading}
                  >
                    ✅ Auto-Alerts Active (Update / Check Now)
                  </button>
                  <button
                    type="button"
                    className="btn-disable-alerts"
                    onClick={onDisableAlerts}
                    disabled={loading}
                  >
                    Pause Alerts
                  </button>
                </>
              )}

              {isEnabled && (
                <button
                  type="button"
                  className="btn-check-now"
                  onClick={() => onCheckNow(selectedCrop)}
                  disabled={loading}
                >
                  🔄 Refresh Forecast
                </button>
              )}

              <button
                type="button"
                className="btn-test-alert"
                onClick={() => onTestAlert(selectedCrop, waApiKey)}
                disabled={loading}
                title="Preview an urgent climate-shift notification immediately"
              >
                🧪 Test Notification
              </button>
            </div>
          </div>

          {error && (
            <div className="climate-error-banner" role="alert">
              ⚠️ {error}
            </div>
          )}

          {deliveryStatus && (
            <div className="climate-contact-strip" role="status">
              <span>📡 Alert Dispatch:</span>
              <strong>Browser/Mobile Push: {deliveryStatus.pushSent || Notification?.permission === "granted" ? "Active ✅" : "In-App Only"}</strong>
              <strong>WhatsApp: {deliveryStatus.whatsappSent ? "Sent ✅" : deliveryStatus.whatsappNote}</strong>
              <strong>Email: {deliveryStatus.emailSent ? "Sent ✅" : deliveryStatus.emailNote}</strong>
            </div>
          )}

          {/* Live Assessment Card */}
          {assessment && (
            <div className={`climate-assessment-card urgency-${urgency.toLowerCase()}`}>
              <div className="assessment-top">
                <span className={`urgency-pill pill-${urgency.toLowerCase()}`}>
                  {urgency === "URGENT"
                    ? "🔴 URGENT PROTECTION NEEDED"
                    : urgency === "WATCH"
                    ? "🟡 WEATHER SHIFT WATCH"
                    : "🟢 CONDITIONS STABLE"}
                </span>
                <span className="spray-window-pill">
                  🕒 Best Spray Window: <strong>{assessment.optimal_spray_window}</strong>
                </span>
              </div>

              <h4 className="assessment-title">{assessment.notification?.title}</h4>
              <p className="assessment-threat">
                <strong>Predicted Risk:</strong> {assessment.predicted_threat}
              </p>

              {/* Current vs 48h Forecast */}
              <div className="climate-metrics-strip">
                <div className="cm-box">
                  <span>Now Temp</span>
                  <strong>{assessment.current?.temperature}°C</strong>
                </div>
                <div className="cm-box">
                  <span>Now Humidity</span>
                  <strong>{assessment.current?.humidity}%</strong>
                </div>
                <div className="cm-box">
                  <span>48h Peak RH</span>
                  <strong>{assessment.forecast_48h?.max_humidity}%</strong>
                </div>
                <div className="cm-box">
                  <span>48h Rain</span>
                  <strong>{assessment.forecast_48h?.total_rain_mm} mm</strong>
                </div>
                <div className="cm-box">
                  <span>Max Wind</span>
                  <strong>{assessment.forecast_48h?.max_wind_kmh} km/h</strong>
                </div>
              </div>

              {/* Detected Shifts */}
              {assessment.shifts && assessment.shifts.length > 0 && (
                <div className="climate-shifts-list">
                  <h5>Detected Climatic Changes (Next 48h):</h5>
                  {assessment.shifts.map((s, idx) => (
                    <div key={idx} className="shift-row">
                      <span className={`shift-sev sev-${s.severity.toLowerCase()}`}>
                        {s.severity}
                      </span>
                      <div>
                        <strong>{s.title}:</strong> {s.detail}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Protective Actions */}
              <div className="climate-actions-checklist">
                <h5>🛡️ Necessary Actions to Protect Your {assessment.crop}:</h5>
                <ul>
                  {(assessment.protective_actions || []).map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>
              </div>

              <div className="assessment-footer-btns">
                <button type="button" className="btn-alert-audio" onClick={speakAlert}>
                  🔊 Listen to Alert
                </button>
                <button type="button" className="btn-alert-wa" onClick={shareOnWhatsApp}>
                  💬 Share on WhatsApp
                </button>
              </div>
            </div>
          )}

          {/* Recent Alert History */}
          {alertHistory && alertHistory.length > 0 && (
            <div className="climate-history-box">
              <h5>Recent Climate Alerts Log</h5>
              <div className="history-items">
                {alertHistory.slice(0, 5).map((item, idx) => (
                  <div key={item.id || idx} className="history-item">
                    <span className={`hist-dot dot-${(item.urgency || "normal").toLowerCase()}`} />
                    <div className="hist-content">
                      <strong>{item.title}</strong>
                      <p>{item.body}</p>
                      <span className="hist-time">
                        {item.created_at}
                        {(item.user_email || item.user_phone) && (
                          <> • Linked to {item.user_email || ""}{item.user_email && item.user_phone ? " / " : ""}{item.user_phone ? `+91 ${item.user_phone}` : ""}</>
                        )}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
