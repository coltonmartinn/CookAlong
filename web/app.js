const video = document.querySelector('#video');
const remoteVideo = document.querySelector('#remoteVideo');
const canvas = document.querySelector('#canvas');
const relayCanvas = document.querySelector('#relayCanvas');
const thermal = document.querySelector('#thermal');
const medianRoiOverlay = document.querySelector('#medianRoiOverlay');
const thermalEmpty = document.querySelector('#thermalEmpty');
const thermalScale = document.querySelector('#thermalScale');
const thermalMin = document.querySelector('#thermalMin');
const thermalMax = document.querySelector('#thermalMax');
const calibrationPanel = document.querySelector('#calibrationPanel');
const calibrationMarker = document.querySelector('#calibrationMarker');
const calibrationStep = document.querySelector('#calibrationStep');
const calibrationTitle = document.querySelector('#calibrationTitle');
const calibrationText = document.querySelector('#calibrationText');
const calibrationAction = document.querySelector('#calibrationAction');
const calibrationBack = document.querySelector('#calibrationBack');
const calibrationProgress = document.querySelector('#calibrationProgress');
const calibrationState = document.querySelector('#calibrationState');
const empty = document.querySelector('#empty');
const live = document.querySelector('#live');
const start = document.querySelector('#start');
const camera = document.querySelector('#camera');
const zoomControl = document.querySelector('#zoomControl');
const cameraZoom = document.querySelector('#cameraZoom');
const zoomValue = document.querySelector('#zoomValue');
const rotate = document.querySelector('#rotate');
const capture = document.querySelector('#capture');
const status = document.querySelector('#status');
const countEl = document.querySelector('#count');
const bar = document.querySelector('#bar');
const runToggle = document.querySelector('#runToggle');
const runStatus = document.querySelector('#runStatus');
const runClock = document.querySelector('#runClock');
const debugCamera = document.querySelector('#debugCamera');
const debugThermal = document.querySelector('#debugThermal');
const debugThermalAge = document.querySelector('#debugThermalAge');
const debugMode = document.querySelector('#debugMode');
const debugFrames = document.querySelector('#debugFrames');
const debugRecorder = document.querySelector('#debugRecorder');
const historyList = document.querySelector('#historyList');
const historyStatus = document.querySelector('#historyStatus');
const visualColumn = document.querySelector('#visualColumn');
const predictionModel = document.querySelector('#predictionModel');
const predictionEta = document.querySelector('#predictionEta');
const predictionSummary = document.querySelector('#predictionSummary');
const predictionProgress = document.querySelector('#predictionProgress');
const predictionState = document.querySelector('#predictionState');
const predictionTemperature = document.querySelector('#predictionTemperature');
const predictionSlope = document.querySelector('#predictionSlope');
const predictionBurner = document.querySelector('#predictionBurner');
const predictionConfidence = document.querySelector('#predictionConfidence');
const predictionTraining = document.querySelector('#predictionTraining');
const predictorMode = document.querySelector('#predictorMode');
const liveVisualSlot = document.querySelector('#liveVisualSlot');
const waterInstructions = document.querySelector('#waterInstructions');
const eggInstructions = document.querySelector('#eggInstructions');
const pastaInstructions = document.querySelector('#pastaInstructions');
const waterPredictionCard = document.querySelector('#waterPredictionCard');
const eggPredictionCard = document.querySelector('#eggPredictionCard');
const waterLabelControls = document.querySelector('#waterLabelControls');
const eggLabelControls = document.querySelector('#eggLabelControls');
const eggPredictionEta = document.querySelector('#eggPredictionEta');
const eggPredictionSummary = document.querySelector('#eggPredictionSummary');
const eggPredictionProgress = document.querySelector('#eggPredictionProgress');
const eggPredictionState = document.querySelector('#eggPredictionState');
const eggPredictionTemperature = document.querySelector('#eggPredictionTemperature');
const eggPredictionTarget = document.querySelector('#eggPredictionTarget');
const eggPredictionSlope = document.querySelector('#eggPredictionSlope');
const eggPredictionBurner = document.querySelector('#eggPredictionBurner');
const eggPredictionStage = document.querySelector('#eggPredictionStage');
const eggTimerToggle = document.querySelector('#eggTimerToggle');
const pastaPredictionCard = document.querySelector('#pastaPredictionCard');
const pastaLabelControls = document.querySelector('#pastaLabelControls');
const pastaPredictionEta = document.querySelector('#pastaPredictionEta');
const pastaPredictionSummary = document.querySelector('#pastaPredictionSummary');
const pastaPredictionProgress = document.querySelector('#pastaPredictionProgress');
const pastaPredictionState = document.querySelector('#pastaPredictionState');
const pastaPredictionTemperature = document.querySelector('#pastaPredictionTemperature');
const pastaPredictionSlope = document.querySelector('#pastaPredictionSlope');
const pastaPredictionBurner = document.querySelector('#pastaPredictionBurner');
const pastaPredictionRecovery = document.querySelector('#pastaPredictionRecovery');
const pastaPredictionStage = document.querySelector('#pastaPredictionStage');
const pastaTimerToggle = document.querySelector('#pastaTimerToggle');
const pastaStageTrack = document.querySelector('#pastaStageTrack');
const customInstructions = document.querySelector('#customInstructions');
const customInstructionsHeading = document.querySelector('#customInstructionsHeading');
const customInstructionsList = document.querySelector('#customInstructionsList');
const customPredictionCard = document.querySelector('#customPredictionCard');
const customPredictionAuthor = document.querySelector('#customPredictionAuthor');
const customPredictionHeading = document.querySelector('#customPredictionHeading');
const customPredictionStageCount = document.querySelector('#customPredictionStageCount');
const customPredictionSummary = document.querySelector('#customPredictionSummary');
const customPredictionProgress = document.querySelector('#customPredictionProgress');
const customPredictionStage = document.querySelector('#customPredictionStage');
const customPredictionElapsed = document.querySelector('#customPredictionElapsed');
const customNextStage = document.querySelector('#customNextStage');
const customLabelControls = document.querySelector('#customLabelControls');
const customStageLabels = document.querySelector('#customStageLabels');
const recipeForm = document.querySelector('#recipeForm');
const recipeName = document.querySelector('#recipeName');
const recipeAuthor = document.querySelector('#recipeAuthor');
const recipeDescription = document.querySelector('#recipeDescription');
const recipeShared = document.querySelector('#recipeShared');
const instructionFields = document.querySelector('#instructionFields');
const stageFields = document.querySelector('#stageFields');
const recipeFormStatus = document.querySelector('#recipeFormStatus');
const recipeLibrary = document.querySelector('#recipeLibrary');
const recipeLibraryStatus = document.querySelector('#recipeLibraryStatus');
const socialRecipes = document.querySelector('#socialRecipes');
const socialStatus = document.querySelector('#socialStatus');
const defaultViewSetting = document.querySelector('#defaultViewSetting');
const overlayOpacitySetting = document.querySelector('#overlayOpacitySetting');
const overlayOpacityValue = document.querySelector('#overlayOpacityValue');
const predictionWindowSetting = document.querySelector('#predictionWindowSetting');
const showDiagnosticsSetting = document.querySelector('#showDiagnosticsSetting');
const showHottestPixelSetting = document.querySelector('#showHottestPixelSetting');
const showMedianRoiSetting = document.querySelector('#showMedianRoiSetting');
const inspectThermalPixelSetting = document.querySelector('#inspectThermalPixelSetting');
const settingsStatus = document.querySelector('#settingsStatus');
const debugPanel = document.querySelector('.debug-panel');
const hottestMarker = document.querySelector('#hottestMarker');
const hottestMarkerLabel = document.querySelector('#hottestMarkerLabel');
const selectedPixelMarker = document.querySelector('#selectedPixelMarker');
const selectedPixelLabel = document.querySelector('#selectedPixelLabel');
const DEFAULT_PREFERENCES = { temperatureUnit: 'celsius', defaultView: 'camera', overlayOpacity: 50, predictionWindow: 30, showDiagnostics: true, showHottestPixel: true, showMedianRoi: false, inspectThermalPixel: false };
let preferences = { ...DEFAULT_PREFERENCES };
try { preferences = { ...preferences, ...JSON.parse(localStorage.getItem('cookalong-preferences') || '{}') }; } catch (_) { /* Ignore damaged local preferences. */ }
const HOTTEST_PIXEL_DEFAULT_VERSION = 'cookalong-hottest-pixel-default-v1';
if (!localStorage.getItem(HOTTEST_PIXEL_DEFAULT_VERSION)) {
  preferences.showHottestPixel = true;
  localStorage.setItem('cookalong-preferences', JSON.stringify(preferences));
  localStorage.setItem(HOTTEST_PIXEL_DEFAULT_VERSION, 'enabled');
}
let stream = null;
let label = 'still-water';
let count = 0;
let flipped = true;
let activeView = preferences.defaultView;
let thermalTimer = null;
let thermalRequestInFlight = false;
let latestThermalData = null;
let thermalCalibration = null;
let calibrationSession = null;
let runTimer = null;
let runStartedAt = null;
let runFrameCount = 0;
let runFrameInFlight = false;
let cameraTrack = null;
let currentPage = 'studioPage';
let modelProgress = null;
let predictionSamples = [];
let predictionBaselines = {};
let selectedThermalPixel = null;
let selectedPredictionBurner = null;
let predictionMode = localStorage.getItem('cookalong-prediction-mode') || 'water';
let eggStartedAt = null;
let pastaStartedAt = null;
let pastaBoilRecoveredAt = null;
let customRecipes = [];
let activeCustomRecipe = null;
let customStageStartedAt = null;
let customRecipeTimer = null;
const USE_SHARED_PI_CAMERA = true;
const RELAY_MAX_WIDTH = 640;
const REQUEST_TIMEOUT_MS = 4000;
let relayPublishTimer = null;
let relayRefreshTimer = null;
let relayPublishInFlight = false;
let relayRefreshInFlight = false;
let remoteFrameUrl = null;
let remoteFrameAge = null;
let remoteRelayConnected = false;
const BURNERS = ['Front left', 'Front right', 'Rear left', 'Rear right'];
const PREDICTION_ROI_RADIUS = 3;
const PREDICTION_ROI_MAX_SHIFT = 2;

