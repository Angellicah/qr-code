// CBC Scholar — Quiz Logic

const QUESTIONS = {
  science: [
    { q: "Which part of the plant makes food using sunlight?", opts: ["The roots", "The leaves", "The stem", "The flower"], correct: 1, explain: "Leaves contain chlorophyll, a green substance that captures sunlight and uses it to make food through photosynthesis." },
    { q: "What gas do plants absorb during photosynthesis?", opts: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correct: 2, explain: "Plants absorb carbon dioxide (CO₂) from the air and use it along with water and sunlight to make food." },
    { q: "Which organ in the human body pumps blood?", opts: ["The lungs", "The liver", "The kidney", "The heart"], correct: 3, explain: "The heart is a muscular organ that pumps blood through the body's blood vessels continuously." },
    { q: "What is the process by which water turns into water vapour called?", opts: ["Condensation", "Evaporation", "Precipitation", "Transpiration"], correct: 1, explain: "Evaporation is when liquid water is heated and turns into water vapour (gas). It is part of the water cycle." },
    { q: "Which of these is NOT a source of energy?", opts: ["The sun", "Wind", "A rock", "Water"], correct: 2, explain: "A rock by itself is not a source of energy. The sun, wind, and water (like waterfalls) can all be used to generate energy." }
  ],
  maths: [
    { q: "What is ½ + ¼?", opts: ["¾", "2/6", "1/6", "3/6"], correct: 0, explain: "To add fractions with different denominators, find a common denominator. ½ = 2/4. So 2/4 + 1/4 = 3/4 = ¾." },
    { q: "What is the value of the digit 7 in the number 3,752?", opts: ["7", "70", "700", "7000"], correct: 2, explain: "In 3,752: 3=thousands, 7=hundreds, 5=tens, 2=ones. So 7 is in the hundreds place, meaning its value is 700." },
    { q: "A shopkeeper has 240 mangoes. He sells ¾ of them. How many does he sell?", opts: ["60", "80", "180", "160"], correct: 2, explain: "¾ of 240 = 240 ÷ 4 × 3 = 60 × 3 = 180 mangoes." },
    { q: "What is 15% of 200?", opts: ["15", "25", "30", "35"], correct: 2, explain: "15% of 200 = 15/100 × 200 = 15 × 2 = 30." },
    { q: "Which shape has exactly 4 equal sides and 4 right angles?", opts: ["Rectangle", "Rhombus", "Square", "Parallelogram"], correct: 2, explain: "A square has 4 equal sides AND 4 right angles (90°). A rectangle has right angles but sides are not all equal." }
  ],
  english: [
    { q: "Which sentence is correct?", opts: ["She don't like mangoes.", "She doesn't likes mangoes.", "She doesn't like mangoes.", "She not like mangoes."], correct: 2, explain: "With 'she/he/it', we use 'doesn't' (does not) + base verb. So: 'She doesn't like mangoes.' is correct." },
    { q: "What is the plural of 'child'?", opts: ["Childs", "Childes", "Children", "Childrens"], correct: 2, explain: "Child is an irregular noun. Its plural is 'children', not 'childs'. Other irregular plurals: man→men, woman→women." },
    { q: "Choose the correct preposition: 'The cat sat ___ the mat.'", opts: ["in", "on", "at", "by"], correct: 1, explain: "'On' is used for surfaces. The cat sat ON the mat — it's on top of the surface of the mat." },
    { q: "What is a synonym for 'happy'?", opts: ["Sad", "Angry", "Joyful", "Tired"], correct: 2, explain: "A synonym is a word with the same or similar meaning. 'Joyful' means very happy, so it is a synonym for 'happy'." },
    { q: "Identify the noun in this sentence: 'The tall teacher walked quickly.'", opts: ["tall", "teacher", "walked", "quickly"], correct: 1, explain: "A noun is a naming word (person, place, thing). 'Teacher' is the noun here. 'Tall' is an adjective, 'walked' is a verb, 'quickly' is an adverb." }
  ],
  trivia: [
    { q: "What is the capital city of Kenya?", opts: ["Mombasa", "Kisumu", "Nairobi", "Nakuru"], correct: 2, explain: "Nairobi is the capital and largest city of Kenya. It is also known as the 'Green City in the Sun'." },
    { q: "How many counties does Kenya have?", opts: ["42", "45", "47", "50"], correct: 2, explain: "Kenya has 47 counties following the 2010 Constitution which created devolved governments." },
    { q: "Which is the largest planet in our solar system?", opts: ["Saturn", "Jupiter", "Neptune", "Uranus"], correct: 1, explain: "Jupiter is the largest planet in our solar system — it is so big that all other planets could fit inside it!" },
    { q: "What language is primarily spoken in Kenya alongside English?", opts: ["Kikuyu", "Kiswahili", "Luo", "Kamba"], correct: 1, explain: "Kiswahili and English are the two official languages of Kenya, used in government, schools, and daily life." },
    { q: "Which river is the longest in Africa?", opts: ["Congo River", "Niger River", "Nile River", "Zambezi River"], correct: 2, explain: "The Nile River, stretching about 6,650 km, is the longest river in Africa and one of the longest in the world." }
  ]
};

let currentSubject = '';
let currentQuestions = [];
let currentQ = 0;
let score = 0;
let answered = false;
let timerInterval = null;
let timeLeft = 30;
let userAnswers = [];

