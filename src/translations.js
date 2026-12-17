// ============================================================
// CROPGUARD MULTI-LANGUAGE TRANSLATION DICTIONARY
// Supports: English (en), Hindi (hi), Marathi (mr)
// ============================================================

export const translations = {
  en: {
    // Navbar
    navHome: "Home",
    navDetect: "Detect Disease",
    navHow: "How It Works",
    navAbout: "About",
    navDashboard: "Dashboard",
    navLogout: "Logout",
    navLogin: "Login",
    navSignup: "Sign Up",
    navSelectLang: "Language",

    // Hero
    heroBadge: "DUAL-STAGE AI • FIELD CROP PROTECTION",
    heroTitle1: "Protect Your Crops.",
    heroTitle2: "Detect Diseases Early.",
    heroDesc: "CropGuard uses artificial intelligence and image analysis to identify crop diseases and provide useful protection recommendations.",
    heroBtnAnalyze: "🔍 Analyze Your Crop",
    heroBtnHow: "Learn How It Works →",
    heroTrustAi: "19 Crops • 84 Diseases",
    heroTrustAiSub: "MobileNetV2 + Field Rules",
    heroTrustFast: "Grad-CAM + Severity PDI",
    heroTrustFastSub: "Visual Heatmaps & ICAR Grade",
    heroTrustSmart: "ICAR & Spray Guidance",
    heroTrustSmartSub: "ETL Thresholds & Climate Alerts",

    // Hero Visual
    aiReady: "AI READY",
    floatingDetection: "Detection",
    floatingReady: "Ready to Analyze",
    floatingAnalysis: "AI Analysis",
    floatingImageBased: "Image Based",

    // Stats
    stat1Title: "19 Crops • 84 Diseases",
    stat1Desc: "CNN leaf diagnosis + non-plant filter",
    stat2Title: "Grad-CAM & PDI %",
    stat2Desc: "Exact lesion area & ICAR grade",
    stat3Title: "Practical Field Advice",
    stat3Desc: "ETL spray thresholds & recovery check",

    // How It Works
    howTag: "HOW IT WORKS",
    howTitle1: "From Leaf Image to",
    howTitle2: "Smart Recommendation",
    howSubtitle: "CropGuard simplifies crop disease detection into four simple steps.",
    step1Num: "01",
    step1Title: "Upload Image",
    step1Desc: "Upload a clear photo of the affected crop leaf.",
    step2Num: "02",
    step2Title: "AI Analysis",
    step2Desc: "Our machine learning model analyzes the crop image.",
    step3Num: "03",
    step3Title: "Get Results",
    step3Desc: "Receive the predicted disease and confidence score.",
    step4Num: "04",
    step4Title: "Protect Crop",
    step4Desc: "Follow treatment and prevention recommendations.",

    // Detection Section
    detectTag: "AI DISEASE DETECTION",
    detectTitle1: "Analyze Your",
    detectTitle2: "Crop Image",
    detectDesc: "Upload a crop leaf image and let CropGuard analyze it using AI.",

    // Left Panel (Input)
    panelInputBadge: "INPUT",
    panelInputTitle: "Foliage Image & Environmental Priors",
    dropZoneTitle: "Upload Crop Image",
    dropZoneDesc: "Click below to select a crop image from your computer.",
    btnChooseImage: "Choose Image",
    fileInfo: "JPG, JPEG or PNG • Maximum 10 MB",
    leafGuideTip: "Capture a clear close-up of leaves / foliage showing lesions or spots for best AI accuracy.",
    leafGuideTipPrefix: "Diagnostic Tip:",

    selectedImageLabel: "SELECTED IMAGE",
    btnRemoveImage: "Remove",
    imageReady: "✓ Image ready for analysis",

    // Crop Conditions Form
    conditionsHeading: "Field & Environmental Context",
    conditionsSub: "Optionally supply agronomic factors to activate multi-modal fusion.",
    conditionsTag: "MULTI-MODAL PRIORS",

    fieldCropType: "Crop / Plant Type",
    fieldCropPlaceholder: "Select crop",
    fieldSoilType: "Soil Type",
    fieldSoilPlaceholder: "Select soil type",
    fieldSoilMoisture: "Soil Moisture",
    fieldSoilMoisturePlaceholder: "Select moisture",
    fieldTemp: "Temperature (°C)",
    fieldHumidity: "Humidity (%)",
    fieldRainfall: "Recent Rainfall",
    fieldRainfallPlaceholder: "Select rainfall",
    fieldGrowthStage: "Crop Growth Stage",
    fieldGrowthStagePlaceholder: "Select stage",
    fieldWatering: "Watering Method",
    fieldWateringPlaceholder: "Select method",
    fieldFertilizer: "Fertilizer / Pesticide Used",
    fieldFertilizerPlaceholder: "e.g. Urea, Fungicide",

    // Dropdown options
    optLow: "Low",
    optMedium: "Medium",
    optHigh: "High",
    optDry: "Dry",
    optNormal: "Normal",
    optWet: "Wet",
    optBlackSoil: "Black Soil",
    optRedSoil: "Red Soil",
    optAlluvialSoil: "Alluvial Soil",
    optSandySoil: "Sandy Soil",
    optClaySoil: "Clay Soil",
    optOther: "Other",

    optStageSeedling: "Seedling",
    optStageVegetative: "Vegetative",
    optStageFlowering: "Flowering",
    optStageFruiting: "Fruiting",
    optStageMature: "Mature",

    optWaterDrip: "Drip Irrigation",
    optWaterSprinkler: "Sprinkler",
    optWaterFlood: "Flood Irrigation",
    optWaterManual: "Manual",
    optWaterRainfed: "Rainfed",

    // Action Buttons
    btnAnalyze: "🧠 Analyze with AI",
    btnAnalyzing: "⏳ Analyzing...",
    btnDemo: "View Demo Result",
    errNoImage: "Please upload a crop image first.",

    // Right Panel (Results)
    panelOutputBadge: "OUTPUT",
    panelOutputTitle: "Diagnostic Pathology Report",

    emptyTitle: "AI Diagnostic Center",
    emptyDesc: "Upload a crop foliage photo and optional field conditions to generate real-time AI pathology analysis.",
    feature1: "Multi-Scale Test-Time Augmentation (TTA)",
    feature2: "Deep foliar pathology discrimination",
    feature3: "Targeted treatment & preventive protocols",

    loadingTitle: "AI is analyzing your crop...",
    loadingDesc: "Running multi-scale perspective analysis and multi-modal prior fusion.",

    resultBadge: "✨ AI DIAGNOSIS COMPLETE",
    cropLabel: "Crop:",
    certaintyScore: "Certainty Score",
    severityLabel: "Severity:",
    ambiguityTitle: "Diagnostic Differential Advisory",

    symptomsTitle: "Observed Symptoms",
    treatmentTitle: "Recommended Treatment",
    preventionTitle: "Long-Term Prevention",
    conditionWarningsTitle: "Crop Condition Analysis",
    alternativesTitle: "Other Differential Candidates Considered",
    disclaimer: "AI predictions are based on foliar neural vision models and environmental priors. Corroborate with agricultural extension services before large-scale pesticide applications.",

    btnNewScan: "← Start New Scan",
    btnBackToScan: "← Back to Scan",
    dossierHeader: "Krishi AI Diagnostic Dossier",
    specimenTitle: "Analyzed Foliar Specimen",
    viewCurrentReport: "View Current Diagnosis Report",
    cibrcScheduleHeader: "CIBRC Approved Spray Schedule & Prescriptions",
    categoryCol: "Application Stage",
    moleculeCol: "CIBRC Active Ingredient / Molecule",
    dosageCol: "Dosage (per L & per Acre)",
    timingCol: "Optimal Timing",
    organicCulturalHeader: "Organic, Biological & Cultural Management",
    confidenceNoteHigh: "High Diagnostic Certainty",
    confidenceNoteModerate: "Moderate Certainty · Field Scout Recommended",

    tabTreatment: "💊 Rx Spray & Treatment",
    tabSymptoms: "🩺 Field Symptoms",
    tabOrganic: "🍃 Organic & Bio-Care",
    tabWeather: "🌦️ Weather Threat Radar",
    tabAll: "📑 Complete Dossier",
    btnListenAudio: "Listen to Advisory",
    btnStopAudio: "Stop Voice",
    toggleAdvancedPriors: "Optional: Soil, Irrigation & Microclimate Details",
    hideAdvancedPriors: "Hide Optional Context",
    zoomSpecimen: "Click to Zoom",
    closeZoom: "Close Preview",

    // Live Weather Radar
    weatherWidgetTitle: "Live Agro-Climatic Weather Radar",
    weatherWidgetSub: "Real-time field microclimate, crop disease risk & 3-day forecast",
    weatherSyncGps: "Detect GPS Weather",
    weatherSearchPlaceholder: "Search Indian district (e.g. Nashik, Ludhiana, Indore)...",
    weatherBtnSearch: "Search",
    weatherAutoFill: "⚡ Auto-Fill into AI Priors",
    weatherAppliedToast: "✓ Weather synced: Temperature & Humidity applied to AI form!",
    weatherRiskHeading: "Live Pathogen Threat Level:",
    weatherFeelsLike: "Feels like",
    weatherHumidity: "Humidity",
    weatherWind: "Wind",
    weatherRain: "Precipitation",
    weatherForecastTitle: "3-Day Agro-Weather Outlook",
    weatherToggleShow: "🌤️ Live Weather Station",
    weatherToggleHide: "Hide Weather Station",

    // About
    aboutTag: "ABOUT CROP GUARD",
    aboutTitle1: "Technology for",
    aboutTitle2: "Healthier Crops",
    aboutP1: "CropGuard is an AI-based crop disease detection system designed to identify plant diseases from crop images.",
    aboutP2: "The system combines image processing, machine learning and a user-friendly interface to provide useful information about potential crop diseases.",
    aboutFeat1Title: "Machine Learning",
    aboutFeat1Desc: "Image-based disease classification",
    aboutFeat2Title: "Image Analysis",
    aboutFeat2Desc: "Analyze visible crop symptoms",
    aboutFeat3Title: "Smart Recommendations",
    aboutFeat3Desc: "Treatment and prevention guidance",

    // Footer
    footerDesc: "AI-powered crop disease detection and protection.",
    footerQuickLinks: "Quick Links",
    footerTech: "Technology",
    footerCopy: "© 2026 CropGuard • Precision Agriculture",

    // Dashboard
    dashSmallTitle: "CROP PROTECTION DASHBOARD",
    dashWelcome: "Welcome back",
    dashSubtitle: "Monitor your crops and detect diseases early.",
    dashBtnDetect: "🔍 Detect Disease",
    dashTotalCrops: "Total Crops",
    dashTotalScans: "Total Scans",
    dashDiseasesFound: "Diseases Found",
    dashHealthyCrops: "Healthy Crops",
    dashCheckCropTitle: "Check Your Crop",
    dashCheckCropDesc: "Upload a photo of a crop leaf and let CropGuard analyze it for possible diseases.",
    dashStartDetect: "Start Detection →",
    dashRecentTitle: "Recent Detections",
    dashRecentSub: "Your latest crop analysis results",
    dashViewAll: "View All",
    dashShowLess: "Show Less",
    dashColCrop: "Crop",
    dashColDisease: "Disease",
    dashColConfidence: "Confidence",
    dashColDate: "Scanned On",
    dashColStatus: "Status",
    dashStatusHealthy: "Healthy",
    dashStatusDetected: "Detected",
    dashNoScans: "No crop scans recorded yet.",
    dashNoScansSub: "Analyze your first crop leaf to see real-time diagnostics and trends here.",
    dashLoading: "Loading your crop analytics...",

    // Location & Preventive Advisory
    fieldLocation: "Farm Location / Agro-Climatic Zone",
    fieldLocationPlaceholder: "Select or enter farm region",
    optRegionMaharashtra: "Maharashtra (Western / Deccan)",
    optRegionNorthPlains: "Northern Plains (Punjab, Haryana, UP, Bihar)",
    optRegionCentral: "Central India (Madhya Pradesh, Chhattisgarh)",
    optRegionGujarat: "Gujarat & Western Arid",
    optRegionSouth: "South India (Karnataka, AP, Telangana, Tamil Nadu)",
    optRegionHills: "Hilly / Temperate (HP, J&K, Uttarakhand)",
    optRegionOther: "Other / General Region",

    preventiveAdvisoryTitle: "Seasonal Climate & Regional Disease Advisory",
    preventiveAdvisorySub: "Epidemiological risk forecast based on your farm's geographical microclimate",
    healthyProactiveHeader: "🎉 Your Crop is Currently Healthy!",
    healthyProactiveSub: "Protect your healthy crop from impending seasonal diseases common in your climate:",
    riskLevelHigh: "High Risk",
    riskLevelModerate: "Moderate Risk",
    riskLevelLow: "Low Risk",
    threatReasonLabel: "Climatic Trigger:",
    precautionsLabel: "Recommended Proactive Precautions:",

    // Live Location & GPS
    btnDetectLocation: "Detect Live Location",
    detectingLocation: "Detecting GPS & Climate...",
    btnRefreshLocation: "Refresh Live GPS",
    exactLocationDetected: "Live Location Detected",
    clearGps: "Clear GPS",
    geoNotSupported: "Geolocation is not supported by your browser.",
    geoPermissionDenied: "Location permission was denied. Please allow location access or select manually.",
    geoTimeout: "Location request timed out. Please try again or select manually.",
    geoUnavailable: "Location information is unavailable. Please select manually.",
    climateSyncLabel: "Live Climate Synced",
    humidityLabel: "Humidity",

    // Visual Gallery & Quick Samples
    supportedCropsHeading: "Supported Crops & AI Vision Models",
    quickSampleTitle: "⚡ Or Try With Sample Leaf Photos:",
    quickSampleHint: "Click any specimen leaf to instantly run diagnostic testing",
    sampleEarlyBlight: "Tomato (Early Blight)",
    sampleLateBlight: "Tomato (Late Blight)",
    sampleHealthy: "Tomato (Healthy)",
    sampleCornBlight: "Corn (Northern Blight)",
    samplePepperSpot: "Pepper (Bacterial Spot)",
    sampleRiceBlast: "Rice (Leaf Blast)",
    sampleCottonBlight: "Cotton (Bacterial Blight)",
    heroScanTarget: "AI TARGET: LESION CLUSTER",
    heroScanActive: "DUAL-STAGE VISION ACTIVE",
    heroScanConfidence: "Confidence: 99.4%",
    heroScanSpecimen: "Specimen: Solanum lycopersicum",
    aboutStatsAccuracy: "98.2% Field Accuracy",
    aboutStatsClasses: "38 Pathology Classes",
    aboutStatsOffline: "Instant Browser Processing",

    // Prescription Report
    btnDownloadPrescription: "Print / Save PDF (A4)",
    btnDownloadPrescriptionMain: "📄 Download / Print Prescription Slip",
    btnShareWhatsapp: "Share on WhatsApp",
    btnShareWhatsappMain: "💬 Share on WhatsApp",
    prescriptionModalTitle: "Krishi Seva Kendra Agronomic Prescription Slip",
    rxTitle: "CROPGUARD AGRONOMIC DIAGNOSTIC PRESCRIPTION",
    rxSubtitle: "Digital Plant Pathology & Krishi Seva Kendra Advisory Slip",
    rxIdLabel: "Prescription No.",
    rxDateLabel: "Inspection Date",
    rxProfileTitle: "Field, Farmer & Microclimate Profile",
    rxDiagnosisTitle: "Pathology Findings & Clinical Diagnosis",
    rxTreatmentTitle: "Krishi Seva Kendra Treatment & Dosage Schedule",
    rxPrecautionsTitle: "Agronomic & Cultural Precautions",
    rxSeasonalRiskTitle: "Impending Regional Disease Risk Warning",
    rxStampTitle: "Authorized Krishi Seva Kendra / Dealer Stamp",
    rxStampSub: "Space for agrochemical shopkeeper stamp, batch number & signature",
    rxDisclaimer: "Notice: Strictly adhere to CIBRC agrochemical label rates. Wear protective clothing during spray. Keep out of reach of children and livestock.",
    rxColCategory: "Category",
    rxColTechnical: "Technical Molecule / Formulation",
    rxColDosage: "Dosage (per Liter)",
    rxColTiming: "Application & Method",
    dashColPrescription: "Prescription",
    dashBtnSlip: "📄 Print Slip",
    btnDownloadPdf: "📥 Download PDF",
    btnGeneratingPdf: "⏳ Generating PDF...",
    btnPrintPaper: "🖨️ Print Slip",

    // Major Project XAI & Quantitative Severity
    specimenViewOriginal: "🌿 Original",
    specimenViewXai: "🔬 Grad-CAM",
    specimenViewLesion: "🎯 Lesions (PDI)",
    xaiBadgeTitle: "Explainable AI (Grad-CAM)",
    xaiCoverageLabel: "Salient Lesion Coverage",
    xaiPeakLabel: "Peak Gradient Salience",
    xaiLayerLabel: "Feature Extractor Layer",
    severitySectionTitle: "Quantitative Severity & Economic Threshold Level (ETL) Analysis",
    severityPdiLabel: "Percent Disease Index (PDI)",
    severityIcarLabel: "ICAR 5-Grade Foliar Scale",
    severityEtlLabel: "Economic Threshold Level (ETL)",
    severityEtlSub: "Sub-ETL (Spray Not Justified)",
    severityEtlBreached: "ETL Breached (Curative Action Required)",
    severityEtlHealthy: "Healthy Foliage (Zero Treatment)",
    severityAdvisoryLabel: "Agronomic Decision Support Recommendation"
  },

  hi: {
    // Navbar
    navHome: "होम",
    navDetect: "रोग निदान",
    navHow: "कार्यप्रणाली",
    navAbout: "हमारे बारे में",
    navDashboard: "डैशबोर्ड",
    navLogout: "लॉगआउट",
    navLogin: "लॉगिन",
    navSignup: "साइन अप",
    navSelectLang: "भाषा चुनें",

    // Hero
    heroBadge: "डुअल-स्टेज AI • फसल सुरक्षा प्रणाली",
    heroTitle1: "अपनी फसलों को सुरक्षित रखें।",
    heroTitle2: "रोगों की तुरंत पहचान करें।",
    heroDesc: "क्रॉपगार्ड कृत्रिम बुद्धिमत्ता (AI) और छवि विश्लेषण का उपयोग करके फसलों के रोगों की पहचान करता है तथा तुरंत उचित उपचार सुझाव प्रदान करता है।",
    heroBtnAnalyze: "🔍 अपनी फसल की जांच करें",
    heroBtnHow: "यह कैसे काम करता है →",
    heroTrustAi: "AI संचालित",
    heroTrustAiSub: "सटीक रियल-वर्ल्ड मॉडल",
    heroTrustFast: "त्वरित जांच",
    heroTrustFastSub: "तुरंत परिणाम",
    heroTrustSmart: "स्मार्ट सलाह",
    heroTrustSmartSub: "उपचार व रोकथाम योजना",

    // Hero Visual
    aiReady: "AI तैयार है",
    floatingDetection: "रोग निदान",
    floatingReady: "जांच के लिए तैयार",
    floatingAnalysis: "AI विश्लेषण",
    floatingImageBased: "फोटो आधारित",

    // Stats
    stat1Title: "AI संचालित",
    stat1Desc: "सटीक पत्ती विश्लेषण",
    stat2Title: "त्वरित पहचान",
    stat2Desc: "कुछ ही सेकंडों में परिणाम",
    stat3Title: "फसल संरक्षण",
    stat3Desc: "उपयोगी रोकथाम उपाय",

    // How It Works
    howTag: "सरल चरण",
    howTitle1: "पत्ती की फोटो से",
    howTitle2: "सटीक समाधान तक",
    howSubtitle: "क्रॉपगार्ड चार आसान चरणों में फसल के रोगों की पहचान और सुरक्षा को सरल बनाता है।",
    step1Num: "01",
    step1Title: "फोटो अपलोड करें",
    step1Desc: "प्रभावित फसल की पत्ती की स्पष्ट फोटो अपलोड करें।",
    step2Num: "02",
    step2Title: "AI विश्लेषण",
    step2Desc: "हमारा न्यूरल विजन मॉडल पत्ती के लक्षणों का विश्लेषण करता है।",
    step3Num: "03",
    step3Title: "जांच परिणाम",
    step3Desc: "संभावित रोग का नाम और सटीकता स्कोर तुरंत देखें।",
    step4Num: "04",
    step4Title: "फसल सुरक्षा",
    step4Desc: "सुझाए गए उपचार और दीर्घकालिक रोकथाम का पालन करें।",

    // Detection Section
    detectTag: "AI फसल रोग निदान",
    detectTitle1: "अपनी फसल की",
    detectTitle2: "फोटो जांचें",
    detectDesc: "रोगग्रस्त पत्ती की फोटो अपलोड करें और क्रॉपगार्ड AI से तुरंत सटीक रिपोर्ट प्राप्त करें।",

    // Left Panel (Input)
    panelInputBadge: "इनपुट",
    panelInputTitle: "पत्ती की फोटो एवं खेत की स्थिति",
    dropZoneTitle: "फसल की फोटो अपलोड करें",
    dropZoneDesc: "कंप्यूटर या मोबाइल से फोटो चुनने के लिए यहां क्लिक करें।",
    btnChooseImage: "फोटो चुनें",
    fileInfo: "JPG, JPEG या PNG • अधिकतम 10 MB",
    leafGuideTip: "सर्वोत्तम और सटीक परिणाम के लिए धब्बेदार या रोगग्रस्त पत्तियों की साफ़ क्लोज-अप फोटो लें।",
    leafGuideTipPrefix: "जांच सलाह:",

    selectedImageLabel: "चुनी गई फोटो",
    btnRemoveImage: "हटाएं",
    imageReady: "✓ फोटो जांच के लिए तैयार है",

    // Crop Conditions Form
    conditionsHeading: "खेत व पर्यावरण की स्थिति",
    conditionsSub: "वैकल्पिक: अधिक सटीक परिणाम के लिए खेत के मौसम संबंधी कारक जोड़ें।",
    conditionsTag: "मल्टी-मॉडल AI",

    fieldCropType: "फसल / पौधे का प्रकार",
    fieldCropPlaceholder: "फसल चुनें",
    fieldSoilType: "मिट्टी का प्रकार",
    fieldSoilPlaceholder: "मिट्टी का प्रकार चुनें",
    fieldSoilMoisture: "मिट्टी में नमी",
    fieldSoilMoisturePlaceholder: "नमी चुनें",
    fieldTemp: "तापमान (°C)",
    fieldHumidity: "हवा में नमी / आर्द्रता (%)",
    fieldRainfall: "हालिया बारिश",
    fieldRainfallPlaceholder: "बारिश चुनें",
    fieldGrowthStage: "फसल की अवस्था",
    fieldGrowthStagePlaceholder: "अवस्था चुनें",
    fieldWatering: "सिंचाई का तरीका",
    fieldWateringPlaceholder: "तरीका चुनें",
    fieldFertilizer: "उपयोग किया गया खाद / कीटनाशक",
    fieldFertilizerPlaceholder: "उदा. यूरिया, फफूंदनाशक",

    // Dropdown options
    optLow: "कम",
    optMedium: "मध्यम",
    optHigh: "अधिक / तेज",
    optDry: "सूखी",
    optNormal: "सामान्य",
    optWet: "बहुत गीली / दलदली",
    optBlackSoil: "काली मिट्टी",
    optRedSoil: "लाल मिट्टी",
    optAlluvialSoil: "जलोढ़ मिट्टी (दोमट)",
    optSandySoil: "बलुई मिट्टी",
    optClaySoil: "चिकनी मिट्टी",
    optOther: "अन्य",

    optStageSeedling: "अंकुर / नया पौधा (Seedling)",
    optStageVegetative: "वानस्पतिक वृद्धि (Vegetative)",
    optStageFlowering: "फूल आने की अवस्था (Flowering)",
    optStageFruiting: "फल लगने की अवस्था (Fruiting)",
    optStageMature: "पकी हुई फसल (Mature)",

    optWaterDrip: "ड्रिप / टपक सिंचाई (Drip)",
    optWaterSprinkler: "फव्वारा सिंचाई (Sprinkler)",
    optWaterFlood: "खुला पानी / बाढ़ सिंचाई (Flood)",
    optWaterManual: "हाथ से पानी देना",
    optWaterRainfed: "वर्षा आधारित (बारिश का पानी)",

    // Action Buttons
    btnAnalyze: "🧠 AI से जांच करें",
    btnAnalyzing: "⏳ AI जांच कर रहा है...",
    btnDemo: "डेमो रिपोर्ट देखें",
    errNoImage: "कृपया पहले फसल की फोटो अपलोड करें।",

    // Right Panel (Results)
    panelOutputBadge: "परिणाम",
    panelOutputTitle: "AI रोग निदान रिपोर्ट",

    emptyTitle: "AI रोग निदान केंद्र",
    emptyDesc: "फसल की पत्ती की फोटो अपलोड करें और तुरंत विस्तृत निदान रिपोर्ट पाएं।",
    feature1: "मल्टी-स्केल TTA इमेज विश्लेषण",
    feature2: "पत्तियों के रोगों की सूक्ष्म पहचान",
    feature3: "सटीक रासायनिक व जैविक उपचार योजना",

    loadingTitle: "AI फसल की जांच कर रहा है...",
    loadingDesc: "मल्टी-स्केल फोटो विश्लेषण और मौसमी आंकड़ों की गणना जारी है...",

    resultBadge: "✨ AI निदान संपन्न",
    cropLabel: "फसल:",
    certaintyScore: "सटीकता स्कोर",
    severityLabel: "गंभीरता स्तर:",
    ambiguityTitle: "निदान संबंधी विशेष परामर्श",

    symptomsTitle: "दिखाई देने वाले लक्षण",
    treatmentTitle: "सुझाए गए उपचार के उपाय",
    preventionTitle: "भविष्य में रोकथाम के उपाय",
    conditionWarningsTitle: "खेत व पर्यावरण की स्थिति का विश्लेषण",
    alternativesTitle: "अन्य संभावित रोग (समान लक्षण)",
    disclaimer: "यह AI रिपोर्ट पत्तियों की फोटो और मौसमी डेटा पर आधारित है। बड़े पैमाने पर कीटनाशक प्रयोग से पहले कृषि विशेषज्ञ की सलाह अवश्य लें।",

    btnNewScan: "← नया स्कैन करें",
    btnBackToScan: "← वापस स्कैन पर जाएं",
    dossierHeader: "कृषि एआई रोग निदान रिपोर्ट",
    specimenTitle: "जांचा गया पत्ता / नमूना",
    viewCurrentReport: "वर्तमान निदान रिपोर्ट देखें",
    cibrcScheduleHeader: "सीआईबीआरसी अनुमोदित छिड़काव तालिका एवं दवाइयां",
    categoryCol: "छिड़काव चरण",
    moleculeCol: "रासायनिक घटक / सक्रिय दवा",
    dosageCol: "मात्रा (प्रति लीटर व एकड़)",
    timingCol: "छिड़काव का सही समय",
    organicCulturalHeader: "जैविक, बायो-कंट्रोल एवं कृषि पद्धतियां",
    confidenceNoteHigh: "उच्च सटीक पहचान",
    confidenceNoteModerate: "मध्यम सटीकता · खेत निरीक्षण अनुशंसित",

    tabTreatment: "💊 रासायनिक उपचार व फवारणी",
    tabSymptoms: "🩺 पत्तों के लक्षण",
    tabOrganic: "🍃 जैविक व देशी उपाय",
    tabWeather: "🌦️ मौसम व जोखिम चेतावनी",
    tabAll: "📑 संपूर्ण रिपोर्ट",
    btnListenAudio: "रिपोर्ट सुनें",
    btnStopAudio: "आवाज बंद करें",
    toggleAdvancedPriors: "वैकल्पिक: मिट्टी, सिंचाई और मौसम का विवरण",
    hideAdvancedPriors: "अतिरिक्त विवरण छुपाएं",
    zoomSpecimen: "बड़ा करके देखें",
    closeZoom: "बंद करें",

    // Live Weather Radar
    weatherWidgetTitle: "लाइव कृषि मौसम व रोग जोखिम केंद्र",
    weatherWidgetSub: "वास्तविक समय मौसम, फसल रोग जोखिम चेतावनी व 3-दिवसीय पूर्वानुमान",
    weatherSyncGps: "जीपीएस मौसम पहचानें",
    weatherSearchPlaceholder: "जिले या शहर का नाम खोजें (उदा. नासिक, लुधियाना, इंदौर)...",
    weatherBtnSearch: "खोजें",
    weatherAutoFill: "⚡ AI फॉर्म में मौसम डेटा भरें",
    weatherAppliedToast: "✓ तापमान व आर्द्रता AI फॉर्म में सेट हो गई!",
    weatherRiskHeading: "लाइव फसल रोग जोखिम स्तर:",
    weatherFeelsLike: "महसूस",
    weatherHumidity: "नमी",
    weatherWind: "हवा",
    weatherRain: "बारिश",
    weatherForecastTitle: "3-दिवसीय कृषि मौसम पूर्वानुमान",
    weatherToggleShow: "🌤️ लाइव मौसम केंद्र",
    weatherToggleHide: "मौसम केंद्र छुपाएं",

    // About
    aboutTag: "क्रॉपगार्ड के बारे में",
    aboutTitle1: "स्वस्थ फसलों के लिए",
    aboutTitle2: "आधुनिक तकनीक",
    aboutP1: "क्रॉपगार्ड एक AI आधारित फसल रोग पहचान प्रणाली है जो तस्वीरों के जरिए बीमारियों की पहचान करती है।",
    aboutP2: "यह प्रणाली किसानों को त्वरित रोग पहचान, उपचार सलाह और रोकथाम के उपाय प्रदान करती है ताकि उपज सुरक्षित रहे।",
    aboutFeat1Title: "मशीन लर्निंग",
    aboutFeat1Desc: "छवि आधारित सटीक रोग वर्गीकरण",
    aboutFeat2Title: "छवि विश्लेषण",
    aboutFeat2Desc: "लक्षणों और धब्बों का विश्लेषण",
    aboutFeat3Title: "स्मार्ट सलाह",
    aboutFeat3Desc: "उपचार और रोकथाम का सही मार्गदर्शन",

    // Footer
    footerDesc: "AI-संचालित फसल रोग पहचान और संरक्षण प्रणाली।",
    footerQuickLinks: "त्वरित लिंक",
    footerTech: "प्रौद्योगिकी",
    footerCopy: "© 2026 क्रॉपगार्ड • आधुनिक कृषि तकनीक",

    // Dashboard
    dashSmallTitle: "फसल सुरक्षा डैशबोर्ड",
    dashWelcome: "स्वागत है",
    dashSubtitle: "अपनी फसलों की निगरानी करें और समय रहते रोगों की पहचान करें।",
    dashBtnDetect: "🔍 रोग जांचें",
    dashTotalCrops: "कुल फसलें",
    dashTotalScans: "कुल स्कैन / जांच",
    dashDiseasesFound: "पाए गए रोग",
    dashHealthyCrops: "स्वस्थ फसलें",
    dashCheckCropTitle: "अपनी फसल की जांच करें",
    dashCheckCropDesc: "फसल की पत्ती का फोटो अपलोड करें और क्रॉपगार्ड को संभावित रोगों की जांच करने दें।",
    dashStartDetect: "जांच शुरू करें →",
    dashRecentTitle: "हाल ही में किए गए स्कैन",
    dashRecentSub: "आपकी फसलों के नवीनतम रोग परीक्षण परिणाम",
    dashViewAll: "सभी देखें",
    dashShowLess: "कम देखें",
    dashColCrop: "फसल",
    dashColDisease: "रोग",
    dashColConfidence: "सटीकता",
    dashColDate: "जांच की तारीख",
    dashColStatus: "स्थिति",
    dashStatusHealthy: "स्वस्थ",
    dashStatusDetected: "रोग ग्रस्त",
    dashNoScans: "अभी तक कोई फसल स्कैन नहीं हुआ है।",
    dashNoScansSub: "अपने खेत की पहली पत्ती की जांच करें और यहां लाइव आंकड़े देखें।",
    dashLoading: "डैशबोर्ड आंकड़े लोड हो रहे हैं...",

    // Location & Preventive Advisory
    fieldLocation: "खेत का स्थान / कृषि-जलवायु क्षेत्र",
    fieldLocationPlaceholder: "अपना राज्य या कृषि क्षेत्र चुनें",
    optRegionMaharashtra: "महाराष्ट्र (पश्चिमी / दक्कन पठार)",
    optRegionNorthPlains: "उत्तर भारत (पंजाब, हरियाणा, उप्र, बिहार)",
    optRegionCentral: "मध्य भारत (मध्य प्रदेश, छत्तीसगढ़)",
    optRegionGujarat: "गुजरात एवं पश्चिमी शुष्क क्षेत्र",
    optRegionSouth: "दक्षिण भारत (कर्नाटक, आंध्र, तेलंगाना, तमिलनाडु)",
    optRegionHills: "पहाड़ी एवं शीतोष्ण क्षेत्र (हिमाचल, कश्मीर, उत्तराखंड)",
    optRegionOther: "अन्य / सामान्य क्षेत्र",

    preventiveAdvisoryTitle: "मौसमी जलवायु एवं क्षेत्रीय रोग जोखिम परामर्श",
    preventiveAdvisorySub: "आपके क्षेत्र की जलवायु और मौसम के आधार पर रोग की पूर्व-चेतावनी",
    healthyProactiveHeader: "🎉 आपकी फसल वर्तमान में पूर्णतः स्वस्थ है!",
    healthyProactiveSub: "अपनी स्वस्थ फसल को आपके क्षेत्र के आगामी मौसमी रोगों से बचाने के लिए यह रक्षा योजना अपनाएं:",
    riskLevelHigh: "उच्च जोखिम",
    riskLevelModerate: "मध्यम जोखिम",
    riskLevelLow: "सामान्य जोखिम",
    threatReasonLabel: "मौसमी कारण:",
    precautionsLabel: "सुझाए गए अग्रिम सुरक्षात्मक उपाय:",

    // Live Location & GPS
    btnDetectLocation: "लाइव स्थान खोजें",
    detectingLocation: "GPS व मौसम खोजा जा रहा है...",
    btnRefreshLocation: "GPS रिफ्रेश करें",
    exactLocationDetected: "सटीक लाइव स्थान प्राप्त हुआ",
    clearGps: "GPS हटाएं",
    geoNotSupported: "आपके ब्राउज़र में GPS सुविधा उपलब्ध नहीं है।",
    geoPermissionDenied: "स्थान अनुमति अस्वीकार कर दी गई। कृपया स्थान अनुमति दें या मैन्युअल चुनें।",
    geoTimeout: "स्थान अनुरोध का समय समाप्त हो गया। कृपया पुनः प्रयास करें।",
    geoUnavailable: "स्थान की जानकारी अनुपलब्ध है। कृपया अपना क्षेत्र चुनें।",
    climateSyncLabel: "लाइव मौसम सिंक हुआ",
    humidityLabel: "आर्द्रता",

    // Visual Gallery & Quick Samples
    supportedCropsHeading: "समर्थित फसलें एवं AI विज़न मॉडल",
    quickSampleTitle: "⚡ या नमूना पत्तियों से तुरंत जांचें:",
    quickSampleHint: "त्वरित AI परीक्षण के लिए किसी भी पत्ती पर क्लिक करें",
    sampleEarlyBlight: "टमाटर (अगेती झुलसा)",
    sampleLateBlight: "टमाटर (पछेती झुलसा)",
    sampleHealthy: "टमाटर (स्वस्थ पत्ती)",
    sampleCornBlight: "मक्का (पत्ती झुलसा)",
    samplePepperSpot: "शिमला मिर्च (जीवाणु धब्बा)",
    sampleRiceBlast: "धान (पत्ती झुलसा / ब्लास्ट)",
    sampleCottonBlight: "कपास (जीवाणु झुलसा)",
    heroScanTarget: "AI लक्ष्य: पत्ती धब्बा समूह",
    heroScanActive: "डुअल-स्टेज AI सक्रिय",
    heroScanConfidence: "सटीकता स्कोर: 99.4%",
    heroScanSpecimen: "नमूना: टमाटर पत्ती",
    aboutStatsAccuracy: "98.2% सटीक निदान",
    aboutStatsClasses: "38 पादप रोग श्रेणियां",
    aboutStatsOffline: "त्वरित ब्राउज़र प्रोसेसिंग",

    // Prescription Report
    btnDownloadPrescription: "प्रिंट / PDF सहेजें (A4)",
    btnDownloadPrescriptionMain: "📄 कृषि संस्तुति पर्ची प्रिंट करें",
    btnShareWhatsapp: "व्हाट्सएप पर भेजें",
    btnShareWhatsappMain: "💬 व्हाट्सएप पर साझा करें",
    prescriptionModalTitle: "कृषि सेवा केंद्र संस्तुति पर्ची",
    rxTitle: "क्रॉपगार्ड डिजिटल पादप रोग निदान एवं संस्तुति पर्ची",
    rxSubtitle: "कृषि सेवा केंद्र संस्तुति एवं रासायनिक/जैविक उपचार तालिका",
    rxIdLabel: "पर्ची संख्या",
    rxDateLabel: "जांच तिथि",
    rxProfileTitle: "खेत, किसान एवं मौसम विवरण",
    rxDiagnosisTitle: "पादप रोग निदान एवं लक्षण",
    rxTreatmentTitle: "कृषि सेवा केंद्र उपचार व दवाइयों का विवरण",
    rxPrecautionsTitle: "सस्य क्रियाएं एवं बचाव उपाय",
    rxSeasonalRiskTitle: "क्षेत्रीय मौसमी रोग चेतावनी",
    rxStampTitle: "अधिकृत कृषि सेवा केंद्र विक्रेता मोहर व हस्ताक्षर",
    rxStampSub: "दवा विक्रेता की सील, बैच नंबर व तारीख हेतु स्थान",
    rxDisclaimer: "सूचना: रसायनों का छिड़काव सीआईबीआरसी दिशा-निर्देशों अनुसार करें। कीटनाशक छिड़कते समय सुरक्षात्मक कपड़े पहनें।",
    rxColCategory: "प्रकार",
    rxColTechnical: "रसायन / अणु का नाम",
    rxColDosage: "मात्रा (प्रति लीटर)",
    rxColTiming: "प्रयोग विधि व समय",
    dashColPrescription: "पर्ची",
    dashBtnSlip: "📄 पर्ची प्रिंट",
    btnDownloadPdf: "📥 PDF डाउनलोड करें",
    btnGeneratingPdf: "⏳ PDF बन रही है...",
    btnPrintPaper: "🖨️ पर्ची प्रिंट करें",

    // Major Project XAI & Quantitative Severity
    specimenViewOriginal: "🌿 मूल पत्ती",
    specimenViewXai: "🔬 न्यूरल अटेंशन (Grad-CAM)",
    specimenViewLesion: "🎯 घाव/धब्बा विखंडन",
    xaiBadgeTitle: "व्याख्यात्मक एआई (Grad-CAM XAI)",
    xaiCoverageLabel: "प्रभावित क्षेत्र कवरेज",
    xaiPeakLabel: "चरम ग्रेडिएंट सक्रियण",
    xaiLayerLabel: "फ़ीचर एक्सट्रैक्टर लेयर",
    severitySectionTitle: "मात्रात्मक रोग गंभीरता एवं आर्थिक दहलीज स्तर (ETL) विश्लेषण",
    severityPdiLabel: "रोग सूचकांक प्रतिशत (PDI)",
    severityIcarLabel: "आईसीएआर (ICAR) 5-श्रेणी पैमाना",
    severityEtlLabel: "आर्थिक दहलीज स्तर (ETL)",
    severityEtlSub: "दहलीज से नीचे (स्प्रे आर्थिक रूप से उचित नहीं)",
    severityEtlBreached: "दहलीज पार (त्वरित रासायनिक उपचार आवश्यक)",
    severityEtlHealthy: "स्वस्थ फसल (शून्य उपचार)",
    severityAdvisoryLabel: "कृषि निर्णय समर्थन परामर्श"
  },

  mr: {
    // Navbar
    navHome: "मुख्यपृष्ठ",
    navDetect: "रोग निदान",
    navHow: "कसे कार्य करते",
    navAbout: "आमच्याबद्दल",
    navDashboard: "डॅशबोर्ड",
    navLogout: "लॉगआउट",
    navLogin: "लॉगिन",
    navSignup: "नोंदणी करा",
    navSelectLang: "भाषा निवडा",

    // Hero
    heroBadge: "ड्युअल-स्टेज AI • आधुनिक पीक संरक्षण",
    heroTitle1: "तुमच्या पिकांचे रक्षण करा.",
    heroTitle2: "रोगांचे वेळेवर निदान करा.",
    heroDesc: "क्रॉपगार्ड कृत्रिम बुद्धिमत्ता (AI) आणि फोटो विश्लेषणाचा वापर करून पिकांवरील रोगांचे त्वरित निदान करते आणि योग्य उपाययोजना सुचवते.",
    heroBtnAnalyze: "🔍 पिकाची तपासणी करा",
    heroBtnHow: "कार्यपद्धती समजून घ्या →",
    heroTrustAi: "AI तंत्रज्ञान",
    heroTrustAiSub: "अचूक फील्ड मॉडेल्स",
    heroTrustFast: "जलद निकाल",
    heroTrustFastSub: "झटपट रोग ओळख",
    heroTrustSmart: "योग्य सल्ला",
    heroTrustSmartSub: "उपचार व प्रतिबंध",

    // Hero Visual
    aiReady: "AI सज्ज आहे",
    floatingDetection: "रोग निदान",
    floatingReady: "तपासणीसाठी सज्ज",
    floatingAnalysis: "AI विश्लेषण",
    floatingImageBased: "फोटोवर आधारित",

    // Stats
    stat1Title: "AI संचालित",
    stat1Desc: "पानांचे अचूक विश्लेषण",
    stat2Title: "जलद निदान",
    stat2Desc: "काही सेकंदांत अचूक ओळख",
    stat3Title: "पीक सुरक्षा",
    stat3Desc: "उपयुक्त फवारणी व सल्ला",

    // How It Works
    howTag: "सोपे टप्पे",
    howTitle1: "पानाच्या फोटोपासून",
    howTitle2: "अचूक उपायांपर्यंत",
    howSubtitle: "क्रॉपगार्ड चार सोप्या टप्प्यांत पीक रोग निदान व संरक्षण सुलभ करते.",
    step1Num: "०१",
    step1Title: "फोटो अपलोड करा",
    step1Desc: "रोगट पिकाच्या पानाचा स्पष्ट फोटो अपलोड करा.",
    step2Num: "०२",
    step2Title: "AI विश्लेषण",
    step2Desc: "आमचे मशीन लर्निंग मॉडेल पानावरील रोगांचे विश्लेषण करते.",
    step3Num: "०३",
    step3Title: "निदान मिळवा",
    step3Desc: "रोगाचे नाव आणि अचूकता टक्केवारी त्वरित पाहा.",
    step4Num: "०४",
    step4Title: "पीक संरक्षण",
    step4Desc: "शिफारस केलेले औषधोपचार आणि प्रतिबंधात्मक उपायांचा वापर करा.",

    // Detection Section
    detectTag: "AI पीक रोग निदान",
    detectTitle1: "तुमच्या पिकाचा",
    detectTitle2: "फोटो तपासा",
    detectDesc: "पानाचा फोटो अपलोड करा आणि क्रॉपगार्ड AI कडून अचूक व सविस्तर रोग निदान मिळवा.",

    // Left Panel (Input)
    panelInputBadge: "माहिती",
    panelInputTitle: "पानाचा फोटो व हवामान माहिती",
    dropZoneTitle: "पिकाचा फोटो अपलोड करा",
    dropZoneDesc: "संगणक किंवा फोनमधून पानाचा फोटो निवडण्यासाठी येथे क्लिक करा.",
    btnChooseImage: "फोटो निवडा",
    fileInfo: "JPG, JPEG किंवा PNG • कमाल 10 MB",
    leafGuideTip: "अचूक निदानासाठी ठिपके, डाग किंवा करपा पडलेल्या पानांचा स्पष्ट क्लोज-अप फोटो अपलोड करा.",
    leafGuideTipPrefix: "तपासणी टीप:",

    selectedImageLabel: "निवडलेला फोटो",
    btnRemoveImage: "काढून टाका",
    imageReady: "✓ फोटो तपासणीसाठी तयार आहे",

    // Crop Conditions Form
    conditionsHeading: "शेत व हवामानाची परिस्थिती",
    conditionsSub: "पर्यायी: अधिक अचूक निदानासाठी शेती व वातावरणाची माहिती भरा.",
    conditionsTag: "मल्टी-मॉडल AI",

    fieldCropType: "पीक / वनस्पतीचा प्रकार",
    fieldCropPlaceholder: "पीक निवडा",
    fieldSoilType: "मातीचा प्रकार",
    fieldSoilPlaceholder: "मातीचा प्रकार निवडा",
    fieldSoilMoisture: "मातीतील ओलावा",
    fieldSoilMoisturePlaceholder: "ओलावा निवडा",
    fieldTemp: "तापमान (°C)",
    fieldHumidity: "हवेतील आर्द्रता (%)",
    fieldRainfall: "अलीकडील पाऊस",
    fieldRainfallPlaceholder: "पाऊस निवडा",
    fieldGrowthStage: "पिकाची वाढीची अवस्था",
    fieldGrowthStagePlaceholder: "अवस्था निवडा",
    fieldWatering: "पाणी देण्याची पद्धत",
    fieldWateringPlaceholder: "पद्धत निवडा",
    fieldFertilizer: "वापरलेले खत / कीटकनाशक",
    fieldFertilizerPlaceholder: "उदा. युरिया, बुरशीनाशक",

    // Dropdown options
    optLow: "कमी",
    optMedium: "मध्यम",
    optHigh: "जास्त / मुसळधार",
    optDry: "कोरडी",
    optNormal: "मध्यम / सामान्य",
    optWet: "अति ओलसर / पाणथळ",
    optBlackSoil: "काळी माती (रेगूर)",
    optRedSoil: "तांबडी माती",
    optAlluvialSoil: "गाळाची माती",
    optSandySoil: "वाळूयुक्त माती",
    optClaySoil: "काळी चिकणमाती",
    optOther: "इतर",

    optStageSeedling: "रोपवाटिका / कोवळे रोप (Seedling)",
    optStageVegetative: "शाकीय वाढीची अवस्था (Vegetative)",
    optStageFlowering: "फुलोरा अवस्था (Flowering)",
    optStageFruiting: "फळधारणा अवस्था (Fruiting)",
    optStageMature: "पक्व झालेले पीक (Mature)",

    optWaterDrip: "ठिबक सिंचन (Drip)",
    optWaterSprinkler: "तुषार सिंचन (Sprinkler)",
    optWaterFlood: "पाटपाणी / मोकळे पाणी (Flood)",
    optWaterManual: "हाताने पाणी देणे",
    optWaterRainfed: "पावसाचे पाणी (जिरायती)",

    // Action Buttons
    btnAnalyze: "🧠 AI द्वारे निदान करा",
    btnAnalyzing: "⏳ AI तपासणी करत आहे...",
    btnDemo: "नमुना निकाल पाहा",
    errNoImage: "कृपया आधी पिकाचा फोटो निवडा.",

    // Right Panel (Results)
    panelOutputBadge: "निकाल",
    panelOutputTitle: "पीक रोग निदान अहवाल",

    emptyTitle: "AI रोग निदान केंद्र",
    emptyDesc: "पिकाच्या पानाचा फोटो अपलोड करा आणि तात्काळ सविस्तर रोग निदान अहवाल मिळवा.",
    feature1: "मल्टी-स्केल TTA फोटो विश्लेषण",
    feature2: "पानावरील रोगांची सूक्ष्म तपासणी",
    feature3: "योग्य बुरशीनाशक व प्रतिबंधात्मक सल्ला",

    loadingTitle: "AI पिकाची तपासणी करत आहे...",
    loadingDesc: "पानाचे विश्लेषण आणि हवामानाच्या माहितीची पडताळणी सुरू आहे...",

    resultBadge: "✨ AI निदान पूर्ण",
    cropLabel: "पीक:",
    certaintyScore: "अचूकता टक्केवारी",
    severityLabel: "तीव्रता:",
    ambiguityTitle: "निदान सल्ला / पर्यायी शक्यता",

    symptomsTitle: "पानावरील लक्षणे",
    treatmentTitle: "शिफारस केलेले उपचार",
    preventionTitle: "दीर्घकालीन प्रतिबंधात्मक उपाय",
    conditionWarningsTitle: "शेत व हवामान परिस्थितीचे विश्लेषण",
    alternativesTitle: "इतर संभाव्य रोग (सारखी लक्षणे)",
    disclaimer: "हा अहवाल पानावरील लक्षणांवर आणि हवामान अंदाजावर आधारित आहे. मोठ्या प्रमाणावर औषध फवारणीपूर्वी कृषी तज्ज्ञ किंवा कृषी केंद्राचा सल्ला घ्यावा.",

    btnNewScan: "← नवीन स्कॅन करा",
    btnBackToScan: "← परत स्कॅनकडे जा",
    dossierHeader: "कृषी एआय रोग निदान अहवाल",
    specimenTitle: "तपासलेले पान / नमुना",
    viewCurrentReport: "सध्याचा निदान अहवाल पहा",
    cibrcScheduleHeader: "सीआयबीआरसी मान्यताप्राप्त फवारणी वेळापत्रक व औषधे",
    categoryCol: "फवारणी टप्पा",
    moleculeCol: "रासायनिक घटक / औषध",
    dosageCol: "प्रमाण (प्रति लिटर व एकर)",
    timingCol: "फवारणीची योग्य वेळ",
    organicCulturalHeader: "सेंद्रिय, जैविक व कृषी व्यवस्थापन",
    confidenceNoteHigh: "अचूक व खात्रीशीर निदान",
    confidenceNoteModerate: "मध्यम खात्री · प्रत्यक्ष पाहणी आवश्यक",

    tabTreatment: "💊 रासायनिक उपचार व फवारणी",
    tabSymptoms: "🩺 पानावरील लक्षणे",
    tabOrganic: "🍃 सेंद्रिय व जैविक उपाय",
    tabWeather: "🌦️ हवामान व संभाव्य धोका",
    tabAll: "📑 संपूर्ण अहवाल",
    btnListenAudio: "अहवाल ऐका",
    btnStopAudio: "आवाज थांबवा",
    toggleAdvancedPriors: "पर्यायी: माती, पाणी व सूक्ष्म हवामान माहिती",
    hideAdvancedPriors: "अतिरिक्त तपशील लपवा",
    zoomSpecimen: "मोठे करून पहा",
    closeZoom: "बंद करा",

    // Live Weather Radar
    weatherWidgetTitle: "थेट कृषी हवामान व रोग धोका रडार",
    weatherWidgetSub: "रिअल-टाइम शेतातील हवामान, रोग प्रादुर्भाव धोका व 3-दिवसीय अंदाज",
    weatherSyncGps: "जीपीएस हवामान मिळवा",
    weatherSearchPlaceholder: "जिल्हा किंवा शहराचे नाव शोधा (उदा. नाशिक, लुधियाना, इंदूर)...",
    weatherBtnSearch: "शोधा",
    weatherAutoFill: "⚡ AI फॉर्ममध्ये हवामान भरा",
    weatherAppliedToast: "✓ तापमान व आर्द्रता AI फॉर्ममध्ये सेट झाली!",
    weatherRiskHeading: "थेट पीक रोग धोका पातळी:",
    weatherFeelsLike: "जाणवणारे",
    weatherHumidity: "आर्द्रता",
    weatherWind: "वारा",
    weatherRain: "पाऊस",
    weatherForecastTitle: "3-दिवसीय कृषी हवामान अंदाज",
    weatherToggleShow: "🌤️ थेट हवामान केंद्र",
    weatherToggleHide: "हवामान केंद्र लपवा",

    // About
    aboutTag: "क्रॉपगार्डबद्दल",
    aboutTitle1: "सुदृढ पिकांसाठी",
    aboutTitle2: "आधुनिक कृषी तंत्रज्ञान",
    aboutP1: "क्रॉपगार्ड ही कृत्रिम बुद्धिमत्ता (AI) वर आधारित पीक रोग निदान प्रणाली आहे जी पानांच्या फोटोंवरून रोग ओळखते.",
    aboutP2: "शेतकऱ्यांना रोगांचे वेळेवर निदान, उपाययोजना आणि योग्य सल्ला देऊन पिकांचे नुकसान टाळणे हे या प्रणालीचे उद्दिष्ट आहे.",
    aboutFeat1Title: "मशीन लर्निंग",
    aboutFeat1Desc: "फोटोवरून रोगांचे अचूक वर्गीकरण",
    aboutFeat2Title: "फोटो विश्लेषण",
    aboutFeat2Desc: "पानावरील डाग व लक्षणांचे पृथक्करण",
    aboutFeat3Title: "स्मार्ट सल्ला",
    aboutFeat3Desc: "उपचार व प्रतिबंधाचे योग्य मार्गदर्शन",

    // Footer
    footerDesc: "AI-आधारित पीक रोग निदान आणि शेतकरी संरक्षण प्रणाली.",
    footerQuickLinks: "महत्त्वाचे दुवे",
    footerTech: "तंत्रज्ञान",
    footerCopy: "© 2026 क्रॉपगार्ड • प्रिसिजन ॲग्रिकल्चर",

    // Dashboard
    dashSmallTitle: "पीक संरक्षण डॅशबोर्ड",
    dashWelcome: "स्वागत आहे",
    dashSubtitle: "आपल्या पिकांचे निरीक्षण करा आणि वेळीच रोगांचे निदान करा.",
    dashBtnDetect: "🔍 रोग निदान करा",
    dashTotalCrops: "एकूण पिके",
    dashTotalScans: "एकूण तपासण्या (स्कॅन्स)",
    dashDiseasesFound: "आढळलेले रोग",
    dashHealthyCrops: "निरोगी पिके",
    dashCheckCropTitle: "तुमचे पीक तपासा",
    dashCheckCropDesc: "पिकाच्या पानाचा फोटो अपलोड करा आणि क्रॉपगार्डद्वारे संभाव्य रोगांचे त्वरित निदान मिळवा.",
    dashStartDetect: "तपासणी सुरू करा →",
    dashRecentTitle: "नुकत्याच केलेल्या तपासण्या",
    dashRecentSub: "तुमचे नवीनतम पीक रोग निदान निकाल",
    dashViewAll: "सर्व पाहा",
    dashShowLess: "कमी पाहा",
    dashColCrop: "पीक",
    dashColDisease: "रोग",
    dashColConfidence: "अचूकता",
    dashColDate: "तपासणी दिनांक",
    dashColStatus: "स्थिती",
    dashStatusHealthy: "निरोगी",
    dashStatusDetected: "रोगग्रस्त",
    dashNoScans: "अद्याप कोणतीही तपासणी झालेली नाही.",
    dashNoScansSub: "पिकाच्या पहिल्या पानाची तपासणी करा आणि येथे थेट विश्लेषण पाहा.",
    dashLoading: "डॅशबोर्ड माहिती लोड होत आहे...",

    // Location & Preventive Advisory
    fieldLocation: "शेताचे ठिकाण / कृषी-हवामान विभाग",
    fieldLocationPlaceholder: "आपला विभाग किंवा राज्य निवडा",
    optRegionMaharashtra: "महाराष्ट्र (पश्चिम / दख्खन पठार)",
    optRegionNorthPlains: "उत्तर भारत (पंजाब, हरयाणा, युपी, बिहार)",
    optRegionCentral: "मध्य भारत (मध्य प्रदेश, छत्तीसगड)",
    optRegionGujarat: "गुजरात व पश्चिम कोरडवाहू भाग",
    optRegionSouth: "दक्षिण भारत (कर्नाटक, आंध्र, तेलंगणा, तामिळनाडू)",
    optRegionHills: "डोंगराळ व थंड हवामान (हिमाचल, काश्मीर, उत्तराखंड)",
    optRegionOther: "इतर / सर्वसाधारण भाग",

    preventiveAdvisoryTitle: "हवामान व प्रादेशिक रोग धोका सल्ला",
    preventiveAdvisorySub: "तुमच्या भागातील हवामान व तापमानानुसार संभाव्य रोगांचा पूर्वअंदाज",
    healthyProactiveHeader: "🎉 आपले पीक सध्या पूर्णपणे निरोगी आहे!",
    healthyProactiveSub: "आपल्या निरोगी पिकाचे आगामी मौसमी रोगांपासून रक्षण करण्यासाठी पुढील प्रतिबंधात्मक उपाय करा:",
    riskLevelHigh: "उच्च धोका",
    riskLevelModerate: "मध्यम धोका",
    riskLevelLow: "कमी धोका",
    threatReasonLabel: "हवामानाचे कारण:",
    precautionsLabel: "शिफारस केलेले प्रतिबंधात्मक उपाय:",

    // Live Location & GPS
    btnDetectLocation: "थेट ठिकाण शोधा",
    detectingLocation: "GPS व हवामान शोधत आहे...",
    btnRefreshLocation: "GPS रीफ्रेश करा",
    exactLocationDetected: "अचूक थेट ठिकाण मिळाले",
    clearGps: "GPS काढा",
    geoNotSupported: "तुमच्या ब्राउझरमध्ये GPS सुविधा उपलब्ध नाही.",
    geoPermissionDenied: "स्थान परवानगी नाकारली गेली. कृपया परवानगी द्या किंवा स्वतः निवडा.",
    geoTimeout: "वेळ संपली. कृपया पुन्हा प्रयत्न करा किंवा स्वतः निवडा.",
    geoUnavailable: "ठिकाणाची माहिती उपलब्ध नाही. कृपया स्वतः निवडा.",
    climateSyncLabel: "थेट हवामान अपडेट झाले",
    humidityLabel: "आर्द्रता",

    // Visual Gallery & Quick Samples
    supportedCropsHeading: "समर्थित पिके व AI व्हिजन मॉडेल्स",
    quickSampleTitle: "⚡ किंवा नमुना पानांद्वारे त्वरित तपासा:",
    quickSampleHint: "त्वरित AI चाचणीसाठी कोणत्याही पानावर क्लिक करा",
    sampleEarlyBlight: "टोमॅटो (लवकर येणारा करपा)",
    sampleLateBlight: "टोमॅटो (उशिरा येणारा करपा)",
    sampleHealthy: "टोमॅटो (निरोगी पान)",
    sampleCornBlight: "मक्का (पानावरील करपा)",
    samplePepperSpot: "ढोबळी मिरची (बॅक्टेरियल स्पॉट)",
    sampleRiceBlast: "भात (पानावरील करपा / ब्लास्ट)",
    sampleCottonBlight: "कापूस (जिवाणू करपा)",
    heroScanTarget: "AI लक्ष्य: पानांवरील डाग",
    heroScanActive: "ड्युअल-स्टेज AI सक्रिय",
    heroScanConfidence: "अचूकता गुण: 99.4%",
    heroScanSpecimen: "नमुना: टोमॅटो पान",
    aboutStatsAccuracy: "98.2% अचूक निदान",
    aboutStatsClasses: "38 वनस्पती रोग वर्ग",
    aboutStatsOffline: "जलद ब्राऊझर प्रोसेसिंग",

    // Prescription Report
    btnDownloadPrescription: "प्रिंट / PDF जतन करा (A4)",
    btnDownloadPrescriptionMain: "📄 कृषी सल्लागार पत्र प्रिंट करा",
    btnShareWhatsapp: "व्हॉट्सअ‍ॅपवर पाठवा",
    btnShareWhatsappMain: "💬 व्हॉट्सअ‍ॅपवर शेअर करा",
    prescriptionModalTitle: "कृषी सेवा केंद्र सल्लागार पत्र",
    rxTitle: "क्रॉपगार्ड डिजिटल वनस्पती रोग निदान व कृषी सल्लागार पत्र",
    rxSubtitle: "कृषी सेवा केंद्र शिफारस व रासायनिक/जैविक फवारणी वेळापत्रक",
    rxIdLabel: "प्रिस्क्रिप्शन क्र.",
    rxDateLabel: "तपासणी दिनांक",
    rxProfileTitle: "शेत, शेतकरी व हवामान तपशील",
    rxDiagnosisTitle: "रोग निदान व पानावरील लक्षणे",
    rxTreatmentTitle: "कृषी सेवा केंद्र फवारणी व औषध शिफारस",
    rxPrecautionsTitle: "कृषी व्यवस्थापन व प्रतिबंधात्मक उपाय",
    rxSeasonalRiskTitle: "प्रादेशिक हंगामी रोग इशारा",
    rxStampTitle: "अधिकृत कृषी सेवा केंद्र विक्रेता शिक्का व स्वाक्षरी",
    rxStampSub: "औषध विक्रेत्याचा शिक्का, बॅच नंबर व तारखेसाठी जागा",
    rxDisclaimer: "सूचना: कीटकनाशक फवारणी करताना संरक्षक साधने वापरा. लहान मुले व पाळीव प्राण्यांपासून औषधे दूर ठेवा.",
    rxColCategory: "प्रकार",
    rxColTechnical: "घटक / औषधाचे नाव",
    rxColDosage: "प्रमाण (प्रति लिटर)",
    rxColTiming: "फवारणी वेळ व पद्धत",
    dashColPrescription: "सल्लागार पत्र",
    dashBtnSlip: "📄 पत्र प्रिंट",
    btnDownloadPdf: "📥 PDF डाउनलोड करा",
    btnGeneratingPdf: "⏳ PDF तयार होत आहे...",
    btnPrintPaper: "🖨️ पत्र प्रिंट करा",

    // Major Project XAI & Quantitative Severity
    specimenViewOriginal: "🌿 मूळ पान",
    specimenViewXai: "🔬 न्यूरल अटेंशन (Grad-CAM)",
    specimenViewLesion: "🎯 ठिपके व प्रादुर्भाव क्षेत्र",
    xaiBadgeTitle: "स्पष्टीकरणात्मक एआय (Grad-CAM XAI)",
    xaiCoverageLabel: "लक्षण क्षेत्र व्याप्ती",
    xaiPeakLabel: "कमाल ग्रेडियंट सक्रियता",
    xaiLayerLabel: "फीचर एक्स्ट्रॅक्टर थर",
    severitySectionTitle: "संख्यात्मक रोग तीव्रता आणि आर्थिक नुकसान पातळी (ETL) विश्लेषण",
    severityPdiLabel: "रोग निर्देशांक टक्केवारी (PDI)",
    severityIcarLabel: "आयसीएआर (ICAR) ५-श्रेणी प्रमाण",
    severityEtlLabel: "आर्थिक नुकसान पातळी (ETL)",
    severityEtlSub: "पातळीच्या आत (फवारणीची गरज नाही)",
    severityEtlBreached: "पातळी ओलांडली (त्वरित फवारणी आवश्यक)",
    severityEtlHealthy: "निरोगी पीक (कोणत्याही उपचाराची गरज नाही)",
    severityAdvisoryLabel: "कृषी निर्णय सहाय्य शिफारस"
  }
};

