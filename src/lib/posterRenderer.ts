import { PosterConfig } from "@/types/academy";

const THEME_PALETTES = {
  "victory-emerald": {
    bgTop: "#e6ecea",
    bgMid: "#b8cec5",
    bgLow: "#2b7c58",
    bgBottom: "#084229",
    glow: "rgba(255, 255, 255, 0.35)",
    congratsStart: "#097d3b",
    congratsMid: "#6f9225",
    congratsEnd: "#d49f2a",
    borderStart: "#0f7a43",
    borderEnd: "#d4a22a",
    cardTop: "rgba(38, 66, 54, 0.92)",
    cardBottom: "rgba(9, 22, 16, 0.97)",
    silhouette: "rgba(5, 48, 29, 0.36)",
    brandStart: "#7c3aed",
    brandEnd: "#2563eb",
  },
  "royal-navy": {
    bgTop: "#e8edf5",
    bgMid: "#bcc9df",
    bgLow: "#1e4b85",
    bgBottom: "#0a1f44",
    glow: "rgba(219, 234, 254, 0.4)",
    congratsStart: "#1d4ed8",
    congratsMid: "#0284c7",
    congratsEnd: "#d4a22a",
    borderStart: "#1d4ed8",
    borderEnd: "#f59e0b",
    cardTop: "rgba(22, 42, 74, 0.93)",
    cardBottom: "rgba(8, 17, 36, 0.98)",
    silhouette: "rgba(8, 25, 58, 0.38)",
    brandStart: "#1d4ed8",
    brandEnd: "#0d9488",
  },
  "golden-court": {
    bgTop: "#f4efe6",
    bgMid: "#dfd2ba",
    bgLow: "#7c5a22",
    bgBottom: "#382409",
    glow: "rgba(254, 243, 199, 0.42)",
    congratsStart: "#854d0e",
    congratsMid: "#b45309",
    congratsEnd: "#eab308",
    borderStart: "#92400e",
    borderEnd: "#facc15",
    cardTop: "rgba(58, 41, 18, 0.93)",
    cardBottom: "rgba(24, 15, 5, 0.98)",
    silhouette: "rgba(48, 29, 6, 0.36)",
    brandStart: "#b45309",
    brandEnd: "#047857",
  },
} as const;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

