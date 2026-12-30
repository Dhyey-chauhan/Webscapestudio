// Draws placeholder concept screens, service pictures and portraits.
// Replace the files in public/ with real exports; keep the same names and ratios.
// Run: node scripts/placeholders.mjs
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = new URL('../public/', import.meta.url);
const FONT = 'Arial, Helvetica, sans-serif';

/* ---------- primitives ---------- */
const rect = (x, y, w, h, fill, r = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const circle = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
const text = (x, y, s, size, fill, weight = 700, anchor = 'start', ls = 0) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}">${s}</text>`;
const bars = (x, y, widths, h, gap, fill, r = h / 2) =>
  widths.map((w, i) => rect(x, y + i * (h + gap), w, h, fill, r)).join('');
const view = (x, y, w, h, vw, vh, body) =>
  `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
const doc = (w, h, bg, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${rect(0, 0, w, h, bg)}${body}</svg>`;

function line(points, stroke, width = 4, fill = 'none') {
  return `<polyline points="${points.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
}
function area(points, baseY, fill, opacity = 0.2) {
  const p = points.map((q) => q.join(',')).join(' ');
  const first = points[0], last = points[points.length - 1];
  return `<polygon points="${first[0]},${baseY} ${p} ${last[0]},${baseY}" fill="${fill}" opacity="${opacity}"/>`;
}
function series(x, y, w, h, values) {
  const max = Math.max(...values), min = Math.min(...values);
  return values.map((v, i) => [
    +(x + (i / (values.length - 1)) * w).toFixed(1),
    +(y + h - ((v - min) / (max - min || 1)) * h).toFixed(1),
  ]);
}
function donut(cx, cy, r, sw, parts, track) {
  const c = 2 * Math.PI * r;
  let offset = 0;
  const arcs = parts.map(([frac, color]) => {
    const s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-dasharray="${(frac * c).toFixed(1)} ${c.toFixed(1)}" stroke-dashoffset="${(-offset * c).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += frac;
    return s;
  });
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${track}" stroke-width="${sw}"/>${arcs.join('')}`;
}

/** Phone frame with a 390x844 screen. */
function phone(x, y, w, screenBg, inner, tilt = 0) {
  const h = w * 2.06, pad = w * 0.035, r = w * 0.14;
  return `<g transform="rotate(${tilt} ${x + w / 2} ${y + h / 2})">
    ${rect(x + 6, y + 18, w, h, 'rgba(0,0,0,.18)', r)}
    ${rect(x, y, w, h, '#0d0e12', r)}
    ${rect(x + pad, y + pad, w - pad * 2, h - pad * 2, screenBg, r - pad)}
    ${view(x + pad, y + pad, w - pad * 2, h - pad * 2, 390, 844, inner)}
    ${rect(x + w / 2 - w * 0.14, y + pad + 10, w * 0.28, w * 0.07, '#0d0e12', w * 0.035)}
  </g>`;
}

/** Browser frame with a 1440-wide page. */
function browser(x, y, w, h, pageH, inner, dark = false) {
  const bar = 38;
  return `${rect(x, y, w, h, dark ? '#1a1b20' : '#ffffff', 18, 'stroke="rgba(0,0,0,.08)"')}
    ${circle(x + 24, y + 19, 6, '#ff6159')}${circle(x + 44, y + 19, 6, '#ffbd2e')}${circle(x + 64, y + 19, 6, '#28c941')}
    ${rect(x + w / 2 - 160, y + 9, 320, 20, dark ? '#2a2c33' : '#f0f0f2', 10)}
    ${view(x, y + bar, w, h - bar, 1440, pageH, inner)}`;
}

/* ---------- concept 01: website ("Fernway", fictional) ---------- */
const W = { cream: '#f6f1ea', ink: '#1d1a16', orange: '#f26b3a', teal: '#1f6f6b', sand: '#e9dccb', muted: '#8a8178' };

