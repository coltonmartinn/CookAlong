const video = document.querySelector('#video');
const chefForm = document.querySelector('#chefForm');
const chefQuestion = document.querySelector('#chefQuestion');
const chefAsk = document.querySelector('#chefAsk');
const chefListen = document.querySelector('#chefListen');
const chefAnswer = document.querySelector('#chefAnswer');
const chefStatus = document.querySelector('#chefStatus');
let chefHistory = [];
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
const calibrationSampleStatus = document.querySelector('#calibrationSampleStatus');
const calibrationCaptureMessage = document.querySelector('#calibrationCaptureMessage');
const calibrationAction = document.querySelector('#calibrationAction');
const calibrationBack = document.querySelector('#calibrationBack');
const calibrationProgress = document.querySelector('#calibrationProgress');
const calibrationState = document.querySelector('#calibrationState');
const calibrationQuality = document.querySelector('#calibrationQuality');
const calibrationProfile = document.querySelector('#calibrationProfile');
const empty = document.querySelector('#empty');
const live = document.querySelector('#live');
const start = document.querySelector('#start');
const camera = document.querySelector('#camera');
const zoomControl = document.querySelector('#zoomControl');
const cameraZoom = document.querySelector('#cameraZoom');
const zoomValue = document.querySelector('#zoomValue');
const rotate = document.querySelector('#rotate');
const framingGuide = document.querySelector('#framingGuide');
const showFrameGuide = document.querySelector('#showFrameGuide');
const showCenterGuide = document.querySelector('#showCenterGuide');
const mountProgress = document.querySelector('#mountProgress');
const mountReadiness = document.querySelector('.mount-readiness');
const mountCheckInputs = [...document.querySelectorAll('[data-mount-check]')];
const mountNotes = document.querySelector('#mountNotes');
const mountSetupStatus = document.querySelector('#mountSetupStatus');
const resetCalibrationDialog = document.querySelector('#resetCalibrationDialog');
const calibrationChooser = document.querySelector('#calibrationChooser');
const calibrationWorkspace = document.querySelector('#calibrationWorkspace');
const calibrationWorkspaceHeader = document.querySelector('#calibrationWorkspaceHeader');
const calibrationWorkspaceEyebrow = document.querySelector('#calibrationWorkspaceEyebrow');
const calibrationWorkspaceTitle = document.querySelector('#calibrationWorkspaceTitle');
const calibrationWorkspaceDescription = document.querySelector('#calibrationWorkspaceDescription');
const continueCameraCalibration = document.querySelector('#continueCameraCalibration');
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
const panInstructions = document.querySelector('#panInstructions');
const eggInstructions = document.querySelector('#eggInstructions');
const pastaInstructions = document.querySelector('#pastaInstructions');
const waterPredictionCard = document.querySelector('#waterPredictionCard');
const panPredictionCard = document.querySelector('#panPredictionCard');
const panPredictionStatus = document.querySelector('#panPredictionStatus');
const panPredictionSummary = document.querySelector('#panPredictionSummary');
const panPredictionProgress = document.querySelector('#panPredictionProgress');
const panPredictionState = document.querySelector('#panPredictionState');
const panPredictionTemperature = document.querySelector('#panPredictionTemperature');
const panPredictionTarget = document.querySelector('#panPredictionTarget');
const panPredictionSlope = document.querySelector('#panPredictionSlope');
const panPredictionBurner = document.querySelector('#panPredictionBurner');
const panPredictionTrend = document.querySelector('#panPredictionTrend');
const panTargetSetting = document.querySelector('#panTargetSetting');
const eggPredictionCard = document.querySelector('#eggPredictionCard');
const waterLabelControls = document.querySelector('#waterLabelControls');
const panLabelControls = document.querySelector('#panLabelControls');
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
const developerModeSetting = document.querySelector('#developerModeSetting');
const showHottestPixelSetting = document.querySelector('#showHottestPixelSetting');
const showMedianRoiSetting = document.querySelector('#showMedianRoiSetting');
const inspectThermalPixelSetting = document.querySelector('#inspectThermalPixelSetting');
const settingsStatus = document.querySelector('#settingsStatus');
const debugPanel = document.querySelector('.debug-panel');
const hottestMarker = document.querySelector('#hottestMarker');
const hottestMarkerLabel = document.querySelector('#hottestMarkerLabel');
const selectedPixelMarker = document.querySelector('#selectedPixelMarker');
const selectedPixelLabel = document.querySelector('#selectedPixelLabel');
const preflightCamera = document.querySelector('#preflightCamera');
const preflightThermal = document.querySelector('#preflightThermal');
const preflightAlignment = document.querySelector('#preflightAlignment');
const preflightCard = document.querySelector('#preflightCard');
const preflightSummary = document.querySelector('#preflightSummary');
const refreshPreflight = document.querySelector('#refreshPreflight');
const preflightFix = document.querySelector('#preflightFix');
const cookSessionTitle = document.querySelector('#cookSessionTitle');
const sessionStatus = document.querySelector('.session-status');
const sessionStatusText = document.querySelector('#sessionStatusText');
const guidancePrevious = document.querySelector('#guidancePrevious');
const guidanceNext = document.querySelector('#guidanceNext');
const guidanceSpeak = document.querySelector('#guidanceSpeak');
const cookStageButtons = document.querySelector('#cookStageButtons');
const cookStepCounter = document.querySelector('#cookStepCounter');
const cookStepChecks = document.querySelector('#cookStepChecks');
const cookStageSummary = document.querySelector('#cookStageSummary');
const cookStageSource = document.querySelector('#cookStageSource');
const cookStageConfidence = document.querySelector('#cookStageConfidence');
const stageSummaryAction = document.querySelector('#stageSummaryAction');
const cookPrimaryAction = document.querySelector('#cookPrimaryAction');
const finishCook = document.querySelector('#finishCook');
const exitCook = document.querySelector('#exitCook');
const pauseCook = document.querySelector('#pauseCook');
const cookElapsed = document.querySelector('#cookElapsed');
const nextStepPreview = document.querySelector('#nextStepPreview');
const trustCard = document.querySelector('#trustCard');
const trustLabel = document.querySelector('#trustLabel');
const trustTitle = document.querySelector('#trustTitle');
const trustMessage = document.querySelector('#trustMessage');
const trustFreshness = document.querySelector('#trustFreshness');
const trustAction = document.querySelector('#trustAction');
const undoStage = document.querySelector('#undoStage');
const soundCuesSetting = document.querySelector('#soundCuesSetting');
const vibrationCuesSetting = document.querySelector('#vibrationCuesSetting');
const handsBusyToggle = document.querySelector('#handsBusyToggle');
const cookViewToggle = document.querySelector('#cookViewToggle');
const stageCorrection = document.querySelector('#stageCorrection');
const highContrastSetting = document.querySelector('#highContrastSetting');
const effectiveTheme = document.querySelector('#effectiveTheme');
const resetSettingsDialog = document.querySelector('#resetSettingsDialog');
const mobileMoreHint = document.querySelector('#mobileMoreHint');
const cookMoreActions = document.querySelector('.cook-more-actions');
const stageExplanation = document.querySelector('#stageExplanation');
const toastRegion = document.querySelector('#toastRegion');
const onboardingDialog = document.querySelector('#onboardingDialog');
const onboardingBack = document.querySelector('#onboardingBack');
const onboardingNext = document.querySelector('#onboardingNext');
const runOnboardingCheck = document.querySelector('#runOnboardingCheck');
const finishDialog = document.querySelector('#finishDialog');
const completionDialog = document.querySelector('#completionDialog');
const cookFeedbackForm = document.querySelector('#cookFeedbackForm');
const cookFeedbackStatus = document.querySelector('#cookFeedbackStatus');
const problemDialog = document.querySelector('#problemDialog');
const problemForm = document.querySelector('#problemForm');
const problemStatus = document.querySelector('#problemStatus');
const alphaSupportStatus = document.querySelector('#alphaSupportStatus');
const connectionBanner = document.querySelector('#connectionBanner');
const savedRunCard = document.querySelector('#savedRunCard');
const resumeSavedRunButton = document.querySelector('#resumeSavedRun');
const endSavedRunDialog = document.querySelector('#endSavedRunDialog');
const deleteRunDialog = document.querySelector('#deleteRunDialog');
const deleteRecipeDialog = document.querySelector('#deleteRecipeDialog');
const DEFAULT_PREFERENCES = { temperatureUnit: 'celsius', colorTheme: 'light', highContrast: false, defaultView: 'camera', overlayOpacity: 50, predictionWindow: 30, developerMode: false, handsBusy: false, soundCues: true, vibrationCues: true, showDiagnostics: true, showHottestPixel: true, showMedianRoi: false, inspectThermalPixel: true };
let preferences = { ...DEFAULT_PREFERENCES };
try { preferences = { ...preferences, ...JSON.parse(localStorage.getItem('cookalong-preferences') || '{}') }; } catch (_) { /* Ignore damaged local preferences. */ }
const HOTTEST_PIXEL_DEFAULT_VERSION = 'cookalong-hottest-pixel-default-v1';
if (!localStorage.getItem(HOTTEST_PIXEL_DEFAULT_VERSION)) {
  preferences.showHottestPixel = true;
  localStorage.setItem('cookalong-preferences', JSON.stringify(preferences));
  localStorage.setItem(HOTTEST_PIXEL_DEFAULT_VERSION, 'enabled');
}
const THERMAL_PIXEL_INSPECTOR_DEFAULT_VERSION = 'cookalong-thermal-pixel-inspector-default-v1';
if (!localStorage.getItem(THERMAL_PIXEL_INSPECTOR_DEFAULT_VERSION)) {
  preferences.inspectThermalPixel = true;
  localStorage.setItem('cookalong-preferences', JSON.stringify(preferences));
  localStorage.setItem(THERMAL_PIXEL_INSPECTOR_DEFAULT_VERSION, 'enabled');
}
let stream = null;
let label = 'unknown';
let stageSource = 'unknown';
let stageSignalReliable = false;
let count = 0;
let flipped = true;
let activeView = preferences.defaultView;
let thermalTimer = null;
let thermalRequestInFlight = false;
let latestThermalData = null;
let thermalCalibration = null;
let calibrationDocument = null;
let calibrationSession = null;
let recentThermalFrames = [];
let runTimer = null;
let runStartedAt = null;
let runFrameCount = 0;
let runFrameInFlight = false;
let consecutiveSaveFailures = 0;
let saveFailureShown = false;
let lastCompletedRunId = null;
let lastCompletedRecipeContext = null;
let manualStageCorrections = 0;
let automaticStageChanges = 0;
let cameraTrack = null;
let currentPage = 'studioPage';
let modelProgress = null;
let predictionSamples = [];
let predictionBaselines = {};
let selectedThermalPixel = null;
let selectedPredictionBurner = null;
let predictionMode = localStorage.getItem('cookalong-prediction-mode') || 'water';
let panTarget = localStorage.getItem('cookalong-pan-target') || 'medium';
let eggStartedAt = null;
let pastaStartedAt = null;
let pastaBoilRecoveredAt = null;
let customRecipes = [];
let activeCustomRecipe = null;
let customStageStartedAt = null;
let customRecipeTimer = null;
let guidanceIndex = 0;
let guidanceTransitionTimer = null;
let wakeLock = null;
let preflightReady = false;
let announcedCues = new Set();
let cueAudioContext = null;
let cookingPaused = false;
let stageHistory = [];
let undoStageTimer = null;
let onboardingStep = 0;
let pendingTrustAction = null;
let autoStageSuppressedUntil = 0;
let stageExplanationTimer = null;
let cookViewVisible = true;
let lastClientError = '';
let connectionFailures = 0;
let pendingRecoveredRun = null;
let editingRecipeId = null;
let recipePendingDelete = null;
let runPendingDelete = null;
let pendingProblemContext = null;
let historyRuns = [];
const MOUNT_SETUP_KEY = 'cookalong-mount-setup-v1';
const MOUNT_GUIDES_KEY = 'cookalong-mount-guides-v1';
const RECIPE_DRAFT_KEY = 'cookalong-recipe-draft-v1';
const USE_SHARED_PI_CAMERA = true;
const RELAY_MAX_WIDTH = 640;
const REQUEST_TIMEOUT_MS = 4000;
let relayPublishTimer = null;
let relayRefreshTimer = null;
let relayPublishInFlight = false;
let relayRefreshInFlight = false;
let remoteFrameUrl = null;
let remoteFrameAge = null;
let remoteFrameCapturedAt = null;
let remoteRelayConnected = false;
const BURNERS = ['Front left', 'Front right', 'Rear left', 'Rear right'];
const PAN_CALIBRATION_TARGETS = [
  'Top left', 'Top center', 'Top right',
  'Middle left', 'Center', 'Middle right',
  'Bottom left', 'Bottom center', 'Bottom right',
];
const THERMAL_POLL_MS = 125;
const CALIBRATION_SAMPLE_COUNT = 8;
const PREDICTION_ROI_RADIUS = 3;
const PREDICTION_ROI_MAX_SHIFT = 2;
const PAN_TARGETS = {
  gentle: { label: 'Gentle', low: 120, high: 150 },
  medium: { label: 'Medium', low: 160, high: 190 },
  high: { label: 'High / sear', low: 200, high: 230 },
};
if (!PAN_TARGETS[panTarget]) panTarget = 'medium';

const THERMAL_COLORS = [[36,18,95],[23,91,194],[0,185,160],[240,230,76],[240,45,45],[255,255,255]];
const COOKING_SCALE_MIN_F = 100;
const COOKING_SCALE_MAX_F = 450;
const BODY_HEAT_SCALE_MIN_F = 65;
const BODY_HEAT_SCALE_MAX_F = 120;
let overlayBackgroundCutoffC = (COOKING_SCALE_MIN_F - 32) * 5 / 9;

