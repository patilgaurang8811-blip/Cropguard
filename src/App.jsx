import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import PrescriptionModal from "./components/PrescriptionModal";
import OcrScanner from "./components/OcrScanner";
import ClimateAlertCenter from "./components/ClimateAlertCenter";
import LeafCompareSlider from "./components/LeafCompareSlider";
import SeverityGaugeAndCalculator from "./components/SeverityGaugeAndCalculator";
import ModelValidationModal from "./components/ModelValidationModal";
import ClimateRiskSimulator from "./components/ClimateRiskSimulator";
import AskCropGuardBubble from "./components/AskCropGuardBubble";
import { getPrescriptionForDisease } from "./prescriptionData";
import { t, translateCrop, translateDisease, translateSeverity, translatePhrase } from "./translations";
import { API_BASE_URL } from "./config";

const SUPPORTED_CROPS = [
  // Major Indian Lifeline & Cash Crops
  { name: "Rice (Paddy)", labelEn: "Rice (Paddy)", labelHi: "धान / चावल", labelMr: "भात / तांदूळ", img: "/images/crop-rice.svg", count: "4 Diseases" },
  { name: "Cotton", labelEn: "Cotton", labelHi: "कपास", labelMr: "कापूस", img: "/images/crop-cotton.svg", count: "3 Diseases" },
  { name: "Sugarcane", labelEn: "Sugarcane", labelHi: "गन्ना", labelMr: "ऊस", img: "/images/crop-sugarcane.svg", count: "3 Diseases" },
  { name: "Wheat", labelEn: "Wheat", labelHi: "गेहूं", labelMr: "गहू", img: "/images/crop-wheat.svg", count: "3 Diseases" },
  { name: "Chilli", labelEn: "Chilli", labelHi: "हरी मिर्च", labelMr: "मिरची", img: "/images/crop-chilli.svg", count: "3 Diseases" },
  { name: "Onion", labelEn: "Onion", labelHi: "प्याज", labelMr: "कांदा", img: "/images/crop-onion.svg", count: "2 Diseases" },
  { name: "Groundnut", labelEn: "Groundnut", labelHi: "मूंगफली", labelMr: "भुईमूग", img: "/images/crop-groundnut.svg", count: "2 Diseases" },
  { name: "Soybean", labelEn: "Soybean", labelHi: "सोयाबीन", labelMr: "सोयाबीन", img: "/images/crop-soybean.svg", count: "2 Diseases" },
  { name: "Chickpea", labelEn: "Gram / Chickpea", labelHi: "चना", labelMr: "हरभरा / चना", img: "/images/crop-gram.svg", count: "2 Diseases" },
  { name: "Mustard", labelEn: "Mustard", labelHi: "सरसों", labelMr: "मोहरी / सरसों", img: "/images/crop-mustard.svg", count: "2 Diseases" },
  { name: "Okra", labelEn: "Okra (Bhindi)", labelHi: "भिंडी", labelMr: "भेंडी", img: "/images/crop-okra.svg", count: "2 Diseases" },
  { name: "Mango", labelEn: "Mango", labelHi: "आम", labelMr: "आंबा", img: "/images/crop-mango.svg", count: "2 Diseases" },

  // PlantVillage & Horticultural Crops
  { name: "Tomato", labelEn: "Tomato", labelHi: "टमाटर", labelMr: "टोमॅटो", img: "/images/crop-tomato.jpg", count: "10 Diseases" },
  { name: "Potato", labelEn: "Potato", labelHi: "आलू", labelMr: "बटाटा", img: "/images/crop-potato.jpg", count: "3 Diseases" },
  { name: "Corn (Maize)", labelEn: "Corn", labelHi: "मक्का", labelMr: "मका", img: "/images/crop-corn.jpg", count: "4 Diseases" },
  { name: "Pepper (Bell)", labelEn: "Bell Pepper", labelHi: "शिमला मिर्च", labelMr: "ढोबळी मिरची", img: "/images/crop-pepper.jpg", count: "2 Diseases" },
  { name: "Grape", labelEn: "Grape", labelHi: "अंगूर", labelMr: "द्राक्ष", img: "/images/crop-grape.jpg", count: "4 Diseases" },
  { name: "Apple", labelEn: "Apple", labelHi: "सेब", labelMr: "सफरचंद", img: "/images/crop-apple.jpg", count: "4 Diseases" },
  { name: "Strawberry", labelEn: "Strawberry", labelHi: "स्ट्रॉबेरी", labelMr: "स्ट्रॉबेरी", img: "/images/crop-strawberry.jpg", count: "2 Diseases" }
];

const QUICK_SAMPLES = [
  {
    id: "rice_blast",
    crop: "Rice (Paddy)",
    fileName: "sample-rice-blast.jpg",
    src: "/images/sample-rice-blast.jpg",
    labelKey: "sampleRiceBlast",
    badge: "Blast Spindle"
  },
  {
    id: "cotton_blight",
    crop: "Cotton",
    fileName: "sample-cotton-blight.jpg",
    src: "/images/sample-cotton-blight.jpg",
    labelKey: "sampleCottonBlight",
    badge: "Angular Blight"
  },
  {
    id: "early_blight",
    crop: "Tomato",
    fileName: "tomato-early-blight-sample.jpg",
    src: "/images/sample-early-blight.jpg",
    labelKey: "sampleEarlyBlight",
    badge: "Foliar Blight"
  },
  {
    id: "late_blight",
    crop: "Tomato",
    fileName: "tomato-late-blight-sample.jpg",
    src: "/images/sample-late-blight.jpg",
    labelKey: "sampleLateBlight",
    badge: "High Threat"
  },
  {
    id: "healthy_leaf",
    crop: "Tomato",
    fileName: "tomato-healthy-sample.jpg",
    src: "/images/sample-healthy-leaf.jpg",
    labelKey: "sampleHealthy",
    badge: "Clean Foliage"
  },
  {
    id: "corn_blight",
    crop: "Corn (Maize)",
    fileName: "corn-leaf-blight-sample.jpg",
    src: "/images/sample-corn-blight.jpg",
    labelKey: "sampleCornBlight",
    badge: "Leaf Lesion"
  }
];

function App() {

  const isLoggedIn = localStorage.getItem("cropguardUser");

  // Language state: "en" | "hi" | "mr"
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("cropguard_lang") || "en";
  });

  function handleLanguageChange(newLang) {
    setLang(newLang);
    localStorage.setItem("cropguard_lang", newLang);
  }

  if (window.location.pathname === "/login")  {
  return <Login />;
}

if (window.location.pathname === "/dashboard") {
  return <Dashboard />;
}

if (window.location.pathname === "/register") {
  return <Register />;
}

if (window.location.pathname === "/ocr") {
  return <OcrScanner onClose={() => { window.location.href = "/"; }} />;
}

  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
const [imagePreview, setImagePreview] = useState(null);
const [loading, setLoading] = useState(false);
const [result, setResult] = useState(null);
const [error, setError] = useState("");
const [nonPlantWarning, setNonPlantWarning] = useState("");
const [isPrescriptionOpen, setIsPrescriptionOpen] = useState(false);
const [viewMode, setViewMode] = useState("scan"); // "scan" | "report"
const [showOcrScanner, setShowOcrScanner] = useState(false);
const [isNavMenuOpen, setIsNavMenuOpen] = useState(false);
const [loadingStage, setLoadingStage] = useState("");

// Live Climate-Shift Notification Center
const [isClimateAlertOpen, setIsClimateAlertOpen] = useState(false);
const [alertConfig, setAlertConfig] = useState(() => {
  try {
    const saved = localStorage.getItem("cropguard_alert_config");
    return saved ? JSON.parse(saved) : { alertsEnabled: false, crop: "Tomato", location: "Maharashtra (Western / Deccan)", lat: 19.076, lon: 72.8777, subscriptionId: "" };
  } catch {
    return { alertsEnabled: false, crop: "Tomato", location: "Maharashtra (Western / Deccan)", lat: 19.076, lon: 72.8777, subscriptionId: "" };
  }
});
const [climateAssessment, setClimateAssessment] = useState(null);
const [alertHistory, setAlertHistory] = useState([]);
const [alertLoading, setAlertLoading] = useState(false);
const [alertError, setAlertError] = useState("");
const [unreadAlerts, setUnreadAlerts] = useState(0);
const [activeAlertToast, setActiveAlertToast] = useState(null);
const [alertDeliveryStatus, setAlertDeliveryStatus] = useState(null);

// Dark Field Command Theme & Scan Pipeline Step
const [darkMode, setDarkMode] = useState(() => localStorage.getItem("cropguard_theme") === "dark");
const [scanStep, setScanStep] = useState(0);
const [isModelModalOpen, setIsModelModalOpen] = useState(false);

useEffect(() => {
  if (darkMode) {
    document.body.classList.add("dark-command");
    localStorage.setItem("cropguard_theme", "dark");
  } else {
    document.body.classList.remove("dark-command");
    localStorage.setItem("cropguard_theme", "light");
  }
}, [darkMode]);

useEffect(() => {
  if (!loading) {
    setScanStep(0);
    return;
  }
  setScanStep(1);
  const t1 = setTimeout(() => setScanStep(2), 550);
  const t2 = setTimeout(() => setScanStep(3), 1200);
  const t3 = setTimeout(() => setScanStep(4), 1900);
  return () => {
    clearTimeout(t1);
    clearTimeout(t2);
    clearTimeout(t3);
  };
}, [loading]);
const [activeDossierTab, setActiveDossierTab] = useState("treatment"); // "treatment" | "symptoms" | "organic" | "weather" | "all"
const [isAdvancedPriorsOpen, setIsAdvancedPriorsOpen] = useState(false);
const [isSpeaking, setIsSpeaking] = useState(false);
const [isSpecimenZoomed, setIsSpecimenZoomed] = useState(false);
const [specimenViewMode, setSpecimenViewMode] = useState("original"); // "original" | "xai" | "lesion"

// Live Weather Radar Station
const [weatherData, setWeatherData] = useState(null);
const [weatherLoading, setWeatherLoading] = useState(false);
const [weatherError, setWeatherError] = useState("");
const [weatherSearchQuery, setWeatherSearchQuery] = useState("");
const [weatherSyncToast, setWeatherSyncToast] = useState("");
const [isWeatherStationOpen, setIsWeatherStationOpen] = useState(true);

// Optional crop conditions
const [cropType, setCropType] = useState("Tomato");
const [soilType, setSoilType] = useState("");
const [soilMoisture, setSoilMoisture] = useState("");
const [temperature, setTemperature] = useState("");
const [humidity, setHumidity] = useState("");
const [rainfall, setRainfall] = useState("");
const [growthStage, setGrowthStage] = useState("");
const [wateringMethod, setWateringMethod] = useState("");
const [fertilizer, setFertilizer] = useState("");
const [location, setLocation] = useState("Maharashtra (Western / Deccan)");
const [detectingLocation, setDetectingLocation] = useState(false);
const [liveLocationData, setLiveLocationData] = useState(null);
const [locationError, setLocationError] = useState("");

  // Backend API URL
  // We will connect our Python backend here later.
  const API_URL = `${API_BASE_URL}/predict`;

  // Revoke the preview object URL when the component unmounts
  // (or right before it changes) so we don't leak memory.
  useEffect(() => {
  return () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
  };
}, [imagePreview]);


