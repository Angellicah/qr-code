// CBC Scholar — All Grades & All Subjects Data
// This file controls the subjects shown for EVERY grade (1-12)

const GRADE_INFO = {
  1:  { stage: 'Lower Primary',    color: '#6C3CE1' },
  2:  { stage: 'Lower Primary',    color: '#6C3CE1' },
  3:  { stage: 'Lower Primary',    color: '#6C3CE1' },
  4:  { stage: 'Upper Primary',    color: '#0EA5A0' },
  5:  { stage: 'Upper Primary',    color: '#0EA5A0' },
  6:  { stage: 'Upper Primary',    color: '#0EA5A0' },
  7:  { stage: 'Junior Secondary', color: '#F59E0B' },
  8:  { stage: 'Junior Secondary', color: '#F59E0B' },
  9:  { stage: 'Junior Secondary', color: '#F59E0B' },
  10: { stage: 'Senior Secondary', color: '#EF4444' },
  11: { stage: 'Senior Secondary', color: '#EF4444' },
  12: { stage: 'Senior Secondary', color: '#EF4444' },
};

// All subjects per grade with emoji, colour, progress, tags and lesson page
const GRADE_SUBJECTS = {

  // ===================== GRADE 1 =====================
  1: [
    { name:'Literacy Activities',      emoji:'📖', grad:'grad-purple', pct:0, done:0, total:6, tags:['Notes','Audio'],           page:'lesson-english.html' },
    { name:'Kiswahili Activities',     emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:6, tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Numeracy Activities',      emoji:'🔢', grad:'grad-teal',   pct:0, done:0, total:6, tags:['Notes','Quizzes'],         page:'lesson.html' },
    { name:'Environmental Activities', emoji:'🌿', grad:'grad-green',  pct:0, done:0, total:5, tags:['Notes','Projects'],        page:'lesson-science.html' },
    { name:'Creative Activities',      emoji:'🎨', grad:'grad-pink',   pct:0, done:0, total:4, tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'Religious Education',      emoji:'✝️', grad:'grad-blue',   pct:0, done:0, total:4, tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'PE & Movement',            emoji:'💪', grad:'grad-lime',   pct:0, done:0, total:4, tags:['Notes','Audio'],           page:'lesson-pe.html' },
  ],

  // ===================== GRADE 2 =====================
  2: [
    { name:'Literacy Activities',      emoji:'📖', grad:'grad-purple', pct:0, done:0, total:7, tags:['Notes','Audio'],           page:'lesson-english.html' },
    { name:'Kiswahili Activities',     emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:7, tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Numeracy Activities',      emoji:'🔢', grad:'grad-teal',   pct:0, done:0, total:7, tags:['Notes','Quizzes'],         page:'lesson.html' },
    { name:'Environmental Activities', emoji:'🌿', grad:'grad-green',  pct:0, done:0, total:6, tags:['Notes','Projects'],        page:'lesson-science.html' },
    { name:'Creative Activities',      emoji:'🎨', grad:'grad-pink',   pct:0, done:0, total:5, tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'Religious Education',      emoji:'✝️', grad:'grad-blue',   pct:0, done:0, total:5, tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'PE & Movement',            emoji:'💪', grad:'grad-lime',   pct:0, done:0, total:5, tags:['Notes','Audio'],           page:'lesson-pe.html' },
  ],

  // ===================== GRADE 3 =====================
  3: [
    { name:'Literacy Activities',      emoji:'📖', grad:'grad-purple', pct:0, done:0, total:7, tags:['Notes','Audio'],           page:'lesson-english.html' },
    { name:'Kiswahili Activities',     emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:7, tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Numeracy Activities',      emoji:'🔢', grad:'grad-teal',   pct:0, done:0, total:7, tags:['Notes','Quizzes'],         page:'lesson.html' },
    { name:'Environmental Activities', emoji:'🌿', grad:'grad-green',  pct:0, done:0, total:6, tags:['Notes','Projects'],        page:'lesson-science.html' },
    { name:'Creative Activities',      emoji:'🎨', grad:'grad-pink',   pct:0, done:0, total:5, tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'Religious Education',      emoji:'✝️', grad:'grad-blue',   pct:0, done:0, total:5, tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'PE & Health',              emoji:'💪', grad:'grad-lime',   pct:0, done:0, total:5, tags:['Notes','Audio'],           page:'lesson-pe.html' },
  ],

  // ===================== GRADE 4 =====================
  4: [
    { name:'Mathematics',              emoji:'🔢', grad:'grad-purple', pct:30, done:3, total:9, tags:['Notes','Quizzes','Audio'], page:'lesson.html' },
    { name:'English',                  emoji:'📖', grad:'grad-coral',  pct:20, done:2, total:8, tags:['Notes','Audio','Quizzes'], page:'lesson-english.html' },
    { name:'Kiswahili',                emoji:'🇰🇪', grad:'grad-amber',  pct:25, done:2, total:8, tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Science & Technology',     emoji:'🔬', grad:'grad-teal',   pct:35, done:3, total:9, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'Social Studies',           emoji:'🌍', grad:'grad-blue',   pct:20, done:2, total:8, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'CRE / IRE',                emoji:'✝️', grad:'grad-green',  pct:30, done:2, total:7, tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'Creative Arts',            emoji:'🎨', grad:'grad-pink',   pct:15, done:1, total:6, tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'PE & Health',              emoji:'💪', grad:'grad-lime',   pct:40, done:3, total:7, tags:['Notes'],                   page:'lesson-pe.html' },
    { name:'Agriculture',              emoji:'🌱', grad:'grad-earth',  pct:10, done:1, total:7, tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
  ],

  // ===================== GRADE 5 =====================
  5: [
    { name:'Mathematics',              emoji:'🔢', grad:'grad-purple', pct:60, done:5, total:8,  tags:['Notes','Quizzes','Audio'], page:'lesson.html' },
    { name:'English',                  emoji:'📖', grad:'grad-coral',  pct:45, done:3, total:7,  tags:['Notes','Audio','Quizzes'], page:'lesson-english.html' },
    { name:'Kiswahili',                emoji:'🇰🇪', grad:'grad-amber',  pct:70, done:5, total:7,  tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Science & Technology',     emoji:'🔬', grad:'grad-teal',   pct:80, done:7, total:9,  tags:['Notes','Quizzes','Projects'], page:'lesson-science.html' },
    { name:'Social Studies',           emoji:'🌍', grad:'grad-blue',   pct:30, done:2, total:6,  tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'CRE / IRE',                emoji:'✝️', grad:'grad-green',  pct:55, done:4, total:6,  tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'Creative Arts',            emoji:'🎨', grad:'grad-pink',   pct:20, done:1, total:5,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'PE & Health',              emoji:'💪', grad:'grad-lime',   pct:90, done:8, total:9,  tags:['Notes'],                   page:'lesson-pe.html' },
    { name:'Agriculture',              emoji:'🌱', grad:'grad-earth',  pct:10, done:1, total:8,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
  ],

  // ===================== GRADE 6 =====================
  6: [
    { name:'Mathematics',              emoji:'🔢', grad:'grad-purple', pct:0, done:0, total:9,  tags:['Notes','Quizzes','Audio'], page:'lesson.html' },
    { name:'English',                  emoji:'📖', grad:'grad-coral',  pct:0, done:0, total:8,  tags:['Notes','Audio','Quizzes'], page:'lesson-english.html' },
    { name:'Kiswahili',                emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:8,  tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Science & Technology',     emoji:'🔬', grad:'grad-teal',   pct:0, done:0, total:9,  tags:['Notes','Quizzes','Projects'], page:'lesson-science.html' },
    { name:'Social Studies',           emoji:'🌍', grad:'grad-blue',   pct:0, done:0, total:7,  tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'CRE / IRE',                emoji:'✝️', grad:'grad-green',  pct:0, done:0, total:6,  tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'Creative Arts',            emoji:'🎨', grad:'grad-pink',   pct:0, done:0, total:5,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'PE & Health',              emoji:'💪', grad:'grad-lime',   pct:0, done:0, total:8,  tags:['Notes'],                   page:'lesson-pe.html' },
    { name:'Agriculture',              emoji:'🌱', grad:'grad-earth',  pct:0, done:0, total:8,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
    { name:'Home Science',             emoji:'🏠', grad:'grad-rose',   pct:0, done:0, total:6,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
  ],

  // ===================== GRADE 7 =====================
  7: [
    { name:'Mathematics',              emoji:'🔢', grad:'grad-purple', pct:0, done:0, total:10, tags:['Notes','Quizzes','Audio'], page:'lesson.html' },
    { name:'English',                  emoji:'📖', grad:'grad-coral',  pct:0, done:0, total:9,  tags:['Notes','Audio','Quizzes'], page:'lesson-english.html' },
    { name:'Kiswahili',                emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:9,  tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Integrated Science',       emoji:'⚗️', grad:'grad-teal',   pct:0, done:0, total:10, tags:['Notes','Quizzes','Projects'], page:'lesson-science.html' },
    { name:'Social Studies',           emoji:'🌍', grad:'grad-blue',   pct:0, done:0, total:8,  tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'CRE / IRE',                emoji:'✝️', grad:'grad-green',  pct:0, done:0, total:7,  tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'Creative Arts',            emoji:'🎨', grad:'grad-pink',   pct:0, done:0, total:6,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'PE & Health',              emoji:'💪', grad:'grad-lime',   pct:0, done:0, total:8,  tags:['Notes'],                   page:'lesson-pe.html' },
    { name:'Agriculture & Nutrition',  emoji:'🌱', grad:'grad-earth',  pct:0, done:0, total:8,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
    { name:'Pre-Technical Studies',    emoji:'🛠️', grad:'grad-indigo', pct:0, done:0, total:8,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
    { name:'Business Studies',         emoji:'💼', grad:'grad-sky',    pct:0, done:0, total:7,  tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'ICT',                      emoji:'💻', grad:'grad-violet', pct:0, done:0, total:7,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
  ],

  // ===================== GRADE 8 =====================
  8: [
    { name:'Mathematics',              emoji:'🔢', grad:'grad-purple', pct:0, done:0, total:10, tags:['Notes','Quizzes','Audio'], page:'lesson.html' },
    { name:'English',                  emoji:'📖', grad:'grad-coral',  pct:0, done:0, total:9,  tags:['Notes','Audio','Quizzes'], page:'lesson-english.html' },
    { name:'Kiswahili',                emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:9,  tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Integrated Science',       emoji:'⚗️', grad:'grad-teal',   pct:0, done:0, total:10, tags:['Notes','Quizzes','Projects'], page:'lesson-science.html' },
    { name:'Social Studies',           emoji:'🌍', grad:'grad-blue',   pct:0, done:0, total:8,  tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'CRE / IRE',                emoji:'✝️', grad:'grad-green',  pct:0, done:0, total:7,  tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'Creative Arts',            emoji:'🎨', grad:'grad-pink',   pct:0, done:0, total:6,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'PE & Health',              emoji:'💪', grad:'grad-lime',   pct:0, done:0, total:8,  tags:['Notes'],                   page:'lesson-pe.html' },
    { name:'Agriculture & Nutrition',  emoji:'🌱', grad:'grad-earth',  pct:0, done:0, total:9,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
    { name:'Pre-Technical Studies',    emoji:'🛠️', grad:'grad-indigo', pct:0, done:0, total:9,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
    { name:'Business Studies',         emoji:'💼', grad:'grad-sky',    pct:0, done:0, total:8,  tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'ICT',                      emoji:'💻', grad:'grad-violet', pct:0, done:0, total:8,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
  ],

  // ===================== GRADE 9 =====================
  9: [
    { name:'Mathematics',              emoji:'🔢', grad:'grad-purple', pct:0, done:0, total:11, tags:['Notes','Quizzes','Audio'], page:'lesson.html' },
    { name:'English',                  emoji:'📖', grad:'grad-coral',  pct:0, done:0, total:10, tags:['Notes','Audio','Quizzes'], page:'lesson-english.html' },
    { name:'Kiswahili',                emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:10, tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Integrated Science',       emoji:'⚗️', grad:'grad-teal',   pct:0, done:0, total:11, tags:['Notes','Quizzes','Projects'], page:'lesson-science.html' },
    { name:'Social Studies',           emoji:'🌍', grad:'grad-blue',   pct:0, done:0, total:9,  tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'CRE / IRE',                emoji:'✝️', grad:'grad-green',  pct:0, done:0, total:8,  tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'Creative Arts',            emoji:'🎨', grad:'grad-pink',   pct:0, done:0, total:7,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'PE & Health',              emoji:'💪', grad:'grad-lime',   pct:0, done:0, total:8,  tags:['Notes'],                   page:'lesson-pe.html' },
    { name:'Agriculture & Nutrition',  emoji:'🌱', grad:'grad-earth',  pct:0, done:0, total:9,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
    { name:'Pre-Technical Studies',    emoji:'🛠️', grad:'grad-indigo', pct:0, done:0, total:9,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
    { name:'Business Studies',         emoji:'💼', grad:'grad-sky',    pct:0, done:0, total:9,  tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'ICT',                      emoji:'💻', grad:'grad-violet', pct:0, done:0, total:9,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
  ],

  // ===================== GRADE 10 =====================
  10: [
    { name:'Mathematics',              emoji:'🔢', grad:'grad-purple', pct:0, done:0, total:12, tags:['Notes','Quizzes','Audio'], page:'lesson.html' },
    { name:'English',                  emoji:'📖', grad:'grad-coral',  pct:0, done:0, total:10, tags:['Notes','Audio','Quizzes'], page:'lesson-english.html' },
    { name:'Kiswahili',                emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:10, tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Biology',                  emoji:'🧬', grad:'grad-teal',   pct:0, done:0, total:12, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'Chemistry',                emoji:'⚗️', grad:'grad-green',  pct:0, done:0, total:12, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'Physics',                  emoji:'⚡', grad:'grad-indigo', pct:0, done:0, total:12, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'History & Government',     emoji:'🏛️', grad:'grad-blue',   pct:0, done:0, total:10, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'Geography',                emoji:'🌍', grad:'grad-sky',    pct:0, done:0, total:10, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'CRE / IRE',                emoji:'✝️', grad:'grad-rose',   pct:0, done:0, total:9,  tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'Business Studies',         emoji:'💼', grad:'grad-orange', pct:0, done:0, total:10, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'Computer Science',         emoji:'💻', grad:'grad-violet', pct:0, done:0, total:10, tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'Agriculture',              emoji:'🌱', grad:'grad-earth',  pct:0, done:0, total:9,  tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
    { name:'Art & Design',             emoji:'🎨', grad:'grad-pink',   pct:0, done:0, total:8,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'PE & Health',              emoji:'💪', grad:'grad-lime',   pct:0, done:0, total:8,  tags:['Notes'],                   page:'lesson-pe.html' },
  ],

  // ===================== GRADE 11 =====================
  11: [
    { name:'Mathematics',              emoji:'🔢', grad:'grad-purple', pct:0, done:0, total:12, tags:['Notes','Quizzes','Audio'], page:'lesson.html' },
    { name:'English',                  emoji:'📖', grad:'grad-coral',  pct:0, done:0, total:11, tags:['Notes','Audio','Quizzes'], page:'lesson-english.html' },
    { name:'Kiswahili',                emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:11, tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Biology',                  emoji:'🧬', grad:'grad-teal',   pct:0, done:0, total:12, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'Chemistry',                emoji:'⚗️', grad:'grad-green',  pct:0, done:0, total:12, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'Physics',                  emoji:'⚡', grad:'grad-indigo', pct:0, done:0, total:12, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'History & Government',     emoji:'🏛️', grad:'grad-blue',   pct:0, done:0, total:11, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'Geography',                emoji:'🌍', grad:'grad-sky',    pct:0, done:0, total:11, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'CRE / IRE',                emoji:'✝️', grad:'grad-rose',   pct:0, done:0, total:10, tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'Business Studies',         emoji:'💼', grad:'grad-orange', pct:0, done:0, total:11, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'Computer Science',         emoji:'💻', grad:'grad-violet', pct:0, done:0, total:11, tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'Agriculture',              emoji:'🌱', grad:'grad-earth',  pct:0, done:0, total:10, tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
  ],

  // ===================== GRADE 12 =====================
  12: [
    { name:'Mathematics',              emoji:'🔢', grad:'grad-purple', pct:0, done:0, total:12, tags:['Notes','Quizzes','Audio'], page:'lesson.html' },
    { name:'English',                  emoji:'📖', grad:'grad-coral',  pct:0, done:0, total:11, tags:['Notes','Audio','Quizzes'], page:'lesson-english.html' },
    { name:'Kiswahili',                emoji:'🇰🇪', grad:'grad-amber',  pct:0, done:0, total:11, tags:['Notes','Audio'],           page:'lesson-kiswahili.html' },
    { name:'Biology',                  emoji:'🧬', grad:'grad-teal',   pct:0, done:0, total:13, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'Chemistry',                emoji:'⚗️', grad:'grad-green',  pct:0, done:0, total:13, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'Physics',                  emoji:'⚡', grad:'grad-indigo', pct:0, done:0, total:13, tags:['Notes','Quizzes'],         page:'lesson-science.html' },
    { name:'History & Government',     emoji:'🏛️', grad:'grad-blue',   pct:0, done:0, total:12, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'Geography',                emoji:'🌍', grad:'grad-sky',    pct:0, done:0, total:12, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'CRE / IRE',                emoji:'✝️', grad:'grad-rose',   pct:0, done:0, total:10, tags:['Notes'],                   page:'lesson-cre.html' },
    { name:'Business Studies',         emoji:'💼', grad:'grad-orange', pct:0, done:0, total:12, tags:['Notes','Quizzes'],         page:'lesson-social.html' },
    { name:'Computer Science',         emoji:'💻', grad:'grad-violet', pct:0, done:0, total:12, tags:['Notes','Projects'],        page:'lesson-creative.html' },
    { name:'Agriculture',              emoji:'🌱', grad:'grad-earth',  pct:0, done:0, total:10, tags:['Notes','Projects'],        page:'lesson-agriculture.html' },
    { name:'Art & Design',             emoji:'🎨', grad:'grad-pink',   pct:0, done:0, total:9,  tags:['Notes','Projects'],        page:'lesson-creative.html' },
  ],
};

// ---- CURRENT GRADE (saved so it persists when navigating) ----
let currentGrade = parseInt(localStorage.getItem('cbcGrade') || '5');

// ---- SWITCH GRADE ----
function switchGrade(grade) {
  currentGrade = grade;
  localStorage.setItem('cbcGrade', grade);

  // Update active pill
  document.querySelectorAll('.gsb-pill').forEach(function(p) {
    p.classList.remove('active');
  });
  const activePill = document.getElementById('pill-' + grade);
  if (activePill) activePill.classList.add('active');

  // Update banner
  const info = GRADE_INFO[grade];
  document.getElementById('gibGrade').textContent = 'Grade ' + grade;
  document.getElementById('gibStage').textContent = info.stage;
  document.getElementById('gradeSubtitle').textContent = 'Grade ' + grade + ' — CBC Curriculum';

  const subjects = GRADE_SUBJECTS[grade] || [];
  document.getElementById('gibSubjectCount').textContent = subjects.length + ' subjects';

  renderSubjects(subjects, grade);
}

// ---- RENDER SUBJECTS GRID ----
function renderSubjects(subjects, grade) {
  const grid = document.getElementById('subjectsGrid');
  if (!grid) return;

  grid.innerHTML = subjects.map(function(s) {
    const fillColor = getFillColor(s.grad);
    return [
      '<a href="' + s.page + '?grade=' + grade + '" class="subject-app-card">',
        '<div class="sac-header ' + s.grad + '">',
          '<span class="sac-emoji">' + s.emoji + '</span>',
          '<div class="sac-pct">' + s.pct + '%</div>',
        '</div>',
        '<div class="sac-body">',
          '<div class="sac-title">' + s.name + '</div>',
          '<div class="sac-bar"><div class="sac-fill" style="width:' + s.pct + '%;background:' + fillColor + '"></div></div>',
          '<div class="sac-meta">' + s.done + ' of ' + s.total + ' topics done</div>',
          '<div class="sac-tags">' + s.tags.map(function(t){ return '<span class="sac-tag">' + t + '</span>'; }).join('') + '</div>',
        '</div>',
      '</a>'
    ].join('');
  }).join('');
}

function getFillColor(grad) {
  const map = {
    'grad-purple':'#6C3CE1','grad-teal':'#0EA5A0','grad-coral':'#EF4444',
    'grad-amber':'#F59E0B','grad-blue':'#3B82F6','grad-green':'#10B981',
    'grad-pink':'#EC4899','grad-lime':'#84CC16','grad-earth':'#D97706',
    'grad-indigo':'#6366F1','grad-rose':'#F43F5E','grad-sky':'#0EA5E9',
    'grad-orange':'#F97316','grad-violet':'#8B5CF6'
  };
  return map[grad] || '#6C3CE1';
}

// ---- INIT on page load ----
document.addEventListener('DOMContentLoaded', function() {
  // Set correct active pill based on saved grade
  const saved = parseInt(localStorage.getItem('cbcGrade') || '5');
  // Mark all pills correctly
  document.querySelectorAll('.gsb-pill').forEach(function(p) {
    p.classList.remove('active');
  });
  const active = document.getElementById('pill-' + saved);
  if (active) active.classList.add('active');

  switchGrade(saved);
});