const fernNav = (dark = false) => {
  const c = dark ? '#f6f1ea' : W.ink;
  return `${circle(84, 58, 16, W.orange)}${text(112, 66, 'Fernway', 24, c)}
    ${bars(560, 52, [70], 12, 0, dark ? '#5a554f' : '#cfc5b8')}${bars(660, 52, [80], 12, 0, dark ? '#5a554f' : '#cfc5b8')}
    ${bars(770, 52, [64], 12, 0, dark ? '#5a554f' : '#cfc5b8')}${rect(1220, 36, 150, 44, W.orange, 22)}${text(1295, 64, 'Get started', 16, '#fff', 700, 'middle')}`;
};
const fernHero = () => `${rect(0, 0, 1440, 900, W.cream)}${fernNav()}
  ${text(84, 250, 'Grow with', 104, W.ink, 800, 'start', -4)}${text(84, 360, 'clarity.', 104, W.orange, 800, 'start', -4)}
  ${bars(88, 410, [470, 420, 300], 14, 14, '#cbbfb0')}
  ${rect(88, 520, 190, 58, W.ink, 29)}${text(183, 556, 'Book a call', 18, '#fff', 700, 'middle')}
  ${rect(294, 520, 170, 58, 'none', 29, `stroke="${W.ink}" stroke-width="2"`)}${text(379, 556, 'Our work', 18, W.ink, 700, 'middle')}
  ${rect(760, 130, 600, 640, W.sand, 32)}${circle(1060, 360, 150, W.orange)}${rect(840, 520, 440, 190, W.teal, 24)}
  ${bars(880, 560, [240, 320, 180], 16, 18, 'rgba(255,255,255,.55)')}
  ${text(88, 720, '120+', 46, W.ink, 800)}${text(88, 750, 'happy clients', 16, W.muted, 400)}
  ${text(300, 720, '4.9', 46, W.ink, 800)}${text(300, 750, 'average rating', 16, W.muted, 400)}`;
const fernServices = () => `${rect(0, 0, 1440, 900, '#fffaf3')}${fernNav()}
  ${text(84, 210, 'What we do', 64, W.ink, 800, 'start', -2)}${bars(88, 246, [520, 380], 14, 14, '#d8cdbf')}
  ${[0, 1, 2].map((i) => {
    const x = 84 + i * 432, colors = [W.orange, W.teal, W.ink];
    return `${rect(x, 340, 408, 470, i === 1 ? W.teal : '#f1e8dc', 28)}${rect(x + 32, 372, 64, 64, i === 1 ? '#fff' : colors[i], 18)}
      ${text(x + 32, 520, ['Branding', 'Websites', 'Growth'][i], 38, i === 1 ? '#fff' : W.ink, 800)}
      ${bars(x + 32, 556, [320, 280, 300, 200], 12, 14, i === 1 ? 'rgba(255,255,255,.45)' : '#d5c9ba')}
      ${rect(x + 32, 720, 140, 48, i === 1 ? '#fff' : W.ink, 24)}`;
  }).join('')}`;
const fernMobile = () => `${rect(0, 0, 390, 844, W.cream)}${circle(40, 70, 12, W.orange)}${text(60, 77, 'Fernway', 18, W.ink)}
  ${rect(330, 58, 30, 4, W.ink, 2)}${rect(330, 68, 30, 4, W.ink, 2)}
  ${text(28, 190, 'Grow with', 46, W.ink, 800, 'start', -2)}${text(28, 240, 'clarity.', 46, W.orange, 800, 'start', -2)}
  ${bars(28, 272, [300, 250], 10, 10, '#cbbfb0')}${rect(28, 330, 160, 48, W.ink, 24)}
  ${rect(28, 410, 334, 300, W.sand, 24)}${circle(195, 520, 80, W.orange)}${rect(64, 610, 262, 70, W.teal, 16)}
  ${rect(28, 740, 160, 70, '#fff', 16)}${rect(202, 740, 160, 70, '#fff', 16)}`;
const fernMobile2 = () => `${rect(0, 0, 390, 844, '#1d1a16')}${text(28, 120, 'Our work', 40, '#f6f1ea', 800, 'start', -1)}
  ${[0, 1, 2].map((i) => `${rect(28, 160 + i * 220, 334, 196, [W.orange, W.teal, '#c9b79f'][i], 22)}
    ${bars(52, 300 + i * 220, [180, 120], 10, 10, 'rgba(255,255,255,.7)')}`).join('')}`;