const THERMAL_COLORS = [[36,18,95],[23,91,194],[0,185,160],[240,230,76],[240,45,45],[255,255,255]];
const COOKING_SCALE_MIN_F = 100;
const COOKING_SCALE_MAX_F = 450;

async function fetchWithTimeout(resource, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(resource, { ...options, signal: controller.signal });
  } catch (error) {
    if (error.name === 'AbortError') throw new Error(`request timed out after ${timeoutMs / 1000}s`);
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function canvasToBlob(source, type, quality, timeoutMs = 3000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('camera frame encoding timed out')), timeoutMs);
    source.toBlob(blob => {
      clearTimeout(timer);
      if (blob) resolve(blob); else reject(new Error('Could not encode camera frame'));
    }, type, quality);
  });
}

function heatColor(value) {
  const position = Math.max(0, Math.min(1, value)) * (THERMAL_COLORS.length - 1);
  const low = Math.floor(position);
  const high = Math.min(THERMAL_COLORS.length - 1, low + 1);
  const mix = position - low;
  return THERMAL_COLORS[low].map((channel, i) => Math.round(channel + (THERMAL_COLORS[high][i] - channel) * mix));
}

function celsiusToFahrenheit(value) {
  return value * 9 / 5 + 32;
}

function displayTemperature(celsius, digits = 1) {
  return preferences.temperatureUnit === 'fahrenheit' ? `${celsiusToFahrenheit(celsius).toFixed(digits)}°F` : `${celsius.toFixed(digits)}°C`;
}