// ============================================================
// CROPS TRANSLATION MAP
// ============================================================
export const cropTranslations = {
  // Major Indian Staple & Cash Crops
  "Rice": {
    hi: "धान / चावल (Rice/Paddy)",
    mr: "भात / तांदूळ (Rice/Paddy)"
  },
  "Paddy": {
    hi: "धान (Paddy)",
    mr: "भात (Paddy)"
  },
  "Rice (Paddy)": {
    hi: "धान / चावल (Rice/Paddy)",
    mr: "भात / तांदूळ (Rice/Paddy)"
  },
  "Cotton": {
    hi: "कपास (Cotton)",
    mr: "कापूस (Cotton)"
  },
  "Sugarcane": {
    hi: "गन्ना (Sugarcane)",
    mr: "ऊस (Sugarcane)"
  },
  "Wheat": {
    hi: "गेहूं (Wheat)",
    mr: "गहू (Wheat)"
  },
  "Chilli": {
    hi: "हरी मिर्च (Chilli)",
    mr: "मिरची (Chilli)"
  },
  "Chilli (Pepper)": {
    hi: "हरी मिर्च (Chilli)",
    mr: "मिरची (Chilli)"
  },
  "Onion": {
    hi: "प्याज (Onion)",
    mr: "कांदा (Onion)"
  },
  "Groundnut": {
    hi: "मूंगफली (Groundnut/Peanut)",
    mr: "भुईमूग (Groundnut)"
  },
  "Groundnut (Peanut)": {
    hi: "मूंगफली (Groundnut)",
    mr: "भुईमूग (Groundnut)"
  },
  "Soybean": {
    hi: "सोयाबीन (Soybean)",
    mr: "सोयाबीन (Soybean)"
  },
  "Soyabean": {
    hi: "सोयाबीन (Soybean)",
    mr: "सोयाबीन (Soybean)"
  },
  "Chickpea": {
    hi: "चना (Gram/Chickpea)",
    mr: "हरभरा / चना (Gram/Chickpea)"
  },
  "Gram": {
    hi: "चना (Gram/Chickpea)",
    mr: "हरभरा / चना (Gram/Chickpea)"
  },
  "Chana": {
    hi: "चना (Gram/Chickpea)",
    mr: "हरभरा / चना (Gram/Chickpea)"
  },
  "Harbhara": {
    hi: "चना (Gram/Chickpea)",
    mr: "हरभरा / चना (Gram/Chickpea)"
  },
  "Mustard": {
    hi: "सरसों (Mustard)",
    mr: "मोहरी / सरसों (Mustard)"
  },
  "Sarson": {
    hi: "सरसों (Mustard)",
    mr: "मोहरी / सरसों (Mustard)"
  },
  "Mohari": {
    hi: "सरसों (Mustard)",
    mr: "मोहरी / सरसों (Mustard)"
  },
  "Rai": {
    hi: "सरसों / राई (Mustard)",
    mr: "मोहरी / राई (Mustard)"
  },
  "Okra": {
    hi: "भिंडी (Okra/Bhindi)",
    mr: "भेंडी (Okra/Bhindi)"
  },
  "Okra (Bhindi)": {
    hi: "भिंडी (Okra/Bhindi)",
    mr: "भेंडी (Okra/Bhindi)"
  },
  "Mango": {
    hi: "आम (Mango)",
    mr: "आंबा (Mango)"
  },

  // PlantVillage Crops
  "Tomato": {
    hi: "टमाटर (Tomato)",
    mr: "टोमॅटो (Tomato)"
  },
  "Potato": {
    hi: "आलू (Potato)",
    mr: "बटाटा (Potato)"
  },
  "Corn": {
    hi: "मक्का (Corn)",
    mr: "मका (Corn)"
  },
  "Corn (Maize)": {
    hi: "मक्का (Corn/Maize)",
    mr: "मका (Corn/Maize)"
  },
  "Pepper (Bell)": {
    hi: "शिमला मिर्च (Bell Pepper)",
    mr: "ढोबळी मिरची (Bell Pepper)"
  },
  "Apple": {
    hi: "सेब (Apple)",
    mr: "सफरचंद (Apple)"
  },
  "Grape": {
    hi: "अंगूर (Grape)",
    mr: "द्राक्ष (Grape)"
  },
  "Strawberry": {
    hi: "स्ट्रॉबेरी (Strawberry)",
    mr: "स्ट्रॉबेरी (Strawberry)"
  },
  "Peach": {
    hi: "आड़ू (Peach)",
    mr: "पीच (Peach)"
  },
  "Cherry": {
    hi: "चेरी (Cherry)",
    mr: "चेरी (Cherry)"
  },
  "Other": {
    hi: "अन्य फसल",
    mr: "इतर पीक"
  }
};