const fernPricing = () => `${rect(0, 0, 1000, 1250, W.ink)}
  ${text(70, 170, 'Simple', 84, '#f6f1ea', 800, 'start', -3)}${text(70, 260, 'pricing.', 84, W.orange, 800, 'start', -3)}
  ${bars(74, 300, [520, 400], 14, 14, '#4a453f')}
  ${[0, 1].map((i) => `${rect(70 + i * 440, 420, 420, 700, i ? W.orange : '#2a2621', 30)}
    ${text(110 + i * 440, 500, i ? 'Growth' : 'Starter', 34, '#fff', 800)}
    ${text(110 + i * 440, 600, i ? '$2,400' : '$900', 66, '#fff', 800, 'start', -2)}
    ${bars(110 + i * 440, 660, [300, 260, 320, 240, 280], 12, 22, i ? 'rgba(255,255,255,.55)' : '#4a453f')}
    ${rect(110 + i * 440, 1010, 340, 62, i ? W.ink : '#f6f1ea', 31)}`).join('')}`;

/* ---------- concept 02: dashboard ("Tallyboard", fictional) ---------- */
const D = { bg: '#0f1115', side: '#151821', card: '#1a1e28', line: '#262b38', blue: '#5b8cff', green: '#3ddc97', amber: '#ffb547', text: '#e8ebf2', muted: '#7d8597' };
const revenue = [32, 38, 35, 44, 41, 52, 49, 58, 55, 63, 61, 72];

