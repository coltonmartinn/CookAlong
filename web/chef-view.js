const stage = document.querySelector('.camera-stage');
const rgb = document.querySelector('#rgbFrame');
const heat = document.querySelector('#heatFrame');
const empty = document.querySelector('#cameraEmpty');
const frameStatus = document.querySelector('#frameStatus');
const thermalReading = document.querySelector('#thermalReading');
const connectionStatus = document.querySelector('#connectionStatus');
const description = document.querySelector('#viewDescription');
const dialog = document.querySelector('#connectDialog');
const phoneUrl = document.querySelector('#phoneUrl');
const connectHint = document.querySelector('#connectHint');
const copyButton = document.querySelector('#copyPhoneUrl');
const qrPanel = document.querySelector('#qrPanel');
const qrImage = document.querySelector('#phoneQr');
const colors = [[36,18,95],[23,91,194],[0,185,160],[240,230,76],[240,45,45],[255,255,255]];
let mode = 'rgb';
let calibration = null;
let currentRgbUrl = null;
let rgbBusy = false;
let thermalBusy = false;

function colorFor(temp) {
  const lowC = (100 - 32) * 5 / 9;
  const highC = (450 - 32) * 5 / 9;
  const index = Math.max(0, Math.min(1, (temp - lowC) / (highC - lowC))) * (colors.length - 1);
  const lower = Math.floor(index);
  const upper = Math.min(colors.length - 1, lower + 1);
  return colors[lower].map((channel, i) => Math.round(channel + (colors[upper][i] - channel) * (index - lower)));
}

function project(matrix, x, y) {
  const scale = matrix[2][0] * x + matrix[2][1] * y + matrix[2][2];
  return [(matrix[0][0] * x + matrix[0][1] * y + matrix[0][2]) / scale,
    (matrix[1][0] * x + matrix[1][1] * y + matrix[1][2]) / scale];
}

function calibratedPoint(x, y) {
  const point = project(calibration.homography, x, y);
  if (calibration.warp !== 'residual-idw' || !calibration.points || calibration.points.length < 5) return point;
  const controls = calibration.points.map(item => {
    const base = project(calibration.homography, ...item.thermal);
    return { d: (item.thermal[0] - x) ** 2 + (item.thermal[1] - y) ** 2,
      residual: [item.rgb[0] - base[0], item.rgb[1] - base[1]] };
  }).sort((a, b) => a.d - b.d).slice(0, 4);
  if (controls[0].d < 1e-8) return point.map((value, i) => value + controls[0].residual[i]);
  let weight = 0; const correction = [0, 0];
  for (const item of controls) {
    const w = 1 / (item.d + .25); weight += w;
    correction[0] += item.residual[0] * w; correction[1] += item.residual[1] * w;
  }
  return point.map((value, i) => value + correction[i] / weight);
}

function drawThermal(data) {
  if (!Array.isArray(data.frame) || data.frame.length !== data.width * data.height) return;
  const canvas = heat;
  const context = canvas.getContext('2d');
  const ordered = [...data.frame].sort((a, b) => a - b);
  const cutoff = ordered[Math.floor(ordered.length * .4)] + 2.5;
  if (mode === 'overlay' && calibration?.homography) {
    canvas.width = calibration.rgb_width; canvas.height = calibration.rgb_height;
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < data.height; y += 1) for (let x = 0; x < data.width; x += 1) {
      const value = data.frame[y * data.width + x];
      if (value <= cutoff) continue;
      const corners = [[x-.5,y-.5],[x+.5,y-.5],[x+.5,y+.5],[x-.5,y+.5]].map(([u,v]) => calibratedPoint(u,v));
      context.beginPath(); context.moveTo(...corners[0]);
      corners.slice(1).forEach(point => context.lineTo(...point)); context.closePath();
      context.fillStyle = `rgba(${colorFor(value).join(',')},.82)`; context.fill();
    }
  } else {
    // Rotate the standalone heat view 90° clockwise. The overlay keeps using
    // the saved thermal-to-RGB calibration above.
    canvas.width = data.width; canvas.height = data.height;
    const pixels = context.createImageData(canvas.width, canvas.height);
    data.frame.forEach((value, source) => {
      const x = source % data.width; const y = Math.floor(source / data.width);
      const targetX = data.width - 1 - x; const targetY = y;
      const target = (targetY * canvas.width + targetX) * 4;
      const [red, green, blue] = colorFor(value);
      pixels.data.set([red, green, blue, 255], target);
    });
    context.putImageData(pixels, 0, 0);
  }
}

