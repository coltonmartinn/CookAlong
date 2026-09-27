const image = document.querySelector('#phoneFrame');
const imageEmpty = document.querySelector('#phoneFrameEmpty');
const status = document.querySelector('#phoneStatus');
const conversation = document.querySelector('#conversation');
const form = document.querySelector('#questionForm');
const input = document.querySelector('#questionInput');
const mic = document.querySelector('#micButton');
const micLabel = document.querySelector('#micLabel');
const help = document.querySelector('#voiceHelp');
const history = [];
let currentImageUrl = null;
let imageBusy = false;
let asking = false;
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function addMessage(text, who, note = '') {
  const item = document.createElement('div');
  item.className = `message ${who}`;
  item.textContent = text;
  if (note) {
    const small = document.createElement('small'); small.textContent = note; item.append(small);
  }
  conversation.append(item);
  conversation.scrollTop = conversation.scrollHeight;
  return item;
}

async function refreshImage() {
  if (imageBusy || document.hidden) return;
  imageBusy = true;
  try {
    const response = await fetch('/api/live/rgb', {cache:'no-store'});
    if (!response.ok) throw new Error('No camera frame');
    const next = URL.createObjectURL(await response.blob());
    await new Promise((resolve, reject) => {
      const probe = new Image();
      probe.onload = () => { image.src = next; resolve(); };
      probe.onerror = reject; probe.src = next;
    });
    if (currentImageUrl) URL.revokeObjectURL(currentImageUrl);
    currentImageUrl = next;
    imageEmpty.hidden = true;
    status.classList.add('ready'); status.innerHTML = '<i></i> Live stove';
  } catch (_) {
    if (!image.src) imageEmpty.hidden = false;
    status.classList.remove('ready'); status.innerHTML = '<i></i> Reconnecting';
  } finally { imageBusy = false; }
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = .98;
  speechSynthesis.speak(utterance);
}

async function ask(question) {
  question = question.trim();
  if (!question || asking) return;
  asking = true; input.value = ''; input.disabled = true;
  form.querySelector('button').disabled = true; mic.disabled = true;
  addMessage(question, 'user');
  const pending = addMessage('Looking at the stove…', 'chef');
  try {
    const response = await fetch('/api/chef/studio/ask', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({question,history:history.slice(-6)})
    });
    if (!response.ok) throw new Error('The chef could not answer right now.');
    const data = await response.json();
    pending.textContent = data.answer;
    const cloudNotes = {
      http_401: 'Cloud chef rejected the API key',
      http_403: 'Cloud chef denied access',
      http_429: 'Cloud chef rate or account limit',
      credit_balance_exhausted: 'OpenAI API credits exhausted',
      organization_spend_limit_exceeded: 'OpenAI organization spend limit reached',
      project_spend_limit_exceeded: 'OpenAI project spend limit reached',
      organization_usage_limit_exceeded: 'OpenAI organization usage limit reached',
      rate_limit_exceeded: 'OpenAI API rate limit reached',
      slow_down: 'OpenAI API is temporarily rate-limiting requests',
      connection: 'Pi could not reach the cloud chef',
    };
    const note = data.camera_used ? 'Used a fresh stove image and available heat data'
      : data.cloud_error ? (cloudNotes[data.cloud_error] || `Cloud chef request failed: ${data.cloud_error}`)
      : data.mode === 'cloud-text' ? 'Camera unavailable · answered with text context'
      : 'Local guidance · Chef key unavailable';
    const small = document.createElement('small'); small.textContent = note; pending.append(small);
    history.push({role:'user',text:question},{role:'assistant',text:data.answer});
    if (history.length > 12) history.splice(0,history.length-12);
    speak(data.answer);
  } catch (error) { pending.textContent = error.message; }
  finally { asking = false; input.disabled = false; form.querySelector('button').disabled = false; mic.disabled = false; }
}

form.addEventListener('submit', event => { event.preventDefault(); ask(input.value); });
if (Recognition) {
  const recognition = new Recognition();
  recognition.lang = 'en-US'; recognition.interimResults = false; recognition.continuous = false;
  recognition.onstart = () => { mic.classList.add('listening'); micLabel.textContent = 'Listening…'; };
  recognition.onend = () => { mic.classList.remove('listening'); micLabel.textContent = 'Tap to talk to the chef'; };
  recognition.onresult = event => ask(event.results[0][0].transcript);
  recognition.onerror = () => { help.hidden = false; help.textContent = 'Microphone unavailable. You can dictate into the question box with your phone keyboard.'; };
  mic.addEventListener('click', () => {
    try { recognition.start(); }
    catch (_) {
      help.hidden = false;
      help.textContent = 'Voice input is unavailable here. Use the microphone on your phone keyboard, or the Siri Shortcut below.';
      input.focus();
    }
  });
} else {
  micLabel.textContent = 'Tap here, then use keyboard dictation';
  help.hidden = false;
  help.textContent = 'On this local HTTP page, tap the microphone on your phone keyboard to speak a question, then send it. For hands-free iPhone use, open the Siri Shortcut steps below.';
  mic.addEventListener('click', () => input.focus());
}
document.querySelector('#shortcutUrl').textContent = `${location.origin}/api/chef/studio/ask`;
refreshImage(); setInterval(refreshImage, 800);