// ============================================================
// DISEASES TRANSLATION MAP
// ============================================================
export const diseaseTranslations = {
  // Indian Crop Diseases: Rice
  "Leaf blast": {
    hi: "धान का ब्लास्ट / झुलसा (Leaf Blast)",
    mr: "भातावरील करपा / ब्लास्ट (Leaf Blast)"
  },
  "Leaf_blast": {
    hi: "धान का ब्लास्ट / झुलसा (Leaf Blast)",
    mr: "भातावरील करपा / ब्लास्ट (Leaf Blast)"
  },
  "Brown spot": {
    hi: "धान का भूरा धब्बा रोग (Brown Spot)",
    mr: "भातावरील तपकिरी ठिपके (Brown Spot)"
  },
  "Brown_spot": {
    hi: "धान का भूरा धब्बा रोग (Brown Spot)",
    mr: "भातावरील तपकिरी ठिपके (Brown Spot)"
  },
  "Bacterial leaf blight": {
    hi: "धान का जीवाणु झुलसा (Bacterial Leaf Blight)",
    mr: "भातावरील जिवाणूजन्य करपा (Bacterial Leaf Blight)"
  },
  "Bacterial_leaf_blight": {
    hi: "धान का जीवाणु झुलसा (Bacterial Leaf Blight)",
    mr: "भातावरील जिवाणूजन्य करपा (Bacterial Leaf Blight)"
  },
  "Sheath blight": {
    hi: "धान का शीथ ब्लाइट / तना झुलसा (Sheath Blight)",
    mr: "भातावरील शित करपा / खोड करपा (Sheath Blight)"
  },
  "Sheath_blight": {
    hi: "धान का शीथ ब्लाइट / तना झुलसा (Sheath Blight)",
    mr: "भातावरील शित करपा / खोड करपा (Sheath Blight)"
  },

  // Cotton Diseases
  "Bacterial blight": {
    hi: "कपास का जीवाणु झुलसा / काला आर्म (Bacterial Blight)",
    mr: "कापसावरील जिवाणू करपा / काळा हात रोग (Bacterial Blight)"
  },
  "Bacterial_blight": {
    hi: "कपास का जीवाणु झुलसा / काला आर्म (Bacterial Blight)",
    mr: "कापसावरील जिवाणू करपा / काळा हात रोग (Bacterial Blight)"
  },
  "Grey mildew": {
    hi: "कपास का दहिया रोग (Grey Mildew)",
    mr: "कापसावरील दहिया रोग / करडा भुरी (Grey Mildew)"
  },
  "Grey_mildew": {
    hi: "कपास का दहिया रोग (Grey Mildew)",
    mr: "कापसावरील दहिया रोग / करडा भुरी (Grey Mildew)"
  },
  "Alternaria leaf spot": {
    hi: "कपास का अल्टरनेरिया पर्ण धब्बा (Alternaria Leaf Spot)",
    mr: "कापसावरील अल्टरनेरिया करपा / ठिपके (Alternaria Leaf Spot)"
  },
  "Alternaria_leaf_spot": {
    hi: "कपास का अल्टरनेरिया पर्ण धब्बा (Alternaria Leaf Spot)",
    mr: "कापसावरील अल्टरनेरिया करपा / ठिपके (Alternaria Leaf Spot)"
  },

  // Sugarcane Diseases
  "Red rot": {
    hi: "गन्ने का लाल सड़न रोग (Red Rot)",
    mr: "उसाचा तांबेरा / लाल सड (Red Rot)"
  },
  "Red_rot": {
    hi: "गन्ने का लाल सड़न रोग (Red Rot)",
    mr: "उसाचा तांबेरा / लाल सड (Red Rot)"
  },
  "Smut": {
    hi: "गन्ने का चाबुक कंडुआ रोग (Whip Smut)",
    mr: "उसाचा चाबूक काजळी रोग (Whip Smut)"
  },
  "Wilt": {
    hi: "गन्ने का उकठा / विल्ट रोग (Sugarcane Wilt)",
    mr: "उसाचा मर रोग (Sugarcane Wilt)"
  },
  "Grassy shoot": {
    hi: "गन्ने का घासिया प्ररोह रोग (Grassy Shoot Disease)",
    mr: "उसाचा गवताळ वाढ रोग (Grassy Shoot Disease)"
  },
  "Grassy_shoot": {
    hi: "गन्ने का घासिया प्ररोह रोग (Grassy Shoot Disease)",
    mr: "उसाचा गवताळ वाढ रोग (Grassy Shoot Disease)"
  },

  // Wheat Diseases
  "Yellow rust": {
    hi: "गेहूं का पीला रतुआ / हल्दी रोग (Yellow Rust)",
    mr: "गव्हावरील पिवळा तांबेरा / हळदी रोग (Yellow Rust)"
  },
  "Yellow_rust": {
    hi: "गेहूं का पीला रतुआ / हल्दी रोग (Yellow Rust)",
    mr: "गव्हावरील पिवळा तांबेरा / हळदी रोग (Yellow Rust)"
  },
  "Brown rust": {
    hi: "गेहूं का भूरा रतुआ (Brown Rust)",
    mr: "गव्हावरील तपकिरी तांबेरा (Brown Rust)"
  },
  "Brown_rust": {
    hi: "गेहूं का भूरा रतुआ (Brown Rust)",
    mr: "गव्हावरील तपकिरी तांबेरा (Brown Rust)"
  },

  // Chilli Diseases
  "Anthracnose fruit rot": {
    hi: "मिर्च का फल सड़न एवं डाइबैक (Anthracnose)",
    mr: "मिरचीवरील फळकुज व शेंडा करपा (Anthracnose)"
  },
  "Anthracnose_fruit_rot": {
    hi: "मिर्च का फल सड़न एवं डाइबैक (Anthracnose)",
    mr: "मिरचीवरील फळकुज व शेंडा करपा (Anthracnose)"
  },
  "Bacterial leaf spot": {
    hi: "मिर्च का जीवाणु पत्ता धब्बा (Bacterial Leaf Spot)",
    mr: "मिरचीवरील जिवाणूजन्य ठिपके (Bacterial Leaf Spot)"
  },
  "Bacterial_leaf_spot": {
    hi: "मिर्च का जीवाणु पत्ता धब्बा (Bacterial Leaf Spot)",
    mr: "मिरचीवरील जिवाणूजन्य ठिपके (Bacterial Leaf Spot)"
  },
  "Chilli powdery mildew": {
    hi: "मिर्च का चूर्णिल आसिता / भुरी (Powdery Mildew)",
    mr: "मिरचीवरील भुरी रोग (Powdery Mildew)"
  },
  "Chilli_powdery_mildew": {
    hi: "मिर्च का चूर्णिल आसिता / भुरी (Powdery Mildew)",
    mr: "मिरचीवरील भुरी रोग (Powdery Mildew)"
  },
  "Chilli leaf curl": {
    hi: "मिर्च का पर्ण कुंचन / चुरडा-मुरडा (Leaf Curl Virus)",
    mr: "मिरचीवरील चुरडा-मुरडा / बोकड्या (Leaf Curl Virus)"
  },
  "Chilli_leaf_curl": {
    hi: "मिर्च का पर्ण कुंचन / चुरडा-मुरडा (Leaf Curl Virus)",
    mr: "मिरचीवरील चुरडा-मुरडा / बोकड्या (Leaf Curl Virus)"
  },

  // Onion Diseases
  "Purple blotch": {
    hi: "प्याज का बैंगनी धब्बा रोग (Purple Blotch)",
    mr: "कांद्यावरील जांभळा करपा (Purple Blotch)"
  },
  "Purple_blotch": {
    hi: "प्याज का बैंगनी धब्बा रोग (Purple Blotch)",
    mr: "कांद्यावरील जांभळा करपा (Purple Blotch)"
  },
  "Stemphylium blight": {
    hi: "प्याज का स्टेमफिलियम झुलसा (Stemphylium Blight)",
    mr: "कांद्यावरील स्टेमफिलियम करपा (Stemphylium Blight)"
  },
  "Stemphylium_blight": {
    hi: "प्याज का स्टेमफिलियम झुलसा (Stemphylium Blight)",
    mr: "कांद्यावरील स्टेमफिलियम करपा (Stemphylium Blight)"
  },

  // Groundnut Diseases
  "Tikka leaf spot": {
    hi: "मूंगफली का टिक्का रोग (Tikka Leaf Spot)",
    mr: "भुईमुगावरील टिक्का रोग (Tikka Leaf Spot)"
  },
  "Tikka_leaf_spot": {
    hi: "मूंगफली का टिक्का रोग (Tikka Leaf Spot)",
    mr: "भुईमुगावरील टिक्का रोग (Tikka Leaf Spot)"
  },
  "Groundnut rust": {
    hi: "मूंगफली का गेरुई / रस्ट रोग (Groundnut Rust)",
    mr: "भुईमुगावरील तांबेरा रोग (Groundnut Rust)"
  },
  "Groundnut_rust": {
    hi: "मूंगफली का गेरुई / रस्ट रोग (Groundnut Rust)",
    mr: "भुईमुगावरील तांबेरा रोग (Groundnut Rust)"
  },

  // Soybean Diseases
  "Yellow mosaic virus": {
    hi: "सोयाबीन का पीला मोज़ेक वायरस (Yellow Mosaic Virus)",
    mr: "सोयाबीनवरील पिवळा मोझॅक / कावीळ (Yellow Mosaic Virus)"
  },
  "Yellow_mosaic_virus": {
    hi: "सोयाबीन का पीला मोज़ेक वायरस (Yellow Mosaic Virus)",
    mr: "सोयाबीनवरील पिवळा मोझॅक / कावीळ (Yellow Mosaic Virus)"
  },
  "Soybean rust": {
    hi: "सोयाबीन का गेरुई / रस्ट रोग (Soybean Rust)",
    mr: "सोयाबीनवरील तांबेरा रोग (Soybean Rust)"
  },
  "Soybean_rust": {
    hi: "सोयाबीन का गेरुई / रस्ट रोग (Soybean Rust)",
    mr: "सोयाबीनवरील तांबेरा रोग (Soybean Rust)"
  },

  // Gram / Chickpea Diseases
  "Fusarium wilt": {
    hi: "चने का उकठा / विल्ट रोग (Fusarium Wilt)",
    mr: "हरभऱ्यावरील मर रोग / विल्ट (Fusarium Wilt)"
  },
  "Fusarium_wilt": {
    hi: "चने का उकठा / विल्ट रोग (Fusarium Wilt)",
    mr: "हरभऱ्यावरील मर रोग / विल्ट (Fusarium Wilt)"
  },
  "Ascochyta blight": {
    hi: "चने का झुलसा / एस्कोकाइटा ब्लाइट (Ascochyta Blight)",
    mr: "हरभऱ्यावरील करपा / एस्कोकायटा ब्लाइट (Ascochyta Blight)"
  },
  "Ascochyta_blight": {
    hi: "चने का झुलसा / एस्कोकाइटा ब्लाइट (Ascochyta Blight)",
    mr: "हरभऱ्यावरील करपा / एस्कोकायटा ब्लाइट (Ascochyta Blight)"
  },

  // Mustard Diseases
  "White rust": {
    hi: "सरसों की सफेद गेरुई / व्हाइट रस्ट (White Rust - Albugo candida)",
    mr: "मोहरीवरील पांढरा तांबेरा / व्हाईट रस्ट (White Rust - Albugo candida)"
  },
  "White_rust": {
    hi: "सरसों की सफेद गेरुई / व्हाइट रस्ट (White Rust - Albugo candida)",
    mr: "मोहरीवरील पांढरा तांबेरा / व्हाईट रस्ट (White Rust - Albugo candida)"
  },
  "Alternaria blight": {
    hi: "सरसों का अल्टरनेरिया झुलसा (Alternaria Blight)",
    mr: "मोहरीवरील अल्टरनेरिया करपा (Alternaria Blight)"
  },
  "Alternaria_blight": {
    hi: "सरसों का अल्टरनेरिया झुलसा (Alternaria Blight)",
    mr: "मोहरीवरील अल्टरनेरिया करपा (Alternaria Blight)"
  },

  // Okra Diseases
  "Yellow vein mosaic virus": {
    hi: "भिंडी का पीत शिरा मोज़ेक वायरस (Yellow Vein Mosaic)",
    mr: "भेंडीवरील पिवळा शिरा मोझॅक / कावीळ रोग (Yellow Vein Mosaic)"
  },
  "Yellow_vein_mosaic_virus": {
    hi: "भिंडी का पीत शिरा मोज़ेक वायरस (Yellow Vein Mosaic)",
    mr: "भेंडीवरील पिवळा शिरा मोझॅक / कावीळ रोग (Yellow Vein Mosaic)"
  },
  "Enation leaf curl": {
    hi: "भिंडी का इनेशन पत्ता मरोड़ (Enation Leaf Curl)",
    mr: "भेंडीवरील इनेशन पर्णगुच्छ रोग (Enation Leaf Curl)"
  },
  "Enation_leaf_curl": {
    hi: "भिंडी का इनेशन पत्ता मरोड़ (Enation Leaf Curl)",
    mr: "भेंडीवरील इनेशन पर्णगुच्छ रोग (Enation Leaf Curl)"
  },

  // Mango & General
  "Anthracnose": {
    hi: "आम का एन्थ्रेक्नोज़ / बौर झुलसा (Anthracnose)",
    mr: "आंब्यावरील करपा / मोहर करपा (Anthracnose)"
  },
  "Powdery mildew": {
    hi: "चूर्णिल आसिता / छाछिया रोग (Powdery Mildew)",
    mr: "भुरी रोग (Powdery Mildew)"
  },
  "Powdery_mildew": {
    hi: "चूर्णिल आसिता / छाछिया रोग (Powdery Mildew)",
    mr: "भुरी रोग (Powdery Mildew)"
  },
  "Rust": {
    hi: "गेरुई / रतुआ रोग (Rust)",
    mr: "तांबेरा रोग (Rust)"
  },

  // Tomato & PlantVillage Diseases
  "Early Blight": {
    hi: "अगेती झुलसा (Early Blight)",
    mr: "लवकर येणारा करपा / अर्ली ब्लाइट (Early Blight)"
  },
  "Early blight": {
    hi: "अगेती झुलसा (Early Blight)",
    mr: "लवकर येणारा करपा / अर्ली ब्लाइट (Early Blight)"
  },
  "Late Blight": {
    hi: "पछेती झुलसा (Late Blight)",
    mr: "उशिरा येणारा करपा / लेट ब्लाइट (Late Blight)"
  },
  "Late blight": {
    hi: "पछेती झुलसा (Late Blight)",
    mr: "उशिरा येणारा करपा / लेट ब्लाइट (Late Blight)"
  },
  "Septoria leaf spot": {
    hi: "सेप्टोरिया पत्ता धब्बा (Septoria Leaf Spot)",
    mr: "सेप्टोरिया पानांवरील ठिपके (Septoria Leaf Spot)"
  },
  "Bacterial spot": {
    hi: "जीवाणु पत्ता धब्बा (Bacterial Spot)",
    mr: "जिवाणूजन्य ठिपके (Bacterial Spot)"
  },
  "Leaf Mold": {
    hi: "पत्ती फफूंद (Leaf Mold)",
    mr: "पानावरील बुरशी (Leaf Mold)"
  },
  "Spider mites Two-spotted spider mite": {
    hi: "लाल मकड़ी / माइट्स (Spider Mites)",
    mr: "लाल कोळी (Spider Mites)"
  },
  "Spider mites": {
    hi: "लाल मकड़ी / माइट्स (Spider Mites)",
    mr: "लाल कोळी (Spider Mites)"
  },
  "Target Spot": {
    hi: "टारगेट स्पॉट रोग (Target Spot)",
    mr: "टार्गेट स्पॉट बुरशी (Target Spot)"
  },
  "Yellow Leaf Curl Virus": {
    hi: "पीला पत्ता मरोड़ वायरस (Yellow Leaf Curl Virus)",
    mr: "पिवळा पर्णगुच्छ विषाणू (Yellow Leaf Curl Virus)"
  },
  "Leaf curl virus": {
    hi: "पत्ता मरोड़ विषाणु (Leaf Curl Virus)",
    mr: "चुरडा-मुरडा विषाणू (Leaf Curl Virus)"
  },
  "Mosaic virus": {
    hi: "मोज़ेक वायरस (Mosaic Virus)",
    mr: "मोझॅक विषाणू (Mosaic Virus)"
  },
  "healthy": {
    hi: "स्वस्थ एवं रोगमुक्त (Healthy)",
    mr: "निरोगी व निरोगी पीक (Healthy)"
  },
  "Healthy": {
    hi: "स्वस्थ एवं रोगमुक्त (Healthy)",
    mr: "निरोगी व निरोगी पीक (Healthy)"
  }
};