async function fetchWithTimeout(resource, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(resource, { ...options, signal: controller.signal });
    connectionFailures = 0;
    connectionBanner.hidden = true;
    return response;
  } catch (error) {
    connectionFailures += 1;
    if (connectionFailures >= 2 || !navigator.onLine) connectionBanner.hidden = false;
    lastClientError = `Local request ${String(resource)}: ${error.message}`;
    if (error.name === 'AbortError') throw new Error(`request timed out after ${timeoutMs / 1000}s`);
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function activeSessionSnapshot() {
  return {
    mode: predictionMode,
    guidance_index: guidanceIndex,
    label,
    stage_source: stageSource,
    cooking_paused: cookingPaused,
    manual_stage_corrections: manualStageCorrections,
    automatic_stage_changes: automaticStageChanges,
    saved_at: new Date().toISOString(),
  };
}

function currentRecipeFeedbackContext() {
  const custom = activeCustomRecipe;
  const builtIn = String(predictionMode).startsWith('custom:') ? null : predictionMode;
  return {
    recipe_id: custom?.id || `builtin:${builtIn || 'unknown'}`,
    recipe_name: custom?.name || COOK_TITLES[builtIn] || cookSessionTitle.textContent || 'CookAlong recipe',
    recipe_type: custom ? 'custom' : 'built-in',
    recipe_author: custom?.author || 'CookAlong',
    flow: predictionMode,
    stage_count: stagesForCurrentCook().length,
    instruction_count: activeInstructions()?.querySelectorAll('li').length || 0,
    pan_target: predictionMode === 'pan' ? panTarget : null,
  };
}

function persistActiveSession() {
  if (runStartedAt) localStorage.setItem('cookalong-active-session-v1', JSON.stringify(activeSessionSnapshot()));
}

function clearActiveSession() {
  localStorage.removeItem('cookalong-active-session-v1');
}

function clientDiagnostics() {
  return {
    page: currentPage,
    online: navigator.onLine,
    flow: predictionMode,
    guidance_step: guidanceIndex + 1,
    stage: label,
    stage_source: stageSource,
    cooking_active: Boolean(runStartedAt),
    cooking_paused: cookingPaused,
    saved_frames: runFrameCount,
    camera_ready: cameraReady(),
    thermal_healthy: Boolean(latestThermalData?.healthy),
    thermal_age_seconds: latestThermalData?.last_frame_age_seconds ?? null,
    alignment_ready: Boolean(thermalCalibration?.points),
    last_error: lastClientError || null,
    user_agent: navigator.userAgent,
  };
}

async function postFeedback(payload) {
  const response = await fetchWithTimeout('/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`Feedback could not be saved (${response.status})`);
  return response.json();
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

function cameraOffPageVisible() {
  return !empty.hidden && empty.style.display !== 'none';
}

function thermalInspectionAvailable() {
  return !cameraOffPageVisible();
}

function thermalScaleBounds() {
  return currentPage === 'viewerPage'
    ? { minF: BODY_HEAT_SCALE_MIN_F, maxF: BODY_HEAT_SCALE_MAX_F, name: 'Body-heat' }
    : { minF: COOKING_SCALE_MIN_F, maxF: COOKING_SCALE_MAX_F, name: 'Cooking' };
}

function thermalScalePosition(celsius) {
  const { minF, maxF } = thermalScaleBounds();
  return (celsiusToFahrenheit(celsius) - minF) / (maxF - minF);
}

function thermalPixelAlpha(celsius) {
  if (activeView !== 'overlay') return 255;
  // Hide the room-temperature field, not every value below the cooking scale.
  // This preserves cooler pan edges while keeping the thermal background clear.
  return celsius <= overlayBackgroundCutoffC ? 0 : 255;
}

function labelCookingScale() {
  const { minF, maxF, name } = thermalScaleBounds();
  thermalScale.title = `${name} temperature color scale`;
  if (preferences.temperatureUnit === 'fahrenheit') {
    thermalMin.textContent = `${minF}°F`; thermalMax.textContent = `${maxF}°F+`;
  } else {
    thermalMin.textContent = `${Math.round((minF - 32) * 5 / 9)}°C`;
    thermalMax.textContent = `${Math.round((maxF - 32) * 5 / 9)}°C+`;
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
      .map(corner => projectCalibratedPoint(...corner));
    ctx.beginPath(); ctx.moveTo(...corners[0]);
    corners.slice(1).forEach(corner => ctx.lineTo(...corner));
    ctx.closePath();
    ctx.fillStyle = 'rgba(201,239,121,.24)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.5; ctx.stroke();
    pixelCount += 1;
  }

  const median = thermalRoiMedian(latestThermalData.frame, point.thermal);
  const [labelX, labelY] = projectCalibratedPoint(centerX, centerY);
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

function updatePanPrediction(selected, slope) {
  const temperature = selected.temperature;
  const target = PAN_TARGETS[panTarget];
  let state = 'Pan cold';
  let summary = `Preheat gradually toward the ${target.label.toLowerCase()} range.`;
  if (temperature >= target.low - 35 && temperature < target.low - 10) {
    state = 'Preheating';
    summary = 'The pan is warming steadily. Keep watching the heating rate to avoid overshooting.';
  } else if (temperature >= target.low - 10 && temperature < target.low) {
    state = 'Nearly ready';
    summary = 'The pan is approaching the selected range. Prepare to reduce the burner or add food.';
  } else if (temperature >= target.low && temperature <= target.high) {
    state = slope > 8 ? 'Ready · rising fast' : 'Ready';
    summary = slope > 8
      ? 'The pan is in range but still heating quickly. Reduce the burner or add food soon to limit overshoot.'
      : 'The calibrated pan region is inside the selected cooking range.';
  } else if (temperature > target.high && temperature <= target.high + 15) {
    state = 'Above target';
    summary = 'Reduce the burner and let the pan settle back into the selected range.';
  } else if (temperature > target.high + 15) {
    state = 'Too hot';
    summary = 'The pan is well above the selected range. Reduce heat and allow it to cool before adding food.';
  }

  const latestSampleTime = predictionSamples.length ? predictionSamples[predictionSamples.length - 1].time : 0;
  const samples = predictionSamples.filter(sample => sample.burner === selected.name && sample.time >= latestSampleTime - preferences.predictionWindow);
  const sampleSpan = samples.length ? samples[samples.length - 1].time - samples[0].time : 0;
  const measuredChange = samples.length ? temperature - samples[0].temperature : 0;
  let eta = null;
  if (temperature >= target.low && temperature <= target.high) {
    eta = 0;
  } else if (temperature < target.low && slope > .5 && sampleSpan >= 10 && measuredChange >= 1) {
    eta = Math.min(99 * 60 + 59, 60 * (target.low - temperature) / slope);
    summary += ` If the recent heating rate continues, the pan should enter the range in about ${formatDuration(eta)}.`;
  } else if (temperature > target.high && slope < -.5 && sampleSpan >= 10 && measuredChange <= -1) {
    eta = Math.min(99 * 60 + 59, 60 * (temperature - target.high) / -slope);
    summary += ` If the recent cooling rate continues, the pan should return to the range in about ${formatDuration(eta)}.`;
  } else if (sampleSpan < 10) {
    summary += ' Collecting a stable temperature trend before estimating time.';
  }

  const trend = slope > 8 ? 'Rising fast' : slope > 2 ? 'Heating' : slope < -4 ? 'Cooling' : 'Stable';
  const progress = Math.max(0, Math.min(100, 100 * (temperature - 40) / Math.max(1, target.low - 40)));
  panPredictionStatus.textContent = eta === null ? '--:--' : formatDuration(eta);
  panPredictionState.textContent = state;
  panPredictionTemperature.textContent = displayTemperature(temperature);
  panPredictionTarget.textContent = `${displayTemperature(target.low, 0)}–${displayTemperature(target.high, 0)}`;
  panPredictionSlope.textContent = displayHeatingRate(slope);
  panPredictionBurner.textContent = `${selected.name} (auto)`;
  panPredictionTrend.textContent = trend;
  panPredictionProgress.style.width = `${progress}%`;
  panPredictionSummary.textContent = summary;
  panPredictionCard.classList.toggle('waiting-signal', eta === null);
}

function updatePanTargetLabels() {
  Object.entries(PAN_TARGETS).forEach(([value, target]) => {
    const option = panTargetSetting.querySelector(`option[value="${value}"]`);
    if (option) option.textContent = `${target.label} · ${displayTemperature(target.low, 0)}–${displayTemperature(target.high, 0)}`;
  });
  const target = PAN_TARGETS[panTarget];
  panPredictionTarget.textContent = `${displayTemperature(target.low, 0)}–${displayTemperature(target.high, 0)}`;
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
      selectRunLabel('boiling-with-pasta', { source: 'automatic', reason: 'The pot returned to the learned boil range after pasta was added.' });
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
  if (!thermalCalibration?.points || !data?.frame) return;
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
  const target = modelProgress?.target_temperature_c || 83;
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
  const analyzedRuns = modelProgress?.analyzed_runs || 0;
  const confidence = analyzedRuns >= 10 && sampleSpan >= 30 ? 'Developing' : analyzedRuns >= 4 && sampleSpan >= 20 ? 'Low' : 'Very low';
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
  updatePanPrediction(selected, slope);
  updateEggPrediction(selected, slope);
  updatePastaPrediction(selected, slope, target, eta, state, progress);
  if (runStartedAt && !cookingPaused && Date.now() >= autoStageSuppressedUntil && predictionMode === 'water') {
    const detectedLabel = selected.temperature >= target ? 'rolling-boil' : selected.temperature >= target - 7 ? 'simmer' : 'still-water';
    const reason = detectedLabel === 'rolling-boil' ? 'The pot temperature entered the learned boil range.'
      : detectedLabel === 'simmer' ? 'The pot temperature moved within 7°C of the learned boil range.'
        : 'The pot temperature is below the simmer range.';
    if (detectedLabel !== label) selectRunLabel(detectedLabel, { source: 'automatic', reason });
    if (selected.temperature >= target) announceCookCue('water-ready', 'The water has reached the boil range.');
  }
  if (runStartedAt && !cookingPaused && Date.now() >= autoStageSuppressedUntil && predictionMode === 'pan') {
    const panRange = PAN_TARGETS[panTarget];
    const detectedLabel = selected.temperature > panRange.high ? 'pan-too-hot'
      : selected.temperature >= panRange.low ? 'pan-ready'
        : selected.temperature >= panRange.low - 35 ? 'pan-heating' : 'pan-cold';
    const reason = detectedLabel === 'pan-too-hot' ? 'The measured pan region rose above the selected range.'
      : detectedLabel === 'pan-ready' ? 'The measured pan region entered the selected cooking range.'
        : detectedLabel === 'pan-heating' ? 'A sustained temperature rise is visible in the pan region.'
          : 'The pan region remains below the active heating range.';
    if (detectedLabel !== label) selectRunLabel(detectedLabel, { source: 'automatic', reason });
    if (selected.temperature >= panRange.low && selected.temperature <= panRange.high) announceCookCue('pan-ready', 'The pan is ready.');
  }
  if (runStartedAt && !cookingPaused && Date.now() >= autoStageSuppressedUntil && predictionMode === 'eggs' && !eggStartedAt && selected.temperature >= 115.6 && selected.temperature <= 135) {
    announceCookCue('eggs-pan-ready', 'The pan is ready for the eggs.');
  }
  if (runStartedAt && !cookingPaused && Date.now() >= autoStageSuppressedUntil && predictionMode === 'pasta' && pastaBoilRecoveredAt) {
    announceCookCue('pasta-boil-recovered', 'The water is boiling again. Continue cooking and stir periodically.');
  }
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

function projectCalibratedPoint(x, y) {
  const projected = projectPoint(thermalCalibration.homography, x, y);
  if (thermalCalibration.warp !== 'residual-idw' || thermalCalibration.points.length < 5) return projected;
  const controls = thermalCalibration.points
    .map(point => {
      const base = projectPoint(thermalCalibration.homography, ...point.thermal);
      const distanceSquared = (point.thermal[0] - x) ** 2 + (point.thermal[1] - y) ** 2;
      return { distanceSquared, residual: [point.rgb[0] - base[0], point.rgb[1] - base[1]] };
    })
    .sort((a, b) => a.distanceSquared - b.distanceSquared)
    .slice(0, 4);
  if (controls[0].distanceSquared < 1e-8) {
    return [projected[0] + controls[0].residual[0], projected[1] + controls[0].residual[1]];
  }
  let totalWeight = 0; let correctionX = 0; let correctionY = 0;
  controls.forEach(control => {
    const weight = 1 / (control.distanceSquared + .25);
    totalWeight += weight;
    correctionX += control.residual[0] * weight;
    correctionY += control.residual[1] * weight;
  });
  return [projected[0] + correctionX / totalWeight, projected[1] + correctionY / totalWeight];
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
  const parameterCount = 8;
  const normalMatrix = Array.from({ length: parameterCount }, () => Array(parameterCount).fill(0));
  const normalValues = Array(parameterCount).fill(0);
  equations.forEach((row, rowIndex) => {
    for (let i = 0; i < parameterCount; i += 1) {
      normalValues[i] += row[i] * values[rowIndex];
      for (let j = 0; j < parameterCount; j += 1) normalMatrix[i][j] += row[i] * row[j];
    }
  });
  for (let index = 0; index < parameterCount; index += 1) normalMatrix[index][index] += 1e-9;
  const h = solveLinear(normalMatrix, normalValues);
  return [[h[0], h[1], h[2]], [h[3], h[4], h[5]], [h[6], h[7], 1]];
}

function calibrationQualityFor(points, homography, dimensions) {
  const errors = points.map(point => {
    const projected = projectPoint(homography, ...point.thermal);
    return Math.hypot(projected[0] - point.rgb[0], projected[1] - point.rgb[1]);
  });
  const rmse = Math.sqrt(errors.reduce((sum, error) => sum + error ** 2, 0) / errors.length);
  const maximum = Math.max(...errors);
  const meanSpread = points.reduce((sum, point) => sum + (point.thermal_spread_px || 0), 0) / points.length;
  const diagonal = Math.hypot(dimensions.width, dimensions.height);
  const score = Math.max(0, Math.min(100, Math.round(100 - (rmse / diagonal) * 3000 - meanSpread * 8)));
  const grade = score >= 85 ? 'Good' : score >= 65 ? 'Fair' : 'Redo recommended';
  return {
    score, grade,
    rmse_px: Math.round(rmse * 10) / 10,
    max_error_px: Math.round(maximum * 10) / 10,
    mean_thermal_spread_px: Math.round(meanSpread * 100) / 100,
    point_count: points.length,
    samples_per_point: CALIBRATION_SAMPLE_COUNT,
  };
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
      const color = heatColor(thermalScalePosition(value));
      const corners = [[x - .5, y - .5], [x + .5, y - .5], [x + .5, y + .5], [x - .5, y + .5]]
        .map(point => projectCalibratedPoint(...point));
      ctx.beginPath(); ctx.moveTo(...corners[0]);
      corners.slice(1).forEach(point => ctx.lineTo(...point));
      ctx.closePath(); ctx.fillStyle = `rgba(${color.join(',')},${thermalPixelAlpha(value) / 255})`; ctx.fill();
    }
  }
}

function drawThermal(data) {
  const ctx = thermal.getContext('2d');
  const orderedTemperatures = [...data.frame].sort((a, b) => a - b);
  const ambientEstimate = orderedTemperatures[Math.floor(orderedTemperatures.length * .4)];
  overlayBackgroundCutoffC = ambientEstimate + 2.5;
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
    const color = heatColor(thermalScalePosition(temperature));
    image.data.set([...color, thermalPixelAlpha(temperature)], destinationIndex * 4);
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
  if (thermalCalibration?.homography) return projectCalibratedPoint(x, y);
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
  const inspectionAvailable = thermalInspectionAvailable();
  document.querySelector('.viewer').classList.toggle('pixel-inspector', inspectionAvailable && preferences.inspectThermalPixel && visibleView);
  hottestMarker.hidden = !inspectionAvailable || !preferences.showHottestPixel || !visibleView || !data?.frame;
  selectedPixelMarker.hidden = !inspectionAvailable || !preferences.inspectThermalPixel || !visibleView || !selectedThermalPixel || !data?.frame;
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
  if (!thermalInspectionAvailable() || event.target.closest('.view-tabs') || !preferences.inspectThermalPixel || calibrationSession || !['thermal', 'split', 'overlay'].includes(activeView) || !latestThermalData?.frame) return;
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
    stageSignalReliable = Boolean(data.healthy);
    if (data.captured_at_unix && recentThermalFrames.at(-1)?.captured_at_unix !== data.captured_at_unix) {
      const capturedFrame = { captured_at_unix: data.captured_at_unix, frame: [...data.frame] };
      recentThermalFrames.push(capturedFrame);
      recentThermalFrames = recentThermalFrames.filter(item => data.captured_at_unix - item.captured_at_unix <= 3).slice(-24);
      if (calibrationSession && Array.isArray(calibrationSession.sampleFrames) && !calibrationSession.verifying) {
        calibrationSession.sampleFrames.push(capturedFrame);
        calibrationSession.sampleFrames = calibrationSession.sampleFrames.slice(-CALIBRATION_SAMPLE_COUNT);
      }
    }
    if (calibrationSession && Array.isArray(calibrationSession.sampleFrames) && !calibrationSession.verifying) {
      renderCalibrationSampleStatus(calibrationSession.sampleFrames.length);
      if (calibrationSession.sampleFrames.length >= CALIBRATION_SAMPLE_COUNT && calibrationSession.index >= 0) {
        calibrationText.textContent = `${calibrationSession.targets[calibrationSession.index]} sample ready. Keep the target still and capture now.`;
      }
    }
    updatePrediction(data);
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
    updateTrustState();
  } catch (error) {
    lastClientError = `Heat sensor: ${error.message}`;
    stageSignalReliable = false;
    updateCookStageSummary();
    thermalEmpty.hidden = !['thermal', 'split', 'overlay'].includes(activeView);
    thermalEmpty.querySelector('span').textContent = error.message;
    thermalScale.hidden = true;
    message(`Thermal unavailable: ${error.message}. Camera remains available.`, true);
    debugThermal.textContent = `Error · ${error.message}`;
    setTrustState('check', 'AUTOMATIC CUES PAUSED', 'Heat reading interrupted', 'Keep cooking normally while CookAlong reconnects. Use your usual checks for timing and doneness.', 'The last temperature is not current', 'Retry now', () => updateThermal());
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

function calibrationFrameStack() {
  const sessionSamples = Array.isArray(calibrationSession?.sampleFrames) ? calibrationSession.sampleFrames : null;
  if (!sessionSamples && !recentThermalFrames.length) throw new Error('Waiting for thermal samples. Hold the target still and try again.');
  const newest = recentThermalFrames.at(-1)?.captured_at_unix;
  const eligible = sessionSamples || recentThermalFrames.filter(item => newest - item.captured_at_unix <= 2.5);
  const samples = eligible.slice(-CALIBRATION_SAMPLE_COUNT);
  if (samples.length < CALIBRATION_SAMPLE_COUNT) {
    throw new Error(`Collecting thermal samples (${samples.length}/${CALIBRATION_SAMPLE_COUNT}). Hold still for another second.`);
  }
  return samples;
}

function medianThermalFrame(samples) {
  return samples[0].frame.map((_, index) => median(samples.map(sample => sample.frame[index])));
}

function stableChangedPoint(baseline, samples) {
  const points = [];
  samples.forEach(sample => {
    try { points.push(hottestChangedPoint(baseline, sample.frame)); } catch (_) { /* Reject frames without a clear hot target. */ }
  });
  if (points.length < Math.min(4, samples.length)) throw new Error('The heated target is not stable or distinct enough. Hold it still and wait for a clearer hot spot.');
  const x = median(points.map(point => point[0]));
  const y = median(points.map(point => point[1]));
  const spread = Math.sqrt(points.reduce((sum, point) => sum + (point[0] - x) ** 2 + (point[1] - y) ** 2, 0) / points.length);
  return { point: [x, y], spread, sampleCount: points.length };
}

function renderCalibrationProgress() {
  calibrationProgress.innerHTML = calibrationSession.targets.map((target, index) => {
    const state = index < calibrationSession.points.length ? 'done' : index === calibrationSession.index ? 'active' : '';
    const current = state === 'active' ? ' aria-current="step"' : '';
    return `<i class="${state}" title="${target}"${current}></i>`;
  }).join('');
}

function calibrationTargetsFor(profile) {
  return profile === 'pan' ? PAN_CALIBRATION_TARGETS : BURNERS;
}

function profileDisplayName(profile) {
  return profile === 'pan' ? 'Pan surface' : 'Cooktop plane';
}

function showCalibrationCaptureMessage(text = '') {
  calibrationCaptureMessage.textContent = text;
  calibrationCaptureMessage.hidden = !text;
}

function renderCalibrationSampleStatus(count = null) {
  const collecting = Number.isInteger(count);
  const collected = collecting ? Math.max(0, Math.min(CALIBRATION_SAMPLE_COUNT, count)) : 0;
  const ready = collected >= CALIBRATION_SAMPLE_COUNT;
  calibrationSampleStatus.hidden = Boolean(calibrationSession?.verifying);
  calibrationSampleStatus.classList.toggle('ready', ready);
  calibrationSampleStatus.style.setProperty('--sample-progress', `${collected / CALIBRATION_SAMPLE_COUNT * 100}%`);
  const value = calibrationSampleStatus.querySelector('b');
  if (!collecting) value.textContent = calibrationSession?.index >= 0 ? 'Click the target center to begin' : 'Waiting for thermal frames';
  else value.textContent = ready ? `${collected}/${CALIBRATION_SAMPLE_COUNT} ready to capture` : `Collecting live · ${collected}/${CALIBRATION_SAMPLE_COUNT}`;
  if (!collecting && calibrationSession?.index >= 0) calibrationAction.textContent = 'Click target center first';
  else if (calibrationSession?.index < 0) calibrationAction.textContent = `Capture ${CALIBRATION_SAMPLE_COUNT}-frame baseline`;
  else calibrationAction.textContent = `Capture ${CALIBRATION_SAMPLE_COUNT}-frame sample`;
  calibrationAction.disabled = false;
  calibrationAction.setAttribute('aria-disabled', String(!ready));
  if (ready) showCalibrationCaptureMessage();
}

function showCalibrationStep() {
  const target = calibrationSession.targets[calibrationSession.index];
  const count = calibrationSession.targets.length;
  calibrationStep.textContent = `STEP ${calibrationSession.index + 1} OF ${count} · ${target.toUpperCase()}`;
  calibrationTitle.textContent = `Map ${target}`;
  calibrationText.textContent = calibrationSession.profile === 'pan'
    ? `Move the warm, empty pan to the ${target.toLowerCase()} area visible in the camera. Click its center, hold it completely still while eight new frames collect, then capture.`
    : `Turn all other burners off. Click the center of the ${target} burner, warm only that location, and hold steady while eight new frames collect.`;
  calibrationAction.textContent = 'Click target center first';
  calibrationAction.disabled = false;
  calibrationAction.setAttribute('aria-disabled', 'true');
  calibrationSession.sampleFrames = null;
  renderCalibrationSampleStatus();
  showCalibrationCaptureMessage();
  calibrationMarker.hidden = true;
  renderCalibrationProgress();
}

function startCalibration(profile = calibrationProfile.value) {
  if (!cameraReady()) { message('Connect the RGB camera before calibration.', true); return; }
  calibrationProfile.value = profile;
  selectView('camera');
  document.querySelector('.viewer').classList.add('calibrating');
  const targets = calibrationTargetsFor(profile);
  calibrationSession = { profile, targets, index: -1, points: [], baseline: null, rgb: null, verifying: false, sampleFrames: [] };
  calibrationPanel.hidden = false;
  calibrationQuality.hidden = true;
  calibrationStep.textContent = `${profileDisplayName(profile).toUpperCase()} ALIGNMENT · BASELINE`;
  calibrationTitle.textContent = profile === 'pan' ? 'Start with the warm pan out of view' : 'Start with a cool cooktop';
  calibrationText.textContent = profile === 'pan'
    ? 'Warm an empty pan, then move it safely out of the camera and thermal view. Hold the scene still for one second and capture the background.'
    : 'Turn every burner off and let the cooktop cool. Hold the scene still for one second and capture the background.';
  calibrationAction.textContent = `Capture ${CALIBRATION_SAMPLE_COUNT}-frame baseline`;
  calibrationAction.disabled = false;
  calibrationAction.setAttribute('aria-disabled', 'true');
  renderCalibrationSampleStatus(0);
  showCalibrationCaptureMessage();
  calibrationBack.hidden = true;
  calibrationProgress.innerHTML = targets.map(() => '<i></i>').join('');
  clearInterval(thermalTimer);
  thermalTimer = setInterval(updateThermal, THERMAL_POLL_MS);
  updateThermal();
}

function stopCalibration() {
  const session = calibrationSession;
  if (session?.pendingDocument && !session.accepted) {
    const fallback = calibrationDocument?.active_profile;
    if (!fallback || !activateCalibrationProfile(fallback)) thermalCalibration = null;
  }
  calibrationSession = null;
  calibrationPanel.hidden = true;
  calibrationQuality.hidden = true;
  calibrationSampleStatus.hidden = true;
  showCalibrationCaptureMessage();
  calibrationBack.hidden = true;
  calibrationMarker.hidden = true;
  document.querySelector('.viewer').classList.remove('calibrating');
  if (activeView === 'camera') { clearInterval(thermalTimer); thermalTimer = null; }
}

function videoPointFromClick(event) {
  const source = cameraElement(); const dimensions = cameraDimensions();
  const rect = source.getBoundingClientRect();
  const sourceWidth = dimensions.width; const sourceHeight = dimensions.height;
  const scale = Math.min(rect.width / sourceWidth, rect.height / sourceHeight);
  const visibleWidth = sourceWidth * scale; const visibleHeight = sourceHeight * scale;
  const offsetX = (rect.width - visibleWidth) / 2; const offsetY = (rect.height - visibleHeight) / 2;
  return [(event.clientX - rect.left - offsetX) / scale, (event.clientY - rect.top - offsetY) / scale];
}

function selectCalibrationPoint(event) {
  if (!calibrationSession || calibrationSession.index < 0 || calibrationSession.verifying) return;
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
  calibrationSession.sampleFrames = [];
  calibrationAction.disabled = false;
  renderCalibrationSampleStatus(0);
  showCalibrationCaptureMessage();
  const target = calibrationSession.targets[calibrationSession.index];
  calibrationText.textContent = `${target} center selected. Keep the heated target still while new thermal frames are collected.`;
}
video.addEventListener('click', selectCalibrationPoint);
remoteVideo.addEventListener('click', selectCalibrationPoint);
document.querySelector('.viewer').addEventListener('click', selectThermalPixel);

calibrationAction.addEventListener('click', async () => {
  try {
    if (calibrationSession?.verifying) {
      const score = calibrationSession.quality.score;
      const response = await fetch('/api/thermal-calibration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(calibrationSession.pendingDocument),
      });
      if (!response.ok) throw new Error(`Could not save calibration (${response.status})`);
      calibrationDocument = calibrationSession.pendingDocument;
      calibrationSession.accepted = true;
      activateCalibrationProfile(calibrationSession.profile);
      saveMountSetup({ calibrated_at: new Date().toISOString(), calibrated_profile: calibrationSession.profile, quality_score: score });
      stopCalibration();
      message(`Calibration accepted and saved · quality ${score}/100.`, false);
      return;
    }
    const collected = Array.isArray(calibrationSession?.sampleFrames) ? calibrationSession.sampleFrames.length : 0;
    if (!latestThermalData?.frame) {
      showCalibrationCaptureMessage('Still waiting for a live thermal frame. Keep the scene still and try again.');
      return;
    }
    if (calibrationSession.index >= 0 && !calibrationSession.rgb) {
      showCalibrationCaptureMessage('Click the target center in the camera image before capturing thermal samples.');
      return;
    }
    if (collected < CALIBRATION_SAMPLE_COUNT) {
      showCalibrationCaptureMessage(`Still capturing thermal samples — ${collected}/${CALIBRATION_SAMPLE_COUNT} collected.`);
      return;
    }
    showCalibrationCaptureMessage();
    if (!latestThermalData?.frame) throw new Error('No live thermal frame is available');
    const samples = calibrationFrameStack();
    if (calibrationSession.index < 0) {
      calibrationSession.baseline = medianThermalFrame(samples);
      calibrationSession.index = 0;
      showCalibrationStep();
      return;
    }
    if (!calibrationSession.rgb) throw new Error('Click the target center in the camera image first');
    const thermalEstimate = stableChangedPoint(calibrationSession.baseline, samples);
    calibrationSession.points.push({
      name: calibrationSession.targets[calibrationSession.index],
      rgb: calibrationSession.rgb,
      thermal: thermalEstimate.point,
      thermal_spread_px: Math.round(thermalEstimate.spread * 100) / 100,
      sample_count: thermalEstimate.sampleCount,
    });
    calibrationSession.baseline = medianThermalFrame(samples);
    calibrationSession.index += 1;
    calibrationSession.rgb = null;
    calibrationSession.sampleFrames = null;
    if (calibrationSession.index < calibrationSession.targets.length) { showCalibrationStep(); return; }
    const homography = homographyFromPoints(calibrationSession.points);
    const dimensions = cameraDimensions();
    const quality = calibrationQualityFor(calibrationSession.points, homography, dimensions);
    const profile = {
      profile: calibrationSession.profile,
      plane: calibrationSession.profile === 'pan' ? 'pan-surface-height' : 'cooktop',
      warp: calibrationSession.profile === 'pan' ? 'residual-idw' : 'homography',
      homography,
      points: calibrationSession.points,
      quality,
      rgb_width: dimensions.width,
      rgb_height: dimensions.height,
      thermal_width: 32,
      thermal_height: 24,
      rgb_flipped: flipped,
    };
    const pendingDocument = JSON.parse(JSON.stringify(calibrationDocument || { version: 2, active_profile: calibrationSession.profile, profiles: {} }));
    pendingDocument.version = 2;
    pendingDocument.active_profile = calibrationSession.profile;
    pendingDocument.profiles[calibrationSession.profile] = profile;
    thermalCalibration = profile;
    calibrationProfile.value = calibrationSession.profile;
    calibrationState.textContent = `${profileDisplayName(calibrationSession.profile)} · unsaved preview`;
    calibrationSession.quality = quality;
    calibrationSession.pendingDocument = pendingDocument;
    calibrationSession.verifying = true;
    calibrationSampleStatus.hidden = true;
    document.querySelector('.viewer').classList.remove('calibrating');
    selectView('overlay');
    calibrationStep.textContent = `VERIFY · ${quality.grade.toUpperCase()}`;
    calibrationTitle.textContent = `Alignment quality ${quality.score}/100`;
    calibrationText.textContent = 'Move the warm target to several positions and pause at each one. If the overlay settles over it accurately, accept; if not, redo this profile.';
    calibrationQuality.innerHTML = `<span><b>${quality.rmse_px}px</b>fit RMSE</span><span><b>${quality.max_error_px}px</b>maximum error</span><span><b>${quality.mean_thermal_spread_px}px</b>thermal spread</span>`;
    calibrationQuality.hidden = false;
    calibrationProgress.innerHTML = calibrationSession.targets.map(() => '<i class="done"></i>').join('');
    calibrationAction.textContent = 'Looks aligned · finish';
    calibrationAction.disabled = false;
    calibrationBack.textContent = 'Redo profile';
    calibrationBack.hidden = false;
    updateThermal();
    message(`Calibration preview · ${quality.grade.toLowerCase()} quality (${quality.score}/100). Verify before saving.`, quality.score < 65);
  } catch (error) { message(error.message, true); showCalibrationCaptureMessage(error.message); }
});

calibrationBack.addEventListener('click', () => {
  const profile = calibrationSession?.profile || calibrationProfile.value;
  stopCalibration();
  startCalibration(profile);
});
document.querySelector('#calibrateThermal').addEventListener('click', () => startCalibration(calibrationProfile.value));
document.querySelector('#closeCalibration').addEventListener('click', stopCalibration);

function normalizeCalibrationDocument(data) {
  if (data?.profiles) return { version: 2, active_profile: data.active_profile, profiles: data.profiles };
  if (data?.homography && data?.points) {
    const { calibrated: _calibrated, ...legacyProfile } = data;
    return { version: 2, active_profile: 'cooktop', profiles: { cooktop: { ...legacyProfile, profile: 'cooktop', plane: 'cooktop' } } };
  }
  return { version: 2, active_profile: 'pan', profiles: {} };
}

function activateCalibrationProfile(profileName) {
  const profile = calibrationDocument?.profiles?.[profileName];
  calibrationProfile.value = profileName;
  if (!profile) {
    thermalCalibration = null;
    calibrationState.textContent = `${profileDisplayName(profileName)} · not calibrated`;
    return false;
  }
  thermalCalibration = profile;
  calibrationDocument.active_profile = profileName;
  const score = profile.quality?.score;
  calibrationState.textContent = `${profileDisplayName(profileName)}${Number.isFinite(score) ? ` · ${score}/100` : ' · legacy'}`;
  updateThermalMarkers();
  updateMountSetup();
  return true;
}

async function loadCalibration() {
  try {
    const response = await fetch('/api/thermal-calibration', { cache: 'no-store' });
    const data = await response.json();
    calibrationDocument = normalizeCalibrationDocument(data.calibrated ? data : null);
    activateCalibrationProfile(calibrationDocument.active_profile || (calibrationDocument.profiles.pan ? 'pan' : 'cooktop'));
  } catch (_) { /* The site remains usable without saved alignment. */ }
  updateMountSetup();
}

function storedMountSetup() {
  try { return JSON.parse(localStorage.getItem(MOUNT_SETUP_KEY) || '{}'); }
  catch (_) { return {}; }
}

function updateMountSetup() {
  const checked = mountCheckInputs.filter(input => input.checked).length;
  const mountComplete = checked === mountCheckInputs.length;
  const hasAlignment = Boolean(calibrationDocument?.profiles?.[calibrationDocument.active_profile]);
  mountProgress.textContent = `${checked} of ${mountCheckInputs.length} ready`;
  mountReadiness.classList.toggle('complete', mountComplete);
  mountSetupStatus.classList.toggle('ready', mountComplete);
  continueCameraCalibration.disabled = !mountComplete;
  if (checked < mountCheckInputs.length) mountSetupStatus.textContent = `Complete ${mountCheckInputs.length - checked} physical setup ${mountCheckInputs.length - checked === 1 ? 'check' : 'checks'} before calibrating.`;
  else if (!hasAlignment) mountSetupStatus.textContent = 'Mount setup complete. Continue to camera calibration to align the RGB and thermal views.';
  else {
    const setup = storedMountSetup();
    const when = setup.calibrated_at ? new Date(setup.calibrated_at).toLocaleString() : 'saved previously';
    mountSetupStatus.textContent = `Mount ready · existing ${profileDisplayName(calibrationDocument.active_profile)} alignment saved ${when}. Recalibrate cameras if the mount moved.`;
  }
}

function saveMountSetup(extra = {}) {
  const previous = storedMountSetup();
  const checks = Object.fromEntries(mountCheckInputs.map(input => [input.dataset.mountCheck, input.checked]));
  localStorage.setItem(MOUNT_SETUP_KEY, JSON.stringify({ ...previous, checks, notes: mountNotes.value.trim(), ...extra }));
  updateMountSetup();
}

function initializeMountWorkspace() {
  const setup = storedMountSetup();
  mountCheckInputs.forEach(input => { input.checked = Boolean(setup.checks?.[input.dataset.mountCheck]); });
  mountNotes.value = setup.notes || '';
  let guides = { safe: true, center: true };
  try { guides = { ...guides, ...JSON.parse(localStorage.getItem(MOUNT_GUIDES_KEY) || '{}') }; } catch (_) { /* Use visible guides. */ }
  showFrameGuide.checked = guides.safe;
  showCenterGuide.checked = guides.center;
  applyMountGuides();
  updateMountSetup();
}

function applyMountGuides() {
  framingGuide.classList.toggle('hide-safe', !showFrameGuide.checked);
  framingGuide.classList.toggle('hide-center', !showCenterGuide.checked);
  localStorage.setItem(MOUNT_GUIDES_KEY, JSON.stringify({ safe: showFrameGuide.checked, center: showCenterGuide.checked }));
}

function showCalibrationChooser() {
  if (calibrationSession) stopCalibration();
  delete document.querySelector('#studioPage').dataset.calibrationMode;
  calibrationChooser.hidden = false;
  calibrationWorkspaceHeader.hidden = true;
  mountReadiness.hidden = true;
  calibrationWorkspace.hidden = true;
  framingGuide.hidden = true;
}

function openCalibrationWorkspace(mode) {
  if (!['mount', 'cameras'].includes(mode)) return;
  document.querySelector('#studioPage').dataset.calibrationMode = mode;
  calibrationChooser.hidden = true;
  calibrationWorkspaceHeader.hidden = false;
  calibrationWorkspace.hidden = false;
  mountReadiness.hidden = mode !== 'mount';
  const mountMode = mode === 'mount';
  calibrationWorkspaceEyebrow.textContent = mountMode ? 'PHYSICAL SETUP' : 'SENSOR ALIGNMENT';
  calibrationWorkspaceTitle.textContent = mountMode ? 'Calibrate the mount' : 'Calibrate the cameras';
  calibrationWorkspaceDescription.textContent = mountMode
    ? 'Secure the hardware, lock the camera view, and record the final mounting position.'
    : 'Map the RGB and thermal views, inspect the fit, and save a verified alignment profile.';
  selectView('camera');
  updateMountSetup();
}

mountCheckInputs.forEach(input => input.addEventListener('change', () => saveMountSetup()));
document.querySelectorAll('[data-calibration-workspace]').forEach(button => button.addEventListener('click', () => openCalibrationWorkspace(button.dataset.calibrationWorkspace)));
document.querySelector('#backToCalibrationChooser').addEventListener('click', showCalibrationChooser);
continueCameraCalibration.addEventListener('click', () => openCalibrationWorkspace('cameras'));
showFrameGuide.addEventListener('change', applyMountGuides);
showCenterGuide.addEventListener('change', applyMountGuides);
document.querySelector('#saveMountNotes').addEventListener('click', () => {
  saveMountSetup({ notes_saved_at: new Date().toISOString() });
  showToast('Mount details saved', 'These notes stay in this browser for the next setup check.', 'success');
});
document.querySelector('#mountMoved').addEventListener('click', () => resetCalibrationDialog.showModal());
document.querySelector('#cancelResetCalibration').addEventListener('click', () => resetCalibrationDialog.close());
document.querySelector('#confirmResetCalibration').addEventListener('click', async () => {
  const button = document.querySelector('#confirmResetCalibration');
  button.disabled = true;
  try {
    const response = await fetchWithTimeout('/api/thermal-calibration/invalidate', { method: 'POST' });
    if (!response.ok) throw new Error(`Could not archive the old alignment (${response.status})`);
    calibrationDocument = { version: 2, active_profile: 'pan', profiles: {} };
    thermalCalibration = null;
    calibrationProfile.value = 'pan';
    calibrationState.textContent = 'Pan surface · not calibrated';
    mountCheckInputs.forEach(input => { input.checked = false; });
    saveMountSetup({ calibrated_at: null, invalidated_at: new Date().toISOString() });
    resetCalibrationDialog.close();
    selectView('camera');
    showToast('Old alignment archived', 'Secure the new mount, complete the checks, then create a new alignment.', 'success');
  } catch (error) { showToast('Alignment was not changed', error.message, 'error'); }
  finally { button.disabled = false; }
});

calibrationProfile.addEventListener('change', async () => {
  const profileName = calibrationProfile.value;
  if (!activateCalibrationProfile(profileName)) return;
  try {
    await fetch('/api/thermal-calibration', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(calibrationDocument) });
    if (latestThermalData?.frame) { drawThermal(latestThermalData); updatePrediction(latestThermalData); }
  } catch (_) { /* The selected profile still applies for this browser session. */ }
});

function selectView(view) {
  activeView = view;
  const usesCamera = ['camera', 'split', 'overlay'].includes(view);
  const usesThermal = ['thermal', 'split', 'overlay'].includes(view);
  const viewer = document.querySelector('.viewer');
  framingGuide.hidden = !usesCamera || currentPage !== 'studioPage' || document.querySelector('#studioPage').dataset.calibrationMode !== 'mount';
  viewer.classList.remove('view-camera', 'view-thermal', 'view-split', 'view-overlay');
  viewer.classList.add(`view-${view}`);
  viewer.classList.toggle('pixel-inspector', thermalInspectionAvailable() && preferences.inspectThermalPixel && ['thermal', 'split', 'overlay'].includes(view));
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
  thermalTimer = usesThermal || currentPage === 'livePage' ? setInterval(updateThermal, THERMAL_POLL_MS) : null;
  thermalEmpty.hidden = !usesThermal;
  thermalScale.hidden = true;
  if (usesThermal) updateThermal(); else message(cameraReady() ? 'Camera ready. Frame still water inside the oval.' : 'Waiting for camera access.');
  updateThermalMarkers();
  updateDebug();
}

function orientationKey() {
  const id = 'raspberry-pi-shared-ov5647';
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

function showToast(title, detail = '', type = 'info', actionLabel = '', onAction = null, duration = 3600) {
  const toast = document.createElement('article');
  toast.className = `toast ${type}`;
  toast.innerHTML = '<i aria-hidden="true"></i><div><b></b><small></small></div>';
  toast.querySelector('b').textContent = title;
  toast.querySelector('small').textContent = detail;
  toast.querySelector('small').hidden = !detail;
  let timer = null;
  const remove = () => {
    clearTimeout(timer);
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 190);
  };
  if (actionLabel) {
    const action = document.createElement('button');
    action.type = 'button'; action.textContent = actionLabel;
    action.addEventListener('click', async () => { remove(); await onAction?.(); });
    toast.append(action);
  }
  toastRegion.append(toast);
  while (toastRegion.children.length > 3) toastRegion.firstElementChild.remove();
  timer = setTimeout(remove, duration);
  return remove;
}

function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function updateRunClock() {
  const elapsed = formatDuration(runStartedAt ? (Date.now() - runStartedAt) / 1000 : 0);
  runClock.textContent = elapsed;
  cookElapsed.textContent = elapsed;
}

function updateDebug(recorderMessage) {
  const settings = cameraTrack?.getSettings?.() || {};
  const dimensions = cameraDimensions();
  if (USE_SHARED_PI_CAMERA && cameraReady()) debugCamera.textContent = `${dimensions.width}×${dimensions.height} · shared Pi OV5647${Number.isFinite(remoteFrameAge) ? ` · ${remoteFrameAge.toFixed(2)}s old` : ''}`;
  else debugCamera.textContent = settings.width ? `${settings.width}×${settings.height} @ ${Math.round(settings.frameRate || 0)}fps` : 'Not connected';
  if (latestThermalData?.available) {
    const requestedRate = latestThermalData.requested_refresh_hz;
    const activeRate = latestThermalData.refresh_hz || 4;
    const rateText = requestedRate && requestedRate !== activeRate ? `${activeRate} Hz fallback` : `${activeRate} Hz`;
    debugThermal.textContent = `${latestThermalData.width}×${latestThermalData.height} · ${rateText} · ${latestThermalData.healthy ? 'healthy' : 'unhealthy'}`;
  }
  else if (!runStartedAt) debugThermal.textContent = 'Waiting for data';
  const thermalAge = latestThermalData?.last_frame_age_seconds;
  if (Number.isFinite(thermalAge)) {
    const skew = Number.isFinite(remoteFrameCapturedAt) && Number.isFinite(latestThermalData?.captured_at_unix)
      ? Math.abs(latestThermalData.captured_at_unix - remoteFrameCapturedAt)
      : null;
    debugThermalAge.textContent = `${thermalAge.toFixed(3)}s${skew === null ? '' : ` · RGB Δ${skew.toFixed(3)}s`}`;
  }
  else if (!runStartedAt) debugThermalAge.textContent = '—';
  debugMode.textContent = `${activeView} · ${label.replace('-', ' ')}`;
  debugFrames.textContent = String(runFrameCount);
  if (recorderMessage) debugRecorder.textContent = recorderMessage;
}

function applyPreferences() {
  const selectedTheme = ['system', 'light', 'dark'].includes(preferences.colorTheme) ? preferences.colorTheme : 'light';
  const resolvedTheme = selectedTheme === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : selectedTheme;
  preferences.colorTheme = selectedTheme;
  document.documentElement.style.setProperty('--overlay-opacity', String(preferences.overlayOpacity / 100));
  document.documentElement.classList.toggle('dark-mode', resolvedTheme === 'dark');
  document.documentElement.classList.toggle('high-contrast', preferences.highContrast);
  document.documentElement.dataset.appearance = selectedTheme;
  defaultViewSetting.value = preferences.defaultView;
  overlayOpacitySetting.value = String(preferences.overlayOpacity);
  overlayOpacityValue.textContent = `${preferences.overlayOpacity}%`;
  predictionWindowSetting.value = String(preferences.predictionWindow);
  developerModeSetting.checked = preferences.developerMode;
  soundCuesSetting.checked = preferences.soundCues;
  vibrationCuesSetting.checked = preferences.vibrationCues;
  highContrastSetting.checked = preferences.highContrast;
  showDiagnosticsSetting.checked = preferences.showDiagnostics;
  showHottestPixelSetting.checked = preferences.showHottestPixel;
  showMedianRoiSetting.checked = preferences.showMedianRoi;
  inspectThermalPixelSetting.checked = preferences.inspectThermalPixel;
  debugPanel.hidden = !preferences.showDiagnostics;
  document.body.classList.toggle('developer-mode', preferences.developerMode);
  document.body.classList.toggle('hands-busy', preferences.handsBusy);
  handsBusyToggle.setAttribute('aria-pressed', String(preferences.handsBusy));
  handsBusyToggle.textContent = preferences.handsBusy ? 'Show full cook view' : 'Hands-busy mode';
  effectiveTheme.hidden = selectedTheme !== 'system';
  effectiveTheme.textContent = `Currently using ${resolvedTheme[0].toUpperCase()}${resolvedTheme.slice(1)}`;
  document.querySelectorAll('[data-temperature-unit]').forEach(button => button.classList.toggle('active', button.dataset.temperatureUnit === preferences.temperatureUnit));
  document.querySelectorAll('button[data-color-theme]').forEach(button => {
    const active = button.dataset.colorTheme === preferences.colorTheme;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('button[data-cooking-display]').forEach(button => {
    const active = button.dataset.cookingDisplay === (preferences.handsBusy ? 'hands-busy' : 'full');
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  labelCookingScale();
  updatePanTargetLabels();
  document.querySelector('.viewer').classList.toggle('pixel-inspector', preferences.inspectThermalPixel && ['thermal', 'split', 'overlay'].includes(activeView));
  updateThermalMarkers();
  drawMedianRoiOverlay();
  if (latestThermalData?.frame) updatePrediction(latestThermalData);
}

function savePreferences(messageText = 'Preferences saved locally.') {
  localStorage.setItem('cookalong-preferences', JSON.stringify(preferences));
  applyPreferences();
  settingsStatus.textContent = messageText;
  const group = document.activeElement?.closest?.('.settings-group');
  if (group) {
    group.querySelector('.setting-saved')?.remove();
    const saved = document.createElement('span');
    saved.className = 'setting-saved';
    saved.textContent = 'Saved';
    saved.setAttribute('role', 'status');
    group.append(saved);
    setTimeout(() => saved.remove(), 1800);
  }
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
  relayPublishTimer = setInterval(publishRelayFrame, THERMAL_POLL_MS);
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
    remoteFrameCapturedAt = Number(response.headers.get('X-CookAlong-Captured-At'));
    nextUrl = URL.createObjectURL(await response.blob());
    const previousUrl = remoteFrameUrl;
    remoteVideo.src = nextUrl;
    await remoteVideo.decode();
    remoteFrameUrl = nextUrl; nextUrl = null;
    if (previousUrl) URL.revokeObjectURL(previousUrl);
    empty.hidden = true; empty.style.display = 'none';
    updateThermalMarkers();
    live.hidden = activeView === 'split' || !['camera', 'overlay'].includes(activeView);
    capture.disabled = false; rotate.disabled = false; runToggle.disabled = false;
    if (!remoteRelayConnected) {
      remoteRelayConnected = true;
      message('Connected to the Raspberry Pi OV5647 camera.');
      updateDebug('Shared OV5647 ready');
      showToast('Kitchen camera connected', 'The live cooktop view is ready.', 'success');
    } else updateDebug();
    updateTrustState();
  } catch (error) {
    if (nextUrl) URL.revokeObjectURL(nextUrl);
    remoteRelayConnected = false;
    if (remoteFrameUrl) URL.revokeObjectURL(remoteFrameUrl);
    remoteFrameUrl = null; remoteFrameAge = null; remoteFrameCapturedAt = null;
    remoteVideo.removeAttribute('src');
    empty.hidden = false; empty.style.display = '';
    updateThermalMarkers();
    live.hidden = true; capture.disabled = true;
    if (!runStartedAt) runToggle.disabled = true;
    message(error.message, true);
    updateDebug('Waiting for Pi camera relay');
    updateTrustState();
  } finally { relayRefreshInFlight = false; }
}

function startRemoteCamera() {
  camera.innerHTML = '';
  camera.add(new Option('Raspberry Pi OV5647 (shared)', 'pi-shared', true, true));
  camera.disabled = true; zoomControl.hidden = true;
  start.textContent = 'Reconnect shared camera';
  applyOrientation(localStorage.getItem(orientationKey()) !== 'false');
  clearInterval(relayRefreshTimer);
    relayRefreshTimer = setInterval(refreshRemoteFrame, THERMAL_POLL_MS);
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
  if (!runStartedAt || cookingPaused || runFrameInFlight || !cameraReady()) return;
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
    consecutiveSaveFailures = 0;
    saveFailureShown = false;
    runFrameCount = Number(result.sequence || 0);
    debugThermal.textContent = `${result.thermal_width}×${result.thermal_height} · ${result.thermal_healthy ? 'healthy' : 'unhealthy'}`;
    debugThermalAge.textContent = Number.isFinite(result.thermal_age_seconds) ? `${result.thermal_age_seconds.toFixed(3)}s` : '—';
    runStatus.textContent = `Recording · ${runFrameCount} synchronized pairs`;
    updateDebug('Recording normally');
  } catch (error) {
    consecutiveSaveFailures += 1;
    lastClientError = `Session save: ${error.message}`;
    runStatus.textContent = `Recording warning: ${error.message}`;
    updateDebug(`Warning · ${error.message}`);
    if (consecutiveSaveFailures >= 3 && !saveFailureShown) {
      saveFailureShown = true;
      setSessionState('problem', 'Saving will resume automatically');
      setTrustState('check', 'SAVING INTERRUPTED', 'Your cook is still active', 'Keep cooking. CookAlong will keep trying to save and will recover the session after a reconnect.', `${consecutiveSaveFailures} recent save attempts missed`, 'Retry now', recordRunFrame);
      showToast('Saving paused', 'Keep cooking—CookAlong will retry automatically.', 'warning');
    }
  } finally { runFrameInFlight = false; }
}

async function startRun() {
  if (!cameraReady()) { message('Enable the RGB camera before recording.', true); return; }
  const response = await fetchWithTimeout('/api/runs/start', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ label, recipe: currentRecipeFeedbackContext() }) });
  if (!response.ok) throw new Error(`Could not start run (${response.status})`);
  runStartedAt = Date.now(); runFrameCount = 0;
  consecutiveSaveFailures = 0; saveFailureShown = false;
  manualStageCorrections = 0; automaticStageChanges = 0;
  cookingPaused = false; pauseCook.disabled = false; pauseCook.textContent = 'Pause'; pauseCook.classList.remove('active');
  cookPrimaryAction.textContent = 'Next step →';
  setSessionState('ready', 'Cooking guidance active');
  runToggle.classList.add('active'); runToggle.querySelector('span').textContent = 'Stop cooking run';
  runStatus.textContent = 'Recording · waiting for first paired frame';
  updateRunClock(); updateDebug('Starting recorder');
  runTimer = setInterval(recordRunFrame, 1000);
  persistActiveSession();
  recordRunFrame();
  showToast('Cooking session started', 'Guidance and synchronized recording are active.', 'success');
}

async function stopRun() {
  clearInterval(runTimer); runTimer = null;
  const response = await fetchWithTimeout('/api/runs/stop', { method: 'POST' });
  if (!response.ok) throw new Error(`Could not stop run (${response.status})`);
  const result = await response.json();
  lastCompletedRunId = result.run_id || null;
  runStartedAt = null;
  clearActiveSession();
  cookingPaused = false; pauseCook.disabled = true; pauseCook.textContent = 'Pause'; pauseCook.classList.remove('active');
  cookPrimaryAction.textContent = 'Start CookAlong';
  runClock.textContent = formatDuration(result.duration_seconds);
  runToggle.classList.remove('active'); runToggle.querySelector('span').textContent = 'Start cooking run';
  runStatus.textContent = 'Cook saved';
  updateDebug('Saved successfully');
  message('Your cooking session was saved.');
  showToast('Cooking session saved', 'You can find it in Activity.', 'success');
  return result;
}

async function restoreActiveRun() {
  try {
    const response = await fetchWithTimeout('/api/runs/status', { cache: 'no-store' });
    if (!response.ok) return;
    const result = await response.json();
    if (!result.active || runStartedAt || pendingRecoveredRun) return;
    let savedSession = {};
    try { savedSession = JSON.parse(localStorage.getItem('cookalong-active-session-v1') || '{}'); } catch (_) { /* Recover with server state. */ }
    if (!result.paused) await fetchWithTimeout('/api/runs/pause', { method: 'POST' });
    pendingRecoveredRun = { ...result, paused: true, savedSession };
    const mode = savedSession.mode || 'water';
    const recipe = customRecipes.find(item => `custom:${item.id}` === mode);
    document.querySelector('#savedRunDetail').textContent = `${recipe?.name || COOK_TITLES[mode] || 'Your cook'} is paused. Resume whenever you’re ready to continue.`;
    savedRunCard.hidden = false;
    if (currentPage !== 'homePage') { location.hash = 'cook'; showPage('homePage'); }
  } catch (error) {
    lastClientError = `Run recovery: ${error.message}`;
    updateDebug(`Run recovery warning · ${error.message}`);
  }
}

async function resumeSavedRun() {
  if (!pendingRecoveredRun) return;
  resumeSavedRunButton.disabled = true;
  try {
    const response = await fetchWithTimeout('/api/runs/resume', { method: 'POST' });
    if (!response.ok) throw new Error('Could not resume the saved cook');
    const result = await response.json();
    const saved = pendingRecoveredRun.savedSession || {};
    if (['water', 'pan', 'eggs', 'pasta'].includes(saved.mode) || String(saved.mode || '').startsWith('custom:')) setPredictionMode(saved.mode);
    runStartedAt = Date.now() - Number(result.duration_seconds || 0) * 1000;
    runFrameCount = Number(result.frame_count || 0);
    if (result.current_label) applyRunLabel(result.current_label, 'recovered');
    if (Number.isInteger(saved.guidance_index)) guidanceIndex = Math.max(0, saved.guidance_index);
    manualStageCorrections = Number(saved.manual_stage_corrections || 0);
    automaticStageChanges = Number(saved.automatic_stage_changes || 0);
    cookingPaused = false; pauseCook.disabled = false; pauseCook.textContent = 'Pause';
    runToggle.classList.add('active'); runToggle.querySelector('span').textContent = 'Stop cooking run';
    cookPrimaryAction.textContent = 'Next step →';
    clearInterval(runTimer); runTimer = setInterval(recordRunFrame, 1000);
    pendingRecoveredRun = null; savedRunCard.hidden = true;
    renderGuidance(); persistActiveSession(); recordRunFrame();
    setSessionState('ready', 'Cook restored');
    location.hash = 'live'; showPage('livePage');
    showToast('Cook resumed', 'Your step and timer are ready.', 'success');
  } catch (error) { showToast('Could not resume yet', error.message, 'error'); }
  finally { resumeSavedRunButton.disabled = false; }
}

async function endSavedRun() {
  const button = document.querySelector('#confirmEndSavedRun');
  button.disabled = true;
  try {
    await stopRun();
    pendingRecoveredRun = null; savedRunCard.hidden = true; endSavedRunDialog.close();
    showToast('Saved run ended', 'Everything recorded so far is available in Activity.', 'success');
  } catch (error) { showToast('Could not end the saved run', error.message, 'error'); }
  finally { button.disabled = false; }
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
  if (thermalCalibration) {
    calibrationState.textContent = 'Orientation changed · recalibrate';
    mountSetupStatus.classList.remove('ready');
    mountSetupStatus.textContent = 'Camera orientation changed. Archive the old alignment and create a new one.';
  }
});
function applyRunLabel(nextLabel, source = 'manual') {
  label = nextLabel;
  stageSource = source;
  document.querySelectorAll('.label').forEach(button => button.classList.toggle('active', button.dataset.label === label));
  syncGuidanceToLabel(nextLabel);
  updateCookStageSummary();
  updateDebug();
  persistActiveSession();
}