function displayHeatingRate(celsiusPerMinute) {
  const value = preferences.temperatureUnit === 'fahrenheit' ? celsiusPerMinute * 9 / 5 : celsiusPerMinute;
  const unit = preferences.temperatureUnit === 'fahrenheit' ? '°F/min' : '°C/min';
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}${unit}`;
}

function cameraElement() {
  return USE_SHARED_PI_CAMERA ? remoteVideo : video;
}

function cameraDimensions() {
  return USE_SHARED_PI_CAMERA
    ? { width: remoteVideo.naturalWidth, height: remoteVideo.naturalHeight }
    : { width: video.videoWidth, height: video.videoHeight };
}

function cameraReady() {
  const dimensions = cameraDimensions();
  return dimensions.width > 0 && dimensions.height > 0;
}

function cookingScalePosition(celsius) {
  return (celsiusToFahrenheit(celsius) - COOKING_SCALE_MIN_F) / (COOKING_SCALE_MAX_F - COOKING_SCALE_MIN_F);
}

function labelCookingScale() {
  if (preferences.temperatureUnit === 'fahrenheit') {
    thermalMin.textContent = `${COOKING_SCALE_MIN_F}°F`; thermalMax.textContent = `${COOKING_SCALE_MAX_F}°F+`;
  } else {
    thermalMin.textContent = `${Math.round((COOKING_SCALE_MIN_F - 32) * 5 / 9)}°C`;
    thermalMax.textContent = `${Math.round((COOKING_SCALE_MAX_F - 32) * 5 / 9)}°C+`;
  }
}

function median(values) {
  const ordered = [...values].sort((a, b) => a - b);
  const middle = Math.floor(ordered.length / 2);
  return ordered.length % 2 ? ordered[middle] : (ordered[middle - 1] + ordered[middle]) / 2;
}

function thermalRoiMedian(frame, center, radius = PREDICTION_ROI_RADIUS) {
  const values = [];
  for (let y = 0; y < 24; y += 1) for (let x = 0; x < 32; x += 1) {
    if ((x - center[0]) ** 2 + (y - center[1]) ** 2 <= radius ** 2) values.push(frame[y * 32 + x]);
  }
  return median(values);
}

function thermalRoiMean(frame, center, radius = PREDICTION_ROI_RADIUS) {
  const values = [];
  for (let y = 0; y < 24; y += 1) for (let x = 0; x < 32; x += 1) {
    if ((x - center[0]) ** 2 + (y - center[1]) ** 2 <= radius ** 2) values.push(frame[y * 32 + x]);
  }
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function centeredPredictionRoi(frame, calibratedCenter) {
  const [calibratedX, calibratedY] = calibratedCenter;
  const neighborhood = [];
  for (let y = 0; y < 24; y += 1) for (let x = 0; x < 32; x += 1) {
    if ((x - calibratedX) ** 2 + (y - calibratedY) ** 2 <= (PREDICTION_ROI_RADIUS + PREDICTION_ROI_MAX_SHIFT) ** 2) neighborhood.push(frame[y * 32 + x]);
  }
  if (!neighborhood.length || Math.max(...neighborhood) - Math.min(...neighborhood) < 4) return calibratedCenter;

  const candidates = [];
  for (let y = 0; y < 24; y += 1) for (let x = 0; x < 32; x += 1) {
    const distance = (x - calibratedX) ** 2 + (y - calibratedY) ** 2;
    if (distance <= PREDICTION_ROI_MAX_SHIFT ** 2) candidates.push({ center: [x, y], distance, heatScore: thermalRoiMean(frame, [x, y]) });
  }
  candidates.sort((left, right) => right.heatScore - left.heatScore || left.distance - right.distance);
  return candidates[0]?.center || calibratedCenter;
}

function drawMedianRoiOverlay() {
  const point = thermalCalibration?.points?.find(item => item.name === selectedPredictionBurner?.name);
  const shouldShow = preferences.showMedianRoi && currentPage === 'livePage' && point && latestThermalData?.frame;
  medianRoiOverlay.hidden = !shouldShow;
  if (!shouldShow) return;

  const width = thermalCalibration.rgb_width;
  const height = thermalCalibration.rgb_height;
  if (medianRoiOverlay.width !== width) medianRoiOverlay.width = width;
  if (medianRoiOverlay.height !== height) medianRoiOverlay.height = height;
  const ctx = medianRoiOverlay.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  const [centerX, centerY] = selectedPredictionBurner.center || point.thermal;
  let pixelCount = 0;
  for (let y = 0; y < 24; y += 1) for (let x = 0; x < 32; x += 1) {
    if ((x - centerX) ** 2 + (y - centerY) ** 2 > PREDICTION_ROI_RADIUS ** 2) continue;
    const corners = [[x - .5, y - .5], [x + .5, y - .5], [x + .5, y + .5], [x - .5, y + .5]]
      .map(corner => projectPoint(thermalCalibration.homography, ...corner));
    ctx.beginPath(); ctx.moveTo(...corners[0]);
    corners.slice(1).forEach(corner => ctx.lineTo(...corner));
    ctx.closePath();
    ctx.fillStyle = 'rgba(201,239,121,.24)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.5; ctx.stroke();
    pixelCount += 1;
  }

  const median = thermalRoiMedian(latestThermalData.frame, point.thermal);
  const [labelX, labelY] = projectPoint(thermalCalibration.homography, centerX, centerY);
  const text = `Auto-centered ROI · ${point.name} · ${pixelCount} px · ${displayTemperature(median)}`;
  ctx.font = '700 18px system-ui, sans-serif';
  const textWidth = ctx.measureText(text).width;
  const boxX = Math.max(8, Math.min(width - textWidth - 28, labelX - textWidth / 2 - 14));
  const boxY = Math.max(8, Math.min(height - 42, labelY + 28));
  ctx.fillStyle = 'rgba(20,32,24,.9)'; ctx.fillRect(boxX, boxY, textWidth + 28, 34);
  ctx.strokeStyle = 'rgba(201,239,121,.95)'; ctx.lineWidth = 2; ctx.strokeRect(boxX, boxY, textWidth + 28, 34);
  ctx.fillStyle = '#e8f9c6'; ctx.fillText(text, boxX + 14, boxY + 23);
}

function recentSlope(samples) {
  if (samples.length < 4) return 0;
  const cutoff = samples[samples.length - 1].time - preferences.predictionWindow;
  const recent = samples.filter(sample => sample.time >= cutoff);
  const meanX = recent.reduce((sum, sample) => sum + sample.time, 0) / recent.length;
  const meanY = recent.reduce((sum, sample) => sum + sample.temperature, 0) / recent.length;
  const denominator = recent.reduce((sum, sample) => sum + (sample.time - meanX) ** 2, 0);
  if (!denominator) return 0;
  return 60 * recent.reduce((sum, sample) => sum + (sample.time - meanX) * (sample.temperature - meanY), 0) / denominator;
}

function updateEggPrediction(selected, slope) {
  const temperature = selected.temperature;
  // A gentle fried egg is typically started on a cooking surface around 250°F.
  // Keep a modest band around that point because MLX90640 readings vary by pan finish.
  const targetLow = 115.6; // 240°F
  const targetHigh = 135;  // 275°F
  let panState = 'Pan cold';
  let readiness = 'HEAT';
  let summary = 'Preheat gently. Add cooking fat and the egg when the calibrated pan region enters the target band.';
  if (temperature >= 90 && temperature < targetLow) {
    panState = 'Preheating'; readiness = 'SOON';
    summary = 'The pan is warming. Prepare the eggs and cooking fat, but wait for the target band.';
  } else if (temperature >= targetLow && temperature <= targetHigh) {
    panState = 'Ready for eggs'; readiness = 'READY';
    summary = 'The pan region is near the gentle fried-egg range. Add cooking fat and the egg now.';
  } else if (temperature > targetHigh && temperature <= 150) {
    panState = 'Hot / crisp range'; readiness = 'HOT';
    summary = 'The pan is above the tender-egg band. Reduce heat unless crisp edges are intentional.';
  } else if (temperature > 150) {
    panState = 'Too hot'; readiness = 'HIGH';
    summary = 'Reduce the burner and let the pan cool before adding eggs.';
  }

  let stage = 'Not started';
  if (eggStartedAt) {
    const elapsed = Math.max(0, (Date.now() - eggStartedAt) / 1000);
    eggPredictionEta.textContent = formatDuration(elapsed);
    eggTimerToggle.textContent = 'Reset egg timer';
    if (elapsed < 30) stage = 'Egg just added';
    else if (elapsed < 90) stage = 'White beginning to set';
    else if (elapsed < 180) stage = 'White setting · watch closely';
    else stage = 'Check visible doneness';
    summary = `${summary} Egg timer: ${formatDuration(elapsed)}. Use visible doneness and a food thermometer when safety verification is required.`;
  } else {
    eggPredictionEta.textContent = readiness;
    eggTimerToggle.textContent = 'Eggs added · start timer';
  }

  const progress = Math.max(0, Math.min(100, 100 * (temperature - 60) / (targetHigh - 60)));
  eggPredictionState.textContent = panState;
  eggPredictionTemperature.textContent = displayTemperature(temperature);
  eggPredictionTarget.textContent = `${displayTemperature(targetLow, 0)}–${displayTemperature(targetHigh, 0)}`;
  eggPredictionSlope.textContent = displayHeatingRate(slope);
  eggPredictionBurner.textContent = `${selected.name} (auto)`;
  eggPredictionStage.textContent = stage;
  eggPredictionProgress.style.width = `${progress}%`;
  eggPredictionSummary.textContent = summary;
}

function setPastaStage(activeStage) {
  const order = { heating: 0, added: 1, boiling: 2, done: 3 };
  const activeOrder = order[activeStage] ?? 0;
  pastaStageTrack.querySelectorAll('[data-pasta-stage]').forEach(item => {
    const itemOrder = order[item.dataset.pastaStage];
    item.classList.toggle('active', itemOrder === activeOrder);
    item.classList.toggle('complete', itemOrder < activeOrder);
  });
}

function updatePastaPrediction(selected, slope, target, eta, waterState, progress) {
  const temperature = selected.temperature;
  let stage = temperature >= target ? 'Water boiling · ready for pasta' : 'Water heating';
  let stageKey = 'heating';
  let recovery = 'Not started';
  let summary = eta === null
    ? 'Heating the water and collecting a stable trend before estimating time to boil.'
    : eta === 0
      ? 'The learned boil range is reached. Add pasta, stir immediately, and start the timer.'
      : `The water is expected to reach the learned boil range in about ${formatDuration(eta)}.`;

  if (pastaStartedAt) {
    const elapsed = Math.max(0, (Date.now() - pastaStartedAt) / 1000);
    if (!pastaBoilRecoveredAt && elapsed >= 15 && temperature >= target) {
      pastaBoilRecoveredAt = Date.now();
      document.querySelector('[data-label="boiling-with-pasta"]').click();
    }
    pastaPredictionEta.textContent = formatDuration(elapsed);
    pastaTimerToggle.textContent = 'Reset pasta timer';
    stageKey = pastaBoilRecoveredAt ? 'boiling' : 'added';
    if (elapsed < 30) stage = 'Pasta added · stir now';
    else if (!pastaBoilRecoveredAt) stage = 'Pasta added · waiting to boil again';
    else if ((Date.now() - pastaBoilRecoveredAt) / 1000 < 60) stage = 'Boiling with pasta · stir again';
    else stage = 'Cooking · follow package time';
    recovery = pastaBoilRecoveredAt ? `Detected at ${formatDuration((pastaBoilRecoveredAt - pastaStartedAt) / 1000)}` : 'Waiting';
    summary = pastaBoilRecoveredAt
      ? `Boiling with pasta detected. Pasta timer: ${formatDuration(elapsed)}. Continue stirring periodically and use the package time plus tasting for doneness.`
      : `Pasta timer: ${formatDuration(elapsed)}. Keep stirring gently while the water returns to the learned boil range.`;
  } else {
    pastaPredictionEta.textContent = eta === null ? '--:--' : formatDuration(eta);
    pastaTimerToggle.textContent = 'Pasta added · start timer';
  }

  if (label === 'pasta-done') { stage = 'Pasta done'; stageKey = 'done'; }
  setPastaStage(stageKey);

  pastaPredictionState.textContent = waterState;
  pastaPredictionTemperature.textContent = `${displayTemperature(temperature)} / ${displayTemperature(target)}`;
  pastaPredictionSlope.textContent = displayHeatingRate(slope);
  pastaPredictionBurner.textContent = `${selected.name} (auto)`;
  pastaPredictionRecovery.textContent = recovery;
  pastaPredictionStage.textContent = stage;
  pastaPredictionProgress.style.width = `${progress}%`;
  pastaPredictionSummary.textContent = summary;
  pastaPredictionCard.classList.toggle('waiting-signal', !pastaStartedAt && eta === null);
}

function updatePrediction(data) {
  if (!modelProgress || !thermalCalibration?.points || !data?.frame) return;
  const readings = thermalCalibration.points.map(point => {
    const center = centeredPredictionRoi(data.frame, point.thermal);
    return { name: point.name, center, temperature: thermalRoiMedian(data.frame, center) };
  });
  readings.forEach(reading => { predictionBaselines[reading.name] = Math.min(predictionBaselines[reading.name] ?? reading.temperature, reading.temperature); });
  let selected = readings.reduce((best, reading) => reading.temperature - predictionBaselines[reading.name] > best.temperature - predictionBaselines[best.name] ? reading : best);
  if (selected.temperature - predictionBaselines[selected.name] < 2) selected = readings.reduce((best, reading) => reading.temperature > best.temperature ? reading : best);
  selectedPredictionBurner = selected;
  const now = Date.now() / 1000;
  predictionSamples.push({ time: now, temperature: selected.temperature, burner: selected.name });
  predictionSamples = predictionSamples.filter(sample => now - sample.time <= 120 && sample.burner === selected.name);
  const slope = recentSlope(predictionSamples);
  const target = modelProgress.target_temperature_c || 83;
  const baseline = predictionBaselines[selected.name];
  const progress = Math.max(0, Math.min(100, 100 * (selected.temperature - baseline) / Math.max(1, target - baseline)));
  let state = 'Heating';
  if (selected.temperature < target - 25) state = slope > .5 ? 'Still · warming' : 'Still / idle';
  else if (selected.temperature < target - 7) state = 'Approaching simmer';
  else if (selected.temperature < target) state = 'Simmer / near boil';
  else state = 'Boil range reached';
  let eta = null;
  const sampleSpan = predictionSamples.length ? predictionSamples[predictionSamples.length - 1].time - predictionSamples[0].time : 0;
  const measuredRise = selected.temperature - baseline;
  if (selected.temperature >= target) eta = 0;
  else if (slope > .25 && sampleSpan >= 15 && measuredRise >= 1.5) eta = Math.min(99 * 60 + 59, 60 * (target - selected.temperature) / slope);
  const confidence = modelProgress.analyzed_runs >= 10 && sampleSpan >= 30 ? 'Developing' : modelProgress.analyzed_runs >= 4 && sampleSpan >= 20 ? 'Low' : 'Very low';
  const signalReady = eta !== null;
  predictionEta.textContent = eta === null ? '--:--' : formatDuration(eta);
  predictionState.textContent = state;
  predictionTemperature.textContent = `${displayTemperature(selected.temperature)} / ${displayTemperature(target)}`;
  predictionSlope.textContent = displayHeatingRate(slope);
  predictionBurner.textContent = `${selected.name} (auto)`;
  predictionConfidence.textContent = signalReady ? confidence : 'Waiting for signal';
  waterPredictionCard.classList.toggle('waiting-signal', !signalReady);
  predictionProgress.style.width = `${progress}%`;
  predictionSummary.textContent = eta === null ? 'Collecting a stable heating trend before estimating an ETA.' : eta === 0 ? 'The calibrated pot region has reached the learned rolling-boil temperature range.' : `If the recent heating rate continues, the baseline expects the boil range in about ${formatDuration(eta)}.`;
  updateEggPrediction(selected, slope);
  updatePastaPrediction(selected, slope, target, eta, state, progress);
  drawMedianRoiOverlay();
}

async function loadModelProgress() {
  try {
    const response = await fetch('/api/model/progress', { cache: 'no-store' });
    if (!response.ok) throw new Error(`status ${response.status}`);
    modelProgress = await response.json();
    predictionModel.textContent = modelProgress.model;
    predictionTraining.textContent = `${modelProgress.analyzed_runs} runs · ${Number(modelProgress.training_frames).toLocaleString()} frames`;
  } catch (error) {
    predictionModel.textContent = 'Baseline unavailable'; predictionSummary.textContent = `Model progress error: ${error.message}`;
  }
}

function projectPoint(matrix, x, y) {
  const scale = matrix[2][0] * x + matrix[2][1] * y + matrix[2][2];
  return [(matrix[0][0] * x + matrix[0][1] * y + matrix[0][2]) / scale,
    (matrix[1][0] * x + matrix[1][1] * y + matrix[1][2]) / scale];
}

function solveLinear(matrix, values) {
  const size = values.length;
  for (let column = 0; column < size; column += 1) {
    let pivot = column;
    for (let row = column + 1; row < size; row += 1) if (Math.abs(matrix[row][column]) > Math.abs(matrix[pivot][column])) pivot = row;
    [matrix[column], matrix[pivot]] = [matrix[pivot], matrix[column]];
    [values[column], values[pivot]] = [values[pivot], values[column]];
    if (Math.abs(matrix[column][column]) < 1e-9) throw new Error('Calibration points do not form a usable cooktop plane');
    const divisor = matrix[column][column];
    for (let item = column; item < size; item += 1) matrix[column][item] /= divisor;
    values[column] /= divisor;
    for (let row = 0; row < size; row += 1) {
      if (row === column) continue;
      const factor = matrix[row][column];
      for (let item = column; item < size; item += 1) matrix[row][item] -= factor * matrix[column][item];
      values[row] -= factor * values[column];
    }
  }
  return values;
}

function homographyFromPoints(points) {
  const equations = []; const values = [];
  points.forEach(({ thermal: [x, y], rgb: [u, v] }) => {
    equations.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); values.push(u);
    equations.push([0, 0, 0, x, y, 1, -v * x, -v * y]); values.push(v);
  });
  const h = solveLinear(equations, values);
  return [[h[0], h[1], h[2]], [h[3], h[4], h[5]], [h[6], h[7], 1]];
}

function drawCalibratedThermal(ctx, data) {
  const width = thermalCalibration.rgb_width;
  const height = thermalCalibration.rgb_height;
  if (thermal.width !== width) thermal.width = width;
  if (thermal.height !== height) thermal.height = height;
  ctx.clearRect(0, 0, width, height);
  for (let y = 0; y < data.height; y += 1) {
    for (let x = 0; x < data.width; x += 1) {
      const value = data.frame[y * data.width + x];
      const color = heatColor(cookingScalePosition(value));
      const corners = [[x - .5, y - .5], [x + .5, y - .5], [x + .5, y + .5], [x - .5, y + .5]]
        .map(point => projectPoint(thermalCalibration.homography, ...point));
      ctx.beginPath(); ctx.moveTo(...corners[0]);
      corners.slice(1).forEach(point => ctx.lineTo(...point));
      ctx.closePath(); ctx.fillStyle = `rgb(${color.join(',')})`; ctx.fill();
    }
  }
}

function drawThermal(data) {
  const ctx = thermal.getContext('2d');
  if (thermalCalibration?.homography) {
    drawCalibratedThermal(ctx, data);
    labelCookingScale();
    return;
  }
  // Rotate 90 degrees clockwise, then mirror horizontally to match the cook-facing RGB view.
  const outputWidth = data.height;
  const outputHeight = data.width;
  if (thermal.width !== outputWidth) thermal.width = outputWidth;
  if (thermal.height !== outputHeight) thermal.height = outputHeight;
  const image = ctx.createImageData(outputWidth, outputHeight);
  data.frame.forEach((temperature, sourceIndex) => {
    const sourceX = sourceIndex % data.width;
    const sourceY = Math.floor(sourceIndex / data.width);
    const rotatedX = data.height - 1 - sourceY;
    const rotatedY = sourceX;
    const destinationX = outputWidth - 1 - rotatedX;
    const destinationIndex = rotatedY * outputWidth + destinationX;
    const color = heatColor(cookingScalePosition(temperature));
    image.data.set([...color, 255], destinationIndex * 4);
  });
  ctx.putImageData(image, 0, 0);
  labelCookingScale();
}

function thermalDisplayMetrics() {
  const viewerRect = document.querySelector('.viewer').getBoundingClientRect();
  const box = thermal.getBoundingClientRect();
  const cover = activeView === 'split';
  const scale = cover ? Math.max(box.width / thermal.width, box.height / thermal.height) : Math.min(box.width / thermal.width, box.height / thermal.height);
  const renderedWidth = thermal.width * scale; const renderedHeight = thermal.height * scale;
  return {
    viewerRect, scale,
    offsetX: box.left - viewerRect.left + (box.width - renderedWidth) / 2,
    offsetY: box.top - viewerRect.top + (box.height - renderedHeight) / 2,
  };
}

function rawPixelCanvasPoint(x, y) {
  if (thermalCalibration?.homography) return projectPoint(thermalCalibration.homography, x, y);
  return [y + .5, x + .5];
}

function positionThermalMarker(marker, x, y) {
  const point = rawPixelCanvasPoint(x, y); const metrics = thermalDisplayMetrics();
  const markerX = metrics.offsetX + point[0] * metrics.scale;
  const markerY = metrics.offsetY + point[1] * metrics.scale;
  marker.style.left = `${markerX}px`;
  marker.style.top = `${markerY}px`;

  const labelElement = marker.querySelector('span');
  const padding = 8;
  const gap = 13;
  labelElement.style.maxWidth = `${Math.max(80, metrics.viewerRect.width - padding * 2)}px`;
  const labelWidth = labelElement.offsetWidth;
  const labelHeight = labelElement.offsetHeight;
  const minLeft = padding - markerX;
  const maxLeft = metrics.viewerRect.width - padding - markerX - labelWidth;
  const minTop = padding - markerY;
  const maxTop = metrics.viewerRect.height - padding - markerY - labelHeight;
  const preferredLeft = markerX + gap + labelWidth <= metrics.viewerRect.width - padding ? gap : -gap - labelWidth;
  const preferredTop = markerY - gap - labelHeight >= padding ? -gap - labelHeight : gap;
  labelElement.style.left = `${Math.max(minLeft, Math.min(maxLeft, preferredLeft))}px`;
  labelElement.style.top = `${Math.max(minTop, Math.min(maxTop, preferredTop))}px`;
}

function updateThermalMarkers(data = latestThermalData) {
  const visibleView = ['thermal', 'split', 'overlay'].includes(activeView);
  hottestMarker.hidden = !preferences.showHottestPixel || !visibleView || !data?.frame;
  selectedPixelMarker.hidden = !preferences.inspectThermalPixel || !visibleView || !selectedThermalPixel || !data?.frame;
  if (!data?.frame) return;
  if (!hottestMarker.hidden) {
    const hottestIndex = data.frame.reduce((best, value, index, values) => value > values[best] ? index : best, 0);
    const x = hottestIndex % data.width; const y = Math.floor(hottestIndex / data.width);
    hottestMarkerLabel.textContent = displayTemperature(data.frame[hottestIndex]);
    positionThermalMarker(hottestMarker, x, y);
  }
  if (!selectedPixelMarker.hidden) {
    const index = selectedThermalPixel.y * data.width + selectedThermalPixel.x;
    selectedPixelLabel.textContent = `Pixel (${selectedThermalPixel.x},${selectedThermalPixel.y}) · ${displayTemperature(data.frame[index])}`;
    positionThermalMarker(selectedPixelMarker, selectedThermalPixel.x, selectedThermalPixel.y);
  }
}

function selectThermalPixel(event) {
  if (event.target.closest('.view-tabs') || !preferences.inspectThermalPixel || calibrationSession || !['thermal', 'split', 'overlay'].includes(activeView) || !latestThermalData?.frame) return;
  const metrics = thermalDisplayMetrics();
  const sourceX = (event.clientX - metrics.viewerRect.left - metrics.offsetX) / metrics.scale;
  const sourceY = (event.clientY - metrics.viewerRect.top - metrics.offsetY) / metrics.scale;
  if (sourceX < 0 || sourceY < 0 || sourceX >= thermal.width || sourceY >= thermal.height) return;
  if (thermalCalibration?.homography) {
    let best = { x: 0, y: 0, distance: Infinity };
    for (let y = 0; y < latestThermalData.height; y += 1) for (let x = 0; x < latestThermalData.width; x += 1) {
      const point = rawPixelCanvasPoint(x, y); const distance = (point[0] - sourceX) ** 2 + (point[1] - sourceY) ** 2;
      if (distance < best.distance) best = { x, y, distance };
    }
    selectedThermalPixel = { x: best.x, y: best.y };
  } else selectedThermalPixel = { x: Math.max(0, Math.min(31, Math.floor(sourceY))), y: Math.max(0, Math.min(23, Math.floor(sourceX))) };
  updateThermalMarkers();
}

async function updateThermal() {
  if (!['thermal', 'split', 'overlay'].includes(activeView) && !calibrationSession && currentPage !== 'livePage') return;
  if (thermalRequestInFlight) return;
  thermalRequestInFlight = true;
  try {
    const response = await fetchWithTimeout('/api/thermal', { cache: 'no-store' }, 2000);
    if (!response.ok) throw new Error(`status ${response.status}`);
    const data = await response.json();
    if (!data.available) throw new Error(data.error || 'No frame received');
    latestThermalData = data;
    updatePrediction(data);
    if (calibrationSession?.index === -1) calibrationAction.disabled = false;
    const thermalVisible = ['thermal', 'split', 'overlay'].includes(activeView);
    if (thermalVisible || calibrationSession) {
      drawThermal(data);
      updateThermalMarkers(data);
    }
    thermalEmpty.hidden = true;
    thermalScale.hidden = !thermalVisible;
    const age = data.last_frame_age_seconds ?? 0;
    message(data.healthy ? `Thermal live · frame ${age.toFixed(1)}s old` : `Thermal frame stale · ${age.toFixed(1)}s old`, !data.healthy);
    updateDebug();
  } catch (error) {
    thermalEmpty.hidden = !['thermal', 'split', 'overlay'].includes(activeView);
    thermalEmpty.querySelector('span').textContent = error.message;
    thermalScale.hidden = true;
    message(`Thermal unavailable: ${error.message}. Camera remains available.`, true);
    debugThermal.textContent = `Error · ${error.message}`;
  } finally {
    thermalRequestInFlight = false;
  }
}

function hottestChangedPoint(baseline, current) {
  const changes = current.map((value, index) => value - baseline[index]);
  const maximum = Math.max(...changes);
  if (maximum < 4) throw new Error('Not enough heat detected yet. Wait a little longer and try again.');
  const threshold = Math.max(3, maximum * .65);
  let total = 0; let weightedX = 0; let weightedY = 0;
  changes.forEach((change, index) => {
    if (change < threshold) return;
    const weight = change - threshold + .1;
    total += weight; weightedX += (index % 32) * weight; weightedY += Math.floor(index / 32) * weight;
  });
  return [weightedX / total, weightedY / total];
}

function renderCalibrationProgress() {
  calibrationProgress.innerHTML = BURNERS.map((_, index) => `<i class="${index < calibrationSession.points.length ? 'done' : ''}"></i>`).join('');
}

function showBurnerStep() {
  const burner = BURNERS[calibrationSession.index];
  calibrationStep.textContent = `STEP ${calibrationSession.index + 1} OF 4 · ${burner.toUpperCase()}`;
  calibrationTitle.textContent = `Map the ${burner} burner`;
  calibrationText.textContent = `Turn all other burners off. Click the center of the ${burner} burner in the camera image, then heat it on low or medium and wait for a clear warm spot.`;
  calibrationAction.textContent = 'Capture thermal hot spot';
  calibrationAction.disabled = true;
  calibrationMarker.hidden = true;
  renderCalibrationProgress();
}

function startCalibration() {
  if (!cameraReady()) { message('Connect the RGB camera before calibration.', true); return; }
  selectView('camera');
  document.querySelector('.viewer').classList.add('calibrating');
  calibrationSession = { index: -1, points: [], baseline: null, rgb: null };
  calibrationPanel.hidden = false;
  calibrationStep.textContent = 'THERMAL ALIGNMENT · BASELINE';
  calibrationTitle.textContent = 'Start with a cold cooktop';
  calibrationText.textContent = 'Turn every burner off and let the cooktop cool. Stay present, then capture the cold thermal baseline.';
  calibrationAction.textContent = 'Capture cold baseline';
  calibrationAction.disabled = !latestThermalData?.frame;
  calibrationBack.hidden = true;
  calibrationProgress.innerHTML = BURNERS.map(() => '<i></i>').join('');
  clearInterval(thermalTimer);
  thermalTimer = setInterval(updateThermal, 250);
  updateThermal();
}

function stopCalibration() {
  calibrationSession = null;
  calibrationPanel.hidden = true;
  calibrationMarker.hidden = true;
  document.querySelector('.viewer').classList.remove('calibrating');
  if (activeView === 'camera') { clearInterval(thermalTimer); thermalTimer = null; }
}

function videoPointFromClick(event) {
  const source = cameraElement(); const dimensions = cameraDimensions();
  const rect = source.getBoundingClientRect();
  const sourceWidth = dimensions.width; const sourceHeight = dimensions.height;
  const scale = Math.max(rect.width / sourceWidth, rect.height / sourceHeight);
  const visibleWidth = sourceWidth * scale; const visibleHeight = sourceHeight * scale;
  const cropX = (visibleWidth - rect.width) / 2; const cropY = (visibleHeight - rect.height) / 2;
  return [(event.clientX - rect.left + cropX) / scale, (event.clientY - rect.top + cropY) / scale];
}

function selectCalibrationPoint(event) {
  if (!calibrationSession || calibrationSession.index < 0) return;
  calibrationSession.rgb = videoPointFromClick(event);
  const dimensions = cameraDimensions();
  if (calibrationSession.rgb[0] < 0 || calibrationSession.rgb[0] > dimensions.width || calibrationSession.rgb[1] < 0 || calibrationSession.rgb[1] > dimensions.height) {
    calibrationText.textContent = 'Click inside the visible camera image, not the dark letterbox area.';
    return;
  }
  const viewerRect = document.querySelector('.viewer').getBoundingClientRect();
  calibrationMarker.style.left = `${event.clientX - viewerRect.left}px`;
  calibrationMarker.style.top = `${event.clientY - viewerRect.top}px`;
  calibrationMarker.hidden = false;
  calibrationAction.disabled = false;
  calibrationText.textContent = `${BURNERS[calibrationSession.index]} center selected. Heat only this burner, wait for the pot or burner to become clearly warm, then capture the hot spot.`;
}
video.addEventListener('click', selectCalibrationPoint);
remoteVideo.addEventListener('click', selectCalibrationPoint);
document.querySelector('.viewer').addEventListener('click', selectThermalPixel);

calibrationAction.addEventListener('click', async () => {
  try {
    if (!latestThermalData?.frame) throw new Error('No live thermal frame is available');
    if (calibrationSession.index < 0) {
      calibrationSession.baseline = [...latestThermalData.frame];
      calibrationSession.index = 0;
      showBurnerStep();
      return;
    }
    if (!calibrationSession.rgb) throw new Error('Click the burner center in the camera image first');
    const thermalPoint = hottestChangedPoint(calibrationSession.baseline, latestThermalData.frame);
    calibrationSession.points.push({ name: BURNERS[calibrationSession.index], rgb: calibrationSession.rgb, thermal: thermalPoint });
    calibrationSession.baseline = [...latestThermalData.frame];
    calibrationSession.index += 1;
    calibrationSession.rgb = null;
    if (calibrationSession.index < BURNERS.length) { showBurnerStep(); return; }
    const homography = homographyFromPoints(calibrationSession.points);
    const dimensions = cameraDimensions();
    const payload = { homography, points: calibrationSession.points, rgb_width: dimensions.width, rgb_height: dimensions.height, thermal_width: 32, thermal_height: 24, rgb_flipped: flipped };
    const response = await fetch('/api/thermal-calibration', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!response.ok) throw new Error(`Could not save calibration (${response.status})`);
    thermalCalibration = payload;
    calibrationState.textContent = 'Calibrated · saved locally';
    stopCalibration(); selectView('overlay'); updateThermal();
    message('Thermal alignment saved. Turn every burner off and verify the overlay.', false);
  } catch (error) { message(error.message, true); calibrationText.textContent = error.message; }
});

document.querySelector('#calibrateThermal').addEventListener('click', startCalibration);
document.querySelector('#closeCalibration').addEventListener('click', stopCalibration);

async function loadCalibration() {
  try {
    const response = await fetch('/api/thermal-calibration', { cache: 'no-store' });
    const data = await response.json();
    if (data.calibrated) { thermalCalibration = data; calibrationState.textContent = 'Calibrated · saved locally'; }
  } catch (_) { /* The site remains usable without saved alignment. */ }
}

function selectView(view) {
  activeView = view;
  const usesCamera = ['camera', 'split', 'overlay'].includes(view);
  const usesThermal = ['thermal', 'split', 'overlay'].includes(view);
  const viewer = document.querySelector('.viewer');
  viewer.classList.remove('view-camera', 'view-thermal', 'view-split', 'view-overlay');
  viewer.classList.add(`view-${view}`);
  viewer.classList.toggle('pixel-inspector', preferences.inspectThermalPixel && ['thermal', 'split', 'overlay'].includes(view));
  video.hidden = USE_SHARED_PI_CAMERA || !usesCamera;
  remoteVideo.hidden = !USE_SHARED_PI_CAMERA || !usesCamera;
  thermal.hidden = !usesThermal;
  drawMedianRoiOverlay();
  live.hidden = !usesCamera || view === 'split' || !cameraReady();
  empty.hidden = !usesCamera || cameraReady();
  document.querySelectorAll('.view-tab').forEach(button => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  clearInterval(thermalTimer);
  thermalTimer = usesThermal || currentPage === 'livePage' ? setInterval(updateThermal, 250) : null;
  thermalEmpty.hidden = !usesThermal;
  thermalScale.hidden = true;
  if (usesThermal) updateThermal(); else message(cameraReady() ? 'Camera ready. Frame still water inside the oval.' : 'Waiting for camera access.');
  updateThermalMarkers();
  updateDebug();
}

function orientationKey() {
  const id = 'raspberry-pi-shared-c920';
  return `cookalong-camera-flipped:${id}`;
}

function applyOrientation(value) {
  flipped = value;
  video.classList.toggle('flipped', flipped);
  remoteVideo.classList.toggle('flipped', flipped);
  rotate.setAttribute('aria-pressed', String(flipped));
  rotate.querySelector('b').textContent = flipped ? 'Cook-facing view' : 'Camera-facing view';
  rotate.querySelector('small').textContent = flipped ? 'Rotated 180°' : 'Original orientation';
}

function message(text, error = false) {
  status.textContent = text;
  status.style.color = error ? '#a13d34' : '';
}

function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function updateRunClock() {
  runClock.textContent = formatDuration(runStartedAt ? (Date.now() - runStartedAt) / 1000 : 0);
}

function updateDebug(recorderMessage) {
  const settings = cameraTrack?.getSettings?.() || {};
  const dimensions = cameraDimensions();
  if (USE_SHARED_PI_CAMERA && cameraReady()) debugCamera.textContent = `${dimensions.width}×${dimensions.height} · shared Pi C920${Number.isFinite(remoteFrameAge) ? ` · ${remoteFrameAge.toFixed(2)}s old` : ''}`;
  else debugCamera.textContent = settings.width ? `${settings.width}×${settings.height} @ ${Math.round(settings.frameRate || 0)}fps` : 'Not connected';
  if (latestThermalData?.available) debugThermal.textContent = `${latestThermalData.width}×${latestThermalData.height} · ${latestThermalData.healthy ? 'healthy' : 'unhealthy'}`;
  else if (!runStartedAt) debugThermal.textContent = 'Waiting for data';
  const thermalAge = latestThermalData?.last_frame_age_seconds;
  if (Number.isFinite(thermalAge)) debugThermalAge.textContent = `${thermalAge.toFixed(3)}s`;
  else if (!runStartedAt) debugThermalAge.textContent = '—';
  debugMode.textContent = `${activeView} · ${label.replace('-', ' ')}`;
  debugFrames.textContent = String(runFrameCount);
  if (recorderMessage) debugRecorder.textContent = recorderMessage;
}

function applyPreferences() {
  document.documentElement.style.setProperty('--overlay-opacity', String(preferences.overlayOpacity / 100));
  defaultViewSetting.value = preferences.defaultView;
  overlayOpacitySetting.value = String(preferences.overlayOpacity);
  overlayOpacityValue.textContent = `${preferences.overlayOpacity}%`;
  predictionWindowSetting.value = String(preferences.predictionWindow);
  showDiagnosticsSetting.checked = preferences.showDiagnostics;
  showHottestPixelSetting.checked = preferences.showHottestPixel;
  showMedianRoiSetting.checked = preferences.showMedianRoi;
  inspectThermalPixelSetting.checked = preferences.inspectThermalPixel;
  debugPanel.hidden = !preferences.showDiagnostics;
  document.querySelectorAll('[data-temperature-unit]').forEach(button => button.classList.toggle('active', button.dataset.temperatureUnit === preferences.temperatureUnit));
  labelCookingScale();
  document.querySelector('.viewer').classList.toggle('pixel-inspector', preferences.inspectThermalPixel && ['thermal', 'split', 'overlay'].includes(activeView));
  updateThermalMarkers();
  drawMedianRoiOverlay();
  if (latestThermalData?.frame) updatePrediction(latestThermalData);
}

function savePreferences(messageText = 'Preferences saved locally.') {
  localStorage.setItem('cookalong-preferences', JSON.stringify(preferences));
  applyPreferences();
  settingsStatus.textContent = messageText;
}

async function cameras() {
  const devices = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput');
  const current = stream?.getVideoTracks()[0]?.getSettings().deviceId;
  camera.innerHTML = '';
  devices.forEach((device, i) => {
    const option = new Option(device.label || `Camera ${i + 1}`, device.deviceId);
    option.selected = device.deviceId === current;
    camera.add(option);
  });
  camera.disabled = devices.length < 2;
}

async function publishRelayFrame() {
  // A Pi-local recording already JPEG-encodes a full-resolution frame every second.
  // Pause the optional mobile-view relay during that run to keep Chromium responsive.
  if (USE_SHARED_PI_CAMERA || runStartedAt || relayPublishInFlight || !video.videoWidth) return;
  relayPublishInFlight = true;
  try {
    const scale = Math.min(1, RELAY_MAX_WIDTH / video.videoWidth);
    const width = Math.round(video.videoWidth * scale);
    const height = Math.round(video.videoHeight * scale);
    if (relayCanvas.width !== width) relayCanvas.width = width;
    if (relayCanvas.height !== height) relayCanvas.height = height;
    relayCanvas.getContext('2d').drawImage(video, 0, 0, width, height);
    const blob = await canvasToBlob(relayCanvas, 'image/jpeg', .68, 2000);
    const response = await fetchWithTimeout('/api/live/rgb', { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: blob }, 2000);
    if (!response.ok) throw new Error(`relay publish failed (${response.status})`);
  } catch (error) {
    updateDebug(`Relay warning · ${error.message}`);
  } finally { relayPublishInFlight = false; }
}

function startRelayPublisher() {
  clearInterval(relayPublishTimer);
  relayPublishTimer = setInterval(publishRelayFrame, 250);
  publishRelayFrame();
}

async function refreshRemoteFrame() {
  if (!USE_SHARED_PI_CAMERA || relayRefreshInFlight) return;
  relayRefreshInFlight = true;
  let nextUrl = null;
  try {
    const response = await fetchWithTimeout('/api/live/rgb', { cache: 'no-store' }, 2000);
    if (!response.ok) throw new Error(response.status === 503 ? 'Waiting for the Raspberry Pi camera' : `camera relay failed (${response.status})`);
    remoteFrameAge = Number(response.headers.get('X-CookAlong-Frame-Age'));
    nextUrl = URL.createObjectURL(await response.blob());
    const previousUrl = remoteFrameUrl;
    remoteVideo.src = nextUrl;
    await remoteVideo.decode();
    remoteFrameUrl = nextUrl; nextUrl = null;
    if (previousUrl) URL.revokeObjectURL(previousUrl);
    empty.hidden = true; empty.style.display = 'none';
    live.hidden = activeView === 'split' || !['camera', 'overlay'].includes(activeView);
    capture.disabled = false; rotate.disabled = false; runToggle.disabled = false;
    if (!remoteRelayConnected) {
      remoteRelayConnected = true;
      message('Connected to the Raspberry Pi C920 camera.');
      updateDebug('Shared C920 ready');
    } else updateDebug();
  } catch (error) {
    if (nextUrl) URL.revokeObjectURL(nextUrl);
    remoteRelayConnected = false;
    if (remoteFrameUrl) URL.revokeObjectURL(remoteFrameUrl);
    remoteFrameUrl = null; remoteFrameAge = null;
    remoteVideo.removeAttribute('src');
    empty.hidden = false; empty.style.display = '';
    live.hidden = true; capture.disabled = true;
    if (!runStartedAt) runToggle.disabled = true;
    message(error.message, true);
    updateDebug('Waiting for Pi camera relay');
  } finally { relayRefreshInFlight = false; }
}

function startRemoteCamera() {
  camera.innerHTML = '';
  camera.add(new Option('Raspberry Pi C920 (shared)', 'pi-shared', true, true));
  camera.disabled = true; zoomControl.hidden = true;
  start.textContent = 'Reconnect shared camera';
  applyOrientation(localStorage.getItem(orientationKey()) !== 'false');
  clearInterval(relayRefreshTimer);
  relayRefreshTimer = setInterval(refreshRemoteFrame, 250);
  refreshRemoteFrame();
}

async function enable(deviceId) {
  if (USE_SHARED_PI_CAMERA) { startRemoteCamera(); return; }
  stream?.getTracks().forEach(track => track.stop());
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { deviceId: deviceId ? { exact: deviceId } : undefined, width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30, max: 30 } },
      audio: false
    });
    video.srcObject = stream;
    await video.play();
    const track = stream.getVideoTracks()[0];
    cameraTrack = track;
    const capabilities = track.getCapabilities?.() || {};
    if (capabilities.zoom && Number.isFinite(capabilities.zoom.min)) {
      const requestedZoom = capabilities.zoom.min;
      localStorage.setItem('cookalong-camera-zoom', String(requestedZoom));
      cameraZoom.min = capabilities.zoom.min; cameraZoom.max = capabilities.zoom.max;
      cameraZoom.step = capabilities.zoom.step || 1; cameraZoom.value = requestedZoom;
      zoomValue.textContent = `${(requestedZoom / capabilities.zoom.min).toFixed(2)}×`;
      zoomControl.hidden = false;
      try { await track.applyConstraints({ advanced: [{ zoom: requestedZoom }] }); }
      catch (_) { /* The camera may report zoom support but reject browser constraints. */ }
    } else zoomControl.hidden = true;
    const stored = localStorage.getItem(orientationKey());
    applyOrientation(stored === null ? true : stored === 'true');
    empty.hidden = true;
    empty.style.display = 'none';
    live.hidden = false;
    capture.disabled = false;
    rotate.disabled = false;
    runToggle.disabled = false;
    await cameras();
    updateDebug('Ready');
    message('Camera ready. Frame still water inside the oval.');
  } catch (error) {
    updateDebug(`Camera error · ${error.message}`);
    message(`Camera unavailable: ${error.message}`, true);
  }
}

function canvasJpeg() {
  const dimensions = cameraDimensions();
  canvas.width = dimensions.width; canvas.height = dimensions.height;
  canvas.getContext('2d').drawImage(cameraElement(), 0, 0);
  return canvasToBlob(canvas, 'image/jpeg', .9);
}

async function recordRunFrame() {
  updateRunClock();
  if (!runStartedAt || runFrameInFlight || !cameraReady()) return;
  runFrameInFlight = true;
  try {
    const blob = await canvasJpeg();
    const response = await fetchWithTimeout('/api/runs/frame', {
      method: 'POST',
      headers: { 'Content-Type': 'image/jpeg', 'X-Client-Time-Ms': String(Date.now()) },
      body: blob,
    });
    if (!response.ok) throw new Error(`frame save failed (${response.status})`);
    const result = await response.json();
    runFrameCount = Number(result.sequence || 0);
    debugThermal.textContent = `${result.thermal_width}×${result.thermal_height} · ${result.thermal_healthy ? 'healthy' : 'unhealthy'}`;
    debugThermalAge.textContent = Number.isFinite(result.thermal_age_seconds) ? `${result.thermal_age_seconds.toFixed(3)}s` : '—';
    runStatus.textContent = `Recording · ${runFrameCount} synchronized pairs`;
    updateDebug('Recording normally');
  } catch (error) {
    runStatus.textContent = `Recording warning: ${error.message}`;
    updateDebug(`Warning · ${error.message}`);
  } finally { runFrameInFlight = false; }
}

async function startRun() {
  if (!cameraReady()) { message('Enable the RGB camera before recording.', true); return; }
  const response = await fetchWithTimeout('/api/runs/start', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ label }) });
  if (!response.ok) throw new Error(`Could not start run (${response.status})`);
  runStartedAt = Date.now(); runFrameCount = 0;
  runToggle.classList.add('active'); runToggle.querySelector('span').textContent = 'Stop cooking run';
  runStatus.textContent = 'Recording · waiting for first paired frame';
  updateRunClock(); updateDebug('Starting recorder');
  runTimer = setInterval(recordRunFrame, 1000);
  recordRunFrame();
}

async function stopRun() {
  clearInterval(runTimer); runTimer = null;
  const response = await fetchWithTimeout('/api/runs/stop', { method: 'POST' });
  if (!response.ok) throw new Error(`Could not stop run (${response.status})`);
  const result = await response.json();
  runStartedAt = null;
  runClock.textContent = formatDuration(result.duration_seconds);
  runToggle.classList.remove('active'); runToggle.querySelector('span').textContent = 'Start cooking run';
  runStatus.textContent = `Saved ${result.run_id} · ${result.frame_count} paired frames`;
  updateDebug('Saved successfully');
  message(`Cooking run saved: ${result.run_id}`);
}

async function restoreActiveRun() {
  try {
    const response = await fetchWithTimeout('/api/runs/status', { cache: 'no-store' });
    if (!response.ok) return;
    const result = await response.json();
    if (!result.active || runStartedAt) return;
    runStartedAt = Date.now() - Number(result.duration_seconds || 0) * 1000;
    runFrameCount = Number(result.frame_count || 0);
    if (result.current_label) applyRunLabel(result.current_label);
    runToggle.classList.add('active');
    runToggle.querySelector('span').textContent = 'Stop cooking run';
    runStatus.textContent = `Recovered active run · ${runFrameCount} synchronized pairs`;
    clearInterval(runTimer);
    runTimer = setInterval(recordRunFrame, 1000);
    updateRunClock();
    recordRunFrame();
  } catch (error) {
    updateDebug(`Run recovery warning · ${error.message}`);
  }
}

runToggle.addEventListener('click', async () => {
  runToggle.disabled = true;
  try { if (runStartedAt) await stopRun(); else await startRun(); }
  catch (error) { message(error.message, true); runStatus.textContent = error.message; }
  finally { runToggle.disabled = false; }
});

start.addEventListener('click', () => enable());
document.querySelectorAll('.view-tab').forEach(button => button.addEventListener('click', () => selectView(button.dataset.view)));
camera.addEventListener('change', () => enable(camera.value));
cameraZoom.addEventListener('input', async () => {
  const value = Number(cameraZoom.value);
  zoomValue.textContent = `${(value / Number(cameraZoom.min)).toFixed(2)}×`;
  localStorage.setItem('cookalong-camera-zoom', String(value));
  try {
    await cameraTrack?.applyConstraints({ advanced: [{ zoom: value }] });
    calibrationState.textContent = 'Camera zoom changed · recalibrate';
  } catch (error) { message(`Could not change camera zoom: ${error.message}`, true); }
});
rotate.addEventListener('click', () => {
  applyOrientation(!flipped);
  localStorage.setItem(orientationKey(), String(flipped));
});
function applyRunLabel(nextLabel) {
  label = nextLabel;
  document.querySelectorAll('.label').forEach(button => button.classList.toggle('active', button.dataset.label === label));
  updateDebug();
}

async function selectRunLabel(nextLabel) {
  const previous = label;
  applyRunLabel(nextLabel);
  if (activeCustomRecipe && activeCustomRecipe.stages.some(stage => recipeStageLabel(activeCustomRecipe, stage) === nextLabel)) {
    customStageStartedAt = Date.now(); updateCustomRecipeState();
  }
  if (!runStartedAt) return;
  try {
    const response = await fetchWithTimeout('/api/runs/label', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ label }),
    });
    if (!response.ok) throw new Error(`label update failed (${response.status})`);
  } catch (error) {
    applyRunLabel(previous);
    message(error.message, true);
  }
}

document.querySelectorAll('.label').forEach(button => button.addEventListener('click', () => selectRunLabel(button.dataset.label)));
customStageLabels.addEventListener('click', event => {
  const button = event.target.closest('[data-label]');
  if (button) selectRunLabel(button.dataset.label);
});

capture.addEventListener('click', () => {
  if (!cameraReady()) return;
  capture.disabled = true;
  const dimensions = cameraDimensions();
  canvas.width = dimensions.width; canvas.height = dimensions.height;
  // Preserve the sensor's raw orientation in the training dataset. The orientation control is a
  // display preference, so samples from different users and earlier sessions remain consistent.
  canvas.getContext('2d').drawImage(cameraElement(), 0, 0);
  canvas.toBlob(async blob => {
    try {
      const response = await fetch('/api/captures', { method: 'POST', headers: { 'Content-Type': 'image/jpeg', 'X-Capture-Label': label }, body: blob });
      if (!response.ok) throw new Error(`save failed (${response.status})`);
      const result = await response.json();
      count += 1; countEl.textContent = count; bar.style.width = `${Math.min(100, count * 10)}%`;
      message(`Saved ${result.filename}`);
    } catch (error) {
      message(`Could not save photo: ${error.message}`, true);
    } finally { capture.disabled = false; }
  }, 'image/jpeg', .92);
});

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);
}

function formatRunDate(value) {
  if (!value) return 'Unknown date';
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

function recipeStageLabel(recipe, stage) {
  return `custom-${recipe.id.slice(0, 14)}-${stage.label}`.slice(0, 40);
}

function recipeCard(recipe, social = false) {
  const steps = recipe.instructions.slice(0, 4).map((step, index) => `<li><b>${index + 1}</b><span>${escapeHtml(step)}</span></li>`).join('');
  const extra = recipe.instructions.length > 4 ? `<small>+${recipe.instructions.length - 4} more instructions</small>` : '';
  const stages = recipe.stages.map(stage => `<span>${escapeHtml(stage.name)}</span>`).join('');
  return `<article class="recipe-card">
    <div class="recipe-card-top"><span>${social ? 'SHARED RECIPE' : recipe.shared ? 'SHARED' : 'PRIVATE'}</span><time>${escapeHtml(formatRunDate(recipe.created_at))}</time></div>
    <h2>${escapeHtml(recipe.name)}</h2><p class="recipe-byline">By ${escapeHtml(recipe.author)}</p>
    <p>${escapeHtml(recipe.description || 'A custom CookAlong recipe.')}</p>
    <ol>${steps}</ol>${extra}<div class="recipe-stage-pills">${stages}</div>
    <button type="button" data-use-recipe="${escapeHtml(recipe.id)}">Use in Live</button>
  </article>`;
}

function renderRecipeCollections() {
  recipeLibraryStatus.hidden = customRecipes.length > 0;
  recipeLibraryStatus.textContent = customRecipes.length ? '' : 'No custom recipes yet. Create your first recipe on the left.';
  recipeLibrary.innerHTML = customRecipes.map(recipe => recipeCard(recipe)).join('');
  const shared = customRecipes.filter(recipe => recipe.shared);
  socialStatus.hidden = shared.length > 0;
  socialStatus.textContent = shared.length ? '' : 'No recipes have been shared yet. Mark a recipe “Share in Social” when creating it.';
  socialRecipes.innerHTML = shared.map(recipe => recipeCard(recipe, true)).join('');
}

function refreshRecipeOptions() {
  predictorMode.querySelector('optgroup[data-custom-recipes]')?.remove();
  if (!customRecipes.length) return;
  const group = document.createElement('optgroup');
  group.label = 'My & shared recipes'; group.dataset.customRecipes = '';
  customRecipes.forEach(recipe => group.append(new Option(recipe.name, `custom:${recipe.id}`)));
  predictorMode.append(group);
}

async function loadRecipes() {
  recipeLibraryStatus.hidden = false; recipeLibraryStatus.textContent = 'Loading recipes…';
  socialStatus.hidden = false; socialStatus.textContent = 'Loading shared recipes…';
  const response = await fetchWithTimeout('/api/recipes', { cache: 'no-store' });
  if (!response.ok) throw new Error(`Could not load recipes (${response.status})`);
  const result = await response.json();
  customRecipes = Array.isArray(result.recipes) ? result.recipes : [];
  refreshRecipeOptions(); renderRecipeCollections();
  if (predictionMode.startsWith('custom:')) setPredictionMode(predictionMode);
}

function addRecipeField(container, type, value = '') {
  const row = document.createElement('div'); row.className = 'recipe-field-row';
  const input = document.createElement('input'); input.type = 'text'; input.maxLength = type === 'instruction' ? 240 : 50;
  input.placeholder = type === 'instruction' ? 'Describe this cooking step' : 'Name this recording stage'; input.value = value;
  input.dataset.recipeField = type; input.required = true;
  const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'remove-recipe-field'; remove.textContent = '×'; remove.setAttribute('aria-label', `Remove ${type}`);
  remove.addEventListener('click', () => { if (container.children.length > 1) row.remove(); });
  row.append(input, remove); container.append(row);
}

function initializeRecipeForm() {
  instructionFields.innerHTML = ''; stageFields.innerHTML = '';
  ['Prepare your ingredients and cookware.', 'Cook while watching for the visible change.', 'Turn off the heat and finish safely.'].forEach(value => addRecipeField(instructionFields, 'instruction', value));
  ['Preparation', 'Cooking', 'Done'].forEach(value => addRecipeField(stageFields, 'stage', value));
}

function useCustomRecipe(recipeId) {
  predictionMode = `custom:${recipeId}`;
  localStorage.setItem('cookalong-prediction-mode', predictionMode);
  location.hash = 'live'; showPage('livePage'); setPredictionMode(predictionMode);
}

function renderCustomRecipe(recipe, selectFirstStage = true) {
  activeCustomRecipe = recipe;
  customInstructionsHeading.textContent = recipe.name;
  customInstructionsList.innerHTML = recipe.instructions.map((instruction, index) => `<li><b>Step ${index + 1}</b><span>${escapeHtml(instruction)}</span></li>`).join('');
  customPredictionAuthor.textContent = `Recipe by ${recipe.author}`;
  customPredictionHeading.textContent = recipe.name;
  customPredictionSummary.textContent = recipe.description || 'Follow the instructions and update the stage as you cook.';
  customStageLabels.innerHTML = recipe.stages.map((stage, index) => `<button class="label${index === 0 ? ' active' : ''}" data-custom-stage="${index}" data-label="${escapeHtml(recipeStageLabel(recipe, stage))}">${escapeHtml(stage.name)}</button>`).join('');
  customStageStartedAt = Date.now();
  if (selectFirstStage) applyRunLabel(recipeStageLabel(recipe, recipe.stages[0]));
  updateCustomRecipeState();
}

function updateCustomRecipeState() {
  if (!activeCustomRecipe) return;
  let index = activeCustomRecipe.stages.findIndex(stage => recipeStageLabel(activeCustomRecipe, stage) === label);
  if (index < 0) index = 0;
  customPredictionStageCount.textContent = `${index + 1} / ${activeCustomRecipe.stages.length}`;
  customPredictionStage.textContent = activeCustomRecipe.stages[index].name;
  customPredictionElapsed.textContent = formatDuration(customStageStartedAt ? (Date.now() - customStageStartedAt) / 1000 : 0);
  customPredictionProgress.style.width = `${100 * (index + 1) / activeCustomRecipe.stages.length}%`;
  customNextStage.disabled = index >= activeCustomRecipe.stages.length - 1;
  customNextStage.textContent = customNextStage.disabled ? 'Final stage reached' : `Next: ${activeCustomRecipe.stages[index + 1].name}`;
}

function renderHistory(data) {
  const analyzed = data.runs.filter(run => run.analyzed).length;
  document.querySelector('#historyRunCount').textContent = data.total_runs.toLocaleString();
  document.querySelector('#historyFrameCount').textContent = data.total_frames.toLocaleString();
  document.querySelector('#historyAnalyzedCount').textContent = analyzed.toLocaleString();
  historyStatus.hidden = data.runs.length > 0;
  if (!data.runs.length) { historyStatus.textContent = 'No cooking runs have been saved yet.'; historyList.innerHTML = ''; return; }
  historyList.innerHTML = data.runs.map(run => {
    const quality = run.quality;
    const issueCount = quality ? quality.missing_sequences + quality.missing_file_pairs + quality.stale_thermal_frames + quality.unhealthy_thermal_frames : null;
    const qualityText = issueCount === null ? 'Not analyzed' : issueCount === 0 ? 'All pairs healthy' : `${issueCount} quality warnings`;
    const stages = Object.entries(run.stages || {}).map(([name, frames]) => `<span>${escapeHtml(name.replace('-', ' '))}: ${Number(frames).toLocaleString()}</span>`).join('');
    return `<article class="run-row">
      <div><h2>${escapeHtml(run.run_id)}</h2><time>${escapeHtml(formatRunDate(run.started_at))}</time><div class="stage-pills">${stages || '<span>Labels pending analysis</span>'}</div></div>
      <dl><dt>Duration</dt><dd>${formatDuration(run.duration_seconds)}</dd><dt>Frames</dt><dd>${Number(run.frame_count || 0).toLocaleString()}</dd></dl>
      <dl><dt>Active burner</dt><dd>${escapeHtml(run.selected_burner || 'Unknown')}</dd><dt>Analysis</dt><dd>${run.analyzed ? 'Complete' : 'Pending'}</dd></dl>
      <dl><dt>Sensor quality</dt><dd class="${issueCount === 0 ? 'quality-good' : issueCount === null ? '' : 'quality-warn'}">${escapeHtml(qualityText)}</dd><dt>Initial label</dt><dd>${escapeHtml((run.initial_label || 'unknown').replace('-', ' '))}</dd></dl>
    </article>`;
  }).join('');
}

async function loadHistory() {
  historyStatus.hidden = false; historyStatus.textContent = 'Loading run history…';
  try {
    const response = await fetch('/api/runs/history', { cache: 'no-store' });
    if (!response.ok) throw new Error(`status ${response.status}`);
    renderHistory(await response.json());
  } catch (error) {
    historyList.innerHTML = '';
    historyStatus.textContent = `Could not load run history: ${error.message}`;
  }
}

function showPage(pageId) {
  currentPage = pageId;
  document.querySelector('#studioPage').hidden = pageId !== 'studioPage';
  document.querySelector('#livePage').hidden = pageId !== 'livePage';
  document.querySelector('#recipesPage').hidden = pageId !== 'recipesPage';
  document.querySelector('#socialPage').hidden = pageId !== 'socialPage';
  document.querySelector('#historyPage').hidden = pageId !== 'historyPage';
  document.querySelector('#settingsPage').hidden = pageId !== 'settingsPage';
  if (pageId === 'studioPage') document.querySelector('#calibrationViewerMount').append(visualColumn);
  if (pageId === 'livePage') liveVisualSlot.append(visualColumn);
  document.querySelectorAll('.page-tab').forEach(button => {
    const active = button.dataset.page === pageId;
    button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
  });
  if (pageId === 'historyPage') loadHistory();
  if (pageId === 'recipesPage' || pageId === 'socialPage') loadRecipes().catch(error => {
    const target = pageId === 'recipesPage' ? recipeLibraryStatus : socialStatus;
    target.hidden = false; target.textContent = error.message;
  });
  if (pageId === 'livePage') loadModelProgress();
  if (pageId !== 'historyPage') selectView(activeView);
}

function pageFromHash() {
  if (location.hash === '#live') return 'livePage';
  if (location.hash === '#recipes') return 'recipesPage';
  if (location.hash === '#social') return 'socialPage';
  if (location.hash === '#history') return 'historyPage';
  if (location.hash === '#settings') return 'settingsPage';
  return 'studioPage';
}

function setPredictionMode(mode) {
  const customId = mode.startsWith('custom:') ? mode.slice(7) : null;
  const customRecipe = customId ? customRecipes.find(recipe => recipe.id === customId) : null;
  predictionMode = ['water', 'eggs', 'pasta'].includes(mode) || customRecipe ? mode : 'water';
  predictorMode.value = predictionMode;
  const isCustom = Boolean(customRecipe);
  waterPredictionCard.hidden = predictionMode !== 'water'; eggPredictionCard.hidden = predictionMode !== 'eggs'; pastaPredictionCard.hidden = predictionMode !== 'pasta'; customPredictionCard.hidden = !isCustom;
  waterInstructions.hidden = predictionMode !== 'water'; eggInstructions.hidden = predictionMode !== 'eggs'; pastaInstructions.hidden = predictionMode !== 'pasta'; customInstructions.hidden = !isCustom;
  waterLabelControls.hidden = predictionMode !== 'water'; eggLabelControls.hidden = predictionMode !== 'eggs'; pastaLabelControls.hidden = predictionMode !== 'pasta'; customLabelControls.hidden = !isCustom;
  if (customRecipe && activeCustomRecipe?.id !== customRecipe.id) renderCustomRecipe(customRecipe, !runStartedAt);
  if (!customRecipe) activeCustomRecipe = null;
  localStorage.setItem('cookalong-prediction-mode', predictionMode);
  if (!runStartedAt) {
    const defaultLabels = { water: 'still-water', eggs: 'pan-preheating', pasta: 'water-heating' };
    applyRunLabel(defaultLabels[predictionMode]);
  }
  if (latestThermalData?.frame) updatePrediction(latestThermalData);
}

document.querySelectorAll('.page-tab').forEach(button => button.addEventListener('click', () => {
  const hashes = { studioPage: 'calibration', livePage: 'live', recipesPage: 'recipes', socialPage: 'social', historyPage: 'history', settingsPage: 'settings' };
  location.hash = hashes[button.dataset.page];
  showPage(button.dataset.page);
}));
document.querySelector('.brand').addEventListener('click', event => { event.preventDefault(); location.hash = 'calibration'; showPage('studioPage'); });
document.querySelector('#refreshHistory').addEventListener('click', loadHistory);
document.querySelector('#refreshRecipes').addEventListener('click', () => loadRecipes().catch(error => { recipeLibraryStatus.hidden = false; recipeLibraryStatus.textContent = error.message; }));
document.querySelector('#refreshSocial').addEventListener('click', () => loadRecipes().catch(error => { socialStatus.hidden = false; socialStatus.textContent = error.message; }));
document.querySelector('#addInstruction').addEventListener('click', () => { if (instructionFields.children.length < 20) addRecipeField(instructionFields, 'instruction'); });
document.querySelector('#addStage').addEventListener('click', () => { if (stageFields.children.length < 12) addRecipeField(stageFields, 'stage'); });
[recipeLibrary, socialRecipes].forEach(container => container.addEventListener('click', event => {
  const button = event.target.closest('[data-use-recipe]');
  if (button) useCustomRecipe(button.dataset.useRecipe);
}));
recipeForm.addEventListener('submit', async event => {
  event.preventDefault();
  const submit = recipeForm.querySelector('[type="submit"]'); submit.disabled = true;
  recipeFormStatus.textContent = 'Saving recipe…'; recipeFormStatus.style.color = '';
  try {
    const payload = {
      name: recipeName.value, author: recipeAuthor.value, description: recipeDescription.value,
      instructions: [...instructionFields.querySelectorAll('[data-recipe-field="instruction"]')].map(input => input.value),
      stages: [...stageFields.querySelectorAll('[data-recipe-field="stage"]')].map(input => input.value),
      shared: recipeShared.checked,
    };
    const response = await fetchWithTimeout('/api/recipes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!response.ok) throw new Error(`Could not save recipe (${response.status})`);
    const saved = await response.json(); const author = recipeAuthor.value;
    recipeName.value = ''; recipeDescription.value = ''; recipeAuthor.value = author; initializeRecipeForm();
    recipeFormStatus.textContent = `Saved ${saved.name}. It is ready in Live${saved.shared ? ' and Social' : ''}.`;
    await loadRecipes();
  } catch (error) {
    recipeFormStatus.textContent = error.message; recipeFormStatus.style.color = '#a13d34';
  } finally { submit.disabled = false; }
});
predictorMode.addEventListener('change', () => setPredictionMode(predictorMode.value));
eggTimerToggle.addEventListener('click', () => {
  eggStartedAt = eggStartedAt ? null : Date.now();
  if (eggStartedAt) document.querySelector('[data-label="egg-added"]').click();
  if (latestThermalData?.frame) updatePrediction(latestThermalData);
});
pastaTimerToggle.addEventListener('click', () => {
  pastaStartedAt = pastaStartedAt ? null : Date.now();
  pastaBoilRecoveredAt = null;
  if (pastaStartedAt) document.querySelector('[data-label="pasta-added"]').click();
  if (latestThermalData?.frame) updatePrediction(latestThermalData);
});
customNextStage.addEventListener('click', () => {
  if (!activeCustomRecipe) return;
  const current = activeCustomRecipe.stages.findIndex(stage => recipeStageLabel(activeCustomRecipe, stage) === label);
  const next = activeCustomRecipe.stages[Math.min(activeCustomRecipe.stages.length - 1, Math.max(0, current + 1))];
  if (next) selectRunLabel(recipeStageLabel(activeCustomRecipe, next));
});
document.querySelectorAll('[data-temperature-unit]').forEach(button => button.addEventListener('click', () => {
  preferences.temperatureUnit = button.dataset.temperatureUnit; savePreferences(`Temperature display changed to ${button.textContent}.`);
}));
defaultViewSetting.addEventListener('change', () => { preferences.defaultView = defaultViewSetting.value; activeView = preferences.defaultView; savePreferences('Default live view saved.'); selectView(activeView); });
overlayOpacitySetting.addEventListener('input', () => { preferences.overlayOpacity = Number(overlayOpacitySetting.value); savePreferences('Overlay opacity saved.'); });
predictionWindowSetting.addEventListener('change', () => { preferences.predictionWindow = Number(predictionWindowSetting.value); predictionSamples = []; savePreferences('Prediction trend window saved.'); });
showDiagnosticsSetting.addEventListener('change', () => { preferences.showDiagnostics = showDiagnosticsSetting.checked; savePreferences('Diagnostics preference saved.'); });
showHottestPixelSetting.addEventListener('change', () => { preferences.showHottestPixel = showHottestPixelSetting.checked; savePreferences('Hottest-pixel label preference saved.'); });
showMedianRoiSetting.addEventListener('change', () => { preferences.showMedianRoi = showMedianRoiSetting.checked; savePreferences('Pan median-pixel overlay preference saved.'); });
inspectThermalPixelSetting.addEventListener('change', () => {
  preferences.inspectThermalPixel = inspectThermalPixelSetting.checked;
  if (!preferences.inspectThermalPixel) selectedThermalPixel = null;
  savePreferences('Thermal pixel inspector preference saved.');
});
document.querySelector('#resetSettings').addEventListener('click', () => {
  preferences = { ...DEFAULT_PREFERENCES }; predictionSamples = []; activeView = preferences.defaultView; savePreferences('Settings reset to defaults.'); selectView(activeView);
});
window.addEventListener('hashchange', () => showPage(pageFromHash()));
window.addEventListener('resize', () => updateThermalMarkers());
applyPreferences();
initializeRecipeForm();
showPage(pageFromHash());
loadRecipes().then(() => setPredictionMode(predictionMode)).catch(error => {
  setPredictionMode('water'); recipeLibraryStatus.hidden = false; recipeLibraryStatus.textContent = error.message;
});
customRecipeTimer = setInterval(updateCustomRecipeState, 1000);

window.addEventListener('beforeunload', () => {
  clearInterval(thermalTimer); clearInterval(runTimer); clearInterval(relayPublishTimer); clearInterval(relayRefreshTimer);
  clearInterval(customRecipeTimer);
  if (remoteFrameUrl) URL.revokeObjectURL(remoteFrameUrl);
  stream?.getTracks().forEach(track => track.stop());
});

// An existing permission grant should produce a live view immediately. If permission has not
// been decided yet, keep the explicit Enable camera button instead of surprising the user.
(async () => {
  loadCalibration();
  restoreActiveRun();
  if (USE_SHARED_PI_CAMERA) { startRemoteCamera(); return; }
  if (!navigator.mediaDevices?.getUserMedia) {
    message('This browser does not support camera access.', true);
    start.disabled = true;
    return;
  }
  try {
    if (navigator.permissions?.query) {
      const permission = await navigator.permissions.query({ name: 'camera' });
      if (permission.state === 'granted') await enable();
    }
  } catch (_) {
    // Some browsers support camera access but not querying camera permission.
  }
})();