// ============================================================
// SEVERITY TRANSLATION MAP
// ============================================================
export const severityTranslations = {
  "Healthy": {
    hi: "स्वस्थ (Healthy)",
    mr: "निरोगी (Healthy)"
  },
  "Low": {
    hi: "कम (Low)",
    mr: "कमी (Low)"
  },
  "Moderate": {
    hi: "मध्यम (Moderate)",
    mr: "मध्यम (Moderate)"
  },
  "High": {
    hi: "गंभीर / उच्च (High)",
    mr: "गंभीर / तीव्र (High)"
  },
  "Unknown": {
    hi: "अज्ञात",
    mr: "अज्ञात"
  }
};

// ============================================================
// COMMON SYMPTOMS & TREATMENT PHRASE TRANSLATIONS
// ============================================================
export const phraseTranslations = {
  // Common symptoms
  "Brown spots appearing on older leaves": {
    hi: "पुरानी पत्तियों पर भूरे रंग के धब्बे उभरना",
    mr: "जुन्या पानांवर तपकिरी रंगाचे ठिपके दिसणे"
  },
  "Yellowing around infected areas": {
    hi: "संक्रमित धब्बों के चारों ओर पत्ती का पीला पड़ना",
    mr: "रोगग्रस्त भागाभोवती पान पिवळे पडणे"
  },
  "Dark concentric rings on leaves": {
    hi: "पत्तियों पर गाढ़े गोलाकार छल्ले (रिंग) बनना",
    mr: "पानांवर गडद वर्तुळाकार वलये तयार होणे"
  },
  "Small circular spots with dark borders": {
    hi: "गहरे किनारों वाले छोटे गोलाकार धब्बे",
    mr: "गडद कडा असलेले लहान गोलाकार ठिपके"
  },
  "White or gray centers in leaf spots": {
    hi: "पत्तियों के धब्बों के बीच में सफेद या भूरा केंद्र",
    mr: "पानावरील ठिपक्यांच्या मध्यभागी पांढरा किंवा करडा भाग"
  },
  "Lower leaves infected first": {
    hi: "निचली पत्तियों पर सबसे पहले संक्रमण दिखना",
    mr: "सुरुवातीला खालची पाने बाधित होणे"
  },
  "Water-soaked dark lesions on leaves": {
    hi: "पत्तियों पर पानी से भीगे हुए गहरे काले-भूरे धब्बे",
    mr: "पानांवर पाण्याने भिजल्यासारखे काळे-तपकिरी डाग"
  },
  "Rapid browning and wilting in wet weather": {
    hi: "गीले मौसम में तेजी से पत्तियों का भूरा होना व झुलसना",
    mr: "दमट किंवा पावसाळी हवेत पाने वेगाने वाळणे व जळणे"
  },
  "White fungal growth under leaves during high humidity": {
    hi: "अत्यधिक नमी में पत्ती के नीचे सफेद फफूंद दिखना",
    mr: "जास्त आर्द्रतेमध्ये पाण्याच्या खाली पांढरी बुरशी दिसणे"
  },
  "Small dark brown spots on foliage": {
    hi: "पत्तियों पर छोटे गहरे भूरे रंग के धब्बे",
    mr: "पानांवर लहान गडद तपकिरी रंगाचे डाग"
  },
  "Leaves turning yellow and dropping prematurely": {
    hi: "पत्तियां पीली पड़कर समय से पहले गिरना",
    mr: "पाने पिवळी पडून अकाली गळणे"
  },
  "Pale green or yellow spots on upper leaf surface": {
    hi: "पत्ती की ऊपरी सतह पर हल्के हरे या पीले धब्बे",
    mr: "पानाच्या वरच्या पृष्ठभागावर फिकट पिवळे डाग"
  },
  "Olive-green to brown velvety mold underneath leaves": {
    hi: "पत्तियों के नीचे मखमली भूरे या जैतून रंग की फफूंद",
    mr: "पानाच्या खालच्या बाजूला मखमली तपकिरी बुरशी"
  },
  "Fine webbing on leaf undersides": {
    hi: "पत्तियों के नीचे बारीक मकड़ी का जाला दिखना",
    mr: "पानाच्या खालच्या बाजूला बारीक कोळिष्टक दिसणे"
  },
  "Yellow stippling or speckling on upper leaf surface": {
    hi: "पत्तियों पर छोटे पीले बिंदुओं का छिड़काव जैसा दिखना",
    mr: "पानांच्या वर बारीक पिवळे ठिपके उमटणे"
  },
  "Curling, crumpling, and upward cupping of leaves": {
    hi: "पत्तियों का मुड़ना, सिकुड़ना और ऊपर की ओर मुड़ जाना",
    mr: "पाने चुरगाळणे आणि वरच्या बाजूला वाटीसारखी वळणे"
  },
  "Stunted plant growth": {
    hi: "पौधे की वृद्धि रुक जाना या छोटा रह जाना",
    mr: "रोपांची वाढ खुंटणे"
  },
  "Mottled light and dark green patterns on leaves": {
    hi: "पत्तियों पर हल्के और गहरे हरे रंग के चितकबरे पैटर्न",
    mr: "पानांवर फिकट व गडद हिरवे डाग (मोझॅक नक्षी)"
  },
  "Distorted or fern-like leaf growth": {
    hi: "पत्तियों का विकृत या फर्न जैसा अजीब आकार लेना",
    mr: "पानांचा आकार विकृत किंवा विचित्र होणे"
  },

  // Treatments
  "Remove severely infected leaves": {
    hi: "गंभीर रूप से रोगग्रस्त पत्तियों को काटकर नष्ट करें",
    mr: "जास्त प्रादुर्भाव झालेली पाने छाटून नष्ट करा"
  },
  "Apply an appropriate fungicide": {
    hi: "अनुशंसित फफूंदनाशक (Fungicide) का छिड़काव करें",
    mr: "योग्य बुरशीनाशकाची शिफारशीनुसार फवारणी करा"
  },
  "Avoid watering directly over leaves": {
    hi: "पत्तियों के ऊपर सीधे पानी देने से बचें (जड़ों में पानी दें)",
    mr: "पानांवर थेट पाणी मारणे टाळा (मुळांशी पाणी द्या)"
  },
  "Remove and destroy infected leaves immediately": {
    hi: "संक्रमित पत्तियों को तुरंत काटकर खेत से दूर नष्ट करें",
    mr: "रोगट पाने लगेच काढून शेताबाहेर जाळून नष्ट करा"
  },
  "Apply copper fungicide or chlorothalonil early": {
    hi: "शुरुआती अवस्था में कॉपर फफूंदनाशक या क्लोरोथैलोनिल का छिड़काव करें",
    mr: "सुरुवातीला कॉपरयुक्त बुरशीनाशक किंवा क्लोरोथॅलोनिल फवारा"
  },
  "Improve airflow around plant base": {
    hi: "पौधों के आधार के पास हवा का संचलन बेहतर करें",
    mr: "झाडांच्या बुंध्याभोवती हवा खेळती राहील याची काळजी घ्या"
  },
  "Apply Mancozeb, Ridomil Gold, or copper-based fungicide promptly": {
    hi: "तत्काल मैंकोज़ेब (Mancozeb), रिडोमिल गोल्ड या कॉपर फफूंदनाशक का छिड़काव करें",
    mr: "लगेच मॅन्कोझेब, रिडोमिल गोल्ड किंवा कॉपरयुक्त बुरशीनाशकाची फवारणी करा"
  },
  "Remove infected plants or foliage to stop rapid spread": {
    hi: "तेजी से फैलाव रोकने के लिए रोगग्रस्त हिस्सों को तुरंत नष्ट करें",
    mr: "रोग वेगाने पसरू नये म्हणून बाधित झाडे किंवा पाने नष्ट करा"
  },
  "Avoid working in field when plants are wet": {
    hi: "पत्तियां गीली होने पर खेत में काम न करें (रोग फैलने से बचाएं)",
    mr: "झाडे ओली असताना शेतात मशागत किंवा काम करणे टाळा"
  },
  "Spray with sulfur, neem oil, or an approved miticide": {
    hi: "सल्फर (गंधक), नीम तेल या अनुमोदित माइटिसाइड (कीटनाशक) का छिड़काव करें",
    mr: "सल्फर (गंधक), कडुनिंब अर्क (नीम ऑईल) किंवा कीटकनाशक फवारा"
  },
  "Mist foliage with water to increase humidity and deter mites": {
    hi: "नमी बढ़ाकर मकड़ी को रोकने के लिए हल्की पानी की फुहार करें",
    mr: "आर्द्रता वाढवून कोळीचा प्रादुर्भाव रोखण्यासाठी पाण्याची हलकी फवारणी करा"
  },
  "Control whiteflies using yellow sticky traps and systemic insecticide": {
    hi: "सफेद मक्खी नियंत्रण के लिए पीले चिपचिपे जाल (Yellow Sticky Traps) लगाएं",
    mr: "पांढऱ्या माशीच्या नियंत्रणासाठी पिवळे चिकट सापळे लावा व योग्य कीटकनाशक वापरा"
  },
  "Remove infected plants immediately to protect neighboring crops": {
    hi: "आसपास की फसल बचाने के लिए वायरस प्रभावित पौधे तुरंत उखाड़ दें",
    mr: "इतर पिके वाचवण्यासाठी विषाणूबाधित झाडे मुळासकट उपटून नष्ट करा"
  },
  "Control aphid vectors using neem oil or insecticidal soap": {
    hi: "माहू/एफिड कीटों को रोकने के लिए नीम तेल का छिड़काव करें",
    mr: "मावा/तुडतुडे रोखण्यासाठी नीम तेल किंवा कीटकनाशक वापरा"
  },
  "Disinfect gardening tools and wash hands frequently": {
    hi: "औजारों को नियमित सैनिटाइज करें और हाथ धोएं",
    mr: "शेतीची अवजारे जंतुनाशकाने स्वच्छ करा"
  },
  "No disease treatment is required": {
    hi: "फसल बिल्कुल स्वस्थ है, किसी दवा के छिड़काव की आवश्यकता नहीं है",
    mr: "पीक पूर्णपणे निरोगी आहे, कोणत्याही फवारणीची गरज नाही"
  },

  // Prevention
  "Maintain proper spacing between plants": {
    hi: "पौधों के बीच उचित दूरी बनाकर रखें",
    mr: "झाडांमध्ये योग्य अंतर ठेवा"
  },
  "Keep foliage dry whenever possible": {
    hi: "पत्तियों को यथासंभव सूखा रखें",
    mr: "पाने कोरडी राहतील अशी दक्षता घ्या"
  },
  "Remove infected plant debris": {
    hi: "फसल के सूखे व रोगग्रस्त अवशेष खेत से हटाएं",
    mr: "शेतातील जुने व रोगट अवशेष नष्ट करा"
  },
  "Rotate crops every 2-3 years away from solanaceous plants": {
    hi: "हर २-३ साल में फसल चक्र (Crop Rotation) अपनाएं",
    mr: "दर २-३ वर्षांनी पिकांची फेरपालट करा"
  },
  "Mulch soil to prevent rain splash dispersal": {
    hi: "मिट्टी पर मल्चिंग (Mulching) बिछाएं ताकि पानी के छींटों से रोग न फैले",
    mr: "मातीवर मल्चिंगचा वापर करा जेणेकरून पावसाच्या पाण्याने बुरशी पसरणार नाही"
  },
  "Use drip irrigation instead of overhead watering": {
    hi: "ऊपर से पानी देने के बजाय ड्रिप (टपक) सिंचाई का उपयोग करें",
    mr: "पावसाळी किंवा तुषार सिंचनाऐवजी ठिबक सिंचनाचा वापर करा"
  },
  "Plant resistant crop varieties": {
    hi: "रोग-प्रतिरोधी उन्नत किस्मों के बीज ही लगाएं",
    mr: "रोगप्रतिकारक सुधारित वाणांची लागवड करा"
  },
  "Space plants widely for maximum sunlight and aeration": {
    hi: "पर्याप्त धूप और हवा के लिए पौधों में उचित अंतर रखें",
    mr: "भरपूर सूर्यप्रकाश व खेळत्या हवेसाठी झाडांमध्ये मोकळीक ठेवा"
  },
  "Monitor crops frequently during cool wet periods": {
    hi: "ठंडे और नम मौसम में फसल का नियमित निरीक्षण करें",
    mr: "थंड व दमट हवामानात पिकांचे रोज बारकाईने निरीक्षण करा"
  },
  "Destroy volunteer tomato and potato plants near field": {
    hi: "खेत के आसपास उगे अनचाहे टमाटर व आलू के पौधों को नष्ट करें",
    mr: "शेताभोवती उगवलेली अनावश्यक टोमॅटो व बटाट्याची रोपे नष्ट करा"
  },
  "Keep field borders weed-free to eliminate mite reservoirs": {
    hi: "खेत की मेड़ को खरपतवार मुक्त रखें ताकि कीट न पनपें",
    mr: "बांधावरील तण काढून शेत स्वच्छ ठेवा जेणेकरून किडींचा प्रादुर्भाव होणार नाही"
  },
  "Use certified virus-free seeds and seedlings": {
    hi: "हमेशा प्रमाणित एवं वायरस-मुक्त बीजों का ही उपयोग करें",
    mr: "नेहमी प्रमाणित आणि रोगमुक्त बियाण्यांचाच वापर करा"
  },
  "Maintain regular monitoring": {
    hi: "फसल का नियमित निरीक्षण जारी रखें",
    mr: "पिकांचे नियमित निरीक्षण सुरू ठेवा"
  },
  "Maintain proper irrigation and nutrition": {
    hi: "उचित सिंचाई और संतुलित पोषण बनाए रखें",
    mr: "योग्य खत व्यवस्थापन आणि पाणी नियोजन ठेवा"
  },
  "Soil is dry. Consider providing adequate irrigation.": {
    hi: "मिट्टी में नमी की कमी है। आवश्यकतानुसार उचित सिंचाई करें।",
    mr: "मातीत ओलावा कमी आहे. पिकाला आवश्यकतेनुसार योग्य पाणी द्या."
  },
  "Soil is very wet. Avoid overwatering.": {
    hi: "मिट्टी में अत्यधिक नमी है। अतिरिक्त सिंचाई से बचें ताकि जड़ गलन न हो।",
    mr: "मातीमध्ये खूप जास्त ओलावा आहे. अति पाणी देणे टाळा जेणेकरून मुळकुज होणार नाही."
  },
  "High temperature may stress the crop.": {
    hi: "उच्च तापमान से फसल पर प्रतिकूल प्रभाव पड़ सकता है। नमी का ध्यान रखें।",
    mr: "जास्त तापमानामुळे पिकावर ताण येऊ शकतो. जमिनीत योग्य ओलावा राखा."
  },
  "Low temperature may affect crop growth.": {
    hi: "कम तापमान फसल के विकास को धीमा कर सकता है।",
    mr: "कमी तापमानामुळे पिकांची वाढ मंदावू शकते."
  },
  "High humidity can increase the risk of fungal diseases.": {
    hi: "अधिक आर्द्रता (नमी) से फफूंदजनित रोगों (फंगस) का प्रकोप बढ़ सकता है।",
    mr: "जास्त दमट हवामानामुळे बुरशीजन्य रोगांचा प्रादुर्भाव वाढू शकतो."
  },
  "High rainfall may increase moisture-related disease risk.": {
    hi: "भारी वर्षा से जलभराव और फफूंद रोगों का खतरा बढ़ जाता है। जल निकासी की व्यवस्था करें।",
    mr: "जास्त पावसामुळे पाणी साचून बुरशी रोगांचा धोका वाढू शकतो. पाण्याचा निचरा करा."
  },
  "Cool, damp weather with prolonged leaf wetness allows Phytophthora spores to multiply rapidly.": {
    hi: "ठंडा और नमीयुक्त मौसम तथा पत्तियों का लगातार गीला रहना फाइटोफ्थोरा फफूंद के तेजी से फैलने के लिए अनुकूल है।",
    mr: "थंड व दमट हवामान आणि पानांवर ओलावा साचून राहिल्याने लेट ब्लाइटची बुरशी वेगाने वाढते."
  },
  "Spray preventive bio-fungicide (Trichoderma harzianum @ 5g/L) or Copper Oxychloride 50 WP (2.5g/L) prior to continuous rains.": {
    hi: "लगातार बारिश से पहले सुरक्षात्मक जैविक कवकनाशी (ट्राइकोडर्मा 5 ग्राम/लीटर) या कॉपर ऑक्सीक्लोराइड 50 WP (2.5 ग्राम/लीटर) का छिड़काव करें।",
    mr: "सलग पावसापूर्वी ट्रायकोडर्मा (५ ग्रॅम/लिटर) किंवा कॉपर ऑक्सिक्लोराईड (२.५ ग्रॅम/लिटर) ची प्रतिबंधात्मक फवारणी करा."
  },
  "Ensure wide 60cm row spacing to facilitate canopy ventilation and dry foliage quickly.": {
    hi: "हवा के संचार और पत्तियों को जल्दी सुखाने के लिए पौधों में 60 सेमी की उचित दूरी रखें।",
    mr: "झाडांमध्ये खेळती हवा राहण्यासाठी आणि पाने सुकण्यासाठी ओळींमध्ये ६० सेमी अंतर ठेवा."
  },
  "Avoid overhead sprinkler watering; switch to root-zone drip irrigation.": {
    hi: "फव्वारा सिंचाई (स्प्रिंकलर) से बचें; पौधों की जड़ों में ड्रिप सिंचाई का उपयोग करें।",
    mr: "तुषार सिंचन (स्प्रिंकलर) टाळा; मुळांशी ठिबक सिंचनाचा वापर करा."
  },
  "Warm temperatures alternating with humid mornings or heavy dew promote Alternaria spot development.": {
    hi: "गर्म तापमान के साथ सुबह की ओस और नमी अल्टरनेरिया धब्बों के विकास को बढ़ावा देती है।",
    mr: "उबदार हवामान आणि सकाळचे धुके/ओलावा यामुळे अगेती करपा (अल्टरनेरिया) वाढण्यास मदत होते."
  },
  "Prune bottom 20cm leaves touching wet soil to eliminate splash transmission from ground inoculum.": {
    hi: "गीली मिट्टी को छूने वाली निचली 20 सेमी पत्तियों को छांट दें ताकि जमीन से संक्रमण ऊपर न पहुंचे।",
    mr: "जमिनीला टेकणाऱ्या खालच्या २० सेमी पानांची छाटणी करा जेणेकरून मातीतून होणारा संसर्ग रोखता येईल."
  },
  "Apply prophylactic Mancozeb 75 WP (2g/L) as a protective foliar barrier.": {
    hi: "पत्तियों की सुरक्षा के लिए सुरक्षा कवच के रूप में मैंकोजेब 75 WP (2 ग्राम/लीटर) का छिड़काव करें।",
    mr: "पानांच्या संरक्षणासाठी मॅनकोझेब ७५ WP (२ ग्रॅम/लिटर) ची प्रतिबंधात्मक फवारणी करा."
  },
  "Apply organic mulch around plant basins to suppress soil-borne fungal spores.": {
    hi: "मिट्टी से उठने वाले फफूंद बीजाणुओं को दबाने के लिए पौधों की थाली के चारों ओर जैविक मल्चिंग लगाएं।",
    mr: "जमिनीतील बुरशी रोखण्यासाठी झाडांच्या बुंध्याभोवती सेंद्रिय आच्छादन (मल्चिंग) करा."
  },
  "Water splashing from irrigation or rainfall spreads Xanthomonas bacteria between leaves.": {
    hi: "सिंचाई या बारिश के पानी के छींटों से जैंथोमोनास बैक्टीरिया एक पत्ती से दूसरी पत्ती में फैलता है।",
    mr: "पावसाच्या किंवा पाण्याच्या थेंबांच्या उडण्यामुळे जिवाणूजन्य ठिपक्यांचा प्रादुर्भाव वाढतो."
  },
  "Avoid touching, harvesting, or pruning plants when foliage is damp.": {
    hi: "पत्तियां गीली होने पर पौधों को छूने, फल तोड़ने या कटाई-छंटाई करने से बचें।",
    mr: "झाडांची पाने ओली असताना छाटणी किंवा तोडणी करणे टाळा."
  },
  "Spray Copper Hydroxide (2g/L) mixed with Streptocycline (1g in 10L water) if wet weather persists.": {
    hi: "गीला मौसम जारी रहने पर कॉपर हाइड्रोक्साइड (2 ग्राम/लीटर) के साथ स्ट्रेप्टोसाइक्लिन (1 ग्राम प्रति 10 लीटर पानी) मिलाकर छिड़कें।",
    mr: "पावसाळी हवामान कायम राहिल्यास कॉपर हायड्रॉक्साईड (२ ग्रॅम/लिटर) अधिक स्ट्रेप्टोसायक्लिन (१ ग्रॅम प्रति १० लिटर पाण्यात) फवारा."
  },
  "Hot, dry conditions accelerate mite reproduction cycles, causing chlorotic leaf stippling and webbing.": {
    hi: "गर्म व शुष्क मौसम में मकड़ियों का प्रजनन तेजी से होता है, जिससे पत्तियां पीली पड़ने लगती हैं और जाला बन जाता है।",
    mr: "कोरड्या व उष्ण हवामानात लाल कोळीचा प्रादुर्भाव वाढतो, ज्यामुळे पानांवर जाळी व पिवळे ठिपके पडतात."
  },
  "Routinely inspect the undersides of leaves with a hand lens for fine webbing.": {
    hi: "पत्तियों की निचली सतह पर बारीक जाले और कीटों की नियमित जांच करें।",
    mr: "पानांच्या मागच्या बाजूला बारीक जाळे व कोळी किडीची नियमित पाहणी करा."
  },
  "Spray Neem seed oil (5ml/L) or wettable sulphur (2g/L) early in the morning.": {
    hi: "सुबह के समय नीम के तेल (5 मिली/लीटर) या घुलनशील गंधक (2 ग्राम/लीटर) का छिड़काव करें।",
    mr: "सकाळी लवकर निंबोळी तेल (५ मिली/लिटर) किंवा पाण्यात विरघळणारे गंधक (२ ग्रॅम/लिटर) फवारा."
  },
  "Keep field borders clear of wild weeds that host overwintering mite colonies.": {
    hi: "खेत की मेड़ों को खरपतवारों से मुक्त रखें जहां कीट पनपते हैं।",
    mr: "शेताचे बांध तणमुक्त ठेवा जेथे किडी आश्रय घेतात."
  },
  "Dry, warm periods induce high whitefly vector activity which transmits yellow leaf curl virus.": {
    hi: "शुष्क और गर्म मौसम में सफेद मक्खी सक्रिय हो जाती है, जो लीफ कर्ल वायरस फैलाती है।",
    mr: "उष्ण व कोरड्या हवामानात पांढऱ्या माशीचा प्रादुर्भाव वाढून पर्णगुच्छ (लीफ कर्ल) विषाणूचा प्रसार होतो."
  },
  "Erect 15-20 yellow sticky traps per acre to monitor and capture whitefly vectors early.": {
    hi: "सफेद मक्खियों को पकड़ने और निगरानी के लिए प्रति एकड़ 15-20 पीले चिपचिपे ट्रैप लगाएं।",
    mr: "पांढऱ्या माशीच्या नियंत्रणासाठी एकरी १५-२० पिवळे चिकट सापळे लावा."
  },
  "Apply systemic bio-repellents like Neem kernel extract (NSKE 5%) to repel feeding vectors.": {
    hi: "कीटों को दूर रखने के लिए नीम बीज अर्क (एनएसकेई 5%) का छिड़काव करें।",
    mr: "रसशोषक किडींना दूर ठेवण्यासाठी निंबोळी अर्क (NSKE ५%) ची फवारणी करा."
  }
};