async function selectRunLabel(nextLabel, options = {}) {
  const previous = label;
  if (!nextLabel || nextLabel === previous) return;
  stageHistory.push(previous);
  clearTimeout(undoStageTimer);
  undoStage.hidden = false;
  undoStageTimer = setTimeout(() => { undoStage.hidden = true; }, 8000);
  applyRunLabel(nextLabel, options.source || 'manual');
  if (activeCustomRecipe && activeCustomRecipe.stages.some(stage => recipeStageLabel(activeCustomRecipe, stage) === nextLabel)) {
    customStageStartedAt = Date.now(); updateCustomRecipeState();
  }
  if (!runStartedAt) { presentStageChange(nextLabel, options); return; }
  try {
    const response = await fetchWithTimeout('/api/runs/label', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ label }),
    });
    if (!response.ok) throw new Error(`label update failed (${response.status})`);
    presentStageChange(nextLabel, options);
  } catch (error) {
    stageHistory.pop();
    applyRunLabel(previous);
    message(error.message, true);
    showToast('Stage was not saved', 'CookAlong restored the previous stage. Check the local connection and try again.', 'error');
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
    <div class="recipe-card-actions"><button class="primary" type="button" data-use-recipe="${escapeHtml(recipe.id)}">Cook</button>${social ? '' : `<button type="button" data-edit-recipe="${escapeHtml(recipe.id)}">Edit</button><button type="button" data-duplicate-recipe="${escapeHtml(recipe.id)}">Duplicate</button><button class="danger-link" type="button" data-delete-recipe="${escapeHtml(recipe.id)}">Delete</button>`}</div>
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
  remove.addEventListener('click', () => { if (container.children.length > 1) { row.remove(); saveRecipeDraft(); } });
  row.append(input, remove); container.append(row);
}

