// Nusantara Data — hand-rolled SVG charts. No library, no framework:
// every chart is a string of SVG built from the numbers in data.js.

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return v.toLocaleString('id-ID');
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1).replace('.', ',');
}

// Line chart with year labels and a dot on the latest value.
export function lineChart(values, years, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 220;
  const padL = 52;
  const padR = 14;
  const padT = 12;
  const padB = 28;
  const color = opts.color || '#0f766e';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.12;
  const hi = max + (max - min) * 0.12;
  const x = (i) => padL + ((w - padL - padR) * i) / (values.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (hi - v)) / (hi - lo);
  const ticks = niceTicks(lo, hi, 4);
  let out = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik garis">`;
  for (const t of ticks) {
    out += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/>`;
    out += `<text x="${padL - 6}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${esc(fmtTick(t))}</text>`;
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  out += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    const r = i === values.length - 1 ? 4.5 : 2.5;
    out += `<circle cx="${x(i)}" cy="${y(v)}" r="${r}" fill="${color}" stroke="#fff" stroke-width="1.5"/>`;
  });
  years.forEach((yr, i) => {
    if (i % 2 === 0 || i === years.length - 1) {
      out += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748b">${yr}</text>`;
    }
  });
  const last = values[values.length - 1];
  out += `<text x="${x(values.length - 1) - 4}" y="${y(last) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${esc(opts.latestLabel || '')}</text>`;
  return out + '</svg>';
}

// Small sparkline for KPI cards.
export function sparkline(values, opts = {}) {
  const w = opts.width || 120;
  const h = opts.height || 34;
  const color = opts.color || '#0f766e';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => (w * i) / (values.length - 1);
  const y = (v) => 3 + ((h - 6) * (max - v)) / span;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Tren mini"><polyline points="${points}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(values.length - 1)}" cy="${y(values[values.length - 1])}" r="3" fill="${color}"/></svg>`;
}

// Horizontal bar chart: [{label, value, color?}] — value shown at bar end.
export function barChart(rows, opts = {}) {
  const w = opts.width || 560;
  const rowH = opts.rowHeight || 30;
  const h = rows.length * rowH + 8;
  const labelW = opts.labelWidth || 170;
  const valueW = 150;
  const max = Math.max(...rows.map((r) => r.value));
  const color = opts.color || '#0f766e';
  let out = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik batang">`;
  rows.forEach((row, i) => {
    const y = 8 + i * rowH;
    const bw = Math.max(2, ((w - labelW - valueW) * row.value) / max);
    const fill = row.color || color;
    out += `<text x="0" y="${y + 15}" font-size="12" fill="#334155">${esc(row.label)}</text>`;
    out += `<rect x="${labelW}" y="${y + 4}" width="${bw.toFixed(1)}" height="16" rx="3" fill="${fill}"/>`;
    out += `<text x="${labelW + bw + 6}" y="${y + 17}" font-size="12" font-weight="600" fill="#0f172a">${esc(row.format ? row.format(row.value) : row.value)}</text>`;
  });
  return out + '</svg>';
}

// Donut chart with a centre label and a legend list beside it.
export function donutChart(rows, opts = {}) {
  const size = opts.size || 200;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const palette = ['#0f766e', '#b45309', '#1d4ed8', '#be185d', '#4d7c0f', '#7c3aed', '#0891b2', '#a16207'];
  let angle = -Math.PI / 2;
  let slices = '';
  rows.forEach((row, i) => {
    const frac = row.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    const fill = row.color || palette[i % palette.length];
    slices += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${fill}"/>`;
    angle = a1;
  });
  let legend = '';
  rows.forEach((row, i) => {
    const fill = row.color || palette[i % palette.length];
    legend += `<div class="legend-row"><span class="legend-dot" style="background:${fill}"></span><span class="legend-label">${esc(row.label)}</span><span class="legend-value">${row.value.toFixed(1).replace('.', ',')}%</span></div>`;
  });
  const svg = `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Diagram donat"><g>${slices}</g><text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${esc(opts.centre || '')}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#64748b">${esc(opts.centreSub || '')}</text></svg>`;
  return `<div class="donut-wrap">${svg}<div class="legend">${legend}</div></div>`;
}
