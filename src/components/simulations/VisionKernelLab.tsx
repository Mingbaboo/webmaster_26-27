import React, { useEffect, useRef, useState } from "react";
import { Eye, RotateCcw, Upload } from "lucide-react";
import { useProgress } from "../../context/ProgressContext";
import { useToast } from "../../context/ToastContext";

type KernelPresetKey = "identity" | "edge" | "sobelX" | "sharpen" | "blur" | "emboss" | "custom";
type SceneKey = "campus" | "cells" | "signals";

const KERNEL_PRESETS: Record<
  Exclude<KernelPresetKey, "custom">,
  { label: string; matrix: number[]; divisor: number; bias: number; note: string }
> = {
  identity: {
    label: "Original Image",
    matrix: [0, 0, 0, 0, 1, 0, 0, 0, 0],
    divisor: 1,
    bias: 0,
    note: "Center weight 1 copies each pixel unchanged."
  },
  edge: {
    label: "Edge Detector",
    matrix: [-1, -1, -1, -1, 8, -1, -1, -1, -1],
    divisor: 1,
    bias: 0,
    note: "Flat regions cancel to 0 (black), while sharp outlines light up bright white—how early CNN layers find shapes."
  },
  sobelX: {
    label: "Vertical Edges (Sobel)",
    matrix: [-1, 0, 1, -2, 0, 2, -1, 0, 1],
    divisor: 1,
    bias: 128,
    note: "Detects left-to-right brightness jumps such as building edges, lane markings, or letters."
  },
  sharpen: {
    label: "Sharpen",
    matrix: [0, -1, 0, -1, 5, -1, 0, -1, 0],
    divisor: 1,
    bias: 0,
    note: "Amplifies the center pixel relative to its four neighbors to boost local texture contrast."
  },
  blur: {
    label: "Box Blur",
    matrix: [1, 1, 1, 1, 1, 1, 1, 1, 1],
    divisor: 9,
    bias: 0,
    note: "Averages all 9 neighboring pixels equally, smoothing out fine noise before deeper feature extraction."
  },
  emboss: {
    label: "Directional Relief",
    matrix: [-2, -1, 0, -1, 1, 1, 0, 1, 2],
    divisor: 1,
    bias: 128,
    note: "Highlights diagonal gradients, simulating directional shadow detection."
  }
};

