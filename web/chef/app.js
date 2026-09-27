/*
 * Set rgbStreamUrl and thermalStreamUrl to your own camera endpoints if needed.
 * Empty RGB URL uses this device's camera (localhost/HTTPS required); an empty
 * thermal URL shows the thermal placeholder. Overlay needs the Pi's saved
 * RGB/thermal calibration. CookAlong on port 8095 uses its existing Pi camera
 * and thermal APIs automatically. MJPEG URLs use <img>,
 * HLS/video URLs use <video>, and a negotiated WebRTC MediaStream can be passed
 * as a config value and attached to <video>.
 */
const CONFIG = {
  rgbStreamUrl: location.port === '8095' ? '/api/live/rgb' : '',
  thermalStreamUrl: location.port === '8095' ? '/api/thermal' : '',
};

const camera = document.querySelector('.camera-view');
const video = document.querySelector('#cameraVideo');
const image = document.querySelector('#cameraImage');
const thermalCanvas = document.querySelector('#thermalCanvas');
const placeholder = document.querySelector('#cameraPlaceholder');
const placeholderLabel = document.querySelector('#placeholderLabel');
const rgbButton = document.querySelector('#rgbButton');
const thermalButton = document.querySelector('#thermalButton');
const overlayButton = document.querySelector('#overlayButton');
const talkButton = document.querySelector('#talkButton');
const talkLabel = document.querySelector('#talkLabel');
const cameraStatus = document.querySelector('#cameraStatus');
const phoneDialog = document.querySelector('#phoneDialog');
const qrCard = document.querySelector('#qrCard');
const qrImage = document.querySelector('#phoneQr');
const phoneUrl = document.querySelector('#phoneUrl');
const phoneHint = document.querySelector('#phoneHint');

const heatColors = [[36,18,95],[23,91,194],[0,185,160],[240,230,76],[240,45,45],[255,255,255]];
let mode = 'rgb';
let feedGeneration = 0;
let pollTimer = null;
let overlayTimer = null;
let mediaStream = null;
let frameUrl = null;
let polling = false;
let overlayPolling = false;
let overlayReady = false;
let calibration = null;
let talking = false;

function showFeed(element) {
  if (mode === 'overlay') {
    if (element === video || element === image) {
      video.hidden = element !== video;
      image.hidden = element !== image;
    } else if (element === null) {
      video.hidden = true;
      image.hidden = true;
    }
    thermalCanvas.hidden = !overlayReady;
    placeholder.hidden = !video.hidden || !image.hidden || overlayReady;
    return;
  }
  video.hidden = element !== video;
  image.hidden = element !== image;
  thermalCanvas.hidden = element !== thermalCanvas;
  placeholder.hidden = element !== null;
}

function stopFeed() {
  feedGeneration += 1;
  clearInterval(pollTimer);
  clearInterval(overlayTimer);
  pollTimer = null;
  overlayTimer = null;
  polling = false;
  overlayPolling = false;
  overlayReady = false;
  calibration = null;
  if (mediaStream) mediaStream.getTracks().forEach(track => track.stop());
  mediaStream = null;
  video.pause();
  video.srcObject = null;
  video.removeAttribute('src');
  video.load();
  image.removeAttribute('src');
  if (frameUrl) URL.revokeObjectURL(frameUrl);
  frameUrl = null;
  showFeed(null);
}

function imageUrl(url, generation) {
  image.onload = () => { if (generation === feedGeneration) showFeed(image); };
  image.onerror = () => { if (generation === feedGeneration) showFeed(null); };
  image.src = url;
}

function videoSource(source, generation) {
  video.onloadeddata = () => { if (generation === feedGeneration) showFeed(video); };
  video.onerror = () => { if (generation === feedGeneration) showFeed(null); };
  if (source instanceof MediaStream) video.srcObject = source;
  else video.src = source;
  video.play().catch(() => { if (generation === feedGeneration) showFeed(null); });
}

function snapshotSource(url, generation) {
  async function update() {
    if (polling || document.hidden || generation !== feedGeneration) return;
    polling = true;
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error('Camera unavailable');
      const nextUrl = URL.createObjectURL(await response.blob());
      const probe = new Image();
      await new Promise((resolve, reject) => {
        probe.onload = resolve;
        probe.onerror = reject;
        probe.src = nextUrl;
      });
      if (generation !== feedGeneration) { URL.revokeObjectURL(nextUrl); return; }
      image.src = nextUrl;
      showFeed(image);
      if (frameUrl) URL.revokeObjectURL(frameUrl);
      frameUrl = nextUrl;
    } catch (_) { if (!frameUrl && generation === feedGeneration) showFeed(null); }
    finally { polling = false; }
  }
  update();
  pollTimer = setInterval(update, 350);
}