const dashDark = () => {
  const pts = series(300, 360, 760, 260, revenue);
  return `${rect(0, 0, 1440, 900, D.bg)}${rect(0, 0, 240, 900, D.side)}
  ${rect(32, 36, 36, 36, D.blue, 10)}${text(80, 62, 'Tallyboard', 20, D.text)}
  ${[0, 1, 2, 3, 4, 5].map((i) => `${rect(32, 130 + i * 52, 22, 22, i ? '#2c3240' : D.blue, 6)}${rect(68, 136 + i * 52, [90, 110, 70, 100, 80, 96][i], 10, i ? '#2c3240' : '#cdd6ff', 5)}`).join('')}
  ${text(300, 84, 'Overview', 34, D.text, 800)}${rect(1180, 52, 200, 44, D.card, 22)}${circle(1350, 74, 16, D.amber)}
  ${['Revenue', 'Orders', 'Customers', 'Churn'].map((t, i) => `${rect(300 + i * 272, 124, 252, 140, D.card, 18)}
    ${text(324 + i * 272, 164, t, 15, D.muted, 400)}${text(324 + i * 272, 214, ['$48.2k', '1,284', '9,312', '2.1%'][i], 38, D.text, 800)}
    ${rect(324 + i * 272, 232, 66, 22, i === 3 ? 'rgba(255,92,92,.15)' : 'rgba(61,220,151,.15)', 11)}
    ${text(357 + i * 272, 248, ['+12%', '+8%', '+4%', '-0.3%'][i], 13, i === 3 ? '#ff6b6b' : D.green, 700, 'middle')}`).join('')}
  ${rect(300, 296, 800, 360, D.card, 18)}${text(324, 336, 'Revenue, last 12 months', 16, D.text, 700)}
  ${[0, 1, 2, 3].map((i) => rect(324, 380 + i * 70, 750, 1, D.line)).join('')}
  ${area(pts, 640, D.blue, 0.18)}${line(pts, D.blue, 4)}
  ${rect(1124, 296, 256, 360, D.card, 18)}${text(1148, 336, 'Channels', 16, D.text, 700)}
  ${donut(1252, 470, 78, 26, [[0.46, D.blue], [0.28, D.green], [0.16, D.amber]], D.line)}
  ${rect(300, 684, 1080, 190, D.card, 18)}
  ${[0, 1, 2].map((i) => `${circle(340, 736 + i * 48, 14, ['#3a4560', '#3c5a4c', '#5b4a33'][i])}
    ${rect(370, 730 + i * 48, 200, 12, '#2c3240', 6)}${rect(760, 730 + i * 48, 120, 12, '#2c3240', 6)}
    ${rect(1190, 726 + i * 48, 90, 22, ['rgba(61,220,151,.15)', 'rgba(91,140,255,.15)', 'rgba(255,181,71,.15)'][i], 11)}`).join('')}`;
};
const dashLight = () => {
  const b = [44, 62, 38, 71, 55, 80, 66];
  return `${rect(0, 0, 1000, 1250, '#f4f6fb')}
  ${text(60, 110, 'Sales analytics', 44, '#141824', 800, 'start', -1)}${bars(62, 140, [380], 12, 0, '#d5dae6')}
  ${rect(60, 200, 880, 420, '#fff', 26)}${text(96, 252, 'Weekly volume', 20, '#141824', 700)}
  ${b.map((v, i) => rect(110 + i * 112, 580 - v * 3.6, 60, v * 3.6, i === 5 ? D.blue : '#dfe5f3', 12)).join('')}
  ${rect(60, 650, 430, 540, '#fff', 26)}${text(96, 702, 'Segments', 20, '#141824', 700)}
  ${donut(275, 900, 120, 40, [[0.5, D.blue], [0.3, '#8fb0ff'], [0.12, D.amber]], '#eef1f7')}
  ${text(275, 914, '68%', 40, '#141824', 800, 'middle')}
  ${rect(510, 650, 430, 540, '#141824', 26)}${text(546, 702, 'Goal', 20, '#fff', 700)}
  ${text(546, 820, '$1.2M', 64, '#fff', 800, 'start', -2)}${rect(546, 870, 358, 16, '#2c3240', 8)}${rect(546, 870, 250, 16, D.green, 8)}
  ${bars(546, 940, [300, 240, 280, 200], 12, 22, '#2c3240')}`;
};
const dashMobile = () => {
  const pts = series(28, 300, 334, 150, revenue);
  return `${rect(0, 0, 390, 844, D.bg)}${text(28, 110, 'Good morning', 15, D.muted, 400)}${text(28, 148, 'Overview', 32, D.text, 800)}
  ${rect(28, 180, 160, 96, D.card, 16)}${text(44, 214, 'Revenue', 12, D.muted, 400)}${text(44, 252, '$48.2k', 26, D.text, 800)}
  ${rect(202, 180, 160, 96, D.blue, 16)}${text(218, 214, 'Orders', 12, '#dfe7ff', 400)}${text(218, 252, '1,284', 26, '#fff', 800)}
  ${rect(16, 290, 358, 190, D.card, 16)}${area(pts, 460, D.blue, 0.2)}${line(pts, D.blue, 3)}
  ${[0, 1, 2, 3].map((i) => `${rect(16, 500 + i * 76, 358, 64, D.card, 14)}${circle(48, 532 + i * 76, 14, ['#3a4560', '#3c5a4c', '#5b4a33', '#4b3a5c'][i])}
    ${rect(74, 526 + i * 76, 140, 10, '#2c3240', 5)}${rect(296, 526 + i * 76, 56, 10, '#2c3240', 5)}`).join('')}`;
};
const dashMobile2 = () => `${rect(0, 0, 390, 844, '#f4f6fb')}${text(28, 120, 'Goals', 34, '#141824', 800)}
  ${donut(195, 330, 110, 34, [[0.72, D.blue]], '#e3e8f3')}${text(195, 344, '72%', 44, '#141824', 800, 'middle')}
  ${[0, 1, 2].map((i) => `${rect(28, 500 + i * 100, 334, 84, '#fff', 18)}${rect(52, 530 + i * 100, 150, 10, '#d5dae6', 5)}
    ${rect(52, 552 + i * 100, 286, 8, '#eef1f7', 4)}${rect(52, 552 + i * 100, [200, 140, 240][i], 8, [D.blue, D.green, D.amber][i], 4)}`).join('')}`;
const dashBoard = () => `${rect(0, 0, 1440, 900, '#f7f8fc')}
  ${text(70, 96, 'Workflows', 40, '#141824', 800, 'start', -1)}${rect(1170, 60, 200, 48, D.blue, 24)}${text(1270, 91, 'New task', 17, '#fff', 700, 'middle')}
  ${['To do', 'In progress', 'Review', 'Done'].map((t, c) => `${rect(70 + c * 330, 150, 310, 700, '#eef1f7', 22)}
    ${text(96 + c * 330, 192, t, 18, '#141824', 700)}${rect(250 + c * 330, 176, 34, 24, '#fff', 12)}
    ${[0, 1, 2].slice(0, 3 - (c % 2)).map((k) => `${rect(86 + c * 330, 220 + k * 170, 278, 150, '#fff', 16)}
      ${rect(106 + c * 330, 244 + k * 170, 70, 20, ['#e4ecff', '#dff7ec', '#fff1dc'][(c + k) % 3], 10)}
      ${bars(106 + c * 330, 282 + k * 170, [220, 160], 10, 12, '#dfe3ee')}
      ${circle(126 + c * 330, 340 + k * 170, 14, ['#c4d4ff', '#bfeed8', '#ffd9a6'][(c + k) % 3])}`).join('')}`).join('')}`;

