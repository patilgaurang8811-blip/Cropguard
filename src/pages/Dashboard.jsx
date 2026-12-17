import { useState, useEffect, useCallback } from "react";
import { API_BASE_URL } from "../config";
import "./Dashboard.css";
import PrescriptionModal from "../components/PrescriptionModal";
import RecoveryCheckModal from "../components/RecoveryCheckModal";
import { t, translateCrop, translateDisease } from "../translations";

const CROP_THUMBS = {
  Tomato: "/images/crop-tomato.jpg",
  Potato: "/images/crop-potato.jpg",
  Corn: "/images/crop-corn.jpg",
  "Corn (Maize)": "/images/crop-corn.jpg",
  Pepper: "/images/crop-pepper.jpg",
  "Pepper (Bell)": "/images/crop-pepper.jpg",
  Grape: "/images/crop-grape.jpg",
  Apple: "/images/crop-apple.jpg",
  Strawberry: "/images/crop-strawberry.jpg",

  // Major Indian Crops
  Rice: "/images/crop-rice.svg",
  "Rice (Paddy)": "/images/crop-rice.svg",
  Paddy: "/images/crop-rice.svg",
  Cotton: "/images/crop-cotton.svg",
  Sugarcane: "/images/crop-sugarcane.svg",
  Wheat: "/images/crop-wheat.svg",
  Chilli: "/images/crop-chilli.svg",
  "Chilli (Pepper)": "/images/crop-chilli.svg",
  Onion: "/images/crop-onion.svg",
  Groundnut: "/images/crop-groundnut.svg",
  "Groundnut (Peanut)": "/images/crop-groundnut.svg",
  Okra: "/images/crop-okra.svg",
  "Okra (Bhindi)": "/images/crop-okra.svg",
  Mango: "/images/crop-mango.svg"
};