function heatColor(value) {
  const low = (100 - 32) * 5 / 9;
  const high = (450 - 32) * 5 / 9;
  const position = Math.max(0, Math.min(1, (value - low) / (high - low))) * (heatColors.length - 1);
  const a = Math.floor(position);
  const b = Math.min(heatColors.length - 1, a + 1);
  return heatColors[a].map((channel, i) => Math.round(channel + (heatColors[b][i] - channel) * (position - a)));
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
    return { distance: (item.thermal[0] - x) ** 2 + (item.thermal[1] - y) ** 2,
      residual: [item.rgb[0] - base[0], item.rgb[1] - base[1]] };
  }).sort((a, b) => a.distance - b.distance).slice(0, 4);
  if (controls[0].distance < 1e-8) return point.map((value, i) => value + controls[0].residual[i]);
  let weight = 0; const correction = [0, 0];
  for (const item of controls) {
    const amount = 1 / (item.distance + .25);
    weight += amount;
    correction[0] += item.residual[0] * amount;
    correction[1] += item.residual[1] * amount;
  }
  return point.map((value, i) => value + correction[i] / weight);
}

function drawThermal(data) {
  if (!Array.isArray(data.frame) || data.frame.length !== data.width * data.height) return false;
  if (mode === 'overlay' && calibration?.homography) {
    thermalCanvas.width = calibration.rgb_width;
    thermalCanvas.height = calibration.rgb_height;
    const context = thermalCanvas.getContext('2d');
    context.clearRect(0, 0, thermalCanvas.width, thermalCanvas.height);
    const readings = [...data.frame].sort((a, b) => a - b);
    const cutoff = readings[Math.floor(readings.length * .4)] + 2.5;
    for (let y = 0; y < data.height; y += 1) for (let x = 0; x < data.width; x += 1) {
      const value = data.frame[y * data.width + x];
      if (value <= cutoff) continue;
      const corners = [[x-.5,y-.5],[x+.5,y-.5],[x+.5,y+.5],[x-.5,y+.5]]
        .map(([u,v]) => calibratedPoint(u,v));
      context.beginPath();
      context.moveTo(...corners[0]);
      corners.slice(1).forEach(point => context.lineTo(...point));
      context.closePath();
      context.fillStyle = `rgba(${heatColor(value).join(',')},.82)`;
      context.fill();
    }
    return true;
  }
  // Preserve the landscape orientation chosen for the standalone thermal view.
  thermalCanvas.width = data.width;
  thermalCanvas.height = data.height;
  const context = thermalCanvas.getContext('2d');
  const pixels = context.createImageData(data.width, data.height);
  data.frame.forEach((value, source) => {
    const x = source % data.width;
    const y = Math.floor(source / data.width);
    const target = (y * data.width + data.width - 1 - x) * 4;
    pixels.data.set([...heatColor(value), 255], target);
  });
  context.putImageData(pixels, 0, 0);
  return true;
}

async function calibratedOverlaySource(generation) {
  const url = CONFIG.thermalStreamUrl;
  if (!url || (!/\/api\/thermal(?:$|\?)/.test(url) && !/\.json(?:$|\?)/i.test(url))) {
    if (!talking) cameraStatus.textContent = 'THERMAL FEED UNAVAILABLE';
    return;
  }
  try {
    const response = await fetch('/api/thermal-calibration', { cache: 'no-store' });
    if (!response.ok) throw new Error('Camera alignment unavailable');
    const data = await response.json();
    if (!data.calibrated || !data.homography) throw new Error('Camera alignment unavailable');
    if (generation !== feedGeneration) return;
    calibration = data;
  } catch (_) {
    if (generation === feedGeneration && !talking) cameraStatus.textContent = 'ALIGN CAMERAS FOR OVERLAY';
    return;
  }
  async function update() {
    if (overlayPolling || document.hidden || generation !== feedGeneration) return;
    overlayPolling = true;
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error('Thermal camera unavailable');
      const data = await response.json();
      if (!data.available || !data.healthy || !drawThermal(data)) throw new Error('Thermal frame unavailable');
      if (generation === feedGeneration) {
        overlayReady = true;
        thermalCanvas.hidden = false;
        placeholder.hidden = true;
        if (!talking) cameraStatus.textContent = 'CHEF IS WATCHING';
      }
    } catch (_) {
      if (generation === feedGeneration) {
        overlayReady = false;
        thermalCanvas.hidden = true;
        placeholder.hidden = !video.hidden || !image.hidden;
        if (!talking) cameraStatus.textContent = 'WAITING FOR THERMAL';
      }
    } finally { overlayPolling = false; }
  }
  update();
  overlayTimer = setInterval(update, 750);
}

function thermalJsonSource(url, generation) {
  async function update() {
    if (polling || document.hidden || generation !== feedGeneration) return;
    polling = true;
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error('Thermal camera unavailable');
      const data = await response.json();
      if (!data.available || !data.healthy || !drawThermal(data)) throw new Error('Thermal frame unavailable');
      if (generation === feedGeneration) showFeed(thermalCanvas);
    } catch (_) { if (generation === feedGeneration) showFeed(null); }
    finally { polling = false; }
  }
  update();
  pollTimer = setInterval(update, 750);
}