/* ---------- concept 03: digital experience ("Wayfare", fictional) ---------- */
const E = { violet: '#6a4cff', lime: '#d7f36b', night: '#121019', soft: '#f3f0ff', pink: '#ff8fb1', ink: '#16131f' };
const wayOnboard = (step) => `${rect(0, 0, 390, 844, step ? E.violet : E.soft)}
  ${circle(195, 300, 130, step ? 'rgba(255,255,255,.14)' : '#e3dcff')}${circle(195, 300, 80, step ? E.lime : E.violet)}
  ${rect(150, 470, 90, 8, step ? 'rgba(255,255,255,.4)' : '#cfc6ff', 4)}
  ${text(195, 560, step ? 'Plan together' : 'Find your way', 32, step ? '#fff' : E.ink, 800, 'middle', -1)}
  ${bars(75, 590, [240, 200], 10, 12, step ? 'rgba(255,255,255,.45)' : '#cfc6ff').replace(/x="75"/g, 'x="75"')}
  ${rect(28, 730, 334, 60, step ? E.lime : E.ink, 30)}${text(195, 767, 'Continue', 18, step ? E.ink : '#fff', 700, 'middle')}`;
const wayLanding = () => `${rect(0, 0, 1440, 900, E.soft)}
  ${circle(84, 60, 16, E.violet)}${text(112, 68, 'Wayfare', 24, E.ink)}${rect(1220, 38, 150, 44, E.ink, 22)}
  ${text(84, 260, 'Every trip,', 96, E.ink, 800, 'start', -4)}${text(84, 360, 'one place.', 96, E.violet, 800, 'start', -4)}
  ${bars(88, 410, [460, 360], 14, 14, '#cfc6ff')}${rect(88, 490, 200, 60, E.violet, 30)}
  ${rect(780, 90, 560, 720, E.violet, 40)}${circle(1180, 220, 90, E.lime)}${circle(900, 700, 60, E.pink)}
  ${phone(930, 170, 260, '#fff', wayTrip())}`;
const wayTrip = () => `${rect(0, 0, 390, 844, '#fff')}${rect(0, 0, 390, 300, E.violet)}${circle(320, 80, 40, E.lime)}
  ${text(28, 200, 'Lisbon', 40, '#fff', 800)}${text(28, 240, '12 – 18 May', 16, '#e2dcff', 400)}
  ${[0, 1, 2, 3].map((i) => `${rect(20, 330 + i * 120, 350, 100, E.soft, 18)}${rect(40, 350 + i * 120, 60, 60, [E.lime, E.pink, '#bfb3ff', E.lime][i], 14)}
    ${rect(116, 360 + i * 120, 160, 12, '#cfc6ff', 6)}${rect(116, 384 + i * 120, 110, 10, '#e3dcff', 5)}`).join('')}`;
const wayDark = () => `${rect(0, 0, 1000, 1250, E.night)}
  ${text(70, 150, 'Your bookings', 64, '#fff', 800, 'start', -2)}${bars(74, 190, [420], 12, 0, '#2b2738')}
  ${[0, 1, 2].map((i) => `${rect(70, 260 + i * 310, 860, 280, ['#1d1929', E.violet, '#1d1929'][i], 30)}
    ${rect(110, 300 + i * 310, 200, 200, [E.pink, E.lime, '#7ce0ff'][i], 22)}
    ${text(350, 360 + i * 310, ['Porto', 'Lisbon', 'Madeira'][i], 44, '#fff', 800)}
    ${bars(350, 390 + i * 310, [320, 240], 12, 14, i === 1 ? 'rgba(255,255,255,.5)' : '#3a3550')}
    ${rect(350, 460 + i * 310, 150, 40, i === 1 ? E.lime : '#2b2738', 20)}`).join('')}`;