function Dashboard() {
  const storedUser = localStorage.getItem("cropguardUser");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const userName = user?.name || "Farmer";

  // Multi-language & Dark Mode state (synced with Home)
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("cropguard_lang") || "en";
  });
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("cropguard_theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-command");
      localStorage.setItem("cropguard_theme", "dark");
    } else {
      document.body.classList.remove("dark-command");
      localStorage.setItem("cropguard_theme", "light");
    }
  }, [darkMode]);

  function handleLanguageChange(newLang) {
    setLang(newLang);
    localStorage.setItem("cropguard_lang", newLang);
  }

  // Dashboard live stats & detections
  const [stats, setStats] = useState({
    total_crops: 0,
    total_scans: 0,
    diseases_found: 0,
    healthy_crops: 0,
    user_specific: false,
  });
  const [detections, setDetections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [selectedRxItem, setSelectedRxItem] = useState(null);
  const [recoveryTarget, setRecoveryTarget] = useState(null);
  const [climateStatus, setClimateStatus] = useState(null);
  const [compareIdxA, setCompareIdxA] = useState(1);
  const [compareIdxB, setCompareIdxB] = useState(0);

  let savedAlertConfig = null;
  try {
    const rawCfg = localStorage.getItem("cropguard_alert_config");
    if (rawCfg) savedAlertConfig = JSON.parse(rawCfg);
  } catch {
    savedAlertConfig = null;
  }

  useEffect(() => {
    if (!savedAlertConfig?.lat || !savedAlertConfig?.lon) return;
    fetch(
      `${API_BASE_URL}/api/climate-alerts/check?subscription_id=${encodeURIComponent(
        savedAlertConfig.subscriptionId || ""
      )}&lat=${savedAlertConfig.lat}&lon=${savedAlertConfig.lon}&crop=${encodeURIComponent(
        savedAlertConfig.crop || "Tomato"
      )}&location=${encodeURIComponent(savedAlertConfig.location || "")}`
    )
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.assessment) setClimateStatus(d.assessment);
      })
      .catch(() => {});
  }, []);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const emailParam = user?.email ? `?email=${encodeURIComponent(user.email)}` : "";
      const res = await fetch(`${API_BASE_URL}/dashboard-stats${emailParam}`);
      if (!res.ok) throw new Error("Server returned an error");
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
        setDetections(data.recent_detections || []);
      } else {
        setError(data.message || "Failed to load dashboard data");
      }
    } catch (err) {
      console.error("Dashboard stats error:", err);
      setError("Could not connect to the backend server.");
    } finally {
      setLoading(false);
    }
  }, [user?.email]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  useEffect(() => {
    const activeTab = document.querySelector(".dash-nav-links .dash-nav-active");
    if (activeTab && typeof activeTab.scrollIntoView === "function") {
      activeTab.scrollIntoView({ inline: "center", block: "nearest" });
    }
  }, []);

  return (
    <div className="dashboard">
      {/* UNIFIED CROPGUARD NAVBAR */}
      <header className="dashboard-header">
        <a href="/" className="dashboard-logo">
          🌿 Crop<span>Guard</span>
          <span className="logo-badge">PRO</span>
        </a>

        <nav className="dash-nav-links">
          <a href="/#home">{t("navHome", lang)}</a>
          <a href="/#detect">{t("navDetect", lang)}</a>
          <a href="/dashboard" className="dash-nav-active">📊 {t("navDashboard", lang)}</a>
        </nav>

        <div className="dashboard-actions">
          {/* Dark Mode Toggle */}
          <button
            type="button"
            className={`dash-theme-btn ${darkMode ? "is-dark" : ""}`}
            onClick={() => setDarkMode((d) => !d)}
            title={darkMode ? "Switch to Daylight Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Language Selector */}
          <div className="language-selector">
            <span className="lang-icon">🌐</span>
            <select
              value={lang}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="lang-select"
              aria-label={t("navSelectLang", lang)}
              title={t("navSelectLang", lang)}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="mr">मराठी (Marathi)</option>
            </select>
          </div>

          <div className="dashboard-user">
            <span className="user-badge">
              👤 {userName}
            </span>

            <button
              className="dash-logout-btn"
              onClick={() => {
                localStorage.removeItem("cropguardUser");
                window.location.href = "/";
              }}
            >
              {t("navLogout", lang)}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">
        <div className="welcome-section">
          <div>
            <p className="small-title">{t("dashSmallTitle", lang)}</p>

            <h1>
              {t("dashWelcome", lang)}, {userName}! 👋
            </h1>

            <p>{t("dashSubtitle", lang)}</p>
          </div>

          <div className="welcome-cta-group">
            <button
              className="detect-btn"
              onClick={() => {
                window.location.href = "/#detect";
              }}
            >
              {t("dashBtnDetect", lang)}
            </button>
            <button
              className="dash-camera-btn"
              onClick={() => {
                window.location.href = "/ocr";
              }}
            >
              📷 Live Camera AI & OCR
            </button>
            {detections.some((d) => !d.is_healthy) && (
              <button
                type="button"
                className="dash-top-recovery-btn"
                onClick={() => {
                  const firstInfected = detections.find((d) => !d.is_healthy);
                  if (firstInfected) setRecoveryTarget(firstInfected);
                }}
              >
                🔄 Check Crop Recovery
              </button>
            )}
          </div>
        </div>

        {/* CONNECTED FARM PROFILE & LIVE CLIMATE ALERT STRIP */}
        <div className={`dash-farm-banner urgency-${(climateStatus?.urgency || "normal").toLowerCase()}`}>
          <div className="dash-farm-info">
            <div className="dash-farm-title-row">
              <span className="dash-farm-badge">
                {savedAlertConfig?.alertsEnabled ? "🔔 Auto-Alerts Active" : "🔔 Alerts Ready"}
              </span>
              <strong>
                {climateStatus?.notification?.title ||
                  `Farm Monitoring: ${savedAlertConfig?.crop || "Tomato"} • ${savedAlertConfig?.location || "Set GPS on Home"}`}
              </strong>
            </div>
            <div className="dash-farm-meta">
              {user?.email && <span>✉️ {user.email}</span>}
              {user?.phone && <span>📱 +91 {user.phone}</span>}
              {climateStatus?.optimal_spray_window && (
                <span>🕒 Best Spray Window: <strong>{climateStatus.optimal_spray_window}</strong></span>
              )}
            </div>
          </div>
          <a href="/#home" className="dash-farm-manage-btn">
            Manage Farm & Alerts →
          </a>
        </div>

        {/* STAT CARDS */}
        <div className="dashboard-stats">
          <div className="dashboard-card">
            <div className="card-icon">🌱</div>
            <div>
              <p>{t("dashTotalCrops", lang)}</p>
              <h2>{loading ? "..." : stats.total_crops}</h2>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">🔍</div>
            <div>
              <p>{t("dashTotalScans", lang)}</p>
              <h2>{loading ? "..." : stats.total_scans}</h2>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">⚠️</div>
            <div>
              <p>{t("dashDiseasesFound", lang)}</p>
              <h2>{loading ? "..." : stats.diseases_found}</h2>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">✅</div>
            <div>
              <p>{t("dashHealthyCrops", lang)}</p>
              <h2>{loading ? "..." : stats.healthy_crops}</h2>
            </div>
          </div>
        </div>

        {/* INTERACTIVE TELEMETRY CHARTS (DONUT + CROP BREAKDOWN) */}
        {!loading && stats.total_scans > 0 && (() => {
          const total = Math.max(1, stats.total_scans);
          const healthyPct = Math.round((stats.healthy_crops / total) * 100);
          const diseasePct = 100 - healthyPct;
          const circumference = 2 * Math.PI * 44;
          const healthyDash = (healthyPct / 100) * circumference;

          const cropCounts = {};
          detections.forEach((d) => {
            const c = d.crop || "Other";
            cropCounts[c] = (cropCounts[c] || 0) + 1;
          });
          const topCrops = Object.entries(cropCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);
          const maxCropCount = topCrops[0]?.[1] || 1;

          return (
            <div className="dash-charts-grid">
              {/* Chart 1: SVG Health Donut */}
              <div className="dash-chart-card">
                <div className="dash-chart-header">
                  <h3>🩺 Canopy Health Breakdown</h3>
                  <span className="dash-chart-sub">Healthy vs. Infected Scans</span>
                </div>
                <div className="dash-donut-row">
                  <svg viewBox="0 0 116 116" className="dash-donut-svg">
                    <circle cx="58" cy="58" r="44" fill="none" stroke="#fecaca" strokeWidth="14" />
                    <circle
                      cx="58"
                      cy="58"
                      r="44"
                      fill="none"
                      stroke="#16a34a"
                      strokeWidth="14"
                      strokeDasharray={`${healthyDash} ${circumference}`}
                      strokeLinecap="round"
                      transform="rotate(-90 58 58)"
                    />
                    <text x="58" y="55" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">
                      {healthyPct}%
                    </text>
                    <text x="58" y="70" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">
                      HEALTHY
                    </text>
                  </svg>
                  <div className="dash-donut-legend">
                    <div className="legend-row">
                      <span className="leg-dot green" />
                      <span>Healthy Foliage: <strong>{stats.healthy_crops} ({healthyPct}%)</strong></span>
                    </div>
                    <div className="legend-row">
                      <span className="leg-dot red" />
                      <span>Infected Foliage: <strong>{stats.diseases_found} ({diseasePct}%)</strong></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chart 2: Top Scanned Crops */}
              <div className="dash-chart-card">
                <div className="dash-chart-header">
                  <h3>🌾 Recent Crop Distribution</h3>
                  <span className="dash-chart-sub">Most inspected crops</span>
                </div>
                <div className="dash-bars-list">
                  {topCrops.map(([cropLabel, cnt]) => (
                    <div key={cropLabel} className="dash-bar-item">
                      <div className="dash-bar-labels">
                        <span>{translateCrop(cropLabel, lang)}</span>
                        <strong>{cnt} scans</strong>
                      </div>
                      <div className="dash-bar-track">
                        <div
                          className="dash-bar-fill"
                          style={{ width: `${Math.max(10, Math.round((cnt / maxCropCount) * 100))}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {/* LONGITUDINAL SCAN COMPARISON (DAY 0 VS DAY 7 RECOVERY TRACKER) */}
        {!loading && detections.length >= 2 && (() => {
          const getPdi = (item) => {
            if (typeof item?.pdi === "number") return item.pdi;
            const s = (item?.severity || "").toLowerCase();
            if (s === "healthy" || item?.is_healthy) return 0;
            if (s.includes("mild") || s.includes("low")) return 5;
            if (s.includes("moderate")) return 15;
            if (s.includes("high") || s.includes("severe")) return 28;
            return 12;
          };
          const getGrade = (item, pdiVal) => {
            if (typeof item?.icar_grade === "number") return item.icar_grade;
            if (pdiVal === 0) return 0;
            if (pdiVal <= 5) return 1;
            if (pdiVal <= 15) return 2;
            if (pdiVal <= 25) return 3;
            if (pdiVal <= 50) return 4;
            return 5;
          };

          const scanA = detections[Math.min(compareIdxA, detections.length - 1)];
          const scanB = detections[Math.min(compareIdxB, detections.length - 1)];
          const pdiA = getPdi(scanA);
          const pdiB = getPdi(scanB);
          const gradeA = getGrade(scanA, pdiA);
          const gradeB = getGrade(scanB, pdiB);
          const delta = Math.round((pdiA - pdiB) * 10) / 10;
          const isImproved = delta > 0;
          const isWorsened = delta < 0;

          return (
            <div className="dash-compare-card">
              <div className="dash-compare-header">
                <div>
                  <span className="dash-compare-badge">LONGITUDINAL RECOVERY TRACKER</span>
                  <h3>📈 Treatment Recovery Comparison (Baseline vs. Follow-Up)</h3>
                </div>
                <div className="dash-compare-actions">
                  <div className={`dash-recovery-pill ${isImproved ? "improved" : isWorsened ? "worsened" : "stable"}`}>
                    {isImproved
                      ? `✅ Improved (-${delta}% PDI) — Treatment Effective`
                      : isWorsened
                      ? `⚠️ Spread (+${Math.abs(delta)}% PDI) — Switch Molecule`
                      : "⚖️ Stable (0% PDI Change)"}
                  </div>
                  {detections.some((d) => !d.is_healthy) && (
                    <button
                      type="button"
                      className="dash-compare-upload-btn"
                      onClick={() => {
                        const target = !scanA.is_healthy
                          ? scanA
                          : detections.find((d) => !d.is_healthy);
                        if (target) setRecoveryTarget(target);
                      }}
                    >
                      📸 Upload Follow-Up Leaf
                    </button>
                  )}
                </div>
              </div>

              <div className="dash-compare-grid">
                <div className="compare-slot">
                  <label htmlFor="cmp-a">Baseline Scan (Day 0)</label>
                  <select
                    id="cmp-a"
                    value={Math.min(compareIdxA, detections.length - 1)}
                    onChange={(e) => setCompareIdxA(Number(e.target.value))}
                  >
                    {detections.slice(0, 20).map((d, idx) => (
                      <option key={d.id || idx} value={idx}>
                        {d.crop} — {d.disease} ({d.detected_at || `Scan #${idx + 1}`})
                      </option>
                    ))}
                  </select>
                  <div className="compare-slot-stats">
                    <span>PDI: <strong>{pdiA}%</strong></span>
                    <span>ICAR: <strong>Grade {gradeA}</strong></span>
                    <span>Severity: <strong>{scanA.severity}</strong></span>
                  </div>
                </div>

                <div className="compare-arrow-mid">→</div>

                <div className="compare-slot">
                  <label htmlFor="cmp-b">Follow-Up Scan (Day 7 / Latest)</label>
                  <select
                    id="cmp-b"
                    value={Math.min(compareIdxB, detections.length - 1)}
                    onChange={(e) => setCompareIdxB(Number(e.target.value))}
                  >
                    {detections.slice(0, 20).map((d, idx) => (
                      <option key={d.id || idx} value={idx}>
                        {d.crop} — {d.disease} ({d.detected_at || `Scan #${idx + 1}`})
                      </option>
                    ))}
                  </select>
                  <div className="compare-slot-stats">
                    <span>PDI: <strong>{pdiB}%</strong></span>
                    <span>ICAR: <strong>Grade {gradeB}</strong></span>
                    <span>Severity: <strong>{scanB.severity}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* DETECT PROMPT BOX */}
        <div className="detection-box">
          <div className="detection-icon">🔬</div>

          <div className="detection-text">
            <h2>{t("dashCheckCropTitle", lang)}</h2>
            <p>{t("dashCheckCropDesc", lang)}</p>
          </div>

          <button
            className="start-btn"
            onClick={() => {
              window.location.href = "/#detect";
            }}
          >
            {t("dashStartDetect", lang)}
          </button>
        </div>

        {/* RECENT RESULTS */}
        <section className="recent-section">
          <div className="section-title">
            <div>
              <h2>{t("dashRecentTitle", lang)}</h2>
              <p>{t("dashRecentSub", lang)}</p>
            </div>

            {detections.length > 5 && (
              <button
                className="view-btn"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? t("dashShowLess", lang) : t("dashViewAll", lang)}
              </button>
            )}
          </div>

          {loading ? (
            <div className="dashboard-loading-state">
              <p>⏳ {t("dashLoading", lang)}</p>
            </div>
          ) : error ? (
            <div className="dashboard-error-state">
              <p>⚠️ {error}</p>
            </div>
          ) : detections.length === 0 ? (
            <div className="dashboard-empty-state">
              <div className="empty-icon">🍃</div>
              <h3>{t("dashNoScans", lang)}</h3>
              <p>{t("dashNoScansSub", lang)}</p>
              <button
                className="start-btn"
                onClick={() => {
                  window.location.href = "/#detect";
                }}
              >
                {t("dashBtnDetect", lang)}
              </button>
            </div>
          ) : (
            <div className="table">
              <div className="table-header">
                <span>{t("dashColCrop", lang)}</span>
                <span>{t("dashColDisease", lang)}</span>
                <span>{t("dashColConfidence", lang)}</span>
                <span>{t("dashColDate", lang)}</span>
                <span>{t("dashColStatus", lang)}</span>
                <span>{t("dashColPrescription", lang)}</span>
              </div>

              {(showAll ? detections : detections.slice(0, 5)).map((item) => (
                <div key={item.id} className="table-row">
                  <span className="cell-crop">
                    {CROP_THUMBS[item.crop] ? (
                      <img src={CROP_THUMBS[item.crop]} alt={item.crop} className="crop-row-thumb" />
                    ) : (
                      <span className="crop-row-emoji">🌿</span>
                    )}
                    <span className="crop-name-text">{translateCrop(item.crop, lang)}</span>
                  </span>
                  <span className="cell-disease">
                    {translateDisease(item.disease, lang)}
                  </span>
                  <span className="cell-confidence">
                    <strong>{item.confidence}%</strong>
                  </span>
                  <span className="cell-date">
                    {item.detected_at || "—"}
                  </span>
                  <span>
                    {item.is_healthy ? (
                      <span className="healthy-status">
                        ✅ {t("dashStatusHealthy", lang)}
                      </span>
                    ) : (
                      <span className="warning-status">
                        ⚠️ {t("dashStatusDetected", lang)}
                      </span>
                    )}
                  </span>
                  <span className="cell-prescription">
                    <button
                      type="button"
                      className="dash-print-slip-btn"
                      onClick={() => setSelectedRxItem(item)}
                      title={t("dashBtnSlip", lang)}
                    >
                      {t("dashBtnSlip", lang)}
                    </button>
                    {!item.is_healthy && (
                      <button
                        type="button"
                        className="dash-recovery-check-btn"
                        onClick={() => setRecoveryTarget(item)}
                        title="Upload a follow-up leaf photo to check recovery"
                      >
                        🔄 Recovery
                      </button>
                    )}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* DASHBOARD PRESCRIPTION MODAL */}
      <PrescriptionModal
        isOpen={!!selectedRxItem}
        onClose={() => setSelectedRxItem(null)}
        result={selectedRxItem}
        lang={lang}
      />

      {/* FOLLOW-UP RECOVERY CHECK MODAL */}
      <RecoveryCheckModal
        isOpen={!!recoveryTarget}
        onClose={() => setRecoveryTarget(null)}
        baseline={recoveryTarget}
        infectedScans={detections.filter((d) => !d.is_healthy)}
        userEmail={user?.email}
        onSuccess={fetchDashboardData}
      />
    </div>
  );
}

export default Dashboard;