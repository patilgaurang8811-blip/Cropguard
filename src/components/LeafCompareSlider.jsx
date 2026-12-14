import React, { useState } from "react";

/**
 * Interactive Before/After Leaf Swipe Slider
 * Lets users drag a divider across the specimen to compare Original Leaf
 * against Grad-CAM Attention Heatmap or Lesion Segmentation Overlay.
 */
export default function LeafCompareSlider({
  originalSrc,
  overlaySrc,
  overlayLabel = "AI Overlay",
  onZoom
}) {
  const [splitPct, setSplitPct] = useState(55);
  const [opacityPct, setOpacityPct] = useState(95);

  return (
    <div className="leaf-compare-wrapper">
      <div
        className="leaf-compare-stage"
        onClick={(e) => {
          // Only trigger zoom if user clicks image area, not slider control
          if (e.target.tagName !== "INPUT" && onZoom) onZoom();
        }}
        title="Drag slider to compare Original vs AI Overlay • Click image to zoom"
      >
        {/* Base Layer: Original Leaf */}
        <img
          src={originalSrc}
          alt="Original leaf specimen"
          className="specimen-img compare-base-img"
        />

        {/* Top Clipped Layer: AI Heatmap or Lesion Mask */}
        <div
          className="compare-overlay-clip"
          style={{
            clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
            opacity: opacityPct / 100
          }}
        >
          <img
            src={overlaySrc}
            alt={overlayLabel}
            className="specimen-img compare-top-img"
          />
        </div>

        {/* Vertical Divider Line & Handle */}
        <div
          className="compare-divider-line"
          style={{ left: `${splitPct}%` }}
        >
          <div className="compare-divider-knob">◀ ▶</div>
        </div>

        {/* Corner Labels */}
        <span className="compare-tag left">{overlayLabel}</span>
        <span className="compare-tag right">🌿 Original</span>

        {/* Invisible Range Input covering stage for smooth mouse + touch dragging */}
        <input
          type="range"
          min={5}
          max={95}
          value={splitPct}
          onChange={(e) => setSplitPct(Number(e.target.value))}
          onClick={(e) => e.stopPropagation()}
          className="compare-range-overlay"
          aria-label="Compare Original Leaf and AI Overlay"
        />
      </div>

      {/* Opacity & Quick-Snap Bar */}
      <div className="compare-controls-bar" onClick={(e) => e.stopPropagation()}>
        <span className="compare-ctrl-lbl">Overlay Opacity ({opacityPct}%)</span>
        <input
          type="range"
          min={25}
          max={100}
          value={opacityPct}
          onChange={(e) => setOpacityPct(Number(e.target.value))}
          className="compare-opacity-slider"
          aria-label="Overlay opacity"
        />
      </div>
    </div>
  );
}