const waySystem = () => `${rect(0, 0, 1000, 1250, '#fbfaff')}
  ${text(70, 130, 'Components', 56, E.ink, 800, 'start', -2)}
  ${[E.violet, E.lime, E.pink, E.ink, '#bfb3ff'].map((c, i) => rect(70 + i * 176, 190, 156, 156, c, 24)).join('')}
  ${rect(70, 400, 260, 64, E.violet, 32)}${rect(350, 400, 260, 64, 'none', 32, `stroke="${E.ink}" stroke-width="3"`)}${rect(630, 400, 300, 64, E.lime, 32)}
  ${rect(70, 510, 860, 80, '#fff', 20, 'stroke="#e3dcff" stroke-width="2"')}${rect(100, 544, 260, 12, '#cfc6ff', 6)}
  ${rect(70, 630, 420, 560, '#fff', 28, 'stroke="#e3dcff" stroke-width="2"')}${rect(100, 660, 360, 220, E.soft, 18)}
  ${circle(280, 770, 60, E.violet)}${bars(100, 910, [300, 240, 200], 12, 16, '#e3dcff')}${rect(100, 1100, 160, 48, E.ink, 24)}
  ${rect(510, 630, 420, 560, E.violet, 28)}${text(546, 720, 'Aa', 120, '#fff', 800)}${bars(546, 800, [300, 220, 260, 180], 14, 20, 'rgba(255,255,255,.4)')}`;

/* ---------- compositions ---------- */
const TALL = [1000, 1250], WIDE = [1000, 625], CARD = [1800, 1170], DELIV = [1200, 1410], PORTRAIT = [1100, 1467];

const screens = {
  'modern-business-website': [
    ['screen-01', TALL, () => doc(...TALL, W.sand, `${circle(900, 120, 200, 'rgba(242,107,58,.25)')}
      ${browser(70, 110, 860, 560, 890, fernHero())}
      ${rect(70, 720, 860, 460, W.cream, 26)}${text(110, 810, 'Built for', 56, W.ink, 800, 'start', -2)}${text(110, 870, 'small teams.', 56, W.orange, 800, 'start', -2)}
      ${[0, 1, 2].map((i) => `${rect(110 + i * 270, 930, 240, 200, i === 1 ? W.teal : '#fff', 20)}${rect(134 + i * 270, 956, 44, 44, i === 1 ? '#fff' : W.orange, 12)}${bars(134 + i * 270, 1040, [170, 130], 10, 12, i === 1 ? 'rgba(255,255,255,.5)' : '#e2d7c9')}`).join('')}`)],
    ['screen-02', WIDE, () => doc(...WIDE, '#fffaf3', view(0, 0, 1000, 625, 1440, 900, fernServices()))],
    ['screen-03', TALL, () => doc(...TALL, W.orange, `${circle(860, 160, 220, 'rgba(255,255,255,.12)')}${phone(150, 220, 340, W.cream, fernMobile(), -6)}${phone(530, 150, 340, '#1d1a16', fernMobile2(), 5)}`)],
    ['screen-04', TALL, () => doc(...TALL, W.ink, fernPricing())],
  ],
  'business-analytics-dashboard': [
    ['screen-01', WIDE, () => doc(...WIDE, D.bg, view(0, 0, 1000, 625, 1440, 900, dashDark()))],
    ['screen-02', TALL, () => doc(...TALL, '#f4f6fb', dashLight())],
    ['screen-03', TALL, () => doc(...TALL, '#5b8cff', `${circle(140, 1100, 260, 'rgba(255,255,255,.12)')}${phone(140, 180, 340, D.bg, dashMobile(), -5)}${phone(520, 240, 340, '#f4f6fb', dashMobile2(), 6)}`)],
    ['screen-04', WIDE, () => doc(...WIDE, '#f7f8fc', view(0, 0, 1000, 625, 1440, 900, dashBoard()))],
  ],
  'custom-digital-experience': [
    ['screen-01', TALL, () => doc(...TALL, E.lime, `${phone(130, 200, 340, E.soft, wayOnboard(0), -5)}${phone(530, 160, 340, E.violet, wayOnboard(1), 5)}`)],
    ['screen-02', WIDE, () => doc(...WIDE, E.soft, view(0, 0, 1000, 625, 1440, 900, wayLanding()))],
    ['screen-03', TALL, () => doc(...TALL, E.night, wayDark())],
    ['screen-04', TALL, () => doc(...TALL, '#fbfaff', waySystem())],
  ],
};