function initializeRecipeForm() {
  instructionFields.innerHTML = ''; stageFields.innerHTML = '';
  ['Prepare your ingredients and cookware.', 'Cook while watching for the visible change.', 'Turn off the heat and finish safely.'].forEach(value => addRecipeField(instructionFields, 'instruction', value));
  ['Preparation', 'Cooking', 'Done'].forEach(value => addRecipeField(stageFields, 'stage', value));
}

function recipePayload() {
  return { name: recipeName.value, author: recipeAuthor.value, description: recipeDescription.value,
    instructions: [...instructionFields.querySelectorAll('[data-recipe-field="instruction"]')].map(input => input.value),
    stages: [...stageFields.querySelectorAll('[data-recipe-field="stage"]')].map(input => input.value), shared: recipeShared.checked };
}

function saveRecipeDraft() {
  const draft = { ...recipePayload(), editing_recipe_id: editingRecipeId, saved_at: new Date().toISOString() };
  if (draft.name || draft.description || draft.instructions.some(Boolean)) {
    localStorage.setItem(RECIPE_DRAFT_KEY, JSON.stringify(draft));
    document.querySelector('#recipeDraftStatus').textContent = 'Draft saved';
  }
}

function populateRecipeForm(recipe, editing = false) {
  editingRecipeId = editing ? recipe.id : null;
  recipeName.value = recipe.name || ''; recipeAuthor.value = recipe.author || ''; recipeDescription.value = recipe.description || ''; recipeShared.checked = Boolean(recipe.shared);
  instructionFields.innerHTML = ''; stageFields.innerHTML = '';
  (recipe.instructions || ['']).forEach(value => addRecipeField(instructionFields, 'instruction', value));
  (recipe.stages || [{ name: '' }]).forEach(value => addRecipeField(stageFields, 'stage', typeof value === 'string' ? value : value.name));
  document.querySelector('#recipeFormKicker').textContent = editing ? 'EDIT RECIPE' : 'NEW RECIPE';
  document.querySelector('#recipeFormHeading').textContent = editing ? recipe.name : 'Recipe details';
  document.querySelector('#saveRecipe').textContent = editing ? 'Save changes' : 'Save recipe';
  document.querySelector('#cancelRecipeEdit').hidden = !editing;
}