function startQuiz(subject) {
  currentSubject = subject;
  currentQuestions = QUESTIONS[subject];
  currentQ = 0;
  score = 0;
  userAnswers = [];
  document.getElementById('quizLobby').style.display = 'none';
  document.getElementById('quizActive').style.display = 'block';
  document.getElementById('quizResults').style.display = 'none';
  const labels = { science:'🔬 Science — Grade 5', maths:'🔢 Mathematics — Grade 5', english:'📖 English — Grade 5', trivia:'⚡ Random Trivia' };
  document.getElementById('quizSubjectLabel').textContent = labels[subject] || subject;
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  const q = currentQuestions[currentQ];
  const total = currentQuestions.length;
  document.getElementById('qProgressText').textContent = 'Question ' + (currentQ + 1) + ' of ' + total;
  document.getElementById('qScoreText').textContent = 'Score: ' + score;
  document.getElementById('quizProgFill').style.width = ((currentQ / total) * 100) + '%';
  document.getElementById('questionText').textContent = q.q;
  const grid = document.getElementById('optionsGrid');
  grid.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  q.opts.forEach(function (opt, i) {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = letters[i] + '. ' + opt;
    btn.onclick = function () { selectAnswer(i, btn); };
    grid.appendChild(btn);
  });
  document.getElementById('explanationBox').style.display = 'none';
  document.getElementById('quizNavRow').style.display = 'none';
  startTimer();
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 30;
  updateTimerDisplay();
  timerInterval = setInterval(function () {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!answered) timeUp();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = document.getElementById('quizTimer');
  el.textContent = '⏱ 0:' + (timeLeft < 10 ? '0' : '') + timeLeft;
  el.style.color = timeLeft <= 10 ? '#EF4444' : '#374151';
  el.style.background = timeLeft <= 10 ? '#FEE2E2' : '#F3F4F6';
}

function timeUp() {
  answered = true;
  userAnswers.push({ correct: false, qText: currentQuestions[currentQ].q });
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);
  btns[currentQuestions[currentQ].correct].classList.add('correct');
  showExplanation("⏰ Time's up! " + currentQuestions[currentQ].explain);
  document.getElementById('quizNavRow').style.display = 'flex';
}

function selectAnswer(index, btn) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);
  const q = currentQuestions[currentQ];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);
  const isCorrect = index === q.correct;
  if (isCorrect) {
    btn.classList.add('correct');
    score++;
  } else {
    btn.classList.add('wrong');
    btns[q.correct].classList.add('correct');
  }
  userAnswers.push({ correct: isCorrect, qText: q.q });
  const prefix = isCorrect ? '✅ Correct! ' : '❌ Not quite. ';
  showExplanation(prefix + q.explain);
  document.getElementById('quizNavRow').style.display = 'flex';
}

function showExplanation(text) {
  const box = document.getElementById('explanationBox');
  box.textContent = text;
  box.style.display = 'block';
  box.style.background = text.startsWith('✅') ? '#DCFCE7' : '#FEE2E2';
  box.style.borderColor = text.startsWith('✅') ? '#16A34A' : '#EF4444';
  box.style.color = text.startsWith('✅') ? '#166534' : '#991B1B';
  box.style.border = '1px solid';
}

function nextQuestion() {
  currentQ++;
  if (currentQ >= currentQuestions.length) {
    showResults();
  } else {
    loadQuestion();
  }
}

function showResults() {
  clearInterval(timerInterval);
  document.getElementById('quizActive').style.display = 'none';
  document.getElementById('quizResults').style.display = 'block';
  const total = currentQuestions.length;
  const pct = Math.round((score / total) * 100);
  const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '🌟' : pct >= 40 ? '😊' : '📚';
  const title = pct >= 80 ? 'Excellent work!' : pct >= 60 ? 'Good job!' : pct >= 40 ? 'Keep practising!' : 'Don\'t give up!';
  document.getElementById('resultsEmoji').textContent = emoji;
  document.getElementById('resultsTitle').textContent = title;
  document.getElementById('resultsScore').textContent = score + ' / ' + total + ' correct (' + pct + '%)';
  const tokens = score * 20;
  document.getElementById('resultsTokens').textContent = '+' + tokens + ' 🪙 tokens earned!';
  if (typeof addTokens === 'function') addTokens(tokens);
  const breakdown = document.getElementById('resultsBreakdown');
  breakdown.innerHTML = '<div style="font-size:0.85rem;font-weight:700;color:#374151;margin-bottom:10px;">Question breakdown:</div>';
  userAnswers.forEach(function (a, i) {
    const row = document.createElement('div');
    row.className = 'rb-row';
    row.innerHTML = '<span style="flex:1;font-size:0.82rem;color:#6B7280;">Q' + (i+1) + '. ' + a.qText.substring(0,45) + '…</span><span class="' + (a.correct ? 'rb-correct' : 'rb-wrong') + '">' + (a.correct ? '✅ Correct' : '❌ Wrong') + '</span>';
    breakdown.appendChild(row);
  });
}

function restartQuiz() {
  document.getElementById('quizResults').style.display = 'none';
  document.getElementById('quizLobby').style.display = 'block';
}

function quitQuiz() {
  clearInterval(timerInterval);
  document.getElementById('quizActive').style.display = 'none';
  document.getElementById('quizLobby').style.display = 'block';
}