// CBC Scholar — Lesson page JS

let speechSynth = window.speechSynthesis;
let utterance = null;
let speaking = false;

function toggleAudio() {
  if (speaking) {
    stopAudio();
    return;
  }
  const content = document.getElementById('notesContent');
  const text = content ? content.innerText : '';
  if (!text) return;
  utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9;
  utterance.pitch = 1.05;
  utterance.lang = 'en-KE';
  // Try to use a clear voice
  const voices = speechSynth.getVoices();
  const preferred = voices.find(v => v.lang.startsWith('en')) || voices[0];
  if (preferred) utterance.voice = preferred;
  utterance.onstart = function () {
    speaking = true;
    document.getElementById('audioBtn').style.display = 'none';
    document.getElementById('audioInfo').style.display = 'flex';
  };
  utterance.onend = function () { stopAudio(); };
  utterance.onerror = function () { stopAudio(); };
  speechSynth.speak(utterance);
}

function stopAudio() {
  speechSynth.cancel();
  speaking = false;
  const btn = document.getElementById('audioBtn');
  const info = document.getElementById('audioInfo');
  if (btn) btn.style.display = 'inline-block';
  if (info) info.style.display = 'none';
}

function markDoneAndQuiz() {
  document.getElementById('completionModal').style.display = 'flex';
  if (typeof addTokens === 'function') addTokens(50);
}

function closeModal() {
  document.getElementById('completionModal').style.display = 'none';
}

function goToQuiz() {
  window.location.href = 'quiz.html';
}

// Close modal on overlay click
document.addEventListener('DOMContentLoaded', function () {
  const overlay = document.getElementById('completionModal');
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
  }
});