function resetRecipeForm(clearDraft = true) {
  const author = recipeAuthor.value; editingRecipeId = null;
  recipeName.value = ''; recipeDescription.value = ''; recipeAuthor.value = author; recipeShared.checked = true; initializeRecipeForm();
  document.querySelector('#recipeFormKicker').textContent = 'NEW RECIPE'; document.querySelector('#recipeFormHeading').textContent = 'Recipe details';
  document.querySelector('#saveRecipe').textContent = 'Save recipe'; document.querySelector('#cancelRecipeEdit').hidden = true;
  document.querySelector('#recipeDraftStatus').textContent = 'Stored on this Pi';
  if (clearDraft) localStorage.removeItem(RECIPE_DRAFT_KEY);
}

function restoreRecipeDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(RECIPE_DRAFT_KEY) || 'null');
    if (!draft) return;
    const source = draft.editing_recipe_id ? customRecipes.find(item => item.id === draft.editing_recipe_id) : draft;
    populateRecipeForm({ ...source, ...draft, id: draft.editing_recipe_id }, Boolean(draft.editing_recipe_id && source));
    document.querySelector('#recipeDraftStatus').textContent = 'Draft restored';
  } catch (_) { localStorage.removeItem(RECIPE_DRAFT_KEY); }
}

function editRecipe(recipeId) {
  const recipe = customRecipes.find(item => item.id === recipeId); if (!recipe) return;
  populateRecipeForm(recipe, true); recipeForm.scrollIntoView({ behavior: 'smooth', block: 'start' }); recipeName.focus(); saveRecipeDraft();
}

