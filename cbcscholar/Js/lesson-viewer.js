// CBC Scholar — Lesson Viewer JS
// Handles topic navigation, audio, and mark done

var currentGrade = 5;
var currentSubject = '';
var currentTopicIndex = 0;
var topics = [];
var speaking = false;

// Read URL params and initialise
document.addEventListener('DOMContentLoaded', function() {
  var params = new URLSearchParams(window.location.search);
  currentGrade = parseInt(params.get('grade') || sessionStorage.getItem('cbcGrade') || '5');
  currentSubject = params.get('subject') || 'Mathematics';

  // Decode subject name
  currentSubject = decodeURIComponent(currentSubject);

  // Load topics for this subject
  topics = getTopicsForSubject(currentSubject);

  // Get saved topic index for this subject
  var savedIndex = parseInt(sessionStorage.getItem('topic_' + currentSubject) || '0');
  currentTopicIndex = Math.min(savedIndex, topics.length - 1);

  // Set header info
  document.getElementById('pageTitle').textContent = currentSubject;
  document.getElementById('pageSubtitle').textContent = 'Grade ' + currentGrade + ' · CBC Curriculum';
  document.getElementById('gradeBadge').textContent = 'Grade ' + currentGrade;

  // Find subject emoji from CBC_SUBJECTS
  var subjectList = CBC_SUBJECTS[currentGrade] || [];
  var found = subjectList.find(function(s){ return s.name === currentSubject; });
  document.getElementById('subjectEmoji').textContent = found ? found.emoji : '📘';
  document.getElementById('subjectName').textContent = currentSubject;

  // Render topic list and load first topic
  renderTopicList();
  loadTopic(currentTopicIndex);
});

// Render the left topic list
function renderTopicList() {
  var list = document.getElementById('topicList');
  var doneKeys = JSON.parse(sessionStorage.getItem('done_' + currentSubject) || '[]');

  list.innerHTML = topics.map(function(t, i) {
    var isDone = doneKeys.indexOf(i) !== -1;
    var isActive = i === currentTopicIndex;
    var cls = 'tp-item' + (isActive ? ' active' : '') + (isDone ? ' done' : '');
    var icon = isActive ? '📖' : (isDone ? '✅' : '○');
    return '<button class="' + cls + '" onclick="goTopic(' + i + ')">'
      + '<span class="tp-icon">' + icon + '</span>'
      + (i + 1) + '. ' + t.title
      + '</button>';
  }).join('');

  // Update prev/next buttons in topic panel
  document.getElementById('prevTopicBtn').disabled = currentTopicIndex === 0;
  document.getElementById('nextTopicBtn').disabled = currentTopicIndex === topics.length - 1;
}

// Load a specific topic by index
function goTopic(index) {
  if (index < 0 || index >= topics.length) return;
  stopAudio();
  currentTopicIndex = index;
  sessionStorage.setItem('topic_' + currentSubject, index);
  renderTopicList();
  loadTopic(index);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadTopic(index) {
  var topic = topics[index];
  if (!topic) return;

  // Inject content
  document.getElementById('notesBox').innerHTML = topic.content;

  // Update bottom nav buttons
  document.getElementById('prevBtn').disabled = index === 0;
  document.getElementById('nextBtn').disabled = index === topics.length - 1;
}

// Mark topic as done
function markDone() {
  var doneKeys = JSON.parse(sessionStorage.getItem('done_' + currentSubject) || '[]');
  if (doneKeys.indexOf(currentTopicIndex) === -1) {
    doneKeys.push(currentTopicIndex);
    sessionStorage.setItem('done_' + currentSubject, JSON.stringify(doneKeys));
  }
  // Add tokens
  if (typeof addTokens === 'function') addTokens(50);

  // Show modal
  var topic = topics[currentTopicIndex];
  document.getElementById('doneModalText').textContent =
    'You finished "' + topic.title + '" in ' + currentSubject + '! Amazing work! 🌟';
  document.getElementById('doneModal').style.display = 'flex';

  // Refresh topic list to show tick
  renderTopicList();
}

function closeDoneModal(e) {
  if (!e || e.target === document.getElementById('doneModal')) {
    document.getElementById('doneModal').style.display = 'none';
  }
}

// AUDIO — text to speech
function toggleAudio() {
  if (speaking) { stopAudio(); return; }
  var text = document.getElementById('notesBox').innerText;
  if (!text || !window.speechSynthesis) return;
  var utt = new SpeechSynthesisUtterance(text);
  utt.rate = 0.88;
  utt.pitch = 1.05;
  utt.lang = 'en-KE';
  var voices = speechSynthesis.getVoices();
  var v = voices.find(function(v){ return v.lang.startsWith('en'); });
  if (v) utt.voice = v;
  utt.onstart = function() {
    speaking = true;
    document.getElementById('audioBtn').style.display = 'none';
    document.getElementById('audioInfo').style.display = 'flex';
  };
  utt.onend = utt.onerror = stopAudio;
  speechSynthesis.speak(utt);
}

function stopAudio() {
  speechSynthesis.cancel();
  speaking = false;
  var btn = document.getElementById('audioBtn');
  var info = document.getElementById('audioInfo');
  if (btn) btn.style.display = 'inline-block';
  if (info) info.style.display = 'none';
}