// ============================================================
// HELPER TRANSLATION FUNCTIONS
// ============================================================

export function t(key, lang = "en") {
  const dict = translations[lang] || translations.en;
  return dict[key] || translations.en[key] || key;
}

export function translateCrop(cropName, lang = "en") {
  if (!cropName || lang === "en") return cropName;
  for (const [key, map] of Object.entries(cropTranslations)) {
    if (cropName.toLowerCase().includes(key.toLowerCase())) {
      return map[lang] || cropName;
    }
  }
  return cropName;
}

export function translateDisease(diseaseName, lang = "en") {
  if (!diseaseName || lang === "en") return diseaseName;
  for (const [key, map] of Object.entries(diseaseTranslations)) {
    if (diseaseName.toLowerCase().includes(key.toLowerCase())) {
      return map[lang] || diseaseName;
    }
  }
  return diseaseName;
}

export function translateSeverity(severity, lang = "en") {
  if (!severity || lang === "en") return severity;
  const match = severityTranslations[severity];
  if (match && match[lang]) return match[lang];
  return severity;
}

export function translatePhrase(phrase, lang = "en") {
  if (!phrase || lang === "en") return phrase;
  if (phraseTranslations[phrase] && phraseTranslations[phrase][lang]) {
    return phraseTranslations[phrase][lang];
  }
  // Try case-insensitive lookup
  for (const [key, map] of Object.entries(phraseTranslations)) {
    if (phrase.trim().toLowerCase() === key.trim().toLowerCase()) {
      return map[lang] || phrase;
    }
  }
  return phrase;
}
