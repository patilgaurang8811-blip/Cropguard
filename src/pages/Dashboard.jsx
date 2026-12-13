import { useState, useEffect } from "react";
import { API_BASE_URL } from "../config";
import "./Dashboard.css";
import PrescriptionModal from "../components/PrescriptionModal";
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

  // Multi-language state
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("cropguard_lang") || "en";
  });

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

  useEffect(() => {
    async function fetchDashboardData() {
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
    }

    fetchDashboardData();
  }, [user?.email]);

  return (
    <div className="dashboard">
      {/* TOP BAR */}
      <header className="dashboard-header">
        <a href="/" className="dashboard-logo" style={{ textDecoration: "none", color: "inherit" }}>
          🌿 Crop<span>Guard</span>
        </a>

        <div className="dashboard-actions">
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
            <button
              onClick={() => {
                window.location.href = "/";
              }}
            >
              🏠 {t("navHome", lang)}
            </button>

            <span className="user-badge">
              👤 {userName}
            </span>

            <button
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

          <button
            className="detect-btn"
            onClick={() => {
              window.location.href = "/#detect";
            }}
          >
            {t("dashBtnDetect", lang)}
          </button>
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
    </div>
  );
}

export default Dashboard;