async function browserCamera(generation) {
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error('Camera permission unavailable');
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (generation !== feedGeneration) { stream.getTracks().forEach(track => track.stop()); return; }
    mediaStream = stream;
    videoSource(stream, generation);
  } catch (_) { if (generation === feedGeneration) showFeed(null); }
}

function startSource(url, sourceKind, generation) {
  if (!url) {
    if (sourceKind === 'rgb') browserCamera(generation);
    return;
  }
  if (url instanceof MediaStream) { videoSource(url, generation); return; }
  if (sourceKind === 'thermal' && (/\/api\/thermal(?:$|\?)/.test(url) || /\.json(?:$|\?)/i.test(url))) {
    thermalJsonSource(url, generation);
  } else if (/\/api\/live\/rgb(?:$|\?)/.test(url) || /\.(?:jpe?g|png)(?:$|\?)/i.test(url)) {
    snapshotSource(url, generation);
  } else if (/\.(?:m3u8|mp4|webm)(?:$|\?)/i.test(url) || url.startsWith('blob:')) {
    videoSource(url, generation);
  } else {
    imageUrl(url, generation); // MJPEG streams render directly in an image element.
  }
}

function selectMode(next) {
  if (next === mode && feedGeneration > 0) return;
  stopFeed();
  mode = next;
  const generation = feedGeneration;
  camera.classList.toggle('thermal', next === 'thermal');
  camera.classList.toggle('overlay', next === 'overlay');
  rgbButton.setAttribute('aria-pressed', String(next === 'rgb'));
  thermalButton.setAttribute('aria-pressed', String(next === 'thermal'));
  overlayButton.setAttribute('aria-pressed', String(next === 'overlay'));
  placeholderLabel.textContent = next === 'rgb' ? 'CAMERA FEED' : next === 'thermal' ? 'THERMAL FEED' : 'OVERLAY FEED';
  if (!talking) cameraStatus.textContent = 'CHEF IS WATCHING';
  if (next === 'overlay') {
    startSource(CONFIG.rgbStreamUrl, 'rgb', generation);
    calibratedOverlaySource(generation);
  } else {
    startSource(next === 'rgb' ? CONFIG.rgbStreamUrl : CONFIG.thermalStreamUrl, next, generation);
  }
}

async function connectPhone() {
  phoneDialog.showModal();
  qrCard.hidden = true;
  phoneUrl.textContent = 'Finding your phone link…';
  try {
    const response = await fetch('/api/chef/connect', { cache: 'no-store' });
    if (!response.ok) throw new Error('Phone connection unavailable');
    const url = (await response.json()).phone_url;
    if (!url) throw new Error('Phone connection unavailable');
    phoneUrl.textContent = url;
    qrImage.src = '/api/chef/connect/qr.png';
    qrCard.hidden = false;
    phoneHint.textContent = 'Scan the code or type the address. Your phone can ask the chef about the live stove view.';
  } catch (_) {
    phoneUrl.textContent = 'Phone pairing needs the CookAlong Pi server.';
    phoneHint.textContent = 'The camera preview still works locally. Connect to CookAlong on the Pi for the phone assistant.';
  }
}

function startTalking() {
  // TODO: Hook direct desktop voice capture and AI responses in here.
  // The current working voice route opens the phone assistant via QR code.
  talking = true;
  talkButton.setAttribute('aria-pressed', 'true');
  talkLabel.textContent = 'Listening… tap to stop';
  cameraStatus.textContent = 'CHEF IS LISTENING';
  connectPhone();
}

function stopTalking() {
  // TODO: Stop the direct voice/AI session when one is attached here.
  talking = false;
  talkButton.setAttribute('aria-pressed', 'false');
  talkLabel.textContent = 'Talk to the chef';
  cameraStatus.textContent = 'CHEF IS WATCHING';
  if (phoneDialog.open) phoneDialog.close();
}

rgbButton.addEventListener('click', () => selectMode('rgb'));
thermalButton.addEventListener('click', () => selectMode('thermal'));
overlayButton.addEventListener('click', () => selectMode('overlay'));
talkButton.addEventListener('click', () => talking ? stopTalking() : startTalking());
document.querySelector('#closePhoneDialog').addEventListener('click', stopTalking);
phoneDialog.addEventListener('cancel', event => { event.preventDefault(); stopTalking(); });
qrImage.addEventListener('error', () => {
  qrCard.hidden = true;
  phoneHint.textContent = 'The QR code is unavailable. Copy or type the address above on your phone.';
});
document.querySelector('#copyPhoneUrl').addEventListener('click', async event => {
  try {
    await navigator.clipboard.writeText(phoneUrl.textContent);
    event.currentTarget.textContent = 'Copied';
  } catch (_) {
    const selection = window.getSelection();
    selection.removeAllRanges();
    const range = document.createRange();
    range.selectNodeContents(phoneUrl);
    selection.addRange(range);
    event.currentTarget.textContent = 'Selected';
  }
});

const pageOptions = new URLSearchParams(location.search);
selectMode(['rgb','thermal','overlay'].includes(pageOptions.get('mode')) ? pageOptions.get('mode') : 'rgb');
if (pageOptions.has('connect')) startTalking();