function selectView(next) {
  if (next === 'overlay' && !calibration?.homography) {
    frameStatus.textContent = 'Align cameras in Classic CookAlong to use overlay.';
    return;
  }
  mode = next; stage.dataset.view = next;
  document.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === next)));
  description.textContent = ({rgb:'Natural color from the kitchen camera',thermal:'Surface heat · view rotated 90° clockwise',overlay:'Aligned heat over the kitchen camera'})[next];
  if (next !== 'rgb') refreshThermal();
}

async function refreshRgb() {
  if (rgbBusy || document.hidden) return;
  rgbBusy = true;
  try {
    const response = await fetch('/api/live/rgb', {cache:'no-store'});
    if (!response.ok) throw new Error('Camera offline');
    const nextUrl = URL.createObjectURL(await response.blob());
    await new Promise((resolve, reject) => {
      const frame = new Image();
      frame.onload = () => { rgb.src = nextUrl; resolve(); };
      frame.onerror = reject;
      frame.src = nextUrl;
    });
    if (currentRgbUrl) URL.revokeObjectURL(currentRgbUrl);
    currentRgbUrl = nextUrl;
    empty.hidden = true;
    frameStatus.textContent = 'Kitchen camera live';
    connectionStatus.classList.add('ready'); connectionStatus.innerHTML = '<i></i> Connected';
  } catch (_) {
    if (!rgb.src) empty.hidden = false;
    frameStatus.textContent = 'Waiting for the kitchen camera';
    connectionStatus.classList.remove('ready'); connectionStatus.innerHTML = '<i></i> Reconnecting';
  } finally { rgbBusy = false; }
}

async function refreshThermal() {
  if (thermalBusy || document.hidden) return;
  thermalBusy = true;
  try {
    const response = await fetch('/api/thermal', {cache:'no-store'});
    if (!response.ok) throw new Error('Heat sensor offline');
    const data = await response.json();
    if (!data.available || !data.healthy) throw new Error('Heat sensor is reconnecting');
    thermalReading.textContent = `Hottest visible point ${Math.round(data.maximum_c * 9 / 5 + 32)}°F · surface estimate`;
    if (mode !== 'rgb') drawThermal(data);
  } catch (_) { thermalReading.textContent = 'Heat sensor unavailable'; }
  finally { thermalBusy = false; }
}

async function loadCalibration() {
  try {
    const response = await fetch('/api/thermal-calibration', {cache:'no-store'});
    if (response.ok) {
      const data = await response.json();
      if (data.calibrated && data.homography) calibration = data;
    }
  } catch (_) { /* RGB and thermal views still work. */ }
  document.querySelector('[data-view="overlay"]').disabled = !calibration;
  document.querySelector('[data-view="overlay"]').title = calibration ? '' : 'Align the cameras in Classic CookAlong first';
}

async function showConnect() {
  dialog.showModal();
  const currentHost = location.hostname;
  let url = '';
  try {
    const response = await fetch('/api/chef/connect', {cache:'no-store'});
    if (response.ok) url = (await response.json()).phone_url || '';
  } catch (_) { /* Show a reachable page URL when possible. */ }
  const qrAvailable = Boolean(url);
  if (!url && !['localhost','127.0.0.1','::1'].includes(currentHost)) url = `${location.origin}/chef-phone.html`;
  phoneUrl.textContent = url || 'http://<Pi-address>:8095/chef-phone.html';
  copyButton.disabled = !url;
  qrPanel.hidden = !qrAvailable;
  if (qrAvailable) qrImage.src = '/api/chef/connect/qr.png';
  connectHint.textContent = url ? 'You can also type or copy this address on your phone.' : 'Find the Pi’s Wi-Fi address with “hostname -I”, then replace <Pi-address> above.';
}

document.querySelectorAll('.view-switch button').forEach(button => button.addEventListener('click', () => selectView(button.dataset.view)));
document.querySelector('#talkButton').addEventListener('click', showConnect);
copyButton.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(phoneUrl.textContent); copyButton.textContent = 'Copied'; }
  catch (_) { copyButton.textContent = 'Select the address'; }
});
qrImage.addEventListener('error', () => {
  qrPanel.hidden = true;
  connectHint.textContent = 'The QR code is unavailable. Type or copy the address above on your phone.';
});
stage.dataset.view = mode;
loadCalibration(); refreshRgb(); refreshThermal();
setInterval(refreshRgb, 350); setInterval(refreshThermal, 1000);
const params = new URLSearchParams(location.search);
if (params.get('view') === 'thermal') selectView('thermal');
if (params.has('connect')) showConnect();