const cards = {
  'modern-business-website': () => doc(...CARD, '#efe4d6', `${circle(1600, 160, 300, 'rgba(242,107,58,.18)')}${browser(150, 120, 1500, 940, 940, fernHero())}`),
  'business-analytics-dashboard': () => doc(...CARD, '#1a2033', `${circle(220, 1050, 340, 'rgba(91,140,255,.18)')}${browser(150, 120, 1500, 940, 940, dashDark(), true)}`),
  'custom-digital-experience': () => doc(...CARD, E.violet, `${circle(1580, 980, 360, 'rgba(215,243,107,.25)')}
    ${browser(120, 160, 1140, 780, 900, wayLanding())}${phone(1290, 170, 380, '#fff', wayTrip(), 4)}`),
};

/* What you get: 4:4.7 pictures */
const deliverables = {
  'strategy': () => doc(...DELIV, '#e9e4ff', `${text(90, 150, 'Sitemap', 64, E.ink, 800, 'start', -2)}
    ${rect(480, 250, 240, 90, E.violet, 20)}
    ${[0, 1, 2].map((i) => `${rect(600, 340, 3, 80, '#9d8cff')}${rect(150 + i * 330, 420, 3 + (i === 1 ? 0 : 0), 0, '#000')}
      ${rect(130 + i * 330, 460, 280, 80, '#fff', 18)}${rect(160 + i * 330, 492, 180, 14, '#cfc6ff', 7)}
      ${[0, 1, 2].map((k) => `${rect(160 + i * 330, 590 + k * 120, 220, 90, '#f6f4ff', 16, 'stroke="#d8d0ff" stroke-width="2"')}${rect(184 + i * 330, 628 + k * 120, 140, 12, '#d8d0ff', 6)}`).join('')}`).join('')}
    ${rect(270, 420, 663, 3, '#9d8cff')}${rect(270, 420, 3, 40, '#9d8cff')}${rect(600, 420, 3, 40, '#9d8cff')}${rect(930, 420, 3, 40, '#9d8cff')}
    ${rect(90, 1000, 1020, 300, E.violet, 28)}${bars(140, 1060, [520, 420, 600], 16, 24, 'rgba(255,255,255,.45)')}`),
  'design': () => doc(...DELIV, '#f3efe8', `${rect(90, 110, 480, 1190, '#fff', 28, 'stroke="#ddd5c8" stroke-width="2"')}
    ${bars(130, 160, [300], 18, 0, '#e2dbd0')}${rect(130, 220, 400, 300, '#ece6dc', 18)}${bars(130, 560, [380, 300, 340], 16, 18, '#e2dbd0')}
    ${rect(130, 700, 400, 220, '#ece6dc', 18)}${rect(130, 960, 180, 56, '#d8cfc2', 28)}
    ${rect(630, 110, 480, 1190, W.orange, 28)}${text(670, 200, 'Fernway', 34, '#fff', 800)}${rect(670, 240, 400, 300, W.cream, 18)}
    ${circle(870, 390, 90, W.teal)}${text(670, 620, 'Grow with', 54, '#fff', 800, 'start', -2)}${text(670, 680, 'clarity.', 54, W.ink, 800, 'start', -2)}
    ${rect(670, 740, 400, 220, '#fff', 18)}${rect(670, 1000, 200, 60, W.ink, 30)}`),
  'development': () => doc(...DELIV, '#101218', `${rect(80, 120, 1040, 1180, '#171a22', 28)}
    ${circle(124, 164, 9, '#ff6159')}${circle(152, 164, 9, '#ffbd2e')}${circle(180, 164, 9, '#28c941')}
    ${Array.from({ length: 24 }, (_, i) => {
      const indent = [0, 1, 2, 2, 1, 0, 0, 1, 2, 3, 3, 2, 1, 0, 0, 1, 1, 2, 2, 1, 0, 0, 1, 0][i];
      const w = [260, 380, 300, 440, 200, 120, 320, 260, 420, 300, 360, 220, 160, 100, 280, 340, 400, 260, 300, 180, 120, 240, 300, 140][i];
      const color = ['#c792ea', '#82aaff', '#c3e88d', '#f78c6c', '#89ddff'][i % 5];
      return `${text(120, 250 + i * 42, String(i + 1).padStart(2, '0'), 18, '#4a5060', 400)}${rect(180 + indent * 40, 236 + i * 42, w, 14, color, 7, 'opacity=".85"')}`;
    }).join('')}`),
  'quality': () => doc(...DELIV, '#eef2fb', `${text(90, 150, 'Checks', 64, '#141824', 800, 'start', -2)}
    ${[['98', D.green], ['100', D.green], ['96', D.green], ['100', D.green]].map(([v, c], i) => `${rect(90 + (i % 2) * 520, 220 + Math.floor(i / 2) * 420, 500, 390, '#fff', 28)}
      ${donut(340 + (i % 2) * 520, 390 + Math.floor(i / 2) * 420, 110, 22, [[+v / 100, c]], '#e7ebf3')}
      ${text(340 + (i % 2) * 520, 410 + Math.floor(i / 2) * 420, v, 56, '#141824', 800, 'middle')}`).join('')}
    ${rect(90, 1080, 1020, 230, '#141824', 28)}${[0, 1, 2].map((i) => `${rect(140 + i * 330, 1130, i === 0 ? 120 : i === 1 ? 200 : 280, 130, '#2c3240', 14)}`).join('')}`),
  'launch': () => doc(...DELIV, '#d7f36b', `${text(90, 150, 'Launch', 64, E.ink, 800, 'start', -2)}
    ${['Domain connected', 'SSL active', 'Analytics live', 'Backups on', 'Handover done'].map((t, i) => `${rect(90, 230 + i * 150, 1020, 120, '#fff', 24)}
      ${circle(160, 290 + i * 150, 28, E.ink)}<polyline points="${146},${290 + i * 150} ${156},${300 + i * 150} ${176},${280 + i * 150}" fill="none" stroke="${E.lime}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      ${text(220, 302 + i * 150, t, 34, E.ink, 700)}`).join('')}
    ${rect(90, 1020, 1020, 290, E.ink, 28)}${text(140, 1130, 'Live', 72, E.lime, 800)}${bars(140, 1180, [420, 320], 16, 20, '#3a3550')}`),
};

/* Team: neutral placeholder portraits (shown in greyscale) */
const portrait = (bg, shirt) => doc(...PORTRAIT, bg, `
  ${circle(550, 1700, 560, shirt)}${rect(470, 760, 160, 220, '#c9b8a6', 60)}
  <ellipse cx="550" cy="600" rx="200" ry="240" fill="#d8c6b3"/>
  <path d="M350 560 Q360 330 550 330 Q740 330 750 560 Q700 420 550 430 Q400 420 350 560Z" fill="#3a2f28"/>
  ${text(550, 1380, 'Photo to come', 34, 'rgba(255,255,255,.75)', 700, 'middle', 2)}`);
const team = {
  piya: () => portrait('#b9b2a8', '#4a4f5c'),
  dhyey: () => portrait('#a9b0b8', '#2f3440'),
};

/* ---------- write ---------- */
async function write(path, svg, width) {
  const url = new URL(path, OUT);
  await mkdir(new URL('.', url), { recursive: true });
  await sharp(Buffer.from(svg), { density: 96 }).resize({ width }).avif({ quality: 62, effort: 4 }).toFile(fileURLToPath(url));
  console.log('wrote', path);
}

for (const [slug, list] of Object.entries(screens)) {
  for (const [name, [w], draw] of list) await write(`concepts/${slug}/${name}.avif`, draw(), w);
  await write(`concepts/${slug}/card.avif`, cards[slug](), CARD[0]);
}
for (const [name, draw] of Object.entries(deliverables)) await write(`deliverables/${name}.avif`, draw(), DELIV[0]);
for (const [name, draw] of Object.entries(team)) await write(`team/${name}.avif`, draw(), PORTRAIT[0]);
