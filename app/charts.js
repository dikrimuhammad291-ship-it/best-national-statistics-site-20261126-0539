// Chart helpers for NusaData: plain canvas bar and line charts, no libraries.
// Every chart is drawn from the data arrays in data.js and scales to its
// container, so the same code works on desktop and on a phone.

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function drawAxes(ctx, width, height, pad, max, unit) {
  ctx.strokeStyle = "#dbe4e8";
  ctx.fillStyle = "#5a6b78";
  ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.lineWidth = 1;
  const gridLines = 4;
  for (let i = 0; i <= gridLines; i++) {
    const v = (max / gridLines) * i;
    const y = height - pad.bottom - ((height - pad.top - pad.bottom) * i) / gridLines;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(v.toLocaleString("id-ID") + (unit || ""), pad.left - 8, y + 4);
  }
}

// Vertical bar chart. points: [{label, value}], color: css color.
export function drawBarChart(canvas, points, options) {
  const opts = options || {};
  const height = opts.height || 260;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { top: 14, right: 10, bottom: 34, left: 52 };
  const max = niceMax(Math.max.apply(null, points.map((p) => p.value)) * 1.08);
  drawAxes(ctx, width, height, pad, max, opts.unit);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const slot = plotW / points.length;
  const barW = Math.min(46, slot * 0.62);
  ctx.textAlign = "center";
  points.forEach((p, i) => {
    const x = pad.left + slot * i + slot / 2;
    const h = (p.value / max) * plotH;
    const y = height - pad.bottom - h;
    ctx.fillStyle = opts.color || "#0e7c6b";
    ctx.beginPath();
    ctx.roundRect(x - barW / 2, y, barW, h, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = "#1c2733";
    ctx.font = "bold 12px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(p.value.toLocaleString("id-ID"), x, y - 6);
    ctx.fillStyle = "#5a6b78";
    ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(String(p.label), x, height - pad.bottom + 18);
  });
}

// Line chart with dots and a filled area under the line.
export function drawLineChart(canvas, points, options) {
  const opts = options || {};
  const height = opts.height || 260;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { top: 16, right: 14, bottom: 34, left: 52 };
  const values = points.map((p) => p.value);
  let min = Math.min.apply(null, values);
  let max = Math.max.apply(null, values);
  if (opts.floor !== undefined) min = Math.min(min, opts.floor);
  if (opts.ceil !== undefined) max = Math.max(max, opts.ceil);
  const span = max - min || 1;
  min -= span * 0.08;
  max += span * 0.08;
  const range = max - min;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const xAt = (i) => pad.left + (plotW * i) / (points.length - 1);
  const yAt = (v) => height - pad.bottom - ((v - min) / range) * plotH;

  // Gridlines with labels on the value axis.
  ctx.strokeStyle = "#dbe4e8";
  ctx.fillStyle = "#5a6b78";
  ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
  ctx.textAlign = "right";
  for (let i = 0; i <= 4; i++) {
    const v = min + (range * i) / 4;
    const y = yAt(v);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(v.toLocaleString("id-ID", { maximumFractionDigits: 1 }), pad.left - 8, y + 4);
  }

  // Area fill.
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(xAt(i), yAt(p.value)) : ctx.lineTo(xAt(i), yAt(p.value))));
  ctx.lineTo(xAt(points.length - 1), height - pad.bottom);
  ctx.lineTo(xAt(0), height - pad.bottom);
  ctx.closePath();
  ctx.fillStyle = "rgba(14, 124, 107, 0.12)";
  ctx.fill();

  // Line + dots + value labels.
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(xAt(i), yAt(p.value)) : ctx.lineTo(xAt(i), yAt(p.value))));
  ctx.strokeStyle = opts.color || "#0e7c6b";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.textAlign = "center";
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = opts.color || "#0e7c6b";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#1c2733";
    ctx.font = "bold 11px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(p.value.toLocaleString("id-ID"), xAt(i), yAt(p.value) - 10);
    ctx.fillStyle = "#5a6b78";
    ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(String(p.label), xAt(i), height - pad.bottom + 18);
  });
}

// Horizontal bar chart, used for sector shares and province comparisons.
export function drawHBarChart(canvas, points, options) {
  const opts = options || {};
  const rowH = opts.rowHeight || 34;
  const height = points.length * rowH + 30;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { top: 8, right: 56, bottom: 8, left: 170 };
  const max = niceMax(Math.max.apply(null, points.map((p) => p.value)) * 1.05);
  ctx.font = "13px 'Segoe UI', system-ui, sans-serif";
  points.forEach((p, i) => {
    const y = pad.top + i * rowH + 8;
    const w = ((width - pad.left - pad.right) * p.value) / max;
    ctx.fillStyle = "#1c2733";
    ctx.textAlign = "right";
    ctx.fillText(p.label, pad.left - 10, y + 11);
    ctx.fillStyle = p.color || "#0e7c6b";
    ctx.beginPath();
    ctx.roundRect(pad.left, y, Math.max(w, 2), 16, [0, 5, 5, 0]);
    ctx.fill();
    ctx.fillStyle = "#1c2733";
    ctx.textAlign = "left";
    ctx.font = "bold 13px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(p.value.toLocaleString("id-ID"), pad.left + w + 8, y + 12);
    ctx.font = "13px 'Segoe UI', system-ui, sans-serif";
  });
}

// Simple SVG donut for age structure; returns markup, no canvas needed.
export function donutSvg(groups) {
  const total = groups.reduce((s, g) => s + g.value, 0);
  const r = 70;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const segments = groups
    .map((g) => {
      const frac = g.value / total;
      const dash = frac * c;
      const s = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${g.color}" stroke-width="34" stroke-dasharray="${dash.toFixed(1)} ${c.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 100 100)"/>`;
      offset += dash;
      return s;
    })
    .join("");
  const legend = groups
    .map(
      (g) =>
        `<div><i style="background:${g.color}"></i>${g.label} — <strong>${g.value.toLocaleString("id-ID")}%</strong></div>`
    )
    .join("");
  return `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
    <svg width="200" height="200" viewBox="0 0 200 200" role="img" aria-label="Donat struktur umur penduduk">
      ${segments}
      <text x="100" y="96" text-anchor="middle" font-size="22" font-weight="800" fill="#0c2b3d">281,6 jt</text>
      <text x="100" y="116" text-anchor="middle" font-size="12" fill="#5a6b78">penduduk 2024</text>
    </svg>
    <div class="legend" style="flex-direction:column;gap:8px;display:flex">${legend}</div>
  </div>`;
}