async function duplicateRecipe(recipeId) {
  const recipe = customRecipes.find(item => item.id === recipeId); if (!recipe) return;
  const response = await fetchWithTimeout('/api/recipes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...recipe, name: `Copy of ${recipe.name}`, shared: false }) });
  if (!response.ok) throw new Error('Could not duplicate recipe');
  await loadRecipes(); showToast('Recipe duplicated', 'The copy is private until you choose to share it.', 'success');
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
  historyRuns = data.runs;
  const rated = data.runs.filter(run => run.feedback).length;
  const totalMinutes = Math.round(data.runs.reduce((sum, run) => sum + Number(run.duration_seconds || 0), 0) / 60);
  document.querySelector('#historyRunCount').textContent = data.total_runs.toLocaleString();
  document.querySelector('#historyFrameCount').textContent = totalMinutes.toLocaleString();
  document.querySelector('#historyAnalyzedCount').textContent = rated.toLocaleString();
  historyStatus.hidden = data.runs.length > 0;
  if (!data.runs.length) { historyStatus.textContent = 'No cooking runs have been saved yet.'; historyList.innerHTML = ''; return; }
  historyList.innerHTML = data.runs.map(run => {
    const quality = run.quality;
    const issueCount = quality ? quality.missing_sequences + quality.missing_file_pairs + quality.stale_thermal_frames + quality.unhealthy_thermal_frames : null;
    const qualityText = issueCount === null ? 'Not analyzed' : issueCount === 0 ? 'All pairs healthy' : `${issueCount} quality warnings`;
    const name = run.recipe?.recipe_name || COOK_TITLES[run.recipe?.flow] || String(run.initial_label || 'Cooking session').replaceAll('-', ' ');
    const helpful = { yes: 'CookAlong helped', somewhat: 'Helped somewhat', no: 'Did not help', unsure: 'Not sure yet' }[run.feedback?.helpfulness];
    const mode = run.recipe?.flow || '';
    return `<article class="run-row">
      <div class="run-summary"><div><h2>${escapeHtml(name)}</h2><time>${escapeHtml(formatRunDate(run.started_at))}</time></div><b>${formatDuration(run.duration_seconds)}</b></div>
      <p>${escapeHtml(run.feedback?.final_stage ? `Finished at ${run.feedback.final_stage}` : 'Cook saved')}${helpful ? ` · ${helpful}` : ''}</p>
      <div class="run-actions"><div>${mode ? `<button type="button" data-cook-again-mode="${escapeHtml(mode)}">Cook again</button>` : ''}<button class="danger-link" type="button" data-delete-run="${escapeHtml(run.run_id)}" data-delete-run-name="${escapeHtml(name)}">Delete cook</button></div><details class="developer-only"><summary>Technical details</summary><dl><dt>Run ID</dt><dd>${escapeHtml(run.run_id)}</dd><dt>Saved frames</dt><dd>${Number(run.frame_count || 0).toLocaleString()}</dd><dt>Burner</dt><dd>${escapeHtml(run.selected_burner || 'Unknown')}</dd><dt>Analysis</dt><dd>${run.analyzed ? 'Complete' : 'Pending'}</dd><dt>Sensor quality</dt><dd class="${issueCount === 0 ? 'quality-good' : issueCount === null ? '' : 'quality-warn'}">${escapeHtml(qualityText)}</dd></dl></details></div>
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

const COOK_TITLES = {
  water: 'Boiling water',
  pan: 'Preheat a pan',
  eggs: 'Cooking eggs',
  pasta: 'Cooking pasta',
};
const COOK_STAGES = {
  water: [['still-water', 'Still'], ['simmer', 'Simmer'], ['rolling-boil', 'Boiling']],
  pan: [['pan-cold', 'Cold'], ['pan-heating', 'Heating'], ['pan-ready', 'Ready'], ['pan-too-hot', 'Too hot']],
  eggs: [['pan-preheating', 'Preheating'], ['egg-added', 'Eggs added'], ['white-setting', 'Whites setting'], ['egg-done', 'Done']],
  pasta: [['water-heating', 'Water heating'], ['pasta-added', 'Pasta added'], ['boiling-with-pasta', 'Boiling'], ['pasta-done', 'Done']],
};

function renderOnboardingStep() {
  onboardingDialog.querySelectorAll('[data-onboarding-step]').forEach((section, index) => section.classList.toggle('active', index === onboardingStep));
  onboardingDialog.querySelectorAll('.onboarding-progress i').forEach((dot, index) => dot.classList.toggle('active', index <= onboardingStep));
  onboardingBack.hidden = onboardingStep === 0;
  onboardingNext.textContent = ['Show me how →', 'Check this kitchen →', 'Continue →', 'Start with pan preheat →'][onboardingStep];
}

function renderOnboardingCheck(cameraState, thermalState, alignmentState) {
  const rows = [
    [document.querySelector('#onboardingCamera'), Boolean(cameraState.healthy), 'Camera view is current', 'Camera needs attention'],
    [document.querySelector('#onboardingThermal'), Boolean(thermalState.healthy), 'Temperature data is current', 'Heat sensor needs attention'],
    [document.querySelector('#onboardingAlignment'), Boolean(alignmentState.calibrated), 'Saved alignment is available', 'Alignment has not been completed'],
  ];
  rows.forEach(([row, ready, success, problem]) => {
    row.className = ready ? 'ready' : 'problem';
    row.querySelector('small').textContent = ready ? success : problem;
  });
  const problems = rows.filter(([, ready]) => !ready).length;
  document.querySelector('#onboardingCheckSummary').textContent = problems
    ? `${problems} ${problems === 1 ? 'item needs' : 'items need'} attention. You can finish the introduction and open Camera setup when convenient.`
    : 'Everything connected to this kitchen looks ready.';
}

function finishOnboarding(startPan = false) {
  localStorage.setItem('cookalong-onboarding-v1', 'complete');
  onboardingDialog.close();
  if (startPan) document.querySelector('[data-start-cook="pan"]').click();
}

function setPreflightRow(element, state, detail) {
  element.classList.remove('checking', 'ready', 'problem');
  element.classList.add(state);
  element.querySelector('small').textContent = detail;
}

async function runPreflight() {
  preflightCard.classList.remove('ready', 'problem');
  [preflightCamera, preflightThermal, preflightAlignment].forEach(element => {
    element.className = 'checking';
    element.querySelector('small').textContent = 'Checking…';
  });
  preflightSummary.textContent = 'Running a quick kitchen check.';
  preflightFix.hidden = true;
  refreshPreflight.disabled = true;
  try {
    const [cameraResponse, thermalResponse, alignmentResponse] = await Promise.all([
      fetchWithTimeout('/api/live/status', { cache: 'no-store' }, 3000),
      fetchWithTimeout('/api/thermal', { cache: 'no-store' }, 3000),
      fetchWithTimeout('/api/thermal-calibration', { cache: 'no-store' }, 3000),
    ]);
    const cameraState = cameraResponse.ok ? await cameraResponse.json() : {};
    const thermalState = thermalResponse.ok ? await thermalResponse.json() : {};
    const alignmentState = alignmentResponse.ok ? await alignmentResponse.json() : {};
    setPreflightRow(preflightCamera, cameraState.healthy ? 'ready' : 'problem',
      cameraState.healthy ? 'Kitchen view is clear and current.' : 'Camera needs attention. Check its cable and position.');
    setPreflightRow(preflightThermal, thermalState.healthy ? 'ready' : 'problem',
      thermalState.healthy ? 'Live temperature data is ready.' : 'Heat sensor needs attention. Check its connection.');
    setPreflightRow(preflightAlignment, alignmentState.calibrated ? 'ready' : 'problem',
      alignmentState.calibrated ? 'Saved alignment is ready to use.' : 'Set up the camera alignment before trusting heat placement.');
    const issueCount = [!cameraState.healthy, !thermalState.healthy, !alignmentState.calibrated].filter(Boolean).length;
    preflightReady = issueCount === 0;
    preflightCard.classList.toggle('ready', preflightReady);
    preflightCard.classList.toggle('problem', !preflightReady);
    document.querySelector('#preflightHeading').textContent = preflightReady ? 'Kitchen ready' : 'Kitchen needs attention';
    renderOnboardingCheck(cameraState, thermalState, alignmentState);
    preflightSummary.textContent = preflightReady
      ? 'Everything looks good. Choose a cooking flow when you are ready.'
      : `${issueCount} ${issueCount === 1 ? 'item needs' : 'items need'} attention. You can still open a flow for recovery guidance.`;
    preflightFix.hidden = preflightReady;
  } catch (error) {
    preflightReady = false;
    lastClientError = `Kitchen check: ${error.message}`;
    preflightCard.classList.add('problem');
    document.querySelector('#preflightHeading').textContent = 'Kitchen check unavailable';
    [preflightCamera, preflightThermal, preflightAlignment].forEach(element => setPreflightRow(element, 'problem', 'CookAlong could not complete this check.'));
    preflightSummary.textContent = 'CookAlong could not reach the kitchen sensors. Check that the local service is running, then try again.';
    preflightFix.hidden = false;
    renderOnboardingCheck({}, {}, {});
  } finally {
    refreshPreflight.disabled = false;
  }
}

function activeInstructions() {
  return [waterInstructions, panInstructions, eggInstructions, pastaInstructions, customInstructions].find(section => !section.hidden);
}

function chefContext() {
  const steps = [...(activeInstructions()?.querySelectorAll('li') || [])];
  const stepText = item => item ? `${item.querySelector('b')?.textContent || ''}. ${item.querySelector('span')?.textContent || ''}`.trim() : '';
  const etaText = predictionMode === 'pan' ? panPredictionStatus.textContent
    : predictionMode === 'water' || (predictionMode === 'pasta' && !pastaStartedAt) ? predictionEta.textContent : '';
  const match = /^(\d+):(\d{2})$/.exec(etaText || '');
  const etaSeconds = match ? Number(match[1]) * 60 + Number(match[2]) : null;
  return {
    recipe_id: activeCustomRecipe?.id || predictionMode,
    active: Boolean(runStartedAt && !cookingPaused),
    recipe_name: activeCustomRecipe?.name || COOK_TITLES[predictionMode] || '',
    current_step: stepText(steps[guidanceIndex]),
    next_step: stepText(steps[guidanceIndex + 1]),
    stage: stageNameForLabel(label),
    temperature: selectedPredictionBurner ? `${selectedPredictionBurner.temperature.toFixed(1)}°C at ${selectedPredictionBurner.name}` : '',
    prediction: predictionMode === 'pan' ? panPredictionSummary.textContent : predictionMode === 'water' ? predictionSummary.textContent : '',
    eta_seconds: etaSeconds,
    signal_reliable: Boolean(stageSignalReliable && latestThermalData?.healthy && thermalCalibration?.points),
  };
}

async function syncChefContext() {
  if (currentPage !== 'livePage') return;
  try {
    await fetchWithTimeout('/api/chef/context', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(chefContext()) }, 2500);
  } catch (_) { /* Chef questions can still include their own current context. */ }
}

async function applyChefActions() {
  if (currentPage !== 'livePage' || !runStartedAt || cookingPaused || guidanceTransitionTimer) return;
  try {
    const response = await fetchWithTimeout('/api/chef/actions/poll', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }, 2500);
    if (!response.ok) return;
    const { actions } = await response.json();
    if (actions?.[0] === 'next') moveGuidance(1);
    if (actions?.[0] === 'previous') moveGuidance(-1);
  } catch (_) { /* A later poll can receive the next voice action. */ }
}

async function askChef(question) {
  const text = question.trim();
  if (!text) return;
  chefAsk.disabled = true;
  chefStatus.textContent = 'Checking the recipe and kitchen…';
  try {
    const response = await fetchWithTimeout('/api/chef/ask', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: text, context: chefContext(), history: chefHistory }),
    }, 30000);
    if (!response.ok) throw new Error(`Chef request failed (${response.status})`);
    const result = await response.json();
    chefAnswer.textContent = result.answer;
    chefAnswer.hidden = false;
    chefStatus.textContent = result.mode === 'cloud-vision' ? 'Using recipe knowledge and a fresh kitchen frame.'
      : result.mode === 'cloud-text' ? 'Using recipe knowledge and live heat data.'
        : result.mode === 'local-command' ? 'Voice command sent to Cook Mode.'
        : 'Using local recipe guidance; cloud chef unavailable.';
    chefHistory = [...chefHistory, { role: 'user', text }, { role: 'assistant', text: result.answer }].slice(-6);
    if (preferences.soundCues && 'speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(result.answer);
      utterance.rate = 1;
      speechSynthesis.speak(utterance);
    }
  } catch (error) {
    chefStatus.textContent = error.message;
  } finally {
    chefAsk.disabled = false;
  }
}

chefForm.addEventListener('submit', event => { event.preventDefault(); askChef(chefQuestion.value); });
const ChefRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (ChefRecognition && window.isSecureContext) {
  chefListen.hidden = false;
  chefListen.addEventListener('click', () => {
    const recognition = new ChefRecognition();
    recognition.lang = navigator.language || 'en-US';
    recognition.onresult = event => { chefQuestion.value = event.results[0][0].transcript; askChef(chefQuestion.value); };
    recognition.onerror = () => { chefStatus.textContent = 'Microphone recognition stopped. You can type your question.'; };
    chefStatus.textContent = 'Listening…';
    recognition.start();
  });
}
setInterval(syncChefContext, 4000);
setInterval(applyChefActions, 2000);

function stagesForCurrentCook() {
  if (activeCustomRecipe) {
    return activeCustomRecipe.stages.map(stage => [recipeStageLabel(activeCustomRecipe, stage), stage.name || stage]);
  }
  return COOK_STAGES[predictionMode] || [];
}

function renderCookStages() {
  cookStageButtons.replaceChildren(...stagesForCurrentCook().map(([stageLabel, stageName]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.cookStage = stageLabel;
    button.textContent = stageName;
    button.classList.toggle('active', stageLabel === label);
    button.setAttribute('aria-pressed', String(stageLabel === label));
    return button;
  }));
}

function stageNameForLabel(stageLabel) {
  if (!stageLabel || stageLabel === 'unknown') return 'Unknown';
  return stagesForCurrentCook().find(([candidate]) => candidate === stageLabel)?.[1] || stageLabel.replaceAll('-', ' ');
}

function updateCookStageSummary() {
  const stageExistsInFlow = stagesForCurrentCook().some(([stageLabel]) => stageLabel === label);
  const automaticStageIsReliable = stageSource !== 'automatic' || stageSignalReliable;
  const known = stageExistsInFlow && automaticStageIsReliable;
  cookStageSummary.textContent = known ? stageNameForLabel(label) : 'Unknown';
  stageSummaryAction.classList.toggle('needs-confirmation', !known);
  if (!known) {
    cookStageSource.textContent = 'Confirm what you see';
    cookStageConfidence.hidden = true;
    stageSummaryAction.setAttribute('aria-label', 'Current stage unknown. Confirm the cooking stage.');
    return;
  }
  if (stageSource === 'automatic') {
    const sampleSpan = predictionSamples.length > 1 ? predictionSamples.at(-1).time - predictionSamples[0].time : 0;
    const confidence = sampleSpan >= 30 ? 'High · stable trend' : sampleSpan >= 10 ? 'Medium · stabilizing trend' : 'Low · gathering signal';
    cookStageSource.textContent = 'Detected';
    cookStageConfidence.textContent = confidence;
    cookStageConfidence.className = sampleSpan >= 30 ? 'high' : sampleSpan >= 10 ? 'medium' : 'low';
    cookStageConfidence.hidden = false;
    stageSummaryAction.setAttribute('aria-label', `Current stage ${stageNameForLabel(label)}. Automatically detected. Confidence ${confidence.toLowerCase()}.`);
  } else {
    cookStageSource.textContent = stageSource === 'recovered' ? 'Restored stage' : 'Confirmed by you';
    cookStageConfidence.hidden = true;
    stageSummaryAction.setAttribute('aria-label', `Current stage ${stageNameForLabel(label)}. ${cookStageSource.textContent}.`);
  }
}

function showAutomaticStage(stageLabel, reason) {
  const stageName = stageNameForLabel(stageLabel);
  document.querySelector('#stageExplanationTitle').textContent = `${stageName} detected`;
  document.querySelector('#stageExplanationReason').textContent = reason || 'Based on the current cooking signal.';
  stageExplanation.hidden = false;
  stageExplanation.style.animation = 'none';
  void stageExplanation.offsetWidth;
  stageExplanation.style.animation = '';
  requestAnimationFrame(() => [...cookStageButtons.children].find(button => button.dataset.cookStage === stageLabel)?.classList.add('auto-detected'));
  clearTimeout(stageExplanationTimer);
  stageExplanationTimer = setTimeout(() => { stageExplanation.hidden = true; }, 5000);
  showToast(`${stageName} detected`, reason, 'success', 'Undo', undoLastStage, 5000);
}

function presentStageChange(stageLabel, options = {}) {
  if (options.source === 'automatic') {
    automaticStageChanges += 1;
    showAutomaticStage(stageLabel, options.reason);
  } else {
    manualStageCorrections += 1;
    showToast(`Stage marked: ${stageNameForLabel(stageLabel)}`, 'CookAlong updated the active cooking stage.', 'success', 'Undo', undoLastStage);
  }
  persistActiveSession();
}

function markCookStage(nextLabel) {
  autoStageSuppressedUntil = Date.now() + 15000;
  if (nextLabel === 'egg-added' && !eggStartedAt) eggStartedAt = Date.now();
  if (nextLabel === 'pasta-added' && !pastaStartedAt) {
    pastaStartedAt = Date.now();
    pastaBoilRecoveredAt = null;
  }
  selectRunLabel(nextLabel, { source: 'manual' });
  if (latestThermalData?.frame) updatePrediction(latestThermalData);
  navigator.vibrate?.(45);
}

function renderGuidance() {
  const section = activeInstructions();
  if (!section) return;
  const items = [...section.querySelectorAll('li')];
  guidanceIndex = Math.max(0, Math.min(guidanceIndex, Math.max(0, items.length - 1)));
  items.forEach((item, index) => {
    item.classList.toggle('active-guidance', index === guidanceIndex);
    item.classList.toggle('complete-guidance', index < guidanceIndex);
    if (index !== guidanceIndex) item.classList.remove('completing-guidance');
  });
  const next = items[guidanceIndex + 1];
  cookStepCounter.textContent = items.length ? `STEP ${guidanceIndex + 1} OF ${items.length}` : 'COOK MODE';
  cookStepChecks.innerHTML = items.map((_, index) => {
    const step = index + 1;
    const state = index < guidanceIndex ? ' complete' : index === guidanceIndex ? ' active' : '';
    const glyph = index < guidanceIndex
      ? '<path class="indicator-check" d="M6.2 10.1 8.8 12.7 13.8 7.3"/>'
      : `<path class="indicator-number" d="${guidanceNumberPath(step)}"/>`;
    return `<span class="instruction-step${state}" data-step="${step}"><svg viewBox="0 0 20 20" aria-hidden="true"><circle class="indicator-ring" cx="10" cy="10" r="8.5"/>${glyph}</svg></span>`;
  }).join('');
  guidancePrevious.disabled = guidanceIndex === 0;
  guidanceNext.disabled = !items.length || guidanceIndex === items.length - 1;
  guidanceNext.textContent = guidanceIndex === items.length - 1 ? 'Last step' : 'Next step →';
  guidanceSpeak.disabled = !items.length || !('speechSynthesis' in window);
  nextStepPreview.hidden = !next;
  if (next) nextStepPreview.querySelector('span').textContent = next.querySelector('b')?.textContent || 'Continue cooking';
  persistActiveSession();
}

function stopGuidanceSpeech() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  guidanceSpeak.classList.remove('speaking');
  guidanceSpeak.setAttribute('aria-pressed', 'false');
  guidanceSpeak.textContent = 'Listen to step';
}

function speakCurrentGuidance() {
  if (!('speechSynthesis' in window)) return;
  if (guidanceSpeak.classList.contains('speaking')) {
    stopGuidanceSpeech();
    return;
  }
  const item = activeInstructions()?.querySelectorAll('li')[guidanceIndex];
  if (!item) return;
  const title = item.querySelector('b')?.textContent?.trim();
  const detail = item.querySelector('span')?.textContent?.trim();
  const utterance = new SpeechSynthesisUtterance([title, detail].filter(Boolean).join('. '));
  utterance.rate = .95;
  utterance.onend = stopGuidanceSpeech;
  utterance.onerror = stopGuidanceSpeech;
  speechSynthesis.cancel();
  guidanceSpeak.classList.add('speaking');
  guidanceSpeak.setAttribute('aria-pressed', 'true');
  guidanceSpeak.textContent = 'Stop listening';
  speechSynthesis.speak(utterance);
}

const GUIDANCE_NUMBER_PATHS = {
  0: 'M10 6C7.9 5.8 7.3 7.7 7.5 10.1S8 14.2 10.1 14s2.5-1.8 2.4-4.1S12.1 5.9 10 6',
  1: 'M8.7 7.4Q9.5 6.3 10.3 6V14M8.5 14Q10 13.7 11.5 14',
  2: 'M7.6 7.7Q8 5.8 10.2 6t2.2 1.8q-.1 1.4-2.2 3L7.6 13.8q2.6-.2 4.9.2',
  3: 'M7.8 6.7q2.4-1 4.4 0Q13 8.1 10.3 10q2.7.7 1.9 3.2-2 1.1-4.5.2',
  4: 'M11.6 14q.2-4 0-8M11.5 10.5q-1.9-.4-3.8-.1l2.9-4.3',
  5: 'M12.3 6.1q-2.3-.2-4.5.1l-.2 3.6q2.8-.6 4.3.6 1.1 1.1.2 2.8-1.9 1.1-4.5.3',
  6: 'M12.1 6.6Q9.4 5.3 8 8.3q-1.2 2.9 0 4.8 1.5 1.5 3.6.4 1.6-1.3.3-3.1-1.3-1.3-4.2-.4',
  7: 'M7.5 6.2q2.6-.3 5 .1-1.8 3.3-3.2 7.7',
  8: 'M10 10Q7.3 9.4 7.8 7.4 8.2 5.7 10 6q1.8-.3 2.2 1.4.5 1.9-2.2 2.6-2.9.8-2.2 2.8.6 1.6 2.3 1.2 1.7.3 2.2-1.3.5-2-2.3-2.7',
  9: 'M7.9 13.4q2.7 1.3 4.1-1.7 1.2-2.9 0-4.8-1.5-1.5-3.6-.4-1.6 1.3-.3 3.1 1.3 1.3 4.2.4',
};

function guidanceNumberPath(value) {
  return GUIDANCE_NUMBER_PATHS[value] || GUIDANCE_NUMBER_PATHS[0];
}

function syncGuidanceToLabel(nextLabel) {
  const guidanceByLabel = {
    'still-water': 0, simmer: 2, 'rolling-boil': 3,
    'pan-cold': 0, 'pan-heating': 2, 'pan-ready': 3, 'pan-too-hot': 3,
    'pan-preheating': 0, 'egg-added': 2, 'white-setting': 3, 'egg-done': 4,
    'water-heating': 0, 'pasta-added': 2, 'boiling-with-pasta': 3, 'pasta-done': 5,
  };
  if (Object.hasOwn(guidanceByLabel, nextLabel)) guidanceIndex = guidanceByLabel[nextLabel];
  else if (activeCustomRecipe) {
    const stageIndex = activeCustomRecipe.stages.findIndex(stage => recipeStageLabel(activeCustomRecipe, stage) === nextLabel);
    if (stageIndex >= 0) guidanceIndex = stageIndex;
  }
  renderGuidance();
  renderCookStages();
}

function moveGuidance(change) {
  if (guidanceTransitionTimer) return;
  stopGuidanceSpeech();
  if (change <= 0) {
    guidanceIndex += change;
    renderGuidance();
    return;
  }
  const section = activeInstructions();
  const items = section ? [...section.querySelectorAll('li')] : [];
  const current = items[guidanceIndex];
  const next = items[guidanceIndex + 1];
  if (!current || !next) return;
  current.classList.add('completing-guidance');
  cookStepCounter.textContent = `✓ STEP ${guidanceIndex + 1} COMPLETE`;
  guidancePrevious.disabled = true;
  guidanceNext.disabled = true;
  if (runStartedAt) cookPrimaryAction.disabled = true;
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 340;
  guidanceTransitionTimer = setTimeout(() => {
    current.classList.remove('completing-guidance');
    guidanceIndex += 1;
    guidanceTransitionTimer = null;
    if (runStartedAt) cookPrimaryAction.disabled = false;
    renderGuidance();
  }, duration);
}

function announceCookCue(key, text) {
  if (!runStartedAt || announcedCues.has(key)) return;
  announcedCues.add(key);
  if (preferences.vibrationCues) navigator.vibrate?.([100, 50, 100]);
  if (preferences.soundCues) try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const context = cueAudioContext || new AudioContext();
    cueAudioContext = context;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 740;
    gain.gain.setValueAtTime(.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.12, context.currentTime + .02);
    gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + .32);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + .34);
  } catch (_) { /* Haptic and visible cues remain available. */ }
  if (preferences.soundCues && text && 'speechSynthesis' in window) {
    speechSynthesis.cancel();
    speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  }
}

function primeCueAudio() {
  if (!preferences.soundCues) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    cueAudioContext ||= new AudioContext();
    cueAudioContext.resume();
  } catch (_) { /* Visible cues remain available if audio is unavailable. */ }
}

async function holdScreenAwake() {
  try {
    if ('wakeLock' in navigator && !wakeLock) wakeLock = await navigator.wakeLock.request('screen');
  } catch (_) { /* Cooking continues if the device does not permit a wake lock. */ }
}

async function releaseScreenWake() {
  try { await wakeLock?.release(); } catch (_) { /* The OS may already have released it. */ }
  wakeLock = null;
}

function setSessionState(state, text) {
  sessionStatus.classList.remove('ready', 'problem');
  if (state) sessionStatus.classList.add(state);
  sessionStatusText.textContent = text;
}

function setTrustState(state, labelText, titleText, messageText, freshnessText, actionText = '', action = null) {
  trustCard.className = `trust-card ${state}`;
  trustLabel.textContent = labelText;
  trustTitle.textContent = titleText;
  trustMessage.textContent = messageText;
  trustFreshness.textContent = freshnessText;
  trustAction.hidden = !actionText;
  trustAction.textContent = actionText;
  pendingTrustAction = action;
}

function updateTrustState() {
  updateCookStageSummary();
  if (cookingPaused) {
    setTrustState('learning', 'PAUSED', 'Guidance and recording are paused', 'Resume when you are ready to continue this cooking session.', `Paused at ${cookElapsed.textContent}`);
    return;
  }
  if (!cameraReady()) {
    setTrustState('check', 'AUTOMATIC CUES PAUSED', 'Kitchen view interrupted', 'Keep cooking normally while CookAlong reconnects. Check the camera cable when it is safe to do so.', 'The last camera image is not current', 'Retry now', () => enable());
    return;
  }
  if (!latestThermalData?.healthy) {
    setTrustState('check', 'AUTOMATIC CUES PAUSED', 'Heat reading interrupted', 'Keep cooking normally while CookAlong reconnects. Use your usual checks for timing and doneness.', 'No current temperature reading', 'Retry now', () => updateThermal());
    return;
  }
  if (!thermalCalibration?.points) {
    setTrustState('check', 'SETUP NEEDED', 'Heat placement is not aligned', 'Temperature data is available, but CookAlong cannot reliably place it on the cooktop.', 'Continue manually or open camera setup', 'Camera setup', () => {
      location.hash = 'calibration'; showPage('studioPage');
    });
    return;
  }
  const age = Number(latestThermalData.last_frame_age_seconds);
  const fresh = Number.isFinite(age) ? `Updated ${age < .1 ? 'just now' : `${age.toFixed(1)}s ago`}` : 'Live sensor connected';
  const sampleSpan = predictionSamples.length > 1 ? predictionSamples.at(-1).time - predictionSamples[0].time : 0;
  if (runStartedAt && sampleSpan < 10) {
    setTrustState('learning', 'STILL LEARNING', 'Building a stable heating trend', 'Keep the cookware and burner setting steady while CookAlong gathers a clearer signal.', fresh);
  } else {
    setTrustState('ready', 'SIGNAL READY', 'Kitchen view and heat data look good', 'CookAlong is using the saved alignment and current sensor readings.', fresh);
  }
}

async function undoLastStage() {
  const previous = stageHistory.pop();
  if (!previous) return;
  applyRunLabel(previous);
  autoStageSuppressedUntil = Date.now() + 15000;
  undoStage.hidden = true;
  stageExplanation.hidden = true;
  showToast(`Restored: ${stageNameForLabel(previous)}`, 'Automatic stage changes are paused briefly.', 'info');
  if (!runStartedAt) return;
  try {
    await fetchWithTimeout('/api/runs/label', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ label: previous }),
    });
  } catch (error) { message(`Stage changed on screen, but the recording could not be updated: ${error.message}`, true); }
}

async function waitForCameraReady() {
  if (cameraReady()) return true;
  await enable();
  for (let attempt = 0; attempt < 12; attempt += 1) {
    if (cameraReady()) return true;
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  return cameraReady();
}

async function beginCookAlong() {
  cookPrimaryAction.disabled = true;
  primeCueAudio();
  setSessionState('', 'Checking the kitchen view');
  try {
    if (!await waitForCameraReady()) throw new Error('I cannot see the cooktop yet. Check the camera cable and make sure nothing is covering the lens.');
    predictionSamples = [];
    if (!runStartedAt) await startRun();
    announcedCues = new Set();
    await holdScreenAwake();
    setSessionState('ready', 'Cooking guidance active');
    cookPrimaryAction.textContent = 'Next step →';
    navigator.vibrate?.(80);
  } catch (error) {
    setSessionState('problem', 'Needs attention');
    message(error.message, true);
    showToast('CookAlong needs attention', error.message, 'error');
    cookPrimaryAction.textContent = 'Try again';
  } finally {
    cookPrimaryAction.disabled = false;
  }
}

async function finishCookingSession() {
  finishCook.disabled = true;
  try {
    const elapsed = cookElapsed.textContent;
    const finalStage = stagesForCurrentCook().find(([stageLabel]) => stageLabel === label)?.[1] || label.replaceAll('-', ' ');
    const recipeContext = currentRecipeFeedbackContext();
    const result = runStartedAt ? await stopRun() : null;
    lastCompletedRunId = result?.run_id || null;
    lastCompletedRecipeContext = result ? {
      ...recipeContext,
      run_id: result.run_id,
      duration_seconds: result.duration_seconds,
      frame_count: result.frame_count,
      final_stage: finalStage,
      manual_stage_corrections: manualStageCorrections,
      automatic_stage_changes: automaticStageChanges,
      announced_cues: [...announcedCues],
    } : null;
    await releaseScreenWake();
    setSessionState('ready', 'Session saved');
    if (preferences.vibrationCues) navigator.vibrate?.([60, 40, 90]);
    document.querySelector('#completionTime').textContent = elapsed;
    document.querySelector('#completionStage').textContent = finalStage;
    document.querySelector('#completionFrames').textContent = String(result?.frame_count ?? runFrameCount);
    document.querySelector('#completionTitle').textContent = `${cookSessionTitle.textContent} saved.`;
    cookFeedbackForm.reset();
    cookFeedbackForm.classList.remove('feedback-saved');
    cookFeedbackForm.querySelectorAll('input, textarea, button').forEach(control => { control.disabled = false; });
    cookFeedbackForm.hidden = !lastCompletedRecipeContext;
    document.querySelector('#cookFeedbackDetail').hidden = true;
    document.querySelector('#cookFeedbackQuestion').textContent = `Did CookAlong help with ${recipeContext.recipe_name}?`;
    cookFeedbackStatus.textContent = '';
    document.querySelector('#sendCookFeedback').disabled = false;
    if (finishDialog.open) finishDialog.close();
    completionDialog.showModal();
  } catch (error) {
    setSessionState('problem', 'Could not finish');
    message(`Your cooking data is still safe on this device. ${error.message}`, true);
  } finally {
    finishCook.disabled = false;
  }
}

async function toggleCookingPause() {
  if (!runStartedAt) return;
  pauseCook.disabled = true;
  const nextPaused = !cookingPaused;
  try {
    const response = await fetchWithTimeout(nextPaused ? '/api/runs/pause' : '/api/runs/resume', { method: 'POST' });
    if (!response.ok) throw new Error('CookAlong could not update the session');
    cookingPaused = nextPaused;
  pauseCook.classList.toggle('active', cookingPaused);
  pauseCook.textContent = cookingPaused ? 'Resume' : 'Pause';
  cookPrimaryAction.disabled = cookingPaused;
  setSessionState(cookingPaused ? '' : 'ready', cookingPaused ? 'Guidance paused' : 'Cooking guidance active');
  if (cookingPaused) {
    setTrustState('learning', 'PAUSED', 'Guidance and recording are paused', 'Resume when you are ready to continue this cooking session.', `Paused at ${cookElapsed.textContent}`);
  } else {
    updateTrustState();
    recordRunFrame();
  }
    persistActiveSession();
  } catch (error) { showToast('Pause did not change', error.message, 'error'); }
  finally { pauseCook.disabled = false; }
}

async function refreshAlphaSupport(updateCheck = false) {
  const version = document.querySelector('#alphaVersion');
  const health = document.querySelector('#alphaHealth');
  try {
    const response = await fetchWithTimeout('/api/support/status', { cache: 'no-store' });
    if (!response.ok) throw new Error(`status ${response.status}`);
    const data = await response.json();
    version.textContent = `${data.version} · ${String(data.channel).replace('-', ' ')}`;
    const readyCount = [data.camera_healthy, data.thermal_healthy, data.alignment_ready].filter(Boolean).length;
    health.className = `alpha-health ${readyCount === 3 ? 'ready' : 'attention'}`;
    health.textContent = readyCount === 3 ? 'Kitchen ready' : `${3 - readyCount} setup ${3 - readyCount === 1 ? 'item' : 'items'} need attention`;
    alphaSupportStatus.textContent = updateCheck
      ? `Build ${data.version} is installed. Alpha updates are managed by the CookAlong team.`
      : 'Alpha diagnostics stay on this CookAlong unless you choose to send feedback.';
  } catch (error) {
    lastClientError = `Support status: ${error.message}`;
    health.className = 'alpha-health attention';
    health.textContent = 'App status unavailable';
    alphaSupportStatus.textContent = 'CookAlong could not complete the status check. Reload the app and try again.';
  }
}

function openProblemReport(context = null) {
  pendingProblemContext = context && !(context instanceof Event) ? context : null;
  problemForm.reset();
  document.querySelector('#includeDiagnostics').checked = true;
  problemStatus.classList.toggle('context-attached', Boolean(pendingProblemContext));
  problemStatus.textContent = pendingProblemContext ? `Attached to ${pendingProblemContext.recipe_name || 'the completed cook'}.` : '';
  if (pendingProblemContext?.flow) document.querySelector('#problemCategory').value = 'guidance';
  problemDialog.showModal();
  document.querySelector('#problemDescription').focus();
}

function showPage(pageId) {
  const pageChanged = currentPage !== pageId;
  currentPage = pageId;
  document.querySelector('.skip-link').href = `#${pageId}`;
  document.querySelector('#homePage').hidden = pageId !== 'homePage';
  document.querySelector('#viewerPage').hidden = pageId !== 'viewerPage';
  document.querySelector('#studioPage').hidden = pageId !== 'studioPage';
  document.querySelector('#livePage').hidden = pageId !== 'livePage';
  document.querySelector('#recipesPage').hidden = pageId !== 'recipesPage';
  document.querySelector('#socialPage').hidden = pageId !== 'socialPage';
  document.querySelector('#historyPage').hidden = pageId !== 'historyPage';
  document.querySelector('#settingsPage').hidden = pageId !== 'settingsPage';
  const activePage = document.querySelector(`#${pageId}`);
  if (pageChanged && activePage && matchMedia('(min-width: 801px) and (prefers-reduced-motion: no-preference)').matches) {
    activePage.classList.remove('page-entering');
    void activePage.offsetWidth;
    activePage.classList.add('page-entering');
  }
  if (pageId === 'studioPage') {
    document.querySelector('#calibrationViewerMount').append(visualColumn);
    if (pageChanged) showCalibrationChooser();
  }
  if (pageId === 'viewerPage') document.querySelector('#standaloneViewerMount').append(visualColumn);
  if (pageId === 'livePage') liveVisualSlot.append(visualColumn);
  document.querySelectorAll('.page-tab').forEach(button => {
    const active = button.dataset.page === pageId;
    button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
  });
  document.body.classList.toggle('cook-mode', pageId === 'livePage');
  document.body.classList.toggle('show-cook-view', pageId === 'livePage' && cookViewVisible);
  if (pageId === 'homePage') runPreflight();
  if (pageId === 'historyPage') loadHistory();
  if (pageId === 'settingsPage') refreshAlphaSupport();
  if (pageId === 'recipesPage' || pageId === 'socialPage') loadRecipes().catch(error => {
    const target = pageId === 'recipesPage' ? recipeLibraryStatus : socialStatus;
    target.hidden = false; target.textContent = error.message;
  });
  if (pageId === 'livePage') { loadModelProgress(); updateTrustState(); }
  if (pageId !== 'historyPage') selectView(activeView);
}

function pageFromHash() {
  if (location.hash === '#cook' || !location.hash) return 'homePage';
  if (location.hash === '#kitchen') return 'viewerPage';
  if (location.hash === '#live') return 'livePage';
  if (location.hash === '#recipes') return 'recipesPage';
  if (location.hash === '#social') return 'socialPage';
  if (location.hash === '#history') return 'historyPage';
  if (location.hash === '#settings') return 'settingsPage';
  if (location.hash === '#calibration') return 'studioPage';
  return 'homePage';
}

function setPredictionMode(mode) {
  const previousMode = predictionMode;
  if (guidanceTransitionTimer) {
    clearTimeout(guidanceTransitionTimer);
    guidanceTransitionTimer = null;
    cookPrimaryAction.disabled = false;
  }
  const customId = mode.startsWith('custom:') ? mode.slice(7) : null;
  const customRecipe = customId ? customRecipes.find(recipe => recipe.id === customId) : null;
  predictionMode = ['water', 'pan', 'eggs', 'pasta'].includes(mode) || customRecipe ? mode : 'water';
  predictorMode.value = predictionMode;
  const isCustom = Boolean(customRecipe);
  waterPredictionCard.hidden = predictionMode !== 'water'; panPredictionCard.hidden = predictionMode !== 'pan'; eggPredictionCard.hidden = predictionMode !== 'eggs'; pastaPredictionCard.hidden = predictionMode !== 'pasta'; customPredictionCard.hidden = !isCustom;
  waterInstructions.hidden = predictionMode !== 'water'; panInstructions.hidden = predictionMode !== 'pan'; eggInstructions.hidden = predictionMode !== 'eggs'; pastaInstructions.hidden = predictionMode !== 'pasta'; customInstructions.hidden = !isCustom;
  waterLabelControls.hidden = predictionMode !== 'water'; panLabelControls.hidden = predictionMode !== 'pan'; eggLabelControls.hidden = predictionMode !== 'eggs'; pastaLabelControls.hidden = predictionMode !== 'pasta'; customLabelControls.hidden = !isCustom;
  if (customRecipe && activeCustomRecipe?.id !== customRecipe.id) renderCustomRecipe(customRecipe, !runStartedAt);
  if (!customRecipe) activeCustomRecipe = null;
  if (previousMode !== predictionMode) guidanceIndex = 0;
  cookSessionTitle.textContent = customRecipe?.name || COOK_TITLES[predictionMode] || 'CookAlong';
  localStorage.setItem('cookalong-prediction-mode', predictionMode);
  if (!runStartedAt) applyRunLabel('unknown', 'unknown');
  else updateCookStageSummary();
  renderGuidance();
  if (latestThermalData?.frame) updatePrediction(latestThermalData);
}

document.querySelectorAll('.page-tab').forEach(button => button.addEventListener('click', () => {
  if (runStartedAt && currentPage === 'livePage' && button.dataset.page !== 'livePage') {
    finishDialog.showModal();
    return;
  }
  const hashes = { homePage: 'cook', viewerPage: 'kitchen', studioPage: 'calibration', livePage: 'live', recipesPage: 'recipes', socialPage: 'social', historyPage: 'history', settingsPage: 'settings' };
  location.hash = hashes[button.dataset.page];
  showPage(button.dataset.page);
}));
document.querySelector('.brand').addEventListener('click', event => { event.preventDefault(); location.hash = 'cook'; showPage('homePage'); });
document.querySelectorAll('[data-start-cook]').forEach(button => button.addEventListener('click', () => {
  setPredictionMode(button.dataset.startCook);
  guidanceIndex = 0;
  renderGuidance();
  cookPrimaryAction.textContent = runStartedAt ? 'Next step →' : 'Start CookAlong';
  setSessionState(preflightReady ? 'ready' : '', preflightReady ? 'Ready to start' : 'Kitchen check available');
  location.hash = 'live';
  showPage('livePage');
  holdScreenAwake();
}));
document.querySelectorAll('[data-home-page]').forEach(button => button.addEventListener('click', () => {
  const hashes = { recipesPage: 'recipes', historyPage: 'history' };
  location.hash = hashes[button.dataset.homePage];
  showPage(button.dataset.homePage);
}));
refreshPreflight.addEventListener('click', runPreflight);
preflightFix.addEventListener('click', () => {
  location.hash = 'calibration';
  showPage('studioPage');
});
guidancePrevious.addEventListener('click', () => moveGuidance(-1));
guidanceNext.addEventListener('click', () => moveGuidance(1));
guidanceSpeak.addEventListener('click', speakCurrentGuidance);
pauseCook.addEventListener('click', toggleCookingPause);
handsBusyToggle.addEventListener('click', () => {
  preferences.handsBusy = !preferences.handsBusy;
  savePreferences(preferences.handsBusy ? 'Hands-busy cooking mode enabled.' : 'Full cooking view restored.');
  showToast(preferences.handsBusy ? 'Hands-busy mode enabled' : 'Full cook view restored',
    preferences.handsBusy ? 'Only the current instruction, stage controls, and essential actions remain onscreen.' : 'Camera, predictions, and supporting details are visible again.',
    'success');
});
cookViewToggle.addEventListener('click', () => {
  cookViewVisible = !cookViewVisible;
  document.body.classList.toggle('show-cook-view', cookViewVisible);
  cookViewToggle.setAttribute('aria-pressed', String(cookViewVisible));
  cookViewToggle.textContent = cookViewVisible ? 'Hide kitchen view' : 'Show kitchen view';
});
trustAction.addEventListener('click', () => pendingTrustAction?.());
undoStage.addEventListener('click', undoLastStage);
cookStageButtons.addEventListener('click', event => {
  const button = event.target.closest('[data-cook-stage]');
  if (button) markCookStage(button.dataset.cookStage);
});
stageSummaryAction.addEventListener('click', () => {
  stageCorrection.open = true;
  cookStageButtons.scrollIntoView({ behavior: 'smooth', block: 'center' });
  requestAnimationFrame(() => cookStageButtons.querySelector('button')?.focus());
});
cookPrimaryAction.addEventListener('click', () => {
  if (runStartedAt) moveGuidance(1);
  else beginCookAlong();
});
finishCook.addEventListener('click', () => {
  finishCook.closest('details')?.removeAttribute('open');
  if (runStartedAt) finishDialog.showModal();
  else finishCookingSession();
});
exitCook.addEventListener('click', () => {
  if (runStartedAt) { finishDialog.showModal(); return; }
  if (!runStartedAt) releaseScreenWake();
  location.hash = 'cook';
  showPage('homePage');
});
document.querySelector('#cancelFinish').addEventListener('click', () => finishDialog.close());
document.querySelector('#confirmFinish').addEventListener('click', finishCookingSession);
document.querySelector('#completionHome').addEventListener('click', () => {
  completionDialog.close(); location.hash = 'cook'; showPage('homePage');
});
document.querySelector('#completionActivity').addEventListener('click', () => {
  completionDialog.close(); location.hash = 'history'; showPage('historyPage');
});
document.querySelector('#completionCookAgain').addEventListener('click', () => {
  completionDialog.close(); setPredictionMode(lastCompletedRecipeContext?.flow || predictionMode); guidanceIndex = 0; renderGuidance(); location.hash = 'live'; showPage('livePage');
});
document.querySelector('#skipCookFeedback').addEventListener('click', () => {
  cookFeedbackForm.hidden = true; cookFeedbackStatus.textContent = '';
});
document.querySelector('#completionReportProblem').addEventListener('click', () => {
  const context = { ...lastCompletedRecipeContext, run_id: lastCompletedRunId };
  completionDialog.close(); openProblemReport(context);
});
cookFeedbackForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = document.querySelector('#sendCookFeedback');
  const rating = new FormData(cookFeedbackForm).get('rating');
  const cueTiming = new FormData(cookFeedbackForm).get('cue_timing');
  if (!rating) { cookFeedbackStatus.textContent = 'Choose an answer, or skip feedback.'; return; }
  if (rating !== 'unsure' && !cueTiming) { cookFeedbackStatus.textContent = 'Tell us how the automatic cues felt.'; return; }
  button.disabled = true;
  cookFeedbackStatus.textContent = 'Saving feedback…';
  try {
    await postFeedback({
      kind: 'cook-rating', rating, cue_timing: cueTiming,
      comment: document.querySelector('#cookFeedbackNote').value,
      category: lastCompletedRecipeContext?.flow || predictionMode,
      context: { ...clientDiagnostics(), ...lastCompletedRecipeContext, run_id: lastCompletedRunId },
    });
    cookFeedbackForm.classList.add('feedback-saved');
    cookFeedbackForm.querySelectorAll('input, textarea, button').forEach(control => { control.disabled = true; });
    cookFeedbackStatus.textContent = 'Thanks—your feedback was saved and will help improve future cues.';
  } catch (error) {
    lastClientError = `Cook feedback: ${error.message}`;
    cookFeedbackStatus.textContent = `${error.message}. Your cook is still safely saved.`;
    button.disabled = false;
  }
});
cookFeedbackForm.addEventListener('change', event => {
  if (event.target.name !== 'rating') return;
  const unsure = event.target.value === 'unsure';
  document.querySelector('#cookFeedbackDetail').hidden = unsure;
  document.querySelectorAll('[name="cue_timing"]').forEach(input => { input.required = !unsure && input.value === 'early'; if (unsure) input.checked = false; });
  cookFeedbackStatus.textContent = '';
});
document.querySelector('#alphaKitchenCheck').addEventListener('click', async () => {
  location.hash = 'cook'; showPage('homePage'); await runPreflight();
  preflightCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.querySelector('#alphaUpdateCheck').addEventListener('click', () => refreshAlphaSupport(true));
document.querySelector('#alphaReload').addEventListener('click', () => location.reload());
document.querySelector('#alphaReportProblem').addEventListener('click', () => openProblemReport());
document.querySelector('#closeProblemDialog').addEventListener('click', () => problemDialog.close());
document.querySelector('#cancelProblem').addEventListener('click', () => problemDialog.close());
problemForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = document.querySelector('#sendProblem');
  button.disabled = true;
  problemStatus.classList.remove('context-attached');
  problemStatus.textContent = 'Saving report…';
  try {
    const includeDiagnostics = document.querySelector('#includeDiagnostics').checked;
    const result = await postFeedback({
      kind: 'issue',
      category: document.querySelector('#problemCategory').value,
      comment: document.querySelector('#problemDescription').value,
      context: includeDiagnostics ? { ...clientDiagnostics(), ...pendingProblemContext } : { diagnostics_included: false, ...pendingProblemContext },
    });
    problemStatus.textContent = `Report saved · ${result.feedback_id}`;
    pendingProblemContext = null;
    setTimeout(() => problemDialog.close(), 900);
  } catch (error) {
    lastClientError = `Problem report: ${error.message}`;
    problemStatus.textContent = error.message;
    button.disabled = false;
  }
});
onboardingBack.addEventListener('click', () => { onboardingStep = Math.max(0, onboardingStep - 1); renderOnboardingStep(); });
onboardingNext.addEventListener('click', () => {
  if (onboardingStep === 3) { finishOnboarding(true); return; }
  onboardingStep += 1;
  renderOnboardingStep();
  if (onboardingStep === 2) runPreflight();
});
document.querySelector('#closeOnboarding').addEventListener('click', () => finishOnboarding(false));
runOnboardingCheck.addEventListener('click', runPreflight);
document.querySelector('#restartOnboarding').addEventListener('click', () => {
  onboardingStep = 0; renderOnboardingStep(); onboardingDialog.showModal();
});
document.querySelector('#refreshHistory').addEventListener('click', loadHistory);
document.querySelector('#refreshRecipes').addEventListener('click', () => loadRecipes().catch(error => { recipeLibraryStatus.hidden = false; recipeLibraryStatus.textContent = error.message; }));
document.querySelector('#refreshSocial').addEventListener('click', () => loadRecipes().catch(error => { socialStatus.hidden = false; socialStatus.textContent = error.message; }));
document.querySelector('#addInstruction').addEventListener('click', () => { if (instructionFields.children.length < 20) addRecipeField(instructionFields, 'instruction'); });
document.querySelector('#addStage').addEventListener('click', () => { if (stageFields.children.length < 12) addRecipeField(stageFields, 'stage'); });
[recipeLibrary, socialRecipes].forEach(container => container.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button) return;
  if (button.dataset.useRecipe) useCustomRecipe(button.dataset.useRecipe);
  if (button.dataset.editRecipe) editRecipe(button.dataset.editRecipe);
  if (button.dataset.duplicateRecipe) duplicateRecipe(button.dataset.duplicateRecipe).catch(error => showToast('Could not duplicate', error.message, 'error'));
  if (button.dataset.deleteRecipe) { recipePendingDelete = customRecipes.find(item => item.id === button.dataset.deleteRecipe); document.querySelector('#deleteRecipeTitle').textContent = `Remove ${recipePendingDelete?.name || 'this recipe'}?`; deleteRecipeDialog.showModal(); }
}));
historyList.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button) return;
  if (button.dataset.cookAgainMode) {
    setPredictionMode(button.dataset.cookAgainMode); guidanceIndex = 0; renderGuidance(); location.hash = 'live'; showPage('livePage');
  }
  if (button.dataset.deleteRun) {
    runPendingDelete = { id: button.dataset.deleteRun, name: button.dataset.deleteRunName };
    document.querySelector('#deleteRunTitle').textContent = `Delete ${runPendingDelete.name}?`;
    deleteRunDialog.showModal();
  }
});
resumeSavedRunButton.addEventListener('click', resumeSavedRun);
document.querySelector('#endSavedRun').addEventListener('click', () => endSavedRunDialog.showModal());
document.querySelector('#cancelEndSavedRun').addEventListener('click', () => endSavedRunDialog.close());
document.querySelector('#confirmEndSavedRun').addEventListener('click', endSavedRun);
document.querySelector('#cancelDeleteRun').addEventListener('click', () => deleteRunDialog.close());
document.querySelector('#confirmDeleteRun').addEventListener('click', async () => {
  if (!runPendingDelete) return;
  const button = document.querySelector('#confirmDeleteRun'); button.disabled = true;
  try {
    const response = await fetchWithTimeout(`/api/runs/${runPendingDelete.id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error(response.status === 409 ? 'Finish this cook before deleting it.' : 'Please try again.');
    const name = runPendingDelete.name; runPendingDelete = null; deleteRunDialog.close(); await loadHistory();
    showToast('Cook permanently deleted', `${name} and its saved sensor data were removed and cannot be recovered.`, 'success');
  } catch (error) { showToast('Could not delete cook', error.message, 'error'); }
  finally { button.disabled = false; }
});
document.querySelector('#cancelRecipeEdit').addEventListener('click', () => resetRecipeForm());
document.querySelector('#cancelDeleteRecipe').addEventListener('click', () => deleteRecipeDialog.close());
document.querySelector('#confirmDeleteRecipe').addEventListener('click', async () => {
  if (!recipePendingDelete) return;
  const response = await fetchWithTimeout(`/api/recipes/${recipePendingDelete.id}`, { method: 'DELETE' });
  if (!response.ok) { showToast('Could not delete recipe', 'Please try again.', 'error'); return; }
  if (editingRecipeId === recipePendingDelete.id) resetRecipeForm();
  const name = recipePendingDelete.name; recipePendingDelete = null; deleteRecipeDialog.close(); await loadRecipes(); showToast('Recipe deleted', `${name} was removed.`, 'success');
});
recipeForm.addEventListener('input', saveRecipeDraft);
recipeForm.addEventListener('change', saveRecipeDraft);
recipeForm.addEventListener('submit', async event => {
  event.preventDefault();
  const submit = recipeForm.querySelector('[type="submit"]'); submit.disabled = true;
  recipeFormStatus.textContent = 'Saving recipe…'; recipeFormStatus.style.color = '';
  try {
    const payload = recipePayload();
    const endpoint = editingRecipeId ? `/api/recipes/${editingRecipeId}` : '/api/recipes';
    const response = await fetchWithTimeout(endpoint, { method: editingRecipeId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!response.ok) throw new Error(`Could not save recipe (${response.status})`);
    const saved = await response.json(); resetRecipeForm();
    recipeFormStatus.textContent = `Saved ${saved.name}. It is ready in Live${saved.shared ? ' and Social' : ''}.`;
    await loadRecipes();
  } catch (error) {
    recipeFormStatus.textContent = error.message; recipeFormStatus.style.color = '#a13d34';
  } finally { submit.disabled = false; }
});
predictorMode.addEventListener('change', () => setPredictionMode(predictorMode.value));
panTargetSetting.value = panTarget;
panTargetSetting.addEventListener('change', () => {
  panTarget = PAN_TARGETS[panTargetSetting.value] ? panTargetSetting.value : 'medium';
  localStorage.setItem('cookalong-pan-target', panTarget);
  updatePanTargetLabels();
  if (latestThermalData?.frame) updatePrediction(latestThermalData);
});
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
document.querySelectorAll('button[data-color-theme]').forEach(button => button.addEventListener('click', () => {
  preferences.colorTheme = button.dataset.colorTheme;
  savePreferences(`${button.textContent} mode enabled.`);
}));
document.querySelectorAll('button[data-cooking-display]').forEach(button => button.addEventListener('click', () => {
  preferences.handsBusy = button.dataset.cookingDisplay === 'hands-busy';
  savePreferences(preferences.handsBusy ? 'Hands-busy cooking display enabled.' : 'Full cooking display enabled.');
}));
window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
  if (preferences.colorTheme === 'system') applyPreferences();
});
highContrastSetting.addEventListener('change', () => {
  preferences.highContrast = highContrastSetting.checked;
  savePreferences(preferences.highContrast ? 'Increased contrast enabled.' : 'Standard contrast restored.');
});
defaultViewSetting.addEventListener('change', () => { preferences.defaultView = defaultViewSetting.value; activeView = preferences.defaultView; savePreferences('Default live view saved.'); selectView(activeView); });
overlayOpacitySetting.addEventListener('input', () => { preferences.overlayOpacity = Number(overlayOpacitySetting.value); savePreferences('Overlay opacity saved.'); });
predictionWindowSetting.addEventListener('change', () => { preferences.predictionWindow = Number(predictionWindowSetting.value); predictionSamples = []; savePreferences('Prediction trend window saved.'); });
developerModeSetting.addEventListener('change', () => { preferences.developerMode = developerModeSetting.checked; savePreferences(preferences.developerMode ? 'Developer mode enabled.' : 'Developer mode hidden during cooking.'); });
soundCuesSetting.addEventListener('change', () => { preferences.soundCues = soundCuesSetting.checked; savePreferences(preferences.soundCues ? 'Cue sounds enabled.' : 'Cue sounds disabled.'); });
vibrationCuesSetting.addEventListener('change', () => { preferences.vibrationCues = vibrationCuesSetting.checked; savePreferences(preferences.vibrationCues ? 'Vibration cues enabled.' : 'Vibration cues disabled.'); });
showDiagnosticsSetting.addEventListener('change', () => { preferences.showDiagnostics = showDiagnosticsSetting.checked; savePreferences('Diagnostics preference saved.'); });
showHottestPixelSetting.addEventListener('change', () => { preferences.showHottestPixel = showHottestPixelSetting.checked; savePreferences('Hottest-pixel label preference saved.'); });
showMedianRoiSetting.addEventListener('change', () => { preferences.showMedianRoi = showMedianRoiSetting.checked; savePreferences('Pan median-pixel overlay preference saved.'); });
inspectThermalPixelSetting.addEventListener('change', () => {
  preferences.inspectThermalPixel = inspectThermalPixelSetting.checked;
  if (!preferences.inspectThermalPixel) selectedThermalPixel = null;
  savePreferences('Thermal pixel inspector preference saved.');
});
document.querySelector('#resetSettings').addEventListener('click', () => resetSettingsDialog.showModal());
document.querySelector('#cancelResetSettings').addEventListener('click', () => resetSettingsDialog.close());
document.querySelector('#confirmResetSettings').addEventListener('click', () => {
  preferences = { ...DEFAULT_PREFERENCES }; predictionSamples = []; activeView = preferences.defaultView; savePreferences('Settings reset to defaults.'); selectView(activeView);
  resetSettingsDialog.close();
});
mobileMoreHint.hidden = localStorage.getItem('cookalong-mobile-more-hint-v1') === 'seen';
cookMoreActions.addEventListener('toggle', () => {
  if (!cookMoreActions.open) return;
  localStorage.setItem('cookalong-mobile-more-hint-v1', 'seen');
  mobileMoreHint.hidden = true;
});
window.addEventListener('hashchange', () => {
  const target = pageFromHash();
  if (runStartedAt && currentPage === 'livePage' && target !== 'livePage') {
    history.replaceState(null, '', '#live');
    if (!finishDialog.open) finishDialog.showModal();
    return;
  }
  showPage(target);
});
window.addEventListener('resize', () => updateThermalMarkers());
window.addEventListener('offline', () => {
  lastClientError = 'Local connection interrupted';
  connectionBanner.hidden = false;
  if (runStartedAt) {
    setSessionState('problem', 'Reconnecting');
    setTrustState('check', 'CONNECTION INTERRUPTED', 'Your cook is still active', 'Keep cooking normally. CookAlong will restore the session when this device reconnects.', 'Automatic cues and saving are temporarily paused');
  }
});
window.addEventListener('online', () => {
  connectionFailures = 0; connectionBanner.hidden = true;
  showToast('Connection restored', 'CookAlong is checking the kitchen and your current cook.', 'success');
  if (runStartedAt) { updateThermal(); recordRunFrame(); updateTrustState(); }
  else restoreActiveRun();
});
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  const activeMain = document.querySelector(`#${currentPage}`);
  activeMain.tabIndex = -1;
  activeMain.focus();
});
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  button.classList.remove('button-confirmed');
  void button.offsetWidth;
  button.classList.add('button-confirmed');
  setTimeout(() => button.classList.remove('button-confirmed'), 320);
});
applyPreferences();
initializeMountWorkspace();
initializeRecipeForm();
showPage(pageFromHash());
renderOnboardingStep();
if (!localStorage.getItem('cookalong-onboarding-v1')) setTimeout(() => onboardingDialog.showModal(), 250);
loadRecipes().then(() => {
  setPredictionMode(predictionMode);
  restoreRecipeDraft();
  restoreActiveRun();
}).catch(error => {
  setPredictionMode('water'); recipeLibraryStatus.hidden = false; recipeLibraryStatus.textContent = error.message;
  restoreRecipeDraft();
  restoreActiveRun();
});
customRecipeTimer = setInterval(updateCustomRecipeState, 1000);

window.addEventListener('beforeunload', () => {
  cueAudioContext?.close();
  clearInterval(thermalTimer); clearInterval(runTimer); clearInterval(relayPublishTimer); clearInterval(relayRefreshTimer);
  clearInterval(customRecipeTimer);
  if (remoteFrameUrl) URL.revokeObjectURL(remoteFrameUrl);
  stream?.getTracks().forEach(track => track.stop());
});
onboardingDialog.addEventListener('cancel', event => { event.preventDefault(); finishOnboarding(false); });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && runStartedAt && !cookingPaused) holdScreenAwake();
});

// An existing permission grant should produce a live view immediately. If permission has not
// been decided yet, keep the explicit Enable camera button instead of surprising the user.
(async () => {
  loadCalibration();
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