function drawMistySmoke(ctx: CanvasRenderingContext2D, size: number) {
  const puffs = [
    { x: 180, y: 200, r: 280, a: 0.25 },
    { x: 860, y: 180, r: 260, a: 0.22 },
    { x: 540, y: 420, r: 360, a: 0.16 },
    { x: 220, y: 740, r: 300, a: 0.12 },
    { x: 880, y: 720, r: 300, a: 0.12 },
  ];
  for (const p of puffs) {
    const g = ctx.createRadialGradient(p.x, p.y, 10, p.x, p.y, p.r);
    g.addColorStop(0, `rgba(255,255,255,${p.a})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
}

function drawCrowdSilhouettes(
  ctx: CanvasRenderingContext2D,
  color: string
) {
  ctx.save();
  ctx.fillStyle = color;

  // Left celebratory crowd silhouettes
  const leftBaseY = 1080;
  const leftPeople = [
    { x: 35, h: 170, armUp: true },
    { x: 82, h: 195, armUp: true },
    { x: 128, h: 155, armUp: false },
    { x: 172, h: 180, armUp: true },
    { x: 222, h: 145, armUp: false },
    { x: 265, h: 130, armUp: true },
  ];
  ctx.beginPath();
  ctx.moveTo(0, leftBaseY);
  ctx.lineTo(0, leftBaseY - 120);
  for (const p of leftPeople) {
    const topY = leftBaseY - p.h;
    ctx.lineTo(p.x - 16, topY + 46);
    if (p.armUp) {
      ctx.lineTo(p.x - 28, topY - 18);
      ctx.lineTo(p.x - 18, topY - 22);
      ctx.lineTo(p.x - 8, topY + 26);
    }
    ctx.arc(p.x, topY + 18, 12, Math.PI, 0, false);
    if (p.armUp) {
      ctx.lineTo(p.x + 12, topY + 22);
      ctx.lineTo(p.x + 26, topY - 24);
      ctx.lineTo(p.x + 34, topY - 18);
      ctx.lineTo(p.x + 18, topY + 46);
    } else {
      ctx.lineTo(p.x + 18, topY + 46);
    }
  }
  ctx.lineTo(320, leftBaseY);
  ctx.closePath();
  ctx.fill();

  // Right celebratory crowd silhouettes
  const rightPeople = [
    { x: 755, h: 150, armUp: true },
    { x: 805, h: 185, armUp: true },
    { x: 855, h: 165, armUp: false },
    { x: 905, h: 205, armUp: true },
    { x: 955, h: 175, armUp: true },
    { x: 1010, h: 195, armUp: true },
    { x: 1055, h: 160, armUp: false },
  ];
  ctx.beginPath();
  ctx.moveTo(715, leftBaseY);
  for (const p of rightPeople) {
    const topY = leftBaseY - p.h;
    ctx.lineTo(p.x - 16, topY + 46);
    if (p.armUp) {
      ctx.lineTo(p.x - 26, topY - 22);
      ctx.lineTo(p.x - 18, topY - 25);
      ctx.lineTo(p.x - 8, topY + 24);
    }
    ctx.arc(p.x, topY + 18, 13, Math.PI, 0, false);
    if (p.armUp) {
      ctx.lineTo(p.x + 12, topY + 22);
      ctx.lineTo(p.x + 25, topY - 26);
      ctx.lineTo(p.x + 33, topY - 20);
      ctx.lineTo(p.x + 18, topY + 48);
    } else {
      ctx.lineTo(p.x + 18, topY + 48);
    }
  }
  ctx.lineTo(1080, leftBaseY);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawBangladeshFlags(ctx: CanvasRenderingContext2D) {
  // Left Flag on pole
  ctx.save();
  // Pole
  ctx.strokeStyle = "#4b5563";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(162, 1080);
  ctx.lineTo(162, 540);
  ctx.stroke();

  // Pole finial
  ctx.fillStyle = "#9ca3af";
  ctx.beginPath();
  ctx.arc(162, 536, 7, 0, Math.PI * 2);
  ctx.fill();

  // Waving green cloth
  ctx.beginPath();
  ctx.moveTo(160, 550);
  ctx.bezierCurveTo(105, 536, 45, 578, -6, 560);
  ctx.lineTo(-6, 725);
  ctx.bezierCurveTo(50, 740, 105, 702, 160, 718);
  ctx.closePath();

  const leftFlagGrad = ctx.createLinearGradient(0, 550, 160, 720);
  leftFlagGrad.addColorStop(0, "#006a4e");
  leftFlagGrad.addColorStop(0.5, "#067d5b");
  leftFlagGrad.addColorStop(1, "#00563f");
  ctx.fillStyle = leftFlagGrad;
  ctx.fill();

  // Red circle
  ctx.fillStyle = "#e11d38";
  ctx.beginPath();
  ctx.arc(74, 636, 42, 0, Math.PI * 2);
  ctx.fill();

  // Subtle fabric fold highlight
  ctx.fillStyle = "rgba(255,255,255,0.09)";
  ctx.beginPath();
  ctx.ellipse(110, 632, 18, 72, 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Right tilted Flag
  ctx.save();
  ctx.translate(935, 390);
  ctx.rotate(-0.18);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.lineTo(0, -140);
  ctx.stroke();

  ctx.fillStyle = "#e2e8f0";
  ctx.beginPath();
  ctx.arc(0, -145, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(2, -135);
  ctx.bezierCurveTo(60, -145, 115, -110, 175, -125);
  ctx.lineTo(175, 40);
  ctx.bezierCurveTo(115, 52, 60, 20, 2, 32);
  ctx.closePath();

  const rightGrad = ctx.createLinearGradient(0, -135, 170, 40);
  rightGrad.addColorStop(0, "#006a4e");
  rightGrad.addColorStop(0.6, "#047857");
  rightGrad.addColorStop(1, "#004d38");
  ctx.fillStyle = rightGrad;
  ctx.fill();

  ctx.fillStyle = "#e11d38";
  ctx.beginPath();
  ctx.arc(82, -52, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTopLeftPill(
  ctx: CanvasRenderingContext2D,
  label: string,
  showCursor: boolean
) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.14)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;

  drawRoundedRect(ctx, 28, 34, 186, 56, 28);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "#111827";
  ctx.font = "800 24px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label.toUpperCase().slice(0, 14), 121, 63);
  ctx.restore();

  if (showCursor) {
    // Pixel-crisp arrow pointer overlapping bottom-right of pill
    ctx.save();
    ctx.translate(194, 72);
    ctx.shadowColor = "rgba(0,0,0,0.22)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(14, 52);
    ctx.lineTo(24, 38);
    ctx.lineTo(38, 52);
    ctx.lineTo(46, 44);
    ctx.lineTo(32, 30);
    ctx.lineTo(48, 22);
    ctx.closePath();

    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#0f172a";
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.restore();
  }
}

function drawTopRightBrand(
  ctx: CanvasRenderingContext2D,
  brandTop: string,
  brandBottom: string,
  startColor: string,
  endColor: string,
  academyLogoImg: HTMLImageElement | null,
  useAcademyLogo: boolean
) {
  const iconX = 720;
  const iconY = 30;
  const iconSize = 64;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.2)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  drawRoundedRect(ctx, iconX, iconY, iconSize, iconSize, 14);
  if (
    useAcademyLogo &&
    academyLogoImg &&
    academyLogoImg.complete &&
    academyLogoImg.naturalWidth > 0
  ) {
    ctx.save();
    ctx.clip();
    ctx.drawImage(academyLogoImg, iconX, iconY, iconSize, iconSize);
    ctx.restore();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2.5;
    ctx.stroke();
  } else {
    const grad = ctx.createLinearGradient(
      iconX,
      iconY,
      iconX + iconSize,
      iconY + iconSize
    );
    grad.addColorStop(0, startColor);
    grad.addColorStop(1, endColor);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(iconX + 18, iconY + 44);
    ctx.lineTo(iconX + 18, iconY + 19);
    ctx.lineTo(iconX + 36, iconY + 28);
    ctx.lineTo(iconX + 18, iconY + 37);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(iconX + 31, iconY + 16);
    ctx.lineTo(iconX + 45, iconY + 30);
    ctx.lineTo(iconX + 30, iconY + 45);
    ctx.stroke();
  }
  ctx.restore();

  // Two-line Brand Title
  ctx.save();
  ctx.fillStyle = "#0f172a";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.font = "800 24px system-ui, -apple-system, sans-serif";
  ctx.fillText(brandTop, 796, 33, 260);
  ctx.font = "700 22px system-ui, -apple-system, sans-serif";
  ctx.fillText(brandBottom, 796, 62, 260);
  ctx.restore();
}

function drawGoldenRibbon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scaleX: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scaleX, 1);

  const grad = ctx.createLinearGradient(-40, -10, 45, 25);
  grad.addColorStop(0, "#facc15");
  grad.addColorStop(0.5, "#fef08a");
  grad.addColorStop(1, "#b45309");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(-42, 8);
  ctx.bezierCurveTo(-18, -22, 12, -16, 26, 12);
  ctx.bezierCurveTo(34, 26, 46, 20, 52, 8);
  ctx.lineTo(44, 24);
  ctx.bezierCurveTo(30, 34, 16, 24, 10, 10);
  ctx.bezierCurveTo(-4, -8, -22, -4, -36, 16);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTrophy(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(0.16);

  ctx.shadowColor = "rgba(0,0,0,0.22)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;

  const gold = ctx.createLinearGradient(-40, -60, 40, 60);
  gold.addColorStop(0, "#fef08a");
  gold.addColorStop(0.35, "#f59e0b");
  gold.addColorStop(0.7, "#fde047");
  gold.addColorStop(1, "#92400e");

  // Handles
  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(-34, -22, 17, Math.PI * 0.5, Math.PI * 1.65);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(34, -22, 17, Math.PI * 1.35, Math.PI * 0.5);
  ctx.stroke();

  // Cup bowl
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.moveTo(-36, -46);
  ctx.lineTo(36, -46);
  ctx.bezierCurveTo(34, 6, 18, 22, 8, 26);
  ctx.lineTo(-8, 26);
  ctx.bezierCurveTo(-18, 22, -34, 6, -36, -46);
  ctx.closePath();
  ctx.fill();

  // Rim highlight
  ctx.fillStyle = "#fef9c3";
  ctx.beginPath();
  ctx.ellipse(0, -46, 36, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stem & Base
  ctx.fillStyle = "#d97706";
  ctx.fillRect(-7, 24, 14, 20);
  drawRoundedRect(ctx, -26, 42, 52, 13, 5);
  ctx.fill();
  ctx.fillStyle = "#78350f";
  drawRoundedRect(ctx, -32, 53, 64, 14, 5);
  ctx.fill();

  // Star emblem on cup
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#fffbeb";
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outerAngle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const innerAngle = outerAngle + Math.PI / 5;
    const ox = Math.cos(outerAngle) * 12;
    const oy = Math.sin(outerAngle) * 12 - 16;
    const ix = Math.cos(innerAngle) * 5;
    const iy = Math.sin(innerAngle) * 5 - 16;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawWhiteBannerPill(
  ctx: CanvasRenderingContext2D,
  line1: string,
  line2: string
) {
  const x = 174;
  const y = 382;
  const w = 732;
  const h = 98;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.16)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;

  drawRoundedRect(ctx, x, y, w, h, 22);
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.75, "#f8fafc");
  grad.addColorStop(1, "#e2e8f0");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  // Inner top highlight
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, x + 2, y + 2, w - 4, h - 4, 20);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "#0f172a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "italic 800 26px system-ui, -apple-system, sans-serif";
  ctx.fillText(line1.toUpperCase(), 540, y + 34, w - 48);
  ctx.fillText(line2.toUpperCase(), 540, y + 67, w - 48);
  ctx.restore();
}

function drawStudentPhotoFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  config: PosterConfig,
  borderStart: string,
  borderEnd: string
) {
  const x = 382;
  const y = 510;
  const size = 316;
  const radius = 34;

  // Outer shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 12;
  drawRoundedRect(ctx, x - 6, y - 6, size + 12, size + 12, radius + 4);
  const borderGrad = ctx.createLinearGradient(x, y, x + size, y + size);
  borderGrad.addColorStop(0, borderStart);
  borderGrad.addColorStop(1, borderEnd);
  ctx.fillStyle = borderGrad;
  ctx.fill();
  ctx.restore();

  // Inner clipped photo
  ctx.save();
  drawRoundedRect(ctx, x, y, size, size, radius);
  ctx.clip();

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(x, y, size, size);

  if (img && img.complete && img.naturalWidth > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    let drawW = size;
    let drawH = size;
    if (imgRatio > 1) {
      drawW = size * imgRatio;
      drawH = size;
    } else {
      drawW = size;
      drawH = size / imgRatio;
    }

    const zoom = Math.max(0.8, Math.min(2.2, config.imageZoom || 1));
    drawW *= zoom;
    drawH *= zoom;

    const dx = x + (size - drawW) / 2 + config.imageOffsetX * 1.4;
    const dy = y + (size - drawH) / 2 + config.imageOffsetY * 1.4;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  } else {
    // Clean placeholder silhouette while loading
    ctx.fillStyle = "#334155";
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size * 0.38, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + size / 2, y + size * 0.88, 95, 70, 0, Math.PI, 0);
    ctx.fill();
  }
  ctx.restore();
}

function drawBottomInfoCard(
  ctx: CanvasRenderingContext2D,
  config: PosterConfig,
  cardTop: string,
  cardBottom: string
) {
  const x = 264;
  const y = 860;
  const w = 552;
  const h = 184;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.42)";
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;

  drawRoundedRect(ctx, x, y, w, h, 28);
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, cardTop);
  grad.addColorStop(1, cardBottom);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  // Top metallic glass highlight edge
  ctx.save();
  drawRoundedRect(ctx, x + 1, y + 1, w - 2, h - 2, 27);
  const strokeGrad = ctx.createLinearGradient(x, y, x, y + h);
  strokeGrad.addColorStop(0, "rgba(255,255,255,0.55)");
  strokeGrad.addColorStop(0.3, "rgba(255,255,255,0.12)");
  strokeGrad.addColorStop(1, "rgba(255,255,255,0.18)");
  ctx.strokeStyle = strokeGrad;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // Text lines
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 35px system-ui, -apple-system, sans-serif";
  ctx.fillText(config.studentName || "Student Name", 540, y + 46, w - 44);

  ctx.fillStyle = "#f1f5f9";
  ctx.font = "700 22px system-ui, -apple-system, sans-serif";
  ctx.fillText(config.designation || "Designation", 540, y + 88, w - 44);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 21px system-ui, -apple-system, sans-serif";
  ctx.fillText(config.organization || "Organization", 540, y + 120, w - 44);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 20px system-ui, -apple-system, sans-serif";
  ctx.fillText(config.location || "Dhaka, Bangladesh", 540, y + 150, w - 44);
  ctx.restore();
}

function drawBatchMedal(
  ctx: CanvasRenderingContext2D,
  batchNumber: string,
  batchLabel: string
) {
  const cx = 968;
  const cy = 944;

  // Ribbon tails below medal
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - 28, cy + 36);
  ctx.lineTo(cx - 32, cy + 105);
  ctx.lineTo(cx - 12, cy + 92);
  ctx.lineTo(cx, cy + 106);
  ctx.lineTo(cx + 12, cy + 92);
  ctx.lineTo(cx + 32, cy + 105);
  ctx.lineTo(cx + 28, cy + 36);
  ctx.closePath();

  const ribGrad = ctx.createLinearGradient(cx - 32, cy + 36, cx + 32, cy + 105);
  ribGrad.addColorStop(0, "#dc2626");
  ribGrad.addColorStop(0.5, "#f8fafc");
  ribGrad.addColorStop(1, "#6d28d9");
  ctx.fillStyle = ribGrad;
  ctx.fill();
  ctx.restore();

  // Outer gold medal circle
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;

  const outerGrad = ctx.createLinearGradient(cx - 56, cy - 56, cx + 56, cy + 56);
  outerGrad.addColorStop(0, "#fef08a");
  outerGrad.addColorStop(0.45, "#eab308");
  outerGrad.addColorStop(1, "#a16207");

  ctx.fillStyle = outerGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Inner embossed gold disc
  ctx.save();
  const innerGrad = ctx.createRadialGradient(
    cx - 14,
    cy - 18,
    6,
    cx,
    cy,
    48
  );
  innerGrad.addColorStop(0, "#fef9c3");
  innerGrad.addColorStop(0.65, "#facc15");
  innerGrad.addColorStop(1, "#ca8a04");

  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 44, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(161, 98, 7, 0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Batch text
  ctx.fillStyle = "#5c3403";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 42px system-ui, -apple-system, sans-serif";
  ctx.fillText(batchNumber || "12", cx, cy - 8, 74);

  ctx.font = "800 15px system-ui, -apple-system, sans-serif";
  ctx.fillText((batchLabel || "BATCH").toUpperCase(), cx, cy + 25, 74);
  ctx.restore();
}

export function renderPosterToCanvas(
  canvas: HTMLCanvasElement,
  config: PosterConfig,
  studentImg: HTMLImageElement | null,
  academyLogoImg: HTMLImageElement | null = null
) {
  const SIZE = 1080;
  if (canvas.width !== SIZE || canvas.height !== SIZE) {
    canvas.width = SIZE;
    canvas.height = SIZE;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const palette = THEME_PALETTES[config.theme];

  // 1. Background diagonal/vertical atmospheric gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, SIZE);
  bgGrad.addColorStop(0, palette.bgTop);
  bgGrad.addColorStop(0.4, palette.bgMid);
  bgGrad.addColorStop(0.78, palette.bgLow);
  bgGrad.addColorStop(1, palette.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Subtle center spotlight glow
  const centerGlow = ctx.createRadialGradient(540, 560, 40, 540, 560, 520);
  centerGlow.addColorStop(0, palette.glow);
  centerGlow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = centerGlow;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // 2. Smoky mist layer
  drawMistySmoke(ctx, SIZE);

  // 3. Celebratory silhouettes & flags
  if (config.showSilhouettes) {
    drawCrowdSilhouettes(ctx, palette.silhouette);
  }
  if (config.showFlags) {
    drawBangladeshFlags(ctx);
  }

  // 4. Top Left Pill + Cursor
  drawTopLeftPill(ctx, config.topBadge || "GOVT JOB", config.showCursor);

  // 5. Top Right Brand Badge
  drawTopRightBrand(
    ctx,
    config.brandTop || "Multilingual Shorthand",
    config.brandBottom || "Training Academy",
    palette.brandStart,
    palette.brandEnd,
    academyLogoImg,
    config.useAcademyLogo
  );

  // 6. Hero CONGRATS Headline + Ribbons + Trophy
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "italic 900 112px 'Arial Narrow', Impact, system-ui, sans-serif";

  const congratsGrad = ctx.createLinearGradient(250, 210, 740, 210);
  congratsGrad.addColorStop(0, palette.congratsStart);
  congratsGrad.addColorStop(0.55, palette.congratsMid);
  congratsGrad.addColorStop(1, palette.congratsEnd);

  ctx.shadowColor = "rgba(0,0,0,0.12)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = congratsGrad;
  ctx.fillText(
    (config.congratsText || "CONGRATS").toUpperCase(),
    config.showTrophy ? 485 : 540,
    218,
    560
  );
  ctx.restore();

  drawGoldenRibbon(ctx, 198, 224, 1);
  if (config.showTrophy) {
    drawTrophy(ctx, 782, 224);
    drawGoldenRibbon(ctx, 845, 266, -0.85);
  } else {
    drawGoldenRibbon(ctx, 875, 224, -1);
  }

  // 7. Subtitle
  ctx.save();
  ctx.fillStyle = "#1e293b";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 34px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    config.subtitle || "for successfully getting a job",
    540,
    324,
    880
  );
  ctx.restore();

  // 8. White Glossy Banner Pill
  drawWhiteBannerPill(
    ctx,
    config.bannerLine1 || "BANGLA & ENGLISH SHORTHAND",
    config.bannerLine2 || "ACADEMY STUDENT GOT HIRED"
  );

  // 9. Centered Student Photo Frame
  drawStudentPhotoFrame(
    ctx,
    studentImg,
    config,
    palette.borderStart,
    palette.borderEnd
  );

  // 10. Bottom Dark Glass Info Card
  drawBottomInfoCard(ctx, config, palette.cardTop, palette.cardBottom);

  // 11. Bottom-Right Batch Medal
  drawBatchMedal(ctx, config.batchNumber, config.batchLabel);
}