function drawSampleScene(ctx: CanvasRenderingContext2D, scene: SceneKey, w: number, h: number) {
  ctx.clearRect(0, 0, w, h);

  if (scene === "campus") {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.68);
    sky.addColorStop(0, "#103c42");
    sky.addColorStop(0.55, "#2b7a78");
    sky.addColorStop(1, "#f2c179");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#fff3d1";
    ctx.beginPath();
    ctx.arc(w * 0.72, h * 0.3, 28, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#194a4d";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.64);
    ctx.lineTo(w * 0.24, h * 0.44);
    ctx.lineTo(w * 0.52, h * 0.6);
    ctx.lineTo(w * 0.82, h * 0.4);
    ctx.lineTo(w, h * 0.56);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#0e2f36";
    ctx.fillRect(0, h * 0.66, w, h * 0.34);

    ctx.fillStyle = "#091b20";
    ctx.fillRect(28, h * 0.44, 54, h * 0.24);
    ctx.beginPath();
    ctx.arc(55, h * 0.44, 24, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = "#ffd166";
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        ctx.fillRect(36 + c * 14, h * 0.48 + r * 14, 7, 8);
      }
    }

    ctx.strokeStyle = "#f7f5ef";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(95, h * 0.66);
    ctx.lineTo(w, h * 0.66);
    ctx.stroke();

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(165, h * 0.34);
    ctx.lineTo(165, h * 0.78);
    ctx.moveTo(265, h * 0.38);
    ctx.lineTo(265, h * 0.78);
    ctx.stroke();

    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(95, h * 0.66);
    ctx.quadraticCurveTo(130, h * 0.55, 165, h * 0.35);
    ctx.quadraticCurveTo(215, h * 0.65, 265, h * 0.39);
    ctx.quadraticCurveTo(295, h * 0.56, w, h * 0.66);
    ctx.stroke();
  } else if (scene === "cells") {
    ctx.fillStyle = "#e8f3ee";
    ctx.fillRect(0, 0, w, h);

    const cells = [
      { x: 68, y: 66, r: 44, col: "#1d6b57" },
      { x: 162, y: 74, r: 52, col: "#0b5d5e" },
      { x: 256, y: 64, r: 42, col: "#2c7a63" },
      { x: 108, y: 158, r: 48, col: "#145369" },
      { x: 214, y: 162, r: 46, col: "#1b6b52" }
    ];

    cells.forEach((c) => {
      ctx.fillStyle = "#c8e6dc";
      ctx.strokeStyle = c.col;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#b84a39";
      ctx.beginPath();
      ctx.arc(c.x - 8, c.y - 6, c.r * 0.28, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = c.col;
      for (let i = 0; i < 5; i++) {
        const ang = i * 1.25;
        ctx.beginPath();
        ctx.ellipse(
          c.x + Math.cos(ang) * (c.r * 0.58),
          c.y + Math.sin(ang) * (c.r * 0.58),
          6,
          3.5,
          ang,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    });
  } else {
    ctx.fillStyle = "#d9ebf2";
    ctx.fillRect(0, 0, w, h * 0.52);
    ctx.fillStyle = "#344247";
    ctx.fillRect(0, h * 0.52, w, h * 0.48);

    ctx.fillStyle = "#f4f1e8";
    ctx.beginPath();
    ctx.moveTo(130, h * 0.52);
    ctx.lineTo(142, h * 0.52);
    ctx.lineTo(68, h);
    ctx.lineTo(28, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f5b82e";
    ctx.fillRect(156, h * 0.56, 8, 22);
    ctx.fillRect(154, h * 0.72, 12, 34);

    const cx = 248;
    const cy = 78;
    const r = 36;
    ctx.fillStyle = "#526066";
    ctx.fillRect(cx - 4, cy + 30, 8, 95);

    ctx.fillStyle = "#c0292b";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      const px = cx + r * Math.cos(a);
      const py = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 17px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("STOP", cx, cy + 6);
  }
}

export const VisionKernelLab: React.FC = () => {
  const { completeLab } = useProgress();
  const { pushToast } = useToast();

  const srcCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const outCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const uploadedImgRef = useRef<HTMLImageElement | null>(null);

  const [scene, setScene] = useState<SceneKey>("campus");
  const [hasUpload, setHasUpload] = useState<boolean>(false);
  const [preset, setPreset] = useState<KernelPresetKey>("edge");
  const [kernel, setKernel] = useState<number[]>(KERNEL_PRESETS.edge.matrix);
  const [hoverInfo, setHoverInfo] = useState<{
    x: number;
    y: number;
    r: number;
    g: number;
    b: number;
    out: number;
  } | null>(null);

  const W = 320;
  const H = 220;

  const applyConvolution = (k: number[], divisor: number, bias: number) => {
    const srcCanvas = srcCanvasRef.current;
    const outCanvas = outCanvasRef.current;
    if (!srcCanvas || !outCanvas) return;

    const sCtx = srcCanvas.getContext("2d", { willReadFrequently: true });
    const oCtx = outCanvas.getContext("2d", { willReadFrequently: true });
    if (!sCtx || !oCtx) return;

    const srcData = sCtx.getImageData(0, 0, W, H);
    const outData = oCtx.createImageData(W, H);
    const s = srcData.data;
    const d = outData.data;

    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let ki = 0;

        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const idx = ((y + ky) * W + (x + kx)) * 4;
            const weight = k[ki++];
            rSum += s[idx] * weight;
            gSum += s[idx + 1] * weight;
            bSum += s[idx + 2] * weight;
          }
        }

        const outIdx = (y * W + x) * 4;
        d[outIdx] = Math.max(0, Math.min(255, rSum / divisor + bias));
        d[outIdx + 1] = Math.max(0, Math.min(255, gSum / divisor + bias));
        d[outIdx + 2] = Math.max(0, Math.min(255, bSum / divisor + bias));
        d[outIdx + 3] = 255;
      }
    }
    oCtx.putImageData(outData, 0, 0);
  };

  useEffect(() => {
    const srcCanvas = srcCanvasRef.current;
    if (!srcCanvas) return;
    const ctx = srcCanvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    if (hasUpload && uploadedImgRef.current) {
      ctx.fillStyle = "#101d1e";
      ctx.fillRect(0, 0, W, H);
      const img = uploadedImgRef.current;
      const scale = Math.max(W / img.width, H / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
    } else {
      drawSampleScene(ctx, scene, W, H);
    }

    const activeMeta = preset === "custom" ? { divisor: 1, bias: 0 } : KERNEL_PRESETS[preset];
    applyConvolution(kernel, activeMeta.divisor, activeMeta.bias);
  }, [scene, hasUpload, kernel, preset]);

  const handlePresetClick = (key: Exclude<KernelPresetKey, "custom">) => {
    setPreset(key);
    setKernel([...KERNEL_PRESETS[key].matrix]);
    const first = completeLab("vision-kernel-lab", "sandbox-scientist", 35);
    if (first) {
      pushToast("Computer Vision Lab (+35 XP)", "Inspected live CNN convolution kernels.", "xp");
    }
  };

  const handleKernelCell = (idx: number, raw: string) => {
    const parsed = parseFloat(raw);
    const val = Number.isFinite(parsed) ? parsed : 0;
    const next = [...kernel];
    next[idx] = val;
    setPreset("custom");
    setKernel(next);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      pushToast("Unsupported file", "Choose a JPG, PNG, WebP, or GIF image.", "warn");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      pushToast("File too large", "Please pick an image under 8 MB.", "warn");
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      pushToast("Read failed", "Could not read that image file from disk.", "warn");
    };
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        pushToast(
          "Could not decode image",
          "Your browser could not decode this format (such as HEIC). Try JPG or PNG.",
          "warn"
        );
      };
      img.onload = () => {
        uploadedImgRef.current = img;
        setHasUpload(true);
        pushToast(
          "Photo loaded locally",
          "Processed inside your browser canvas—nothing leaves your device.",
          "success"
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const inspectPixelAt = (x: number, y: number) => {
    const canvas = outCanvasRef.current;
    const src = srcCanvasRef.current;
    if (!canvas || !src) return;
    const sCtx = src.getContext("2d", { willReadFrequently: true });
    const oCtx = canvas.getContext("2d", { willReadFrequently: true });
    if (!sCtx || !oCtx) return;
    const sp = sCtx.getImageData(x, y, 1, 1).data;
    const op = oCtx.getImageData(x, y, 1, 1).data;
    setHoverInfo({
      x,
      y,
      r: sp[0],
      g: sp[1],
      b: sp[2],
      out: Math.round((op[0] + op[1] + op[2]) / 3)
    });
  };

  const handleCanvasHover = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = outCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(W - 1, Math.floor(((e.clientX - rect.left) / rect.width) * W)));
    const y = Math.max(0, Math.min(H - 1, Math.floor(((e.clientY - rect.top) / rect.height) * H)));
    inspectPixelAt(x, y);
  };

  return (
    <section className="editorial-section-block" aria-labelledby="vision-lab-title">
      <div className="editorial-section-head">
        <div>
          <span className="kicker">
            <Eye size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
            Interactive Computer Vision Lab &bull; Live Pixel Math
          </span>
          <h2 id="vision-lab-title">How Convolutional Neural Networks &ldquo;See&rdquo; an Image</h2>
          <p className="subline">
            Before a vision model recognizes a stop sign or tumor, it slides small 3×3 number grids (kernels) across every pixel to extract edges and textures. Test preset filters, edit the matrix, or load your own photo.
          </p>
        </div>

        <label className="btn btn-secondary btn-sm" style={{ cursor: "pointer" }}>
          <Upload size={14} aria-hidden="true" /> Try Your Own Photo
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            style={{ display: "none" }}
          />
        </label>
      </div>

      <div className="vision-toolbar">
        <div className="tab-row" role="group" aria-label="Sample Scene">
          {(
            [
              { id: "campus", label: "Bridge & Observatory" },
              { id: "cells", label: "Plant Cells" },
              { id: "signals", label: "Road & Stop Sign" }
            ] as { id: SceneKey; label: string }[]
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              className="tab-btn"
              aria-pressed={!hasUpload && scene === s.id}
              onClick={() => {
                setHasUpload(false);
                setScene(s.id);
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="vision-preset-pills" role="group" aria-label="Convolution Filter">
          {(Object.keys(KERNEL_PRESETS) as Exclude<KernelPresetKey, "custom">[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`filter-chip ${preset === key ? "active" : ""}`}
              onClick={() => handlePresetClick(key)}
            >
              {KERNEL_PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="vision-stage-grid">
        <figure className="canvas-figure">
          <canvas
            ref={srcCanvasRef}
            width={W}
            height={H}
            className="vision-canvas"
            role="img"
            aria-label={hasUpload ? "Uploaded input image before convolution" : `Sample ${scene} input image`}
          />
          <figcaption>1. Raw RGB Input ({W}×{H} px)</figcaption>
        </figure>

        <div className="kernel-editor-box">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.55rem" }}>
            <span className="kicker">3×3 Convolution Kernel</span>
            <button
              type="button"
              className="btn-link-reset"
              onClick={() => handlePresetClick("edge")}
              title="Reset to Edge Detector"
            >
              <RotateCcw size={13} aria-hidden="true" /> Reset
            </button>
          </div>
          <div className="kernel-grid" role="group" aria-label="3 by 3 kernel weights">
            {kernel.map((val, idx) => (
              <input
                key={idx}
                type="number"
                step="1"
                value={val}
                aria-label={`Kernel weight cell ${idx + 1}`}
                className="kernel-cell-input"
                onChange={(e) => handleKernelCell(idx, e.target.value)}
              />
            ))}
          </div>
          <p className="kernel-note">
            {preset === "custom"
              ? "Custom kernel active — edit any cell to invent your own image filter."
              : KERNEL_PRESETS[preset].note}
          </p>
        </div>

        <figure className="canvas-figure">
          <canvas
            ref={outCanvasRef}
            width={W}
            height={H}
            className="vision-canvas"
            role="img"
            aria-label={`Filtered feature map output using ${
              preset === "custom" ? "custom 3 by 3" : KERNEL_PRESETS[preset].label
            } kernel`}
            onMouseMove={handleCanvasHover}
            onMouseLeave={() => setHoverInfo(null)}
          />
          <figcaption>
            2. Feature Map Output{" "}
            {hoverInfo ? (
              `• px(${hoverInfo.x},${hoverInfo.y}) RGB(${hoverInfo.r},${hoverInfo.g},${hoverInfo.b}) → ${hoverInfo.out}`
            ) : (
              <>
                &bull; Hover image or{" "}
                <button
                  type="button"
                  className="btn-link-reset"
                  onClick={() => inspectPixelAt(Math.floor(W / 2), Math.floor(H / 2))}
                >
                  inspect center pixel
                </button>
              </>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};