useEffect(() => {
  const params = new URLSearchParams(window.location.search);

  if (params.get("detect") === "true") {
    setTimeout(() => {
      const detectSection = document.getElementById("detect");

      if (detectSection) {
        detectSection.scrollIntoView({
          behavior: "smooth"
        });
      }
    }, 300);
  }
}, []);
  // -----------------------------------------
  // IMAGE UPLOAD
  // -----------------------------------------

  function handleImageChange(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    // Check image type
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    // Check file size
    if (file.size > 10 * 1024 * 1024) {
      setError("Image size should be less than 10 MB.");
      return;
    }

    setError("");
    setNonPlantWarning("");
    setResult(null);
    setSelectedFile(file);

    // Revoke the previous preview URL (if any) before creating a new one,
    // otherwise every re-upload leaks the old object URL.
    setImagePreview((prevPreview) => {
      if (prevPreview) {
        URL.revokeObjectURL(prevPreview);
      }
      return URL.createObjectURL(file);
    });
  }

  // -----------------------------------------
  // OPEN FILE SELECTOR
  // -----------------------------------------

  function openFileSelector() {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  }

  // -----------------------------------------
  // REMOVE IMAGE
  // -----------------------------------------

  function removeImage() {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedFile(null);
    setImagePreview(null);
    setResult(null);
    setViewMode("scan");
    setError("");
    setNonPlantWarning("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  // -----------------------------------------
  // LOAD QUICK SAMPLE SPECIMEN
  // -----------------------------------------

  async function loadSampleImage(sample) {
    try {
      setLoading(true);
      setError("");
    setNonPlantWarning("");
      setResult(null);
      setViewMode("scan");

      const response = await fetch(sample.src);
      const blob = await response.blob();
      const file = new File([blob], sample.fileName, { type: "image/jpeg" });
      setSelectedFile(file);
      setCropType(sample.crop);

      setImagePreview((prev) => {
        if (prev && prev.startsWith("blob:")) {
          URL.revokeObjectURL(prev);
        }
        return sample.src;
      });

      setLoading(false);
    } catch (err) {
      console.error("Error loading sample image:", err);
      setLoading(false);
    }
  }

  // -----------------------------------------
  // LIVE GPS & LOCATION DETECTION
  // -----------------------------------------

  function clearLiveLocation() {
    setLiveLocationData(null);
    setLocationError("");
    setLocation("Maharashtra (Western / Deccan)");
  }

  function mapZoneFromState(state, district) {
    const s = (state || "").toLowerCase();
    const d = (district || "").toLowerCase();

    if (s.includes("maharashtra") || s.includes("deccan") || d.includes("pune") || d.includes("nashik") || d.includes("nagpur")) {
      return "Maharashtra (Western / Deccan)";
    } else if (s.includes("punjab") || s.includes("haryana") || s.includes("uttar pradesh") || s.includes("bihar") || s.includes("delhi") || s.includes("up")) {
      return "Northern Plains (Punjab, Haryana, UP, Bihar)";
    } else if (s.includes("gujarat") || s.includes("rajasthan")) {
      return "Gujarat & Western Arid";
    } else if (s.includes("madhya pradesh") || s.includes("chhattisgarh") || s.includes("mp")) {
      return "Central India (Madhya Pradesh, Chhattisgarh)";
    } else if (s.includes("karnataka") || s.includes("andhra") || s.includes("telangana") || s.includes("tamil nadu") || s.includes("kerala")) {
      return "South India (Karnataka, AP, Telangana, Tamil Nadu)";
    } else if (s.includes("himachal") || s.includes("kashmir") || s.includes("ladakh") || s.includes("uttarakhand")) {
      return "Hilly / Temperate (HP, J&K, Uttarakhand)";
    }
    return "Other / General Region";
  }

  async function detectLiveLocation() {
    if (!navigator.geolocation) {
      setLocationError(t("geoNotSupported", lang));
      return;
    }

    setDetectingLocation(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        try {
          // Attempt 1: Call backend helper for coordinated reverse geocode + weather sync
          let data = null;
          try {
            const resp = await fetch(`${API_BASE_URL}/api/live-location?lat=${lat}&lon=${lon}`);
            if (resp.ok) {
              const json = await resp.json();
              if (json && json.success) {
                data = json;
              }
            }
          } catch (e) {
            console.warn("Backend live location endpoint unavailable, using client fallback:", e);
          }

          // Fallback if backend API call was unreachable
          if (!data) {
            let city = "";
            let district = "";
            let state = "";
            let country = "";

            try {
              const bgResp = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
              if (bgResp.ok) {
                const bgData = await bgResp.json();
                city = bgData.city || bgData.locality || "";
                state = bgData.principalSubdivision || "";
                country = bgData.countryName || "";
                const adminLevels = bgData.localityInfo?.administrative || [];
                for (const item of adminLevels) {
                  if (item.name?.toLowerCase().includes("district") || item.adminLevel === 5) {
                    district = item.name;
                    break;
                  }
                }
              }
            } catch (err) {
              console.warn("BigDataCloud fallback failed:", err);
            }

            const parts = [city, district, state, country].filter(Boolean);
            const exact_location = parts.length > 0 ? parts.join(", ") : `Lat: ${lat.toFixed(3)}, Lon: ${lon.toFixed(3)}`;
            const agro_zone = mapZoneFromState(state, district);

            let tempVal = null;
            let humVal = null;

            try {
              const meteoResp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m`);
              if (meteoResp.ok) {
                const meteoData = await meteoResp.json();
                if (meteoData?.current?.temperature_2m !== undefined) {
                  tempVal = Math.round(meteoData.current.temperature_2m);
                }
                if (meteoData?.current?.relative_humidity_2m !== undefined) {
                  humVal = Math.round(meteoData.current.relative_humidity_2m);
                }
              }
            } catch (err) {
              console.warn("Meteo fallback failed:", err);
            }

            data = {
              success: true,
              coords: { lat, lon },
              city,
              district,
              state,
              country,
              exact_location,
              agro_zone,
              temperature: tempVal,
              humidity: humVal
            };
          }

          // Update state with resolved location & microclimate data
          setLiveLocationData(data);
          const detectedZone = data.agro_zone || "Maharashtra (Western / Deccan)";
          const locationLabel = data.exact_location ? `${data.exact_location} (${detectedZone})` : detectedZone;
          setLocation(locationLabel);

          if (data.temperature !== null && data.temperature !== undefined) {
            setTemperature(String(data.temperature));
          }
          if (data.humidity !== null && data.humidity !== undefined) {
            setHumidity(String(data.humidity));
          }

          // Trigger live weather radar sync with precise GPS
          fetchLiveWeather({ lat, lon, city: data.exact_location || data.city });

          setDetectingLocation(false);
        } catch (fetchErr) {
          console.error("Error resolving live location:", fetchErr);
          setLocationError(t("geoUnavailable", lang));
          setDetectingLocation(false);
        }
      },
      (err) => {
        setDetectingLocation(false);
        if (err.code === 1) {
          setLocationError(t("geoPermissionDenied", lang));
        } else if (err.code === 3) {
          setLocationError(t("geoTimeout", lang));
        } else {
          setLocationError(t("geoUnavailable", lang));
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  }

  // -----------------------------------------
  // LIVE WEATHER RADAR FETCHING
  // -----------------------------------------

  const fetchLiveWeather = useCallback(async ({ lat, lon, city, region } = {}) => {
    try {
      setWeatherLoading(true);
      setWeatherError("");

      let queryStr = "";
      if (lat !== undefined && lon !== undefined) {
        queryStr = `lat=${lat}&lon=${lon}`;
      } else if (city) {
        queryStr = `city=${encodeURIComponent(city)}`;
      } else if (region) {
        queryStr = `region=${encodeURIComponent(region)}`;
      } else {
        queryStr = `region=${encodeURIComponent(location || "Maharashtra (Western / Deccan)")}`;
      }

      let data = null;
      try {
        const resp = await fetch(`${API_BASE_URL}/api/weather?${queryStr}`);
        if (resp.ok) {
          const json = await resp.json();
          if (json && json.success) {
            data = json;
          }
        }
      } catch (e) {
        console.warn("Backend weather API unreachable, switching to direct client fallback:", e);
      }

      // Client direct Open-Meteo fallback if backend API is offline
      if (!data) {
        const targetLat = lat !== undefined ? lat : 18.52;
        const targetLon = lon !== undefined ? lon : 73.85;
        const meteoResp = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${targetLat}&longitude=${targetLon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`
        );
        if (meteoResp.ok) {
          const mData = await meteoResp.json();
          const curr = mData.current || {};
          const dly = mData.daily || {};
          const tVal = Math.round(curr.temperature_2m ?? 25);
          const hVal = Math.round(curr.relative_humidity_2m ?? 50);
          data = {
            success: true,
            place_name: city || region || (lat ? `Location (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)` : "Maharashtra (Western / Deccan)"),
            coords: { lat: targetLat, lon: targetLon },
            temperature: tVal,
            feels_like: Math.round(curr.apparent_temperature ?? tVal),
            temp_max: Math.round(dly.temperature_2m_max?.[0] ?? (tVal + 3)),
            temp_min: Math.round(dly.temperature_2m_min?.[0] ?? (tVal - 7)),
            humidity: hVal,
            wind_speed: curr.wind_speed_10m || 0,
            precipitation: curr.precipitation || 0,
            condition: { en: "Live Satellite Sky", hi: "मौसम स्थिति", mr: "हवामान स्थिती", icon: "🌤️" },
            disease_risk: {
              level: hVal >= 75 ? "HIGH_FUNGAL" : "FAVORABLE",
              title: {
                en: hVal >= 75 ? "High Foliar Fungal Threat" : "Favorable Foliar Weather",
                hi: hVal >= 75 ? "उच्च फफूंद रोग जोखिम (झुलसा/गेरुई)" : "फसल अनुकूल सामान्य मौसम",
                mr: hVal >= 75 ? "उच्च बुरशीजन्य रोग धोका (करपा/तांबेरा)" : "पिकासाठी अनुकूल हवामान"
              },
              desc: {
                en: `Live field microclimate: ${tVal}°C, ${hVal}% RH.`,
                hi: `खेत का मौसम: ${tVal}°C, ${hVal}% आर्द्रता।`,
                mr: `शेतातील हवामान: ${tVal}°C, ${hVal}% आर्द्रता.`
              }
            },
            forecast: []
          };
        }
      }

      if (data) {
        setWeatherData(data);
      }
    } catch (err) {
      console.error("Live weather error:", err);
      setWeatherError("Could not retrieve live weather.");
    } finally {
      setWeatherLoading(false);
    }
  }, [location]);

  function autoFillWeatherToForm() {
    if (!weatherData) return;
    if (weatherData.temperature !== undefined && weatherData.temperature !== null) {
      setTemperature(String(weatherData.temperature));
    }
    if (weatherData.humidity !== undefined && weatherData.humidity !== null) {
      setHumidity(String(weatherData.humidity));
    }
    if (weatherData.precipitation > 2.0) {
      setRainfall("High");
    } else if (weatherData.precipitation > 0.2) {
      setRainfall("Medium");
    } else {
      setRainfall("Low");
    }
    setWeatherSyncToast(t("weatherAppliedToast", lang));
    setTimeout(() => setWeatherSyncToast(""), 3500);
  }

  function handleWeatherSearch(e) {
    if (e) e.preventDefault();
    if (!weatherSearchQuery.trim()) return;
    fetchLiveWeather({ city: weatherSearchQuery.trim() });
  }

  // Load initial live weather on component mount
  useEffect(() => {
    fetchLiveWeather({ region: "Maharashtra (Western / Deccan)" });
  }, []);

  // Keep alertConfig coordinates synced when live GPS or weather location updates
  useEffect(() => {
    if (liveLocationData?.coords) {
      setAlertConfig((prev) => {
        const updated = {
          ...prev,
          lat: liveLocationData.coords.lat,
          lon: liveLocationData.coords.lon,
          location: liveLocationData.place_name || location || prev.location
        };
        localStorage.setItem("cropguard_alert_config", JSON.stringify(updated));
        return updated;
      });
    }
  }, [liveLocationData, location]);

  // Helper: convert VAPID base64 string to Uint8Array
  function urlBase64ToUint8Array(base64String) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  // Helper: trigger native browser / Service Worker OS notification
  const triggerBrowserNotification = useCallback(async (title, body) => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission !== "granted") return;

    try {
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && reg.showNotification) {
          await reg.showNotification(title, {
            body,
            icon: "/favicon.svg",
            tag: "cropguard-climate-alert",
            renotify: true
          });
          return;
        }
      }
      new Notification(title, { body, icon: "/favicon.svg" });
    } catch (e) {
      console.warn("Notification display warning:", e);
    }
  }, []);

  const fetchAlertHistory = useCallback(async (subId) => {
    try {
      let emailParam = "";
      try {
        const storedUser = localStorage.getItem("cropguardUser");
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          if (parsed?.email) emailParam = `&user_email=${encodeURIComponent(parsed.email)}`;
        }
      } catch {
        // ignore
      }
      const res = await fetch(`${API_BASE_URL}/api/climate-alerts/history?subscription_id=${encodeURIComponent(subId || "")}${emailParam}`);
      const data = await res.json();
      if (data.success) {
        setAlertHistory(data.alerts || []);
      }
    } catch {
      // ignore history errors
    }
  }, []);

  const checkClimateAlertsNow = useCallback(async (cropOverride = null, showToastIfAlert = true) => {
    setAlertLoading(true);
    setAlertError("");
    try {
      const coords = liveLocationData?.coords || weatherData?.coords || { lat: alertConfig.lat || 19.076, lon: alertConfig.lon || 72.8777 };
      const locName = liveLocationData?.place_name || weatherData?.place_name || alertConfig.location || location;
      const cropToUse = cropOverride || alertConfig.crop || cropType || "Tomato";
      const subId = alertConfig.subscriptionId || "";

      const res = await fetch(
        `${API_BASE_URL}/api/climate-alerts/check?subscription_id=${encodeURIComponent(subId)}&lat=${coords.lat}&lon=${coords.lon}&crop=${encodeURIComponent(cropToUse)}&location=${encodeURIComponent(locName)}`
      );
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Could not check climate alerts.");

      setClimateAssessment(data.assessment);
      if (subId) fetchAlertHistory(subId);

      if (showToastIfAlert && (data.assessment.urgency === "URGENT" || data.assessment.urgency === "WATCH")) {
        setUnreadAlerts((n) => (n === 0 ? 1 : n));
        setActiveAlertToast(data.assessment);
        if (data.notified) {
          triggerBrowserNotification(
            data.assessment.notification?.title,
            data.assessment.notification?.body
          );
        }
      }
    } catch (err) {
      setAlertError(err.message || "Failed to check climate forecast.");
    } finally {
      setAlertLoading(false);
    }
  }, [alertConfig, cropType, fetchAlertHistory, liveLocationData, location, triggerBrowserNotification, weatherData]);

  async function enableLiveClimateAlerts(selectedCropName, customWaKey = null) {
    setAlertLoading(true);
    setAlertError("");
    try {
      // 1. Request browser notification permission
      let pushSubscription = null;
      if ("Notification" in window && Notification.permission === "default") {
        await Notification.requestPermission();
      }

      // 2. Register Service Worker & Web Push subscription if granted
      if ("serviceWorker" in navigator && "Notification" in window && Notification.permission === "granted") {
        try {
          const registration = await navigator.serviceWorker.register("/sw.js");
          await navigator.serviceWorker.ready;
          if ("PushManager" in window) {
            const keyRes = await fetch(`${API_BASE_URL}/api/climate-alerts/vapid-public-key`);
            const keyData = await keyRes.json();
            if (keyData.public_key) {
              const existingSub = await registration.pushManager.getSubscription();
              if (existingSub) {
                pushSubscription = existingSub.toJSON();
              } else {
                const newSub = await registration.pushManager.subscribe({
                  userVisibleOnly: true,
                  applicationServerKey: urlBase64ToUint8Array(keyData.public_key)
                });
                pushSubscription = newSub.toJSON();
              }
            }
          }
        } catch (swErr) {
          console.warn("SW/Push setup fallback to foreground notifications:", swErr);
        }
      }

      const coords = liveLocationData?.coords || weatherData?.coords || { lat: alertConfig.lat || 19.076, lon: alertConfig.lon || 72.8777 };
      const locName = liveLocationData?.place_name || weatherData?.place_name || alertConfig.location || location;
      let userEmail = null;
      let userPhone = null;
      try {
        const storedUser = localStorage.getItem("cropguardUser");
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          userEmail = parsedUser?.email || null;
          userPhone = parsedUser?.phone || null;
        }
      } catch {
        // ignore
      }

      const waKeyToUse = customWaKey !== null ? customWaKey : (alertConfig?.callmebotApikey || "");

      const res = await fetch(`${API_BASE_URL}/api/climate-alerts/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subscription_id: alertConfig.subscriptionId || undefined,
          user_email: userEmail,
          user_phone: userPhone,
          callmebot_apikey: waKeyToUse || undefined,
          location: locName,
          lat: coords.lat,
          lon: coords.lon,
          crop: selectedCropName,
          push_subscription: pushSubscription
        })
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Could not enable climate alerts.");

      const nextConfig = {
        ...alertConfig,
        alertsEnabled: true,
        subscriptionId: data.subscription_id,
        crop: selectedCropName,
        location: locName,
        lat: coords.lat,
        lon: coords.lon,
        callmebotApikey: waKeyToUse
      };
      setAlertConfig(nextConfig);
      localStorage.setItem("cropguard_alert_config", JSON.stringify(nextConfig));
      setClimateAssessment(data.assessment);
      fetchAlertHistory(data.subscription_id);

      // Immediately fire notification on activation
      if (data.assessment.urgency === "URGENT" || data.assessment.urgency === "WATCH") {
        setUnreadAlerts((n) => n + 1);
        setActiveAlertToast(data.assessment);
        triggerBrowserNotification(
          data.assessment.notification?.title,
          data.assessment.notification?.body
        );
      } else {
        triggerBrowserNotification(
          `🔔 Live Climate Alerts Active (${selectedCropName})`,
          `Monitoring ${locName}. Current ${data.assessment.current?.temperature}°C, ${data.assessment.current?.humidity}% RH.`
        );
      }
    } catch (err) {
      setAlertError(err.message || "Could not activate live climate alerts.");
    } finally {
      setAlertLoading(false);
    }
  }

  async function disableLiveClimateAlerts() {
    const nextConfig = { ...alertConfig, alertsEnabled: false };
    setAlertConfig(nextConfig);
    localStorage.setItem("cropguard_alert_config", JSON.stringify(nextConfig));
    if (alertConfig.subscriptionId) {
      fetch(`${API_BASE_URL}/api/climate-alerts/unsubscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription_id: alertConfig.subscriptionId })
      }).catch(() => {});
    }
  }

  async function triggerTestClimateAlert(selectedCropName, customWaKey = null) {
    setAlertLoading(true);
    setAlertError("");
    try {
      if ("Notification" in window && Notification.permission === "default") {
        await Notification.requestPermission();
      }
      const locName = liveLocationData?.place_name || weatherData?.place_name || alertConfig.location || location;
      let userEmail = null;
      let userPhone = null;
      try {
        const storedUser = localStorage.getItem("cropguardUser");
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          userEmail = parsedUser?.email || null;
          userPhone = parsedUser?.phone || null;
        }
      } catch {
        // ignore
      }
      const waKeyToUse = customWaKey !== null ? customWaKey : (alertConfig?.callmebotApikey || "");
      const res = await fetch(`${API_BASE_URL}/api/climate-alerts/test`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subscription_id: alertConfig.subscriptionId || undefined,
          user_email: userEmail,
          user_phone: userPhone,
          callmebot_apikey: waKeyToUse || undefined,
          crop: selectedCropName,
          location: locName
        })
      });
      const data = await res.json();
      if (data.success && data.assessment) {
        setClimateAssessment(data.assessment);
        setAlertDeliveryStatus({
          emailSent: data.email_sent,
          emailNote: data.email_note,
          whatsappSent: data.whatsapp_sent,
          whatsappNote: data.whatsapp_note,
          pushSent: data.push_sent
        });
        setUnreadAlerts((n) => n + 1);
        setActiveAlertToast(data.assessment);
        triggerBrowserNotification(
          data.assessment.notification?.title,
          data.assessment.notification?.body
        );
      }
    } catch (err) {
      setAlertError(err.message || "Could not trigger test notification.");
    } finally {
      setAlertLoading(false);
    }
  }

  // Automatic check on page load + every 15 minutes when live alerts are enabled
  useEffect(() => {
    if (!alertConfig?.alertsEnabled) return;
    checkClimateAlertsNow(alertConfig.crop, true);
    const interval = setInterval(() => {
      checkClimateAlertsNow(alertConfig.crop, true);
    }, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, [alertConfig?.alertsEnabled]);

  // Automatically sync logged-in user's email & 10-digit phone once to alert subscription
  useEffect(() => {
    let parsedUser = null;
    try {
      const raw = localStorage.getItem("cropguardUser");
      if (raw) parsedUser = JSON.parse(raw);
    } catch {
      parsedUser = null;
    }

    if (!parsedUser?.email) return;
    if (alertConfig?.syncedForEmail === parsedUser.email) return;

    fetch(`${API_BASE_URL}/api/climate-alerts/sync-contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subscription_id: alertConfig?.subscriptionId || undefined,
        user_email: parsedUser.email,
        user_phone: parsedUser.phone || "",
        lat: alertConfig?.lat || 19.076,
        lon: alertConfig?.lon || 72.8777,
        location: alertConfig?.location || location,
        crop: alertConfig?.crop || cropType || "Tomato"
      })
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          const syncedConfig = {
            ...alertConfig,
            alertsEnabled: data.alerts_enabled !== undefined ? data.alerts_enabled : true,
            subscriptionId: data.subscription_id || alertConfig?.subscriptionId,
            crop: data.crop || alertConfig?.crop || "Tomato",
            location: data.location || alertConfig?.location || location,
            lat: data.lat ?? alertConfig?.lat ?? 19.076,
            lon: data.lon ?? alertConfig?.lon ?? 72.8777,
            syncedForEmail: parsedUser.email
          };
          setAlertConfig(syncedConfig);
          localStorage.setItem("cropguard_alert_config", JSON.stringify(syncedConfig));
        }
      })
      .catch(() => {});
  }, [alertConfig?.syncedForEmail]);

  // -----------------------------------------
  // DEMO AI RESULT
  // -----------------------------------------

  function showDemoResult() {
    if (!selectedFile) {
      setError("Please upload an image first.");
      return;
    }

    setError("");
    setNonPlantWarning("");
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setResult({
        crop: "Tomato",
        disease: "Early Blight",
        confidence: 94.7,
        severity: "Moderate",

        symptoms: [
          "Brown spots appearing on older leaves",
          "Yellowing around infected areas",
          "Dark concentric rings on leaves"
        ],

        treatment: [
          "Remove severely infected leaves",
          "Apply an appropriate fungicide",
          "Avoid watering directly over leaves"
        ],

        prevention: [
          "Maintain proper spacing between plants",
          "Keep foliage dry whenever possible",
          "Remove infected plant debris"
        ],

        alternatives: [
          { disease: "Septoria leaf spot", confidence: 3.8 },
          { disease: "Late Blight", confidence: 1.2 }
        ],

        location: location || "Maharashtra (Western / Deccan)",
        preventive_advisory: {
          location: location || "Maharashtra (Western / Deccan)",
          climate_summary: "Warm temperatures alternating with humid mornings promote fungal spore development.",
          risks: [
            {
              disease: "Late blight",
              risk_level: "High",
              threat_reason: "Cool, damp weather with prolonged leaf wetness allows Phytophthora spores to multiply rapidly.",
              precautions: [
                "Spray preventive bio-fungicide (Trichoderma harzianum @ 5g/L) or Copper Oxychloride 50 WP (2.5g/L) prior to continuous rains.",
                "Ensure wide 60cm row spacing to facilitate canopy ventilation and dry foliage quickly.",
                "Avoid overhead sprinkler watering; switch to root-zone drip irrigation."
              ]
            }
          ]
        }
      });

      setViewMode("report");
      setLoading(false);
      setTimeout(() => {
        document.getElementById("diagnostics")?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }, 1500);
  }

  // -----------------------------------------
  // BACKEND / ML PREDICTION
  // -----------------------------------------

  async function detectDisease() {

  if (!selectedFile) {
    setError("Please upload a crop image first.");
    return;
  }

  setLoading(true);
  setLoadingStage("Checking for plant...");
  setError("");
  setNonPlantWarning("");
  setResult(null);

  const stageTimer = setTimeout(() => {
    setLoadingStage("Analyzing leaf...");
  }, 550);

  try {

    const formData = new FormData();

    // Send crop image
    formData.append("image", selectedFile);

    // Send crop conditions
    formData.append("crop", cropType);
    formData.append("soilType", soilType);
    formData.append("soilMoisture", soilMoisture);
    formData.append("temperature", temperature);
    formData.append("humidity", humidity);
    formData.append("rainfall", rainfall);
    formData.append("growthStage", growthStage);
    formData.append("wateringMethod", wateringMethod);
    formData.append("fertilizer", fertilizer);
    formData.append("location", location);

    // Attach user email if logged in
    try {
      const storedUser = localStorage.getItem("cropguardUser");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        if (parsed?.email) {
          formData.append("user_email", parsed.email);
        }
      }
    } catch (e) {
      console.warn("Could not read cropguardUser:", e);
    }

    const response = await fetch(API_URL, {
      method: "POST",
      body: formData
    });

    const data = await response.json().catch(() => ({}));

    if (data?.non_plant || response.status === 422) {
      setResult(null);
      setNonPlantWarning(
        data?.message ||
          "This image doesn't appear to show a plant or crop. Please upload a clear photo of a plant leaf or affected crop."
      );
      return;
    }

    if (!response.ok) {
      throw new Error(data?.message || "Backend server error");
    }

    setResult(data.result);
    setViewMode("report");
    setTimeout(() => {
      document.getElementById("diagnostics")?.scrollIntoView({ behavior: "smooth" });
    }, 80);

  } catch (error) {

    console.error(error);

    setError(
      "Could not connect to the AI server. Make sure the backend is running."
    );

  } finally {
    clearTimeout(stageTimer);
    setLoading(false);
    setLoadingStage("");
  }
}

  const rx = result ? getPrescriptionForDisease(result.disease, result.crop) : null;

  // -----------------------------------------
  // AUDIO SPEECH SYNTHESIS ADVISORY
  // -----------------------------------------

  function toggleAudioAdvisory() {
    if (!('speechSynthesis' in window) || !result) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    let speechText = "";
    const cropTr = translateCrop(result.crop, lang);
    const diseaseTr = translateDisease(result.disease, lang);
    const severityTr = translateSeverity(result.severity, lang);

    if (lang === "hi") {
      speechText = `फसल ${cropTr}। रोग निदान ${diseaseTr}। सटीकता ${result.confidence || 0} प्रतिशत। गंभीरता स्तर ${severityTr}।`;
      if (rx && rx.schedule && rx.schedule.length > 0) {
        const topMol = rx.schedule[0].moleculeHi || rx.schedule[0].molecule;
        const topDos = rx.schedule[0].dosageHi || rx.schedule[0].dosage;
        speechText += ` सुझाई गई दवा ${topMol}, मात्रा ${topDos}।`;
      }
    } else if (lang === "mr") {
      speechText = `पीक ${cropTr}. रोग निदान ${diseaseTr}. अचूकता ${result.confidence || 0} टक्के. तीव्रता ${severityTr}.`;
      if (rx && rx.schedule && rx.schedule.length > 0) {
        const topMol = rx.schedule[0].moleculeMr || rx.schedule[0].molecule;
        const topDos = rx.schedule[0].dosageMr || rx.schedule[0].dosage;
        speechText += ` शिफारस केलेले औषध ${topMol}, प्रमाण ${topDos}.`;
      }
    } else {
      speechText = `Crop: ${result.crop}. Diagnosis: ${result.disease} with ${result.confidence || 0} percent confidence. Severity: ${result.severity}.`;
      if (rx && rx.schedule && rx.schedule.length > 0) {
        speechText += ` Recommended treatment: ${rx.schedule[0].molecule}, dosage: ${rx.schedule[0].dosage}.`;
      }
    }

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  // -----------------------------------------
  // PAGE
  // -----------------------------------------

 return (
  <div className="app">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <a href="#home" className="logo">
          🌿 Crop<span>Guard</span>
          <span className="logo-badge">PRO</span>
        </a>

        <div className="nav-links">
          <a href="#home" onClick={() => setShowOcrScanner(false)}>{t("navHome", lang)}</a>
          <a href="#detect" onClick={() => setShowOcrScanner(false)}>{t("navDetect", lang)}</a>
          <a href="#how" onClick={() => setShowOcrScanner(false)}>{t("navHow", lang)}</a>
        </div>

        <div className="nav-actions">

          {/* Climate Alert Notification Bell */}
          <button
            type="button"
            className={`nav-bell-btn ${alertConfig?.alertsEnabled ? "alerts-on" : ""}`}
            onClick={() => {
              setIsClimateAlertOpen(true);
              setUnreadAlerts(0);
              if (!climateAssessment) {
                checkClimateAlertsNow(alertConfig?.crop || cropType, false);
              }
            }}
            title="Live Climate-Shift Notifications"
            aria-label="Live Climate-Shift Notifications"
          >
            <span>🔔</span>
            {unreadAlerts > 0 && <span className="nav-bell-badge">{unreadAlerts}</span>}
            {alertConfig?.alertsEnabled && unreadAlerts === 0 && (
              <span className="nav-bell-live-dot" title="Auto-alerts active" />
            )}
          </button>

          {isLoggedIn ? (
            <button
              className="login-nav-button"
              onClick={() => {
                window.location.href = "/dashboard";
              }}
            >
              {t("navDashboard", lang)}
            </button>
          ) : (
            <button
              className="login-nav-button"
              onClick={() => {
                window.location.href = "/login";
              }}
            >
              {t("navLogin", lang)}
            </button>
          )}

          <div className="nav-menu-wrap">
            <button
              type="button"
              className="nav-menu-toggle"
              onClick={() => setIsNavMenuOpen((v) => !v)}
              aria-expanded={isNavMenuOpen}
              aria-label="More navigation options"
            >
              ☰ Menu ▾
            </button>

            {isNavMenuOpen && (
              <div className="nav-dropdown-menu" role="menu">
                <button
                  type="button"
                  className="nav-dropdown-item"
                  onClick={() => {
                    setShowOcrScanner((prev) => !prev);
                    setIsNavMenuOpen(false);
                  }}
                >
                  📷 {showOcrScanner ? "Back to Home" : "Camera AI & OCR"}
                </button>
                <a
                  href="#about"
                  className="nav-dropdown-item"
                  onClick={() => {
                    setShowOcrScanner(false);
                    setIsNavMenuOpen(false);
                  }}
                >
                  ℹ️ {t("navAbout", lang)}
                </a>
                <div className="nav-dropdown-divider" />
                <div className="nav-dropdown-lang">
                  <span>🌐 Language</span>
                  <select
                    value={lang}
                    onChange={(e) => handleLanguageChange(e.target.value)}
                    className="lang-select"
                    aria-label={t("navSelectLang", lang)}
                  >
                    <option value="en">English</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                    <option value="mr">मराठी (Marathi)</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="nav-dropdown-item"
                  onClick={() => {
                    setDarkMode((d) => !d);
                    setIsNavMenuOpen(false);
                  }}
                >
                  {darkMode ? "☀️ Daylight Mode" : "🌙 Dark Mode"}
                </button>
                <div className="nav-dropdown-divider" />
                {isLoggedIn ? (
                  <button
                    type="button"
                    className="nav-dropdown-item danger"
                    onClick={() => {
                      localStorage.removeItem("cropguardUser");
                      window.location.href = "/";
                    }}
                  >
                    🚪 {t("navLogout", lang)}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="nav-dropdown-item"
                    onClick={() => {
                      window.location.href = "/register";
                    }}
                  >
                    ✨ {t("navSignup", lang)}
                  </button>
                )}
              </div>
            )}
          </div>

        </div>

      </nav>

      {showOcrScanner ? (
        <OcrScanner
          onClose={() => setShowOcrScanner(false)}
          onDiseaseDetected={(detectedResult, capturedImgUrl) => {
            setResult(detectedResult);
            setImagePreview(capturedImgUrl);
            setSpecimenViewMode("original");
            setViewMode("report");
            setShowOcrScanner(false);
            setTimeout(() => {
              document.getElementById("diagnostics")?.scrollIntoView({ behavior: "smooth" });
            }, 80);
          }}
        />
      ) : (
        <>

      {/* ================= HERO ================= */}

      <section className="hero" id="home">

        <div className="hero-content">

          <div className="hero-badge">
            <span className="badge-pulse"></span>
            ✨ {t("heroBadge", lang)}
          </div>

          <h1>
            {t("heroTitle1", lang)}
            <br />
            <span>{t("heroTitle2", lang)}</span>
          </h1>

          <p className="hero-description">
            {t("heroDesc", lang)}
          </p>

          <div className="hero-buttons">

            <a href="#detect" className="primary-button">
              {t("heroBtnAnalyze", lang)}
            </a>

            <a href="#how" className="secondary-button">
              {t("heroBtnHow", lang)}
            </a>

            <button
              type="button"
              className="secondary-button"
              onClick={() => setIsModelModalOpen(true)}
            >
              📊 Model Benchmarks
            </button>

          </div>

          <div className="hero-trust">

            <div className="hero-metric-card">
              <span className="hero-metric-icon" aria-hidden="true">🧠</span>
              <div className="hero-metric-text">
                <strong>{t("heroTrustAi", lang)}</strong>
                <span>{t("heroTrustAiSub", lang)}</span>
              </div>
            </div>

            <div className="hero-metric-card">
              <span className="hero-metric-icon" aria-hidden="true">⚡</span>
              <div className="hero-metric-text">
                <strong>{t("heroTrustFast", lang)}</strong>
                <span>{t("heroTrustFastSub", lang)}</span>
              </div>
            </div>

            <div className="hero-metric-card">
              <span className="hero-metric-icon" aria-hidden="true">🌿</span>
              <div className="hero-metric-text">
                <strong>{t("heroTrustSmart", lang)}</strong>
                <span>{t("heroTrustSmartSub", lang)}</span>
              </div>
            </div>

          </div>

        </div>


        {/* Hero visual */}

        <div className="hero-visual">

          <div className="glow"></div>

          <div className="plant-card hero-scanner-card hero-simple-card">
            <div className="hero-card-top">
              <span className="ai-status-pill">
                <span className="status-dot"></span>
                Leaf Pathology Scanner
              </span>
              <span className="hero-conf-pill">95.4% Val Acc</span>
            </div>

            <div className="hero-leaf-frame">
              <img
                src="/images/hero-scanner-leaf.jpg"
                alt="Tomato Leaf Sample"
                className="scanner-leaf-img"
              />
              <span className="hero-disease-badge">🍂 Early Blight</span>
            </div>

            <div className="hero-card-meta">
              <div>
                <strong>Solanum lycopersicum</strong>
                <span>Tomato Foliage • Early Blight Check</span>
              </div>
              <span className="hero-ready-tag">Ready to Scan</span>
            </div>

            <div className="hero-card-indicators">
              <div className="hero-indicator-box">
                <div className="hero-indicator-head">
                  <span>Confidence</span>
                  <strong>95.4%</strong>
                </div>
                <div className="hero-indicator-bar">
                  <div className="hero-indicator-fill conf-fill" style={{ width: "95.4%" }}></div>
                </div>
              </div>

              <div className="hero-indicator-box">
                <div className="hero-indicator-head">
                  <span>Severity</span>
                  <strong className="severity-moderate-text">Moderate</strong>
                </div>
                <div className="hero-indicator-bar">
                  <div className="hero-indicator-fill sev-fill" style={{ width: "42%" }}></div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>


      {/* ================= STATS ================= */}

      <section className="stats">

        <div className="stat-item">

          <div className="stat-icon">
            🤖
          </div>

          <div>
            <h3>{t("stat1Title", lang)}</h3>
            <p>{t("stat1Desc", lang)}</p>
          </div>

        </div>


        <div className="stat-item">

          <div className="stat-icon">
            ⚡
          </div>

          <div>
            <h3>{t("stat2Title", lang)}</h3>
            <p>{t("stat2Desc", lang)}</p>
          </div>

        </div>


        <div className="stat-item">

          <div className="stat-icon">
            🌱
          </div>

          <div>
            <h3>{t("stat3Title", lang)}</h3>
            <p>{t("stat3Desc", lang)}</p>
          </div>

        </div>

      </section>


      {/* ================= SUPPORTED CROPS SHOWCASE ================= */}

      <section className="crops-showcase-section">
        <div className="showcase-header">
          <span className="showcase-tag">✨ REAL-TIME VISION ARCHITECTURE</span>
          <h3>{t("supportedCropsHeading", lang)}</h3>
        </div>

        <div className="crops-avatar-strip">
          {SUPPORTED_CROPS.map((crop, idx) => (
            <div
              key={idx}
              className={`crop-avatar-card ${cropType === crop.name ? "active-crop" : ""}`}
              onClick={() => {
                setCropType(crop.name);
                const el = document.getElementById("detect");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              title={`Click to analyze ${crop.labelEn}`}
            >
              <div className="crop-avatar-ring">
                <img src={crop.img} alt={crop.labelEn} className="crop-avatar-img" />
              </div>
              <span className="crop-avatar-name">
                {lang === "hi" ? crop.labelHi : lang === "mr" ? crop.labelMr : crop.labelEn}
              </span>
              <span className="crop-avatar-count">{crop.count}</span>
            </div>
          ))}
        </div>
      </section>


      {/* ================= HOW IT WORKS ================= */}

      <section className="how" id="how">

        <div className="section-heading">

          <span>{t("howTag", lang)}</span>

          <h2>
            {t("howTitle1", lang)}
            <br />
            <em>{t("howTitle2", lang)}</em>
          </h2>

          <p>
            {t("howSubtitle", lang)}
          </p>

        </div>


        <div className="steps">

          <div className="step-card">

            <div className="step-number">
              {t("step1Num", lang)}
            </div>

            <div className="step-icon">
              📷
            </div>

            <h3>{t("step1Title", lang)}</h3>

            <p>
              {t("step1Desc", lang)}
            </p>

          </div>


          <div className="step-card">

            <div className="step-number">
              {t("step2Num", lang)}
            </div>

            <div className="step-icon">
              🧠
            </div>

            <h3>{t("step2Title", lang)}</h3>

            <p>
              {t("step2Desc", lang)}
            </p>

          </div>


          <div className="step-card">

            <div className="step-number">
              {t("step3Num", lang)}
            </div>

            <div className="step-icon">
              📊
            </div>

            <h3>{t("step3Title", lang)}</h3>

            <p>
              {t("step3Desc", lang)}
            </p>

          </div>


          <div className="step-card">

            <div className="step-number">
              {t("step4Num", lang)}
            </div>

            <div className="step-icon">
              🌿
            </div>

            <h3>{t("step4Title", lang)}</h3>

            <p>
              {t("step4Desc", lang)}
            </p>

          </div>

        </div>

      </section>

      <ClimateRiskSimulator defaultCrop={cropType} />


      {/* ================= DETECTION ================= */}

      <section className="detect-section" id="detect">

        <div className="section-heading light">

          <span>{t("detectTag", lang)}</span>

          <h2>
            {t("detectTitle1", lang)}
            <br />
            <em>{t("detectTitle2", lang)}</em>
          </h2>

          <p>
            {t("detectDesc", lang)}
          </p>

        </div>


                {viewMode === "report" && result ? (
          /* ============================================================ */
          /* DEDICATED FULL-SCREEN DIAGNOSTIC REPORT DOSSIER VIEW         */
          /* ============================================================ */
          <div className="diagnostic-dossier-container">

            {/* TOP NAVIGATION ACTION BAR */}
            <div className="dossier-top-bar">
              <button
                type="button"
                className="btn-back-scan"
                onClick={() => {
                  setViewMode("scan");
                  setTimeout(() => {
                    const el = document.getElementById("diagnostics") || document.getElementById("detect");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 50);
                }}
              >
                <span className="btn-back-icon">←</span>
                <span>{t("btnNewScan", lang)}</span>
              </button>

              <div className="dossier-header-title">
                <span className="dossier-tag-pill">🌱 {t("dossierHeader", lang)}</span>
                <span className="dossier-slip-id">
                  #{result.id ? `CG-${result.id.slice(-6).toUpperCase()}` : `CG-${(result.crop || "CRP").slice(0, 3).toUpperCase()}-2026`}
                </span>
              </div>

              <div className="dossier-quick-actions">
                <button
                  type="button"
                  className={`btn-action-listen ${isSpeaking ? "speaking-active" : ""}`}
                  onClick={toggleAudioAdvisory}
                  title={isSpeaking ? t("btnStopAudio", lang) : t("btnListenAudio", lang)}
                >
                  <span className="audio-icon-pulse">{isSpeaking ? "⏹️" : "🔊"}</span>
                  <span>{isSpeaking ? t("btnStopAudio", lang) : t("btnListenAudio", lang)}</span>
                </button>

                <button
                  type="button"
                  className="btn-action-rx"
                  onClick={() => setIsPrescriptionOpen(true)}
                  title={t("btnDownloadPrescriptionMain", lang)}
                >
                  <span>Rx 🖨️</span>
                  <span>{t("btnDownloadPrescriptionMain", lang)}</span>
                </button>

                <button
                  type="button"
                  className="btn-action-wa"
                  onClick={() => {
                    const cropStr = translateCrop(result.crop, lang);
                    const diseaseStr = translateDisease(result.disease, lang);
                    const severityStr = translateSeverity(result.severity, lang);
                    const locStr = result.location || location || "Farm Field";
                    const text = `🌿 *CROPGUARD KRISHI PRESCRIPTION SLIP*\n🌱 *Crop:* ${cropStr}\n🔬 *Diagnosis:* ${diseaseStr} (${result.confidence || 0}%)\n⚠️ *Severity:* ${severityStr}\n📍 *Location:* ${locStr}\n\n_Full Agronomic Prescription & Krishi Seva Kendra Dosage available on CropGuard AI._`;
                    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
                  }}
                  title={t("btnShareWhatsappMain", lang)}
                >
                  <span>💬</span>
                  <span>{t("btnShareWhatsappMain", lang)}</span>
                </button>
              </div>
            </div>

            {/* HERO DIAGNOSTIC CARD */}
            <div className="dossier-hero-card">
              <div className="hero-specimen-col">
                {/* INTERACTIVE MULTI-VIEW TOGGLE */}
                <div className="specimen-view-selector" role="group" aria-label="Specimen View Selector">
                  <button
                    type="button"
                    className={`specimen-toggle-btn ${specimenViewMode === "original" ? "active" : ""}`}
                    onClick={(e) => { e.stopPropagation(); setSpecimenViewMode("original"); }}
                  >
                    {t("specimenViewOriginal", lang)}
                  </button>
                  {result.xai && result.xai.heatmap_base64 && (
                    <button
                      type="button"
                      className={`specimen-toggle-btn ${specimenViewMode === "xai" ? "active" : ""}`}
                      onClick={(e) => { e.stopPropagation(); setSpecimenViewMode("xai"); }}
                      title="Gradient-weighted Class Activation Mapping"
                    >
                      {t("specimenViewXai", lang)}
                    </button>
                  )}
                  {result.severity_assessment && result.severity_assessment.severity_overlay_base64 && (
                    <button
                      type="button"
                      className={`specimen-toggle-btn ${specimenViewMode === "lesion" ? "active" : ""}`}
                      onClick={(e) => { e.stopPropagation(); setSpecimenViewMode("lesion"); }}
                      title="Automated Lesion Area Segmentation"
                    >
                      {t("specimenViewLesion", lang)}
                    </button>
                  )}
                </div>

                {specimenViewMode === "xai" && result?.xai?.heatmap_base64 ? (
                  <LeafCompareSlider
                    originalSrc={imagePreview || "/images/sample-healthy-leaf.jpg"}
                    overlaySrc={result.xai.heatmap_base64}
                    overlayLabel="🔬 Grad-CAM"
                    onZoom={() => setIsSpecimenZoomed(true)}
                  />
                ) : specimenViewMode === "lesion" && result?.severity_assessment?.severity_overlay_base64 ? (
                  <LeafCompareSlider
                    originalSrc={imagePreview || "/images/sample-healthy-leaf.jpg"}
                    overlaySrc={result.severity_assessment.severity_overlay_base64}
                    overlayLabel={`🎯 ${result.severity_assessment.pdi_percentage}% PDI`}
                    onZoom={() => setIsSpecimenZoomed(true)}
                  />
                ) : (
                  <div
                    className="specimen-frame"
                    onClick={() => setIsSpecimenZoomed(true)}
                    title={t("zoomSpecimen", lang)}
                  >
                    <img
                      src={imagePreview || "/images/sample-healthy-leaf.jpg"}
                      alt="Analyzed leaf specimen"
                      className="specimen-img"
                    />
                    <div className="specimen-badge">
                      <span>🌿 {t("specimenTitle", lang)}</span>
                      <span className="specimen-zoom-hint">🔍 {t("zoomSpecimen", lang)}</span>
                    </div>
                  </div>
                )}

                {/* XAI SALIENCE METRICS (Visible in XAI view) */}
                {specimenViewMode === "xai" && result.xai && (
                  <div className="xai-metrics-card">
                    <div className="xai-metric-item">
                      <span className="xai-metric-lbl">{t("xaiCoverageLabel", lang)}</span>
                      <strong className="xai-metric-val">{result.xai.attention_coverage_pct}%</strong>
                    </div>
                    <div className="xai-metric-divider"></div>
                    <div className="xai-metric-item">
                      <span className="xai-metric-lbl">{t("xaiPeakLabel", lang)}</span>
                      <strong className="xai-metric-val">{result.xai.peak_activation_score}</strong>
                    </div>
                    <div className="xai-metric-divider"></div>
                    <div className="xai-metric-item">
                      <span className="xai-metric-lbl">{t("xaiLayerLabel", lang)}</span>
                      <strong className="xai-metric-val">{result.xai.layer_inspected}</strong>
                    </div>
                  </div>
                )}

                {/* LESION METRICS (Visible in Lesion view) */}
                {specimenViewMode === "lesion" && result.severity_assessment && (
                  <div className="xai-metrics-card lesion-metrics">
                    <div className="xai-metric-item">
                      <span className="xai-metric-lbl">Foliar PDI</span>
                      <strong className="xai-metric-val">{result.severity_assessment.pdi_percentage}%</strong>
                    </div>
                    <div className="xai-metric-divider"></div>
                    <div className="xai-metric-item">
                      <span className="xai-metric-lbl">Lesion Area</span>
                      <strong className="xai-metric-val">{result.severity_assessment.metrics?.lesion_area_px || 0} px</strong>
                    </div>
                    <div className="xai-metric-divider"></div>
                    <div className="xai-metric-item">
                      <span className="xai-metric-lbl">ICAR Scale</span>
                      <strong className="xai-metric-val">Grade {result.severity_assessment.icar_scale?.grade}</strong>
                    </div>
                  </div>
                )}
              </div>

              <div className="hero-clinical-col">
                <div className="hero-badges-line">
                  <span className="hero-badge-status">{t("resultBadge", lang)}</span>
                  <span className="hero-badge-crop">🌿 {translateCrop(result.crop, lang)}</span>
                  <span className={`hero-severity-pill severity-${(result.severity || "unknown").toLowerCase()}`}>
                    <span className="severity-dot"></span>
                    {t("severityLabel", lang)} {translateSeverity(result.severity, lang)}
                  </span>
                </div>

                <h2 className="hero-disease-name">
                  {translateDisease(result.disease, lang)}
                </h2>

                {rx && rx.diseaseEn && (
                  <p className="hero-pathogen-scientific">
                    Pathogen: <em>{rx.diseaseEn.includes("(") ? rx.diseaseEn.split("(")[1].replace(")", "") : rx.diseaseEn}</em>
                  </p>
                )}

                {/* CERTAINTY SCORE BOX */}
                <div className="hero-confidence-meter">
                  <div className="meter-top">
                    <span className="meter-label">{t("certaintyScore", lang)}</span>
                    <span className="meter-score">{result.confidence || 0}<em>%</em></span>
                  </div>
                  <div className="meter-bar-track">
                    <div
                      className="meter-bar-fill"
                      style={{ width: `${Math.min(100, Math.max(8, result.confidence || 0))}%` }}
                    ></div>
                  </div>
                  <span className="meter-caption">
                    {(result.confidence || 0) >= 90 ? t("confidenceNoteHigh", lang) : t("confidenceNoteModerate", lang)}
                  </span>
                </div>

                {/* ENVIRONMENTAL CONTEXT CHIPS */}
                <div className="hero-context-chips">
                  <span className="context-chip">📍 {result.location || location}</span>
                  {temperature && <span className="context-chip">🌡️ {temperature}°C</span>}
                  {humidity && <span className="context-chip">💧 {humidity}% Hum</span>}
                  {soilType && <span className="context-chip">🌱 {soilType}</span>}
                  {wateringMethod && <span className="context-chip">🚿 {wateringMethod}</span>}
                </div>
              </div>
            </div>

            {/* AMBIGUITY NOTE IF ANY */}
            {result.ambiguity_note && (
              <div className="ambiguity-banner">
                <div className="ambiguity-header">
                  <span className="ambiguity-icon">⚠️</span>
                  <strong>{t("ambiguityTitle", lang)}</strong>
                  <button
                    type="button"
                    className="ambiguity-retake-btn"
                    onClick={() => {
                      document.getElementById("detect")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    📸 Try Closer Leaf Photo
                  </button>
                </div>
                <p className="ambiguity-message">
                  {lang === "hi"
                    ? `लक्षणों में समानता पाई गई (${translateDisease(result.disease, lang)}: ${result.confidence}% एवं ${result.alternatives && result.alternatives[0] ? translateDisease(result.alternatives[0].disease, lang) + ": " + result.alternatives[0].confidence + "%" : ""})। इन दोनों रोगों के पत्तों पर लक्षण काफी मिलते-जुलते हैं। कृपया दोनों के उपचार व रोकथाम सुझाव अवश्य देखें।`
                    : lang === "mr"
                    ? `पानावरील लक्षणांमध्ये साधर्म्य आढळले (${translateDisease(result.disease, lang)}: ${result.confidence}% आणि ${result.alternatives && result.alternatives[0] ? translateDisease(result.alternatives[0].disease, lang) + ": " + result.alternatives[0].confidence + "%" : ""})। या दोन्ही रोगांचे डाग सारखे दिसू शकतात. कृपया दोन्ही रोगांचे उपाय तपासा.`
                    : result.ambiguity_note}
                </p>
              </div>
            )}

            {/* ============================================================ */}
            {/* QUANTITATIVE SEVERITY & ECONOMIC THRESHOLD LEVEL (ETL) CARD  */}
            {/* ============================================================ */}
            {result.severity_assessment && (
              <div className="dossier-severity-card">
                <div className="severity-card-header">
                  <div className="severity-header-title">
                    <span className="severity-icon-badge">📊</span>
                    <div>
                      <h3 className="severity-heading-text">{t("severitySectionTitle", lang)}</h3>
                      <p className="severity-header-sub">
                        Agronomic computer vision calculates foliar lesion necrosis (PDI) and maps to ICAR economic thresholds.
                      </p>
                    </div>
                  </div>
                  <div
                    className="icar-grade-pill"
                    style={{ backgroundColor: result.severity_assessment.icar_scale?.badge_color || "#10b981" }}
                  >
                    <span>{result.severity_assessment.icar_scale?.title}</span>
                  </div>
                </div>

                <div className="severity-card-grid">
                  {/* Gauge 1: Animated PDI Speedometer & Smart Tank-Mix Calculator */}
                  <div className="severity-gauge-panel">
                    <SeverityGaugeAndCalculator
                      pdi={result.severity_assessment.pdi_percentage}
                      icarDescription={result.severity_assessment.icar_scale?.description}
                      etlStatus={result.severity_assessment.etl_analysis?.status}
                      dosageString={rx?.schedule?.[0]?.dosage || "2.0 ml / Liter"}
                    />
                  </div>

                  {/* Gauge 2: Economic Threshold Level (ETL) Status & Action */}
                  <div className={`etl-decision-panel status-${(result.severity_assessment.etl_analysis?.status || "").toLowerCase()}`}>
                    <div className="etl-panel-header">
                      <div className="etl-status-tag">
                        {result.severity_assessment.etl_analysis?.status === "BREACHED" ? (
                          <>🚨 {t("severityEtlBreached", lang)}</>
                        ) : result.severity_assessment.etl_analysis?.status === "SUB_ETL" ? (
                          <>🛡️ {t("severityEtlSub", lang)}</>
                        ) : (
                          <>✅ {t("severityEtlHealthy", lang)}</>
                        )}
                      </div>
                      <span className="etl-threshold-val">
                        ETL Threshold: <strong>{result.severity_assessment.etl_analysis?.threshold_pct}%</strong>
                      </span>
                    </div>
                    <h4 className="etl-action-title">{result.severity_assessment.etl_analysis?.title}</h4>
                    <p className="etl-action-recommendation">
                      {result.severity_assessment.etl_analysis?.action_recommendation}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* SEGMENTED DOSSIER TAB CONTROL */}
            <div className="dossier-tab-pills" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeDossierTab === "treatment"}
                className={`tab-pill-btn ${activeDossierTab === "treatment" ? "active" : ""}`}
                onClick={() => setActiveDossierTab("treatment")}
              >
                <span>{t("tabTreatment", lang)}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeDossierTab === "symptoms"}
                className={`tab-pill-btn ${activeDossierTab === "symptoms" ? "active" : ""}`}
                onClick={() => setActiveDossierTab("symptoms")}
              >
                <span>{t("tabSymptoms", lang)}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeDossierTab === "organic"}
                className={`tab-pill-btn ${activeDossierTab === "organic" ? "active" : ""}`}
                onClick={() => setActiveDossierTab("organic")}
              >
                <span>{t("tabOrganic", lang)}</span>
              </button>

              {(weatherData || (result.preventive_advisory && (result.preventive_advisory.risks || []).length > 0)) && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDossierTab === "weather"}
                  className={`tab-pill-btn ${activeDossierTab === "weather" ? "active" : ""}`}
                  onClick={() => setActiveDossierTab("weather")}
                >
                  <span>{t("tabWeather", lang)}</span>
                </button>
              )}

              <button
                type="button"
                role="tab"
                aria-selected={activeDossierTab === "all"}
                className={`tab-pill-btn ${activeDossierTab === "all" ? "active" : ""}`}
                onClick={() => setActiveDossierTab("all")}
              >
                <span>{t("tabAll", lang)}</span>
              </button>
            </div>

            {/* DOSSIER CARDS CONTAINER */}
            <div className="dossier-grid">

              {/* SECTION: CIBRC SCIENTIFIC SPRAY SCHEDULE & TREATMENT */}
              {(activeDossierTab === "treatment" || activeDossierTab === "all") && (
                <div className="dossier-card prescription-schedule-section">
                  <div className="card-top-header">
                    <span className="card-icon-bubble">💊</span>
                    <div>
                      <h4>{t("cibrcScheduleHeader", lang)}</h4>
                      <span className="card-sub-label">Central Insecticides Board & Registration Committee Approved Formulations</span>
                    </div>
                  </div>

                  {rx && rx.schedule && rx.schedule.length > 0 ? (
                    <div className="treatment-phases-stack">
                      {rx.schedule.map((step, sIdx) => {
                        const catText = lang === "hi" && step.categoryHi ? step.categoryHi : lang === "mr" && step.categoryMr ? step.categoryMr : step.category;
                        const molText = lang === "hi" && step.moleculeHi ? step.moleculeHi : lang === "mr" && step.moleculeMr ? step.moleculeMr : step.molecule;
                        const dosText = lang === "hi" && step.dosageHi ? step.dosageHi : lang === "mr" && step.dosageMr ? step.dosageMr : step.dosage;
                        const timText = lang === "hi" && step.timingHi ? step.timingHi : lang === "mr" && step.timingMr ? step.timingMr : step.timing;
                        return (
                          <div key={sIdx} className="treatment-phase-card">
                            <div className="phase-card-header">
                              <span className="phase-step-badge">Stage {sIdx + 1} • {catText}</span>
                              <span className="phase-dosage-badge">💧 {dosText}</span>
                            </div>
                            <h4 className="phase-molecule-name">{molText}</h4>
                            <div className="phase-timing-row">
                              <span className="timing-icon">⏰</span>
                              <span className="timing-text">{timText}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <ul className="dossier-bullet-list">
                      {(result.treatment || []).map((item, idx) => (
                        <li key={idx}>
                          <span className="bullet-pill">Rx</span>
                          <span>{translatePhrase(item, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* SECTION: OBSERVED SYMPTOMS */}
              {(activeDossierTab === "symptoms" || activeDossierTab === "all") && (
                <div className="dossier-card symptoms-section">
                  <div className="card-top-header">
                    <span className="card-icon-bubble">🩺</span>
                    <div>
                      <h4>{t("symptomsTitle", lang)}</h4>
                      <span className="card-sub-label">Observed Field & Foliar Pathology Signs</span>
                    </div>
                  </div>
                  <ul className="dossier-bullet-list">
                    {(result.symptoms || []).map((symptom, idx) => (
                      <li key={idx}>
                        <span className="bullet-check">✓</span>
                        <span>{translatePhrase(symptom, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* SECTION: ORGANIC, BIOLOGICAL & CULTURAL MANAGEMENT */}
              {(activeDossierTab === "organic" || activeDossierTab === "all") && (
                <div className="dossier-card organic-cultural-section">
                  <div className="card-top-header">
                    <span className="card-icon-bubble">🍃</span>
                    <div>
                      <h4>{t("organicCulturalHeader", lang)}</h4>
                      <span className="card-sub-label">Bio-Agents, Seed Sanitation & Cultural Best Practices</span>
                    </div>
                  </div>
                  <ul className="dossier-bullet-list">
                    {(rx && ((lang === "hi" && rx.precautionsHi) || (lang === "mr" && rx.precautionsMr) || rx.precautions)
                      ? ((lang === "hi" && rx.precautionsHi) ? rx.precautionsHi : (lang === "mr" && rx.precautionsMr) ? rx.precautionsMr : rx.precautions)
                      : (result.prevention || [])
                    ).map((item, idx) => (
                      <li key={idx}>
                        <span className="bullet-bio">🛡️</span>
                        <span>{translatePhrase(item, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* SECTION: PREVENTIVE AGRO-CLIMATIC WARNING RADAR */}
              {(activeDossierTab === "weather" || activeDossierTab === "all") && result.preventive_advisory && (result.preventive_advisory.risks || []).length > 0 && (
                <div className="dossier-card advisory-radar-section">
                  <div className="card-top-header">
                    <span className="card-icon-bubble">🌦️</span>
                    <div>
                      <h4>{t("preventiveAdvisoryTitle", lang)}</h4>
                      <span className="card-sub-label">Local Agro-Climatic Warning Radar · 📍 {result.location || location}</span>
                    </div>
                  </div>

                  {weatherData && (
                    <div className="dossier-live-weather-strip">
                      <div className="live-strip-main">
                        <span className="live-strip-icon">{weatherData.condition?.icon || "☀️"}</span>
                        <div>
                          <strong>{weatherData.place_name}: {weatherData.temperature}°C ({lang === "hi" ? weatherData.condition?.hi : lang === "mr" ? weatherData.condition?.mr : weatherData.condition?.en})</strong>
                          <span className="live-strip-meta">💧 {weatherData.humidity}% {t("weatherHumidity", lang)} • 💨 {weatherData.wind_speed} km/h • 🌧️ {weatherData.precipitation} mm</span>
                        </div>
                      </div>
                      <span className="live-strip-badge">● LIVE RADAR</span>
                    </div>
                  )}

                  {result.preventive_advisory.climate_summary && (
                    <div className="dossier-climate-summary">
                      <span>🌤️ {translatePhrase(result.preventive_advisory.climate_summary, lang)}</span>
                    </div>
                  )}

                  <div className="dossier-risk-cards">
                    {result.preventive_advisory.risks.map((risk, rIdx) => (
                      <div key={rIdx} className={`risk-dossier-item risk-${(risk.risk_level || "moderate").toLowerCase()}`}>
                        <div className="risk-item-top">
                          <span className="risk-name">⚠️ {translateDisease(risk.disease, lang)}</span>
                          <span className={`risk-badge badge-${(risk.risk_level || "moderate").toLowerCase()}`}>
                            {risk.risk_level}
                          </span>
                        </div>
                        {risk.threat_reason && (
                          <p className="risk-threat-text">
                            <strong>{t("threatReasonLabel", lang)}</strong> {translatePhrase(risk.threat_reason, lang)}
                          </p>
                        )}
                        {risk.precautions && risk.precautions.length > 0 && (
                          <ul className="risk-precautions-list">
                            {risk.precautions.map((p, pIdx) => (
                              <li key={pIdx}>{translatePhrase(p, lang)}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION: DIFFERENTIAL CANDIDATES (IF ANY) */}
              {(activeDossierTab === "treatment" || activeDossierTab === "all") && (result.alternatives || []).length > 0 && (
                <div className="dossier-card alternatives-section">
                  <div className="card-top-header">
                    <span className="card-icon-bubble">🔍</span>
                    <div>
                      <h4>{t("alternativesTitle", lang)}</h4>
                      <span className="card-sub-label">Secondary candidate diseases evaluated by neural pathology engine</span>
                    </div>
                  </div>
                  <div className="alternatives-list">
                    {result.alternatives.map((alt, idx) => (
                      <div key={idx} className="alt-item">
                        <div className="alt-info">
                          <span className="alt-name">{translateDisease(alt.disease, lang)}</span>
                          <span className="alt-pct">{alt.confidence}%</span>
                        </div>
                        <div className="alt-track">
                          <div
                            className="alt-fill"
                            style={{ width: `${Math.min(100, Math.max(3, alt.confidence))}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* DISCLAIMER & FOOTER ACTIONS */}
            <div className="result-disclaimer">
              <span className="disclaimer-icon">💡</span>
              <span>{t("disclaimer", lang)}</span>
            </div>

            <div className="dossier-bottom-bar">
              <button
                type="button"
                className="btn-bottom-scan"
                onClick={() => {
                  setViewMode("scan");
                  setTimeout(() => {
                    const el = document.getElementById("diagnostics") || document.getElementById("detect");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 50);
                }}
              >
                <span>{t("btnNewScan", lang)}</span>
              </button>

              <button
                type="button"
                className="btn-bottom-rx"
                onClick={() => setIsPrescriptionOpen(true)}
              >
                <span>Rx 🖨️ {t("btnDownloadPrescriptionMain", lang)}</span>
              </button>
            </div>

            {/* SPECIMEN LIGHTBOX MODAL */}
            {isSpecimenZoomed && (
              <div className="specimen-lightbox-modal" onClick={() => setIsSpecimenZoomed(false)}>
                <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="lightbox-close-btn"
                    onClick={() => setIsSpecimenZoomed(false)}
                    title={t("closeZoom", lang)}
                  >
                    ✕
                  </button>
                  <img
                    src={
                      specimenViewMode === "xai" && result?.xai?.heatmap_base64
                        ? result.xai.heatmap_base64
                        : specimenViewMode === "lesion" && result?.severity_assessment?.severity_overlay_base64
                        ? result.severity_assessment.severity_overlay_base64
                        : imagePreview || "/images/sample-healthy-leaf.jpg"
                    }
                    alt="Analyzed specimen full zoom"
                    className="lightbox-full-img"
                  />
                  <div className="lightbox-footer">
                    <span>
                      {specimenViewMode === "xai" ? "🔬 Grad-CAM Explainable AI • " : specimenViewMode === "lesion" ? "🎯 Lesion Segmentation • " : "🌿 "}
                      {translateCrop(result.crop, lang)} • {translateDisease(result.disease, lang)}
                    </span>
                    <span className="lightbox-hint">{t("closeZoom", lang)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ============================================================ */
          /* DEDICATED SCAN HUB VIEW                                      */
          /* ============================================================ */
          <div className="scan-hub-wrapper">
            {/* If user previously analyzed during this session, offer quick return banner */}
            {result && (
              <div className="active-report-banner" onClick={() => setViewMode("report")}>
                <div className="banner-left">
                  <span className="banner-icon">📋</span>
                  <div>
                    <strong>{t("viewCurrentReport", lang)}</strong>
                    <span className="banner-sub">
                      {translateCrop(result.crop, lang)} · {translateDisease(result.disease, lang)} ({result.confidence}%)
                    </span>
                  </div>
                </div>
                <button type="button" className="btn-view-report-banner">
                  {lang === "hi" ? "रिपोर्ट देखें →" : lang === "mr" ? "अहवाल पहा →" : "View Report →"}
                </button>
              </div>
            )}

            <div className="upload-panel">

            <div className="panel-badge-bar">
              <span className="panel-step-badge">{t("panelInputBadge", lang)}</span>
              <span className="panel-step-title">{t("panelInputTitle", lang)}</span>
            </div>

            {!imagePreview ? (

              <div
                className="drop-zone"
                onClick={openFileSelector}
              >

                <div className="upload-large-icon">
                  📷
                </div>

                <h3>
                  {t("dropZoneTitle", lang)}
                </h3>

                <p>
                  {t("dropZoneDesc", lang)}
                </p>

                <button
                  type="button"
                  className="browse-button"
                  onClick={(event) => {
                    event.stopPropagation();
                    openFileSelector();
                  }}
                >
                  {t("btnChooseImage", lang)}
                </button>

                <span className="file-info">
                  {t("fileInfo", lang)}
                </span>

                <div className="leaf-guide-tip">
                  📸 <strong>{t("leafGuideTipPrefix", lang)}</strong> {t("leafGuideTip", lang)}
                </div>

                {/* Quick Sample Leaf Specimen Gallery */}
                <div className="quick-samples-container" onClick={(e) => e.stopPropagation()}>
                  <div className="quick-samples-header">
                    <span>{t("quickSampleTitle", lang)}</span>
                    <small>{t("quickSampleHint", lang)}</small>
                  </div>
                  <div className="quick-samples-grid">
                    {QUICK_SAMPLES.map((sample) => (
                      <button
                        key={sample.id}
                        type="button"
                        className="quick-sample-chip"
                        onClick={(e) => {
                          e.stopPropagation();
                          loadSampleImage(sample);
                        }}
                        title={`Test with ${t(sample.labelKey, lang)}`}
                      >
                        <img src={sample.src} alt={t(sample.labelKey, lang)} className="sample-thumb" />
                        <div className="sample-meta">
                          <span className="sample-title">{t(sample.labelKey, lang)}</span>
                          <span className="sample-badge">{sample.badge}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={handleImageChange}
                  hidden
                />

              </div>

            ) : (

              <div className="image-selected">

                <div className="selected-header">

                  <div>

                    <span className="selected-label">
                      {t("selectedImageLabel", lang)}
                    </span>

                    <h3>
                      {selectedFile
                        ? selectedFile.name
                        : "Crop Image"}
                    </h3>

                  </div>

                  <button
                    type="button"
                    className="remove-button"
                    onClick={removeImage}
                  >
                    {t("btnRemoveImage", lang)}
                  </button>

                </div>


                <div className={`image-preview-container ${loading ? "is-scanning" : ""}`}>
                  <img
                    src={imagePreview}
                    alt="Selected crop"
                    className="crop-preview"
                  />

                  {loading ? (
                    <div className="ai-scan-overlay" role="status" aria-live="polite">
                      <div className="ai-laser-beam" />
                      <div className="scan-stage-status">
                        <span className="scan-stage-dot" />
                        <span>{loadingStage || "Analyzing leaf..."}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="image-ready">
                      {t("imageReady", lang)}
                    </div>
                  )}
                </div>


{/* ================= LIVE AGRO-WEATHER RADAR ================= */}
<div className="live-weather-station-card">
  <div className="weather-card-header">
    <div className="weather-title-group">
      <div className="weather-title-row">
        <span className="weather-radar-icon">📡</span>
        <h4>{t("weatherWidgetTitle", lang)}</h4>
        <span className="live-radar-badge">
          <span className="live-pulse-dot"></span> LIVE SATELLITE RADAR
        </span>
      </div>
      <p className="weather-subtitle">{t("weatherWidgetSub", lang)}</p>
    </div>

    <button
      type="button"
      className="btn-toggle-weather-card"
      onClick={() => setIsWeatherStationOpen(!isWeatherStationOpen)}
    >
      {isWeatherStationOpen ? t("weatherToggleHide", lang) : t("weatherToggleShow", lang)}
    </button>
  </div>

  {isWeatherStationOpen && (
    <div className="weather-station-body">
      {/* Quick Region Selector & Search */}
      <div className="weather-controls-bar">
        <div className="weather-region-pills">
          <button
            type="button"
            className="region-pill-btn"
            onClick={() => fetchLiveWeather({ region: "Maharashtra (Western / Deccan)" })}
          >
            📍 Maharashtra
          </button>
          <button
            type="button"
            className="region-pill-btn"
            onClick={() => fetchLiveWeather({ region: "Northern Plains (Punjab, Haryana, UP, Bihar)" })}
          >
            📍 Punjab / North
          </button>
          <button
            type="button"
            className="region-pill-btn"
            onClick={() => fetchLiveWeather({ region: "Central India (Madhya Pradesh, Chhattisgarh)" })}
          >
            📍 Central India (MP)
          </button>
          <button
            type="button"
            className="region-pill-btn"
            onClick={() => fetchLiveWeather({ region: "Gujarat & Western Arid" })}
          >
            📍 Gujarat
          </button>
          <button
            type="button"
            className="region-pill-btn"
            onClick={() => fetchLiveWeather({ region: "South India (Karnataka, AP, Telangana, Tamil Nadu)" })}
          >
            📍 South India
          </button>
          <button
            type="button"
            className="region-pill-btn gps-pill-btn"
            onClick={detectLiveLocation}
            title={t("weatherSyncGps", lang)}
          >
            🛰️ {t("weatherSyncGps", lang)}
          </button>
        </div>

        {/* Search City / District Input */}
        <form className="weather-search-form" onSubmit={handleWeatherSearch}>
          <input
            type="text"
            className="weather-search-input"
            placeholder={t("weatherSearchPlaceholder", lang)}
            value={weatherSearchQuery}
            onChange={(e) => setWeatherSearchQuery(e.target.value)}
          />
          <button type="submit" className="weather-search-submit-btn" disabled={weatherLoading}>
            {weatherLoading ? "⏳" : `🔍 ${t("weatherBtnSearch", lang)}`}
          </button>
        </form>
      </div>

      {weatherLoading && (
        <div className="weather-loading-bar">
          <div className="weather-spinner"></div>
          <span>Fetching live satellite microclimate & disease radar...</span>
        </div>
      )}

      {weatherError && (
        <div className="weather-error-alert">
          <span>⚠️ {weatherError}</span>
        </div>
      )}

      {weatherData && (
        <div className="weather-telemetry-grid">
          {/* Main Weather Display Box */}
          <div className="weather-hero-pane">
            <div className="weather-location-chip">
              <span className="loc-pin">📍</span>
              <strong>{weatherData.place_name}</strong>
              {weatherData.coords && (
                <span className="loc-coords">({weatherData.coords.lat?.toFixed(2)}°, {weatherData.coords.lon?.toFixed(2)}°)</span>
              )}
            </div>

            <div className="weather-primary-readout">
              <span className="weather-huge-icon">{weatherData.condition?.icon || "☀️"}</span>
              <div className="weather-temp-wrap">
                <span className="temp-degrees">{weatherData.temperature}°<em>C</em></span>
                <span className="condition-caption">
                  {lang === "hi" ? weatherData.condition?.hi : lang === "mr" ? weatherData.condition?.mr : weatherData.condition?.en}
                </span>
                <span className="feels-like-text">
                  {t("weatherFeelsLike", lang)}: {weatherData.feels_like}°C • H: {weatherData.temp_max}° / L: {weatherData.temp_min}°
                </span>
              </div>
            </div>

            {/* Metrics Chips */}
            <div className="weather-metric-chips">
              <div className="metric-chip">
                <span className="chip-icon">💧</span>
                <span className="chip-label">{t("weatherHumidity", lang)}</span>
                <span className="chip-val">{weatherData.humidity}%</span>
              </div>
              <div className="metric-chip">
                <span className="chip-icon">💨</span>
                <span className="chip-label">{t("weatherWind", lang)}</span>
                <span className="chip-val">{weatherData.wind_speed} km/h</span>
              </div>
              <div className="metric-chip">
                <span className="chip-icon">🌧️</span>
                <span className="chip-label">{t("weatherRain", lang)}</span>
                <span className="chip-val">{weatherData.precipitation} mm</span>
              </div>
            </div>

            {/* Auto-Fill Button */}
            <div className="weather-autofill-wrap">
              <button
                type="button"
                className="btn-autofill-weather"
                onClick={autoFillWeatherToForm}
                title="Automatically set Temperature and Humidity into AI diagnosis"
              >
                <span>{t("weatherAutoFill", lang)}</span>
              </button>
              {weatherSyncToast && (
                <span className="weather-sync-toast">{weatherSyncToast}</span>
              )}
            </div>
          </div>

          {/* Pathogen Threat & 3-Day Forecast Pane */}
          <div className="weather-intelligence-pane">
            {/* Disease Threat Radar */}
            {weatherData.disease_risk && (
              <div className={`weather-risk-box risk-tier-${(weatherData.disease_risk.level || "favorable").toLowerCase()}`}>
                <div className="risk-box-header">
                  <span className="risk-shield-icon">
                    {weatherData.disease_risk.level === "HIGH_FUNGAL" ? "⚠️" : weatherData.disease_risk.level === "HIGH_BACTERIAL" ? "🌧️" : weatherData.disease_risk.level === "HIGH_PEST" ? "🦗" : "🛡️"}
                  </span>
                  <div>
                    <span className="risk-tag-sub">{t("weatherRiskHeading", lang)}</span>
                    <h5 className="risk-headline">
                      {lang === "hi" ? weatherData.disease_risk.title?.hi : lang === "mr" ? weatherData.disease_risk.title?.mr : weatherData.disease_risk.title?.en}
                    </h5>
                  </div>
                </div>
                <p className="risk-advisory-text">
                  {lang === "hi" ? weatherData.disease_risk.desc?.hi : lang === "mr" ? weatherData.disease_risk.desc?.mr : weatherData.disease_risk.desc?.en}
                </p>
              </div>
            )}

            {/* 3-Day Agro-Forecast */}
            {weatherData.forecast && weatherData.forecast.length > 0 && (
              <div className="weather-forecast-block">
                <span className="forecast-title-label">📅 {t("weatherForecastTitle", lang)}</span>
                <div className="forecast-days-strip">
                  {weatherData.forecast.map((fc, fcIdx) => (
                    <div key={fcIdx} className="forecast-day-card">
                      <span className="fc-day-name">{fc.day}</span>
                      <span className="fc-icon">{fc.icon}</span>
                      <span className="fc-temps">{fc.temp_max}° / {fc.temp_min}°</span>
                      <span className="fc-rain">🌧️ {fc.rain_prob}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )}
</div>


{/* ================= CROP CONDITIONS ================= */}

<div className="crop-conditions">

  <div className="conditions-heading">
    <div>
      <h3>🌱 {t("conditionsHeading", lang)}</h3>

      <p>
        {t("conditionsSub", lang)}
      </p>
    </div>

    <span className="priors-tag">{t("conditionsTag", lang)}</span>
  </div>


  <div className="conditions-grid primary-conditions-grid">

    {/* CROP / PLANT TYPE */}

    <div className="condition-field primary-field">
      <label>{t("fieldCropType", lang)}</label>

      <select
        value={cropType}
        onChange={(e) => setCropType(e.target.value)}
        style={{ fontWeight: "600" }}
      >
        <optgroup label={lang === "hi" ? "🇮🇳 प्रमुख भारतीय फसलें (Indian Lifeline Crops)" : lang === "mr" ? "🇮🇳 प्रमुख भारतीय पिके (Indian Lifeline Crops)" : "🇮🇳 Major Indian Crops (National Lifeline)"}>
          <option value="Rice (Paddy)">{lang === "hi" ? "🌾 धान / चावल (Rice / Paddy)" : lang === "mr" ? "🌾 भात / तांदूळ (Rice / Paddy)" : "🌾 Rice (Paddy)"}</option>
          <option value="Cotton">{lang === "hi" ? "☁️ कपास (Cotton)" : lang === "mr" ? "☁️ कापूस (Cotton)" : "☁️ Cotton"}</option>
          <option value="Sugarcane">{lang === "hi" ? "🎋 गन्ना (Sugarcane)" : lang === "mr" ? "🎋 ऊस (Sugarcane)" : "🎋 Sugarcane"}</option>
          <option value="Wheat">{lang === "hi" ? "🌾 गेहूं (Wheat)" : lang === "mr" ? "🌾 गहू (Wheat)" : "🌾 Wheat"}</option>
          <option value="Chilli">{lang === "hi" ? "🌶️ हरी मिर्च (Chilli)" : lang === "mr" ? "🌶️ मिरची (Chilli)" : "🌶️ Chilli"}</option>
          <option value="Onion">{lang === "hi" ? "🧅 प्याज (Onion)" : lang === "mr" ? "🧅 कांदा (Onion)" : "🧅 Onion"}</option>
          <option value="Groundnut">{lang === "hi" ? "🥜 मूंगफली (Groundnut)" : lang === "mr" ? "🥜 भुईमूग (Groundnut)" : "🥜 Groundnut"}</option>
          <option value="Soybean">{lang === "hi" ? "🌱 सोयाबीन (Soybean)" : lang === "mr" ? "🌱 सोयाबीन (Soybean)" : "🌱 Soybean"}</option>
          <option value="Chickpea">{lang === "hi" ? "🫘 चना (Gram / Chickpea)" : lang === "mr" ? "🫘 हरभरा / चना (Gram / Chickpea)" : "🫘 Gram / Chickpea"}</option>
          <option value="Mustard">{lang === "hi" ? "🌿 सरसों (Mustard)" : lang === "mr" ? "🌿 मोहरी / सरसों (Mustard)" : "🌿 Mustard"}</option>
          <option value="Okra">{lang === "hi" ? "🌿 भिंडी (Okra / Bhindi)" : lang === "mr" ? "🌿 भेंडी (Okra / Bhindi)" : "🌿 Okra (Bhindi)"}</option>
          <option value="Mango">{lang === "hi" ? "🥭 आम (Mango)" : lang === "mr" ? "🥭 आंबा (Mango)" : "🥭 Mango"}</option>
        </optgroup>

        <optgroup label={lang === "hi" ? "🍅 बागवानी एवं ग्लोबल फसलें (Horticultural Crops)" : lang === "mr" ? "🍅 फलोत्पादन व भाजीपाला पिके (Horticultural Crops)" : "🍅 Horticultural & Global Crops"}>
          <option value="Tomato">
            {lang === "hi" ? "🍅 टमाटर (Tomato AI Enhanced)" : lang === "mr" ? "🍅 टोमॅटो (Tomato AI Enhanced)" : "🍅 Tomato (Real-World AI Enhanced)"}
          </option>
          <option value="Auto-Detect">
            {lang === "hi" ? "🔍 स्वतः पहचानें (Auto-Detect)" : lang === "mr" ? "🔍 आपोआप ओळखा (Auto-Detect)" : "🔍 Auto-Detect (All Crops)"}
          </option>
          <option value="Potato">{lang === "hi" ? "🥔 आलू (Potato)" : lang === "mr" ? "🥔 बटाटा (Potato)" : "🥔 Potato"}</option>
          <option value="Corn (Maize)">{lang === "hi" ? "🌽 मक्का (Corn)" : lang === "mr" ? "🌽 मका (Corn)" : "🌽 Corn (Maize)"}</option>
          <option value="Pepper (Bell)">{lang === "hi" ? "🫑 शिमला मिर्च (Bell Pepper)" : lang === "mr" ? "🫑 ढोबळी मिरची (Bell Pepper)" : "🫑 Pepper (Bell)"}</option>
          <option value="Apple">{lang === "hi" ? "🍎 सेब (Apple)" : lang === "mr" ? "🍎 सफरचंद (Apple)" : "🍎 Apple"}</option>
          <option value="Grape">{lang === "hi" ? "🍇 अंगूर (Grape)" : lang === "mr" ? "🍇 द्राक्ष (Grape)" : "🍇 Grape"}</option>
          <option value="Strawberry">{lang === "hi" ? "🍓 स्ट्रॉबेरी (Strawberry)" : lang === "mr" ? "🍓 स्ट्रॉबेरी (Strawberry)" : "🍓 Strawberry"}</option>
          <option value="Peach">{lang === "hi" ? "🍑 आड़ू (Peach)" : lang === "mr" ? "🍑 पीच (Peach)" : "🍑 Peach"}</option>
          <option value="Cherry">{lang === "hi" ? "🍒 चेरी (Cherry)" : lang === "mr" ? "🍒 चेरी (Cherry)" : "🍒 Cherry"}</option>
          <option value="Other">{lang === "hi" ? "🌿 अन्य (Other)" : lang === "mr" ? "🌿 इतर (Other)" : "🌿 Other"}</option>
        </optgroup>
      </select>
    </div>

    {/* FARM LOCATION / AGRO-CLIMATIC REGION WITH LIVE GPS */}
    <div className="condition-field primary-field location-field-wrapper">
      <div className="location-label-row">
        <label>📍 {t("fieldLocation", lang)}</label>
        <button
          type="button"
          className={`btn-detect-gps ${detectingLocation ? "loading" : ""} ${liveLocationData ? "active" : ""}`}
          onClick={detectLiveLocation}
          disabled={detectingLocation}
          title={liveLocationData ? t("btnRefreshLocation", lang) : t("btnDetectLocation", lang)}
        >
          {detectingLocation ? (
            <>
              <span className="gps-spinner"></span>
              <span>{t("detectingLocation", lang)}</span>
            </>
          ) : liveLocationData ? (
            <>
              <span className="live-dot-pulse"></span>
              <span>🔄 {t("btnRefreshLocation", lang)}</span>
            </>
          ) : (
            <>
              <span className="gps-icon">🛰️</span>
              <span>{t("btnDetectLocation", lang)}</span>
            </>
          )}
        </button>
      </div>

      <select
        value={location}
        onChange={(e) => {
          const val = e.target.value;
          setLocation(val);
          fetchLiveWeather({ region: val });
        }}
        style={{ fontWeight: "600" }}
      >
        {liveLocationData && liveLocationData.exact_location && (
          <option value={location}>
            📍 {location}
          </option>
        )}
        <option value="Maharashtra (Western / Deccan)">{t("optRegionMaharashtra", lang)}</option>
        <option value="Northern Plains (Punjab, Haryana, UP, Bihar)">{t("optRegionNorthPlains", lang)}</option>
        <option value="Central India (Madhya Pradesh, Chhattisgarh)">{t("optRegionCentral", lang)}</option>
        <option value="Gujarat & Western Arid">{t("optRegionGujarat", lang)}</option>
        <option value="South India (Karnataka, AP, Telangana, Tamil Nadu)">{t("optRegionSouth", lang)}</option>
        <option value="Hilly / Temperate (HP, J&K, Uttarakhand)">{t("optRegionHills", lang)}</option>
        <option value="Other / General Region">{t("optRegionOther", lang)}</option>
      </select>

      {/* Live GPS badge display */}
      {liveLocationData && (
        <div className="live-gps-badge">
          <div className="live-badge-top">
            <span className="gps-status-indicator">
              <span className="dot-green"></span>
              <strong>{t("exactLocationDetected", lang)}:</strong> {liveLocationData.exact_location}
            </span>
            <button
              type="button"
              className="btn-clear-gps"
              onClick={clearLiveLocation}
              title={t("clearGps", lang)}
            >
              ✕
            </button>
          </div>
          <div className="live-badge-coords">
            {liveLocationData.coords && (
              <span className="coord-chip">
                🛰️ {liveLocationData.coords.lat?.toFixed(3)}° N, {liveLocationData.coords.lon?.toFixed(3)}° E
              </span>
            )}
            {liveLocationData.temperature !== null && liveLocationData.temperature !== undefined && (
              <span className="climate-sync-pill">
                ☀️ {liveLocationData.temperature}°C • 💧 {liveLocationData.humidity}% {t("humidityLabel", lang)} ({t("climateSyncLabel", lang)})
              </span>
            )}
          </div>
        </div>
      )}

      {locationError && (
        <div className="location-error-alert">
          <span>⚠️ {locationError}</span>
          <button type="button" onClick={() => setLocationError("")} title="Dismiss">✕</button>
        </div>
      )}
    </div>
  </div>

  {/* TOGGLE BUTTON FOR ADVANCED / OPTIONAL MICROCLIMATE PRIORS */}
  <div className="priors-toggle-wrap">
    <button
      type="button"
      className="btn-toggle-advanced-priors"
      onClick={() => setIsAdvancedPriorsOpen(!isAdvancedPriorsOpen)}
    >
      <span className="toggle-chevron">{isAdvancedPriorsOpen ? "▲" : "▼"}</span>
      <span>{isAdvancedPriorsOpen ? t("hideAdvancedPriors", lang) : t("toggleAdvancedPriors", lang)}</span>
    </button>
  </div>

  {isAdvancedPriorsOpen && (
    <div className="conditions-grid advanced-priors-grid">

      {/* SOIL TYPE */}
      <div className="condition-field">
        <label>{t("fieldSoilType", lang)}</label>
        <select
          value={soilType}
          onChange={(e) => setSoilType(e.target.value)}
        >
          <option value="">{t("fieldSoilPlaceholder", lang)}</option>
          <option value="Black Soil">{t("optBlackSoil", lang)}</option>
          <option value="Red Soil">{t("optRedSoil", lang)}</option>
          <option value="Alluvial Soil">{t("optAlluvialSoil", lang)}</option>
          <option value="Sandy Soil">{t("optSandySoil", lang)}</option>
          <option value="Clay Soil">{t("optClaySoil", lang)}</option>
          <option value="Other">{t("optOther", lang)}</option>
        </select>
      </div>

      {/* SOIL MOISTURE */}
      <div className="condition-field">
        <label>{t("fieldSoilMoisture", lang)}</label>
        <select
          value={soilMoisture}
          onChange={(e) => setSoilMoisture(e.target.value)}
        >
          <option value="">{t("fieldSoilMoisturePlaceholder", lang)}</option>
          <option value="Dry">{t("optDry", lang)}</option>
          <option value="Normal">{t("optNormal", lang)}</option>
          <option value="Wet">{t("optWet", lang)}</option>
        </select>
      </div>

      {/* TEMPERATURE */}
      <div className="condition-field">
        <label>{t("fieldTemp", lang)}</label>
        <input
          type="number"
          placeholder="e.g. 28"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
        />
      </div>

      {/* HUMIDITY */}
      <div className="condition-field">
        <label>{t("fieldHumidity", lang)}</label>
        <input
          type="number"
          placeholder="e.g. 75"
          value={humidity}
          onChange={(e) => setHumidity(e.target.value)}
        />
      </div>

      {/* RAINFALL */}
      <div className="condition-field">
        <label>{t("fieldRainfall", lang)}</label>
        <select
          value={rainfall}
          onChange={(e) => setRainfall(e.target.value)}
        >
          <option value="">{t("fieldRainfallPlaceholder", lang)}</option>
          <option value="Low">{t("optLow", lang)}</option>
          <option value="Medium">{t("optMedium", lang)}</option>
          <option value="High">{t("optHigh", lang)}</option>
        </select>
      </div>

      {/* GROWTH STAGE */}
      <div className="condition-field">
        <label>{t("fieldGrowthStage", lang)}</label>
        <select
          value={growthStage}
          onChange={(e) => setGrowthStage(e.target.value)}
        >
          <option value="">{t("fieldGrowthStagePlaceholder", lang)}</option>
          <option value="Seedling">{t("optStageSeedling", lang)}</option>
          <option value="Vegetative">{t("optStageVegetative", lang)}</option>
          <option value="Flowering">{t("optStageFlowering", lang)}</option>
          <option value="Fruiting">{t("optStageFruiting", lang)}</option>
          <option value="Mature">{t("optStageMature", lang)}</option>
        </select>
      </div>

      {/* WATERING */}
      <div className="condition-field">
        <label>{t("fieldWatering", lang)}</label>
        <select
          value={wateringMethod}
          onChange={(e) => setWateringMethod(e.target.value)}
        >
          <option value="">{t("fieldWateringPlaceholder", lang)}</option>
          <option value="Drip Irrigation">{t("optWaterDrip", lang)}</option>
          <option value="Sprinkler">{t("optWaterSprinkler", lang)}</option>
          <option value="Flood Irrigation">{t("optWaterFlood", lang)}</option>
          <option value="Manual">{t("optWaterManual", lang)}</option>
          <option value="Rainfed">{t("optWaterRainfed", lang)}</option>
        </select>
      </div>

      {/* FERTILIZER */}
      <div className="condition-field">
        <label>{t("fieldFertilizer", lang)}</label>
        <input
          type="text"
          placeholder={t("fieldFertilizerPlaceholder", lang)}
          value={fertilizer}
          onChange={(e) => setFertilizer(e.target.value)}
        />
      </div>

    </div>
  )}

</div>


{/* ================= ANALYSIS BUTTONS ================= */}

<div className="analysis-buttons">

                  <button
                    type="button"
                    className="analyze-button"
                    onClick={detectDisease}
                    disabled={loading}
                  >

                    {loading
                    ? `⏳ ${loadingStage || "Analyzing leaf..."}`
                    : t("btnAnalyze", lang)}

                  </button>


                  <button
                    type="button"
                    className="demo-button"
                    onClick={showDemoResult}
                    disabled={loading}
                  >
                    {t("btnDemo", lang)}
                  </button>

                </div>

              </div>

            )}


                        {loading && (
              <div className="scan-loading-card">
                <div className="loading-circle">🧠</div>
                <h3>{t("loadingTitle", lang)}</h3>
                <p>{t("loadingDesc", lang)}</p>
                <div className="loading-bar">
                  <div></div>
                </div>
              </div>
            )}

            {nonPlantWarning && (
              <div className="non-plant-warning-card" role="alert">
                <div className="non-plant-icon">🚫🌿</div>
                <div className="non-plant-copy">
                  <strong>No Plant or Crop Detected</strong>
                  <p>{nonPlantWarning}</p>
                </div>
                <button
                  type="button"
                  className="non-plant-retry-btn"
                  onClick={() => {
                    removeImage();
                    setTimeout(() => fileInputRef.current?.click(), 50);
                  }}
                >
                  📤 Try Another Photo
                </button>
              </div>
            )}

            {error && (
              <div className="error-message">
                ⚠️ {error}
              </div>
            )}

          </div>
          </div>
        )}

      </section>


      {/* ================= ABOUT ================= */}

      <section className="about" id="about">

        <div className="about-content">

          <div className="about-text">

            <span className="section-tag">
              {t("aboutTag", lang)}
            </span>

            <h2>
              {t("aboutTitle1", lang)}
              <br />
              <em>{t("aboutTitle2", lang)}</em>
            </h2>

            <p>
              {t("aboutP1", lang)}
            </p>

            <p>
              {t("aboutP2", lang)}
            </p>

          </div>


          <div className="about-features">

            <div className="feature">

              <span>🤖</span>

              <div>
                <h3>
                  {t("aboutFeat1Title", lang)}
                </h3>

                <p>
                  {t("aboutFeat1Desc", lang)}
                </p>
              </div>

            </div>


            <div className="feature">

              <span>📷</span>

              <div>
                <h3>
                  {t("aboutFeat2Title", lang)}
                </h3>

                <p>
                  {t("aboutFeat2Desc", lang)}
                </p>
              </div>

            </div>


            <div className="feature">

              <span>💡</span>

              <div>
                <h3>
                  {t("aboutFeat3Title", lang)}
                </h3>

                <p>
                  {t("aboutFeat3Desc", lang)}
                </p>
              </div>

            </div>

          </div>

          <div className="about-visual-showcase">
            <div className="about-specimen-card">
              <img
                src="/images/sample-healthy-leaf.jpg"
                alt="CropGuard Agricultural Diagnostics"
                className="about-specimen-img"
              />
              <div className="about-specimen-glass">
                <div className="specimen-glass-top">
                  <span className="specimen-dot"></span>
                  <strong>{t("aboutStatsAccuracy", lang)}</strong>
                </div>
                <div className="specimen-tags">
                  <span className="spec-tag">🌿 {t("aboutStatsClasses", lang)}</span>
                  <span className="spec-tag">⚡ {t("aboutStatsOffline", lang)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-main">

          <div className="footer-brand">

            <a
              href="#home"
              className="logo footer-logo"
            >
              🌿 Crop<span>Guard</span>
            </a>

            <p>
              {t("footerDesc", lang)}
            </p>

          </div>


          <div className="footer-links">

            <h4>
              {t("footerQuickLinks", lang)}
            </h4>

            <a href="#home">
              {t("navHome", lang)}
            </a>

            <a href="#detect">
              {t("navDetect", lang)}
            </a>

            <a href="#how">
              {t("navHow", lang)}
            </a>

            <a href="#about">
              {t("navAbout", lang)}
            </a>

          </div>


          <div className="footer-links">

            <h4>
              {t("footerTech", lang)}
            </h4>

            <span>
              Artificial Intelligence
            </span>

            <span>
              Machine Learning
            </span>

            <span>
              Image Processing
            </span>

            <span>
              React + Python
            </span>

          </div>

        </div>


        <div className="footer-bottom">

          <p>
            {t("footerCopy", lang)}
          </p>

          <p>
            Built for smarter crop protection 🌱
          </p>

        </div>

      </footer>

        </>
      )}

      {/* KRISHI SEVA KENDRA PRESCRIPTION MODAL */}
      <PrescriptionModal
        isOpen={isPrescriptionOpen}
        onClose={() => setIsPrescriptionOpen(false)}
        result={result}
        lang={lang}
        previewImage={imagePreview}
        soilType={soilType}
        wateringMethod={wateringMethod}
        growthStage={growthStage}
      />

      {/* LIVE CLIMATE-SHIFT NOTIFICATION CENTER MODAL */}
      <ClimateAlertCenter
        isOpen={isClimateAlertOpen}
        onClose={() => setIsClimateAlertOpen(false)}
        alertConfig={alertConfig}
        assessment={climateAssessment}
        alertHistory={alertHistory}
        deliveryStatus={alertDeliveryStatus}
        loading={alertLoading}
        error={alertError}
        onEnableAlerts={enableLiveClimateAlerts}
        onDisableAlerts={disableLiveClimateAlerts}
        onCheckNow={(cropName) => checkClimateAlertsNow(cropName, false)}
        onTestAlert={triggerTestClimateAlert}
        onDetectGps={detectLiveLocation}
        detectingGps={detectingLocation}
        lang={lang}
      />

      {/* FLOATING SLIDE-IN CLIMATE ALERT TOAST */}
      {activeAlertToast && (
        <div className={`climate-toast urgency-${(activeAlertToast.urgency || "watch").toLowerCase()}`} role="alert">
          <div className="climate-toast-top">
            <strong>{activeAlertToast.notification?.title}</strong>
            <button
              type="button"
              className="climate-toast-close"
              onClick={() => setActiveAlertToast(null)}
              aria-label="Dismiss alert"
            >
              ✕
            </button>
          </div>
          <p className="climate-toast-body">{activeAlertToast.notification?.body}</p>
          <div className="climate-toast-actions">
            <button
              type="button"
              className="toast-btn-primary"
              onClick={() => {
                setIsClimateAlertOpen(true);
                setUnreadAlerts(0);
                setActiveAlertToast(null);
              }}
            >
              🛡️ View Protective Actions
            </button>
            <button
              type="button"
              className="toast-btn-secondary"
              onClick={() => {
                if ("speechSynthesis" in window) {
                  window.speechSynthesis.cancel();
                  const u = new SpeechSynthesisUtterance(
                    `${activeAlertToast.notification?.title}. ${activeAlertToast.notification?.body}. ${(activeAlertToast.protective_actions || [])[0] || ""}`
                  );
                  u.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
                  window.speechSynthesis.speak(u);
                }
              }}
            >
              🔊 Listen
            </button>
          </div>
        </div>
      )}

      {/* AI MODEL PERFORMANCE & VALIDATION MODAL */}
      <ModelValidationModal
        isOpen={isModelModalOpen}
        onClose={() => setIsModelModalOpen(false)}
      />

      {/* FLOATING ASK CROPGUARD QUICK-HELPER BUBBLE */}
      <AskCropGuardBubble
        result={result}
        rx={rx}
        weatherData={weatherData}
      />

    </div>
  );
}

export default App;