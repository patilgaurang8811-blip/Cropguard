import React, { useCallback, useEffect, useRef, useState } from "react";
import Tesseract from "tesseract.js";
import { API_BASE_URL } from "../config";
import "./OcrScanner.css";

const PREDICT_API_URL = `${API_BASE_URL}/predict`;

const CROP_OPTIONS = [
  "Auto-Detect",
  "Tomato",
  "Rice (Paddy)",
  "Cotton",
  "Corn (Maize)",
  "Potato",
  "Wheat",
  "Soybean",
  "Sugarcane",
  "Chilli",
  "Onion",
  "Groundnut",
  "Chickpea",
  "Mustard",
  "Okra",
  "Mango",
  "Pepper (Bell)",
  "Grape",
  "Apple",
  "Strawberry"
];

/**
 * Dual-Mode Live Camera Scanner Component
 * Mode 1: Crop Disease AI Detection (captures live leaf photo -> /predict -> diagnosis, Grad-CAM, PDI/ETL)
 * Mode 2: Label & Document OCR (captures live photo -> Tesseract.js text extraction)
 */
export default function OcrScanner({ onClose, onDiseaseDetected, defaultMode = "disease" }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  // Mode: "disease" | "ocr"
  const [scanMode, setScanMode] = useState(defaultMode);
  const [selectedCrop, setSelectedCrop] = useState("Auto-Detect");

  // Camera state: "idle" | "starting" | "active" | "captured" | "error"
  const [cameraState, setCameraState] = useState("idle");
  const [cameraError, setCameraError] = useState("");
  const [capturedImage, setCapturedImage] = useState(null);
  const [capturedFileName, setCapturedFileName] = useState("camera-capture.jpg");

  // OCR state
  const [isScanningOcr, setIsScanningOcr] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStatus, setScanStatus] = useState("");
  const [extractedText, setExtractedText] = useState("");
  const [ocrMessage, setOcrMessage] = useState("");
  const [ocrError, setOcrError] = useState("");
  const [copied, setCopied] = useState(false);

  // Crop Disease Detection state
  const [isDetectingDisease, setIsDetectingDisease] = useState(false);
  const [diseaseResult, setDiseaseResult] = useState(null);
  const [diseaseError, setDiseaseError] = useState("");
  const [nonPlantWarning, setNonPlantWarning] = useState("");
  const [diseaseViewOverlay, setDiseaseViewOverlay] = useState("original"); // "original" | "xai" | "lesion"

  // Stop any active MediaStream tracks cleanly
  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // ignore track stop errors
        }
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  // Start live camera preview
  const startCamera = useCallback(async () => {
    stopCameraStream();
    setCameraError("");
    setOcrError("");
    setOcrMessage("");
    setDiseaseError("");
    setDiseaseResult(null);
    setDiseaseViewOverlay("original");
    setCapturedImage(null);
    setExtractedText("");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState("error");
      setCameraError(
        "Camera API is not supported in this browser or context (HTTPS/localhost required). You can upload an image file instead."
      );
      return;
    }

    setCameraState("starting");

    try {
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: false
        });
      } catch (constraintErr) {
        if (
          constraintErr.name === "OverconstrainedError" ||
          constraintErr.name === "ConstraintNotSatisfiedError"
        ) {
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
          });
        } else {
          throw constraintErr;
        }
      }

      streamRef.current = stream;
      setCameraState("active");

      requestAnimationFrame(() => {
        if (videoRef.current && streamRef.current) {
          videoRef.current.srcObject = streamRef.current;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch (err) {
      stopCameraStream();
      setCameraState("error");

      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setCameraError(
          "Camera permission was denied. Please allow camera access in your browser's site permissions and try again, or upload an image file below."
        );
      } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
        setCameraError(
          "No camera was found on this device. Please connect a webcam or use the Upload Image option below."
        );
      } else if (err.name === "NotReadableError" || err.name === "TrackStartError") {
        setCameraError(
          "Camera is currently in use by another application or could not be accessed. Close other apps using the camera and retry, or upload an image."
        );
      } else {
        setCameraError(
          `Unable to start camera (${err.message || err.name || "Unknown error"}). You can upload an image file instead.`
        );
      }
    }
  }, [stopCameraStream]);

  useEffect(() => {
    if (cameraState === "active" && videoRef.current && streamRef.current) {
      if (videoRef.current.srcObject !== streamRef.current) {
        videoRef.current.srcObject = streamRef.current;
      }
    }
  }, [cameraState]);

  useEffect(() => {
    startCamera();
    return () => {
      stopCameraStream();
    };
  }, [startCamera, stopCameraStream]);

  // Run Tesseract OCR on an image data URL
  const runOcrScan = useCallback(async (imageSource) => {
    setIsScanningOcr(true);
    setScanProgress(0);
    setScanStatus("Initializing OCR engine...");
    setExtractedText("");
    setOcrError("");
    setOcrMessage("");
    setCopied(false);

    try {
      const { data } = await Tesseract.recognize(imageSource, "eng", {
        logger: (m) => {
          if (m.status) {
            const labelMap = {
              "loading tesseract core": "Loading OCR engine...",
              "initializing tesseract": "Initializing OCR...",
              "loading language traineddata": "Loading English language model...",
              "initializing api": "Preparing text detector...",
              "recognizing text": "Scanning image for text..."
            };
            setScanStatus(labelMap[m.status] || m.status);
          }
          if (typeof m.progress === "number") {
            setScanProgress(Math.round(m.progress * 100));
          }
        }
      });

      const cleanedText = (data?.text || "").trim();
      if (!cleanedText) {
        setExtractedText("");
        setOcrMessage(
          "No readable text was detected in this image. Try capturing closer to the text with better lighting or upload a clearer photo."
        );
      } else {
        setExtractedText(cleanedText);
        setOcrMessage("");
      }
    } catch (err) {
      setOcrError(
        `OCR scan failed: ${err?.message || "Could not process the image. Please try again."}`
      );
    } finally {
      setIsScanningOcr(false);
    }
  }, []);

  // Run Crop Disease Detection against CropGuard Flask AI backend
  const runDiseaseDetection = useCallback(
    async (imageDataUrl, fileName = "camera-leaf.jpg", cropOverride = null) => {
      setIsDetectingDisease(true);
      setDiseaseError("");
      setNonPlantWarning("");
      setDiseaseResult(null);
      setDiseaseViewOverlay("original");

      try {
        const res = await fetch(imageDataUrl);
        const blob = await res.blob();
        const file = new File([blob], fileName, { type: blob.type || "image/jpeg" });

        const formData = new FormData();
        formData.append("image", file);
        const cropToSend = cropOverride !== null ? cropOverride : selectedCrop;
        if (cropToSend && cropToSend !== "Auto-Detect") {
          formData.append("crop", cropToSend);
        }

        try {
          const storedUser = localStorage.getItem("cropguardUser");
          if (storedUser) {
            const parsed = JSON.parse(storedUser);
            if (parsed?.email) {
              formData.append("user_email", parsed.email);
            }
          }
        } catch {
          // ignore localStorage error
        }

        const response = await fetch(PREDICT_API_URL, {
          method: "POST",
          body: formData
        });

        const data = await response.json().catch(() => ({}));

        if (data?.non_plant || response.status === 422) {
          setDiseaseResult(null);
          setNonPlantWarning(
            data?.message ||
              "This image doesn't appear to show a plant or crop. Please upload a clear photo of a plant leaf or affected crop."
          );
          return;
        }

        if (!response.ok) {
          throw new Error(data?.message || `Server returned status ${response.status}`);
        }

        if (!data.success || !data.result) {
          throw new Error(data.message || "Could not classify the crop image.");
        }

        setDiseaseResult(data.result);
      } catch (err) {
        setDiseaseError(
          `Disease detection failed: ${err?.message || `Could not reach AI backend at ${API_BASE_URL}`}. Make sure the CropGuard backend server is running, or switch to Text OCR mode.`
        );
      } finally {
        setIsDetectingDisease(false);
      }
    },
    [selectedCrop]
  );

  // Capture current video frame, freeze it, and run active mode scan
  const handleCapture = () => {
    const video = videoRef.current;
    if (!video || video.readyState < 2 || !video.videoWidth) {
      setCameraError("Camera feed is not ready yet. Please wait a moment and try again.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const frameDataUrl = canvas.toDataURL("image/jpeg", 0.92);
    stopCameraStream();
    setCapturedImage(frameDataUrl);
    setCapturedFileName("camera-capture.jpg");
    setCameraState("captured");

    if (scanMode === "disease") {
      runDiseaseDetection(frameDataUrl, "camera-capture.jpg");
    } else {
      runOcrScan(frameDataUrl);
    }
  };

  // Retake: discard frozen frame and restart live camera
  const handleRetake = () => {
    startCamera();
  };

  // Upload an image file instead of using the camera
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      const msg = "Please select a valid image file (PNG, JPG, WEBP, etc.).";
      if (scanMode === "disease") setDiseaseError(msg);
      else setOcrError(msg);
      e.target.value = "";
      return;
    }

    stopCameraStream();
    setCameraError("");
    setOcrError("");
    setOcrMessage("");
    setDiseaseError("");

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setCapturedImage(dataUrl);
      setCapturedFileName(file.name || "uploaded-image.jpg");
      setCameraState("captured");

      if (scanMode === "disease") {
        runDiseaseDetection(dataUrl, file.name || "uploaded-image.jpg");
      } else {
        runOcrScan(dataUrl);
      }
    };
    reader.onerror = () => {
      const msg = "Failed to read the selected image file.";
      if (scanMode === "disease") setDiseaseError(msg);
      else setOcrError(msg);
    };
    reader.readAsDataURL(file);

    e.target.value = "";
  };

  // Switch between Disease Detection and OCR modes (even on an already captured image!)
  const handleModeSwitch = (nextMode) => {
    setScanMode(nextMode);
    if (cameraState === "captured" && capturedImage) {
      if (nextMode === "disease" && !diseaseResult && !isDetectingDisease) {
        runDiseaseDetection(capturedImage, capturedFileName);
      } else if (nextMode === "ocr" && !extractedText && !isScanningOcr) {
        runOcrScan(capturedImage);
      }
    }
  };

  // Copy extracted text to clipboard
  const handleCopyText = async () => {
    if (!extractedText) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(extractedText);
      } else {
        const tempArea = document.createElement("textarea");
        tempArea.value = extractedText;
        document.body.appendChild(tempArea);
        tempArea.select();
        document.execCommand("copy");
        document.body.removeChild(tempArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setOcrError("Could not copy text to clipboard. Please copy manually from the text box.");
    }
  };

  const isBusy = isScanningOcr || isDetectingDisease;

  // Determine which image to display inside the frozen viewport
  const displayedCapturedSrc =
    scanMode === "disease" && diseaseViewOverlay === "xai" && diseaseResult?.xai?.heatmap_base64
      ? diseaseResult.xai.heatmap_base64
      : scanMode === "disease" &&
        diseaseViewOverlay === "lesion" &&
        diseaseResult?.severity_assessment?.severity_overlay_base64
      ? diseaseResult.severity_assessment.severity_overlay_base64
      : capturedImage;

  return (
    <section className="ocr-scanner-section" id="ocr-scanner">
      <div className="ocr-card">
        {/* Header */}
        <div className="ocr-header">
          <div className="ocr-title-group">
            <span className="ocr-badge">
              {scanMode === "disease" ? "LIVE CAMERA + CROP AI" : "LIVE CAMERA + OCR"}
            </span>
            <h2 className="ocr-title">
              {scanMode === "disease"
                ? "Live Crop Disease Camera Scanner"
                : "Label & Document Text Scanner"}
            </h2>
            <p className="ocr-subtitle">
              {scanMode === "disease"
                ? "Point your camera at a crop leaf to capture a photo and detect diseases instantly, or upload a leaf image."
                : "Point your camera at a pesticide bottle, fertilizer bag, or prescription slip — or upload an image to extract text."}
            </p>
          </div>
          {onClose && (
            <button
              type="button"
              className="ocr-close-btn"
              onClick={() => {
                stopCameraStream();
                onClose();
              }}
              aria-label="Close Scanner"
            >
              ✕ Back to App
            </button>
          )}
        </div>

        {/* Mode Switcher */}
        <div className="scanner-mode-tabs" role="tablist" aria-label="Scanner Mode">
          <button
            type="button"
            role="tab"
            aria-selected={scanMode === "disease"}
            className={`scanner-mode-tab ${scanMode === "disease" ? "active" : ""}`}
            onClick={() => handleModeSwitch("disease")}
            disabled={isBusy}
          >
            🌿 Crop Disease Detection
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scanMode === "ocr"}
            className={`scanner-mode-tab ${scanMode === "ocr" ? "active" : ""}`}
            onClick={() => handleModeSwitch("ocr")}
            disabled={isBusy}
          >
            📝 Text & Label OCR
          </button>
        </div>

        {/* Crop Type Selector (shown in Crop Disease mode) */}
        {scanMode === "disease" && (
          <div className="scanner-crop-bar">
            <label htmlFor="scanner-crop-select" className="scanner-crop-label">
              Target Crop:
            </label>
            <select
              id="scanner-crop-select"
              className="scanner-crop-select"
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              disabled={isBusy}
            >
              {CROP_OPTIONS.map((crop) => (
                <option key={crop} value={crop}>
                  {crop}
                </option>
              ))}
            </select>
            <span className="scanner-crop-hint">
              Tip: Select your crop for higher accuracy or leave on Auto-Detect.
            </span>
          </div>
        )}

        {/* Hidden file input for upload fallback */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="ocr-hidden-input"
          aria-label="Upload image to scan"
        />

        {/* Viewport: Live Camera Feed OR Frozen Captured Image OR Camera Error */}
        <div className="ocr-viewport">
          {cameraState === "captured" && capturedImage ? (
            <div className="ocr-preview-wrap">
              <img
                src={displayedCapturedSrc}
                alt="Captured frame"
                className="ocr-frozen-image"
              />
              <span className="ocr-status-pill captured">
                {scanMode === "disease" && diseaseViewOverlay === "xai"
                  ? "🔬 Grad-CAM Attention"
                  : scanMode === "disease" && diseaseViewOverlay === "lesion"
                  ? "🎯 Lesion Segmentation"
                  : "Captured Frame"}
              </span>
            </div>
          ) : cameraState === "error" ? (
            <div className="ocr-error-box" role="alert">
              <div className="ocr-error-icon">📷</div>
              <h3>Camera Unavailable</h3>
              <p>{cameraError}</p>
              <div className="ocr-error-actions">
                <button
                  type="button"
                  className="ocr-btn ocr-btn-secondary"
                  onClick={startCamera}
                >
                  🔄 Retry Camera
                </button>
                <button
                  type="button"
                  className="ocr-btn ocr-btn-primary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  📁 Upload Image Instead
                </button>
              </div>
            </div>
          ) : (
            <div className="ocr-video-wrap">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="ocr-video-feed"
              />
              {cameraState === "starting" && (
                <div className="ocr-video-overlay">
                  <div className="ocr-spinner" />
                  <span>Requesting camera access...</span>
                </div>
              )}
              {cameraState === "active" && (
                <span className="ocr-status-pill live">● LIVE CAMERA</span>
              )}
            </div>
          )}
        </div>

        {/* Overlay View Toggle when Disease Result has XAI / Severity */}
        {scanMode === "disease" && cameraState === "captured" && diseaseResult && (
          <div className="scanner-overlay-pills">
            <button
              type="button"
              className={`overlay-pill-btn ${diseaseViewOverlay === "original" ? "active" : ""}`}
              onClick={() => setDiseaseViewOverlay("original")}
            >
              🌿 Original Leaf
            </button>
            {diseaseResult.xai?.heatmap_base64 && (
              <button
                type="button"
                className={`overlay-pill-btn ${diseaseViewOverlay === "xai" ? "active" : ""}`}
                onClick={() => setDiseaseViewOverlay("xai")}
              >
                🔬 Grad-CAM (XAI)
              </button>
            )}
            {diseaseResult.severity_assessment?.severity_overlay_base64 && (
              <button
                type="button"
                className={`overlay-pill-btn ${diseaseViewOverlay === "lesion" ? "active" : ""}`}
                onClick={() => setDiseaseViewOverlay("lesion")}
              >
                🎯 Lesions ({diseaseResult.severity_assessment.pdi_percentage}% PDI)
              </button>
            )}
          </div>
        )}

        {/* Action Controls */}
        <div className="ocr-controls">
          {cameraState === "active" && (
            <button
              type="button"
              className="ocr-btn ocr-btn-capture"
              onClick={handleCapture}
            >
              {scanMode === "disease" ? "📸 Capture & Detect Disease" : "📸 Capture"}
            </button>
          )}

          {cameraState === "captured" && (
            <button
              type="button"
              className="ocr-btn ocr-btn-retake"
              onClick={handleRetake}
              disabled={isBusy}
            >
              🔄 Retake
            </button>
          )}

          <button
            type="button"
            className="ocr-btn ocr-btn-upload"
            onClick={() => fileInputRef.current?.click()}
            disabled={isBusy}
          >
            📁 Upload Image
          </button>

          {cameraState === "captured" && capturedImage && !isBusy && (
            <button
              type="button"
              className="ocr-btn ocr-btn-secondary"
              onClick={() =>
                scanMode === "disease"
                  ? runDiseaseDetection(capturedImage, capturedFileName)
                  : runOcrScan(capturedImage)
              }
            >
              {scanMode === "disease" ? "🧠 Re-analyze Crop" : "🔍 Re-scan OCR"}
            </button>
          )}
        </div>

        {/* ==================== CROP DISEASE MODE OUTPUT ==================== */}
        {scanMode === "disease" && (
          <>
            {isDetectingDisease && (
              <div className="ocr-loading-box" role="status" aria-live="polite">
                <div className="ocr-loading-top">
                  <div className="ocr-spinner small" />
                  <span className="ocr-loading-text">
                    Analyzing crop leaf with CropGuard AI (Diagnosis + Grad-CAM + Severity)...
                  </span>
                </div>
                <div className="ocr-progress-track">
                  <div className="ocr-progress-fill indeterminate" />
                </div>
              </div>
            )}

            {nonPlantWarning && (
              <div className="ocr-alert ocr-alert-warning" role="alert" style={{ flexWrap: "wrap", gap: "10px" }}>
                <span>🚫🌿</span>
                <span style={{ flex: 1 }}>
                  <strong>No Plant or Crop Detected:</strong> {nonPlantWarning}
                </span>
                <button
                  type="button"
                  className="ocr-btn ocr-btn-secondary"
                  onClick={handleRetake}
                  style={{ padding: "6px 12px", fontSize: "0.82rem" }}
                >
                  🔄 Retake / Upload Leaf
                </button>
              </div>
            )}

            {diseaseError && (
              <div className="ocr-alert ocr-alert-error" role="alert">
                <span>⚠️</span>
                <span>{diseaseError}</span>
              </div>
            )}

            {!isDetectingDisease && diseaseResult && (
              <div className="scanner-disease-result">
                <div className="disease-result-header">
                  <div>
                    <span className="disease-crop-chip">🌿 {diseaseResult.crop}</span>
                    <h3 className="disease-result-title">{diseaseResult.disease}</h3>
                  </div>
                  <div className="disease-score-badges">
                    <span className="disease-conf-badge">
                      {diseaseResult.confidence}% Confidence
                    </span>
                    <span
                      className={`disease-sev-badge sev-${(
                        diseaseResult.severity || "moderate"
                      ).toLowerCase()}`}
                    >
                      Severity: {diseaseResult.severity}
                    </span>
                  </div>
                </div>

                {/* Quantitative Severity & ETL Summary */}
                {diseaseResult.severity_assessment && (
                  <div className="scanner-etl-summary">
                    <div className="scanner-etl-stat">
                      <span>Foliar PDI Damage</span>
                      <strong>{diseaseResult.severity_assessment.pdi_percentage}%</strong>
                    </div>
                    <div className="scanner-etl-stat">
                      <span>ICAR Scale</span>
                      <strong>
                        Grade {diseaseResult.severity_assessment.icar_scale?.grade}
                      </strong>
                    </div>
                    <div className="scanner-etl-stat">
                      <span>ETL Decision</span>
                      <strong
                        className={
                          diseaseResult.severity_assessment.etl_analysis?.status === "BREACHED"
                            ? "etl-red"
                            : "etl-green"
                        }
                      >
                        {diseaseResult.severity_assessment.etl_analysis?.status === "BREACHED"
                          ? "🚨 ETL Breached"
                          : diseaseResult.severity_assessment.etl_analysis?.status === "SUB_ETL"
                          ? "🛡️ Sub-ETL"
                          : "✅ Healthy"}
                      </strong>
                    </div>
                  </div>
                )}

                {/* Key Symptoms & Treatment */}
                <div className="scanner-disease-columns">
                  {diseaseResult.symptoms?.length > 0 && (
                    <div className="scanner-info-box">
                      <h4>Observed Symptoms</h4>
                      <ul>
                        {diseaseResult.symptoms.slice(0, 3).map((sym, i) => (
                          <li key={i}>{sym}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {diseaseResult.treatment?.length > 0 && (
                    <div className="scanner-info-box">
                      <h4>Recommended Treatment</h4>
                      <ul>
                        {diseaseResult.treatment.slice(0, 3).map((tr, i) => (
                          <li key={i}>{tr}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {onDiseaseDetected && (
                  <div className="scanner-dossier-cta">
                    <button
                      type="button"
                      className="ocr-btn ocr-btn-capture"
                      onClick={() => {
                        stopCameraStream();
                        onDiseaseDetected(diseaseResult, capturedImage);
                      }}
                    >
                      📋 Open Full Diagnostic Dossier & Download PDF
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* ==================== TEXT OCR MODE OUTPUT ==================== */}
        {scanMode === "ocr" && (
          <>
            {isScanningOcr && (
              <div className="ocr-loading-box" role="status" aria-live="polite">
                <div className="ocr-loading-top">
                  <div className="ocr-spinner small" />
                  <span className="ocr-loading-text">{scanStatus || "Scanning text..."}</span>
                  <span className="ocr-loading-pct">{scanProgress}%</span>
                </div>
                <div className="ocr-progress-track">
                  <div
                    className="ocr-progress-fill"
                    style={{ width: `${Math.max(5, scanProgress)}%` }}
                  />
                </div>
              </div>
            )}

            {ocrError && (
              <div className="ocr-alert ocr-alert-error" role="alert">
                <span>⚠️</span>
                <span>{ocrError}</span>
              </div>
            )}

            {!isScanningOcr && ocrMessage && (
              <div className="ocr-alert ocr-alert-warning" role="status">
                <span>ℹ️</span>
                <span>{ocrMessage}</span>
              </div>
            )}

            <div className="ocr-result-section">
              <div className="ocr-result-header">
                <label htmlFor="ocr-extracted-textarea" className="ocr-result-label">
                  Extracted Text
                </label>
                <button
                  type="button"
                  className={`ocr-btn ocr-btn-copy ${copied ? "copied" : ""}`}
                  onClick={handleCopyText}
                  disabled={!extractedText || isScanningOcr}
                >
                  {copied ? "✓ Copied!" : "📋 Copy text"}
                </button>
              </div>
              <textarea
                id="ocr-extracted-textarea"
                className="ocr-textarea"
                value={extractedText}
                onChange={(e) => setExtractedText(e.target.value)}
                placeholder={
                  isScanningOcr
                    ? "Extracting text from image..."
                    : "Captured or uploaded image text will appear here..."
                }
                rows={6}
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
