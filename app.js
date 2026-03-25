// ============ GLOBAL DATA STORE ============
const DATA = {};

// ============ APP STATE ============
const state = {
  currentView: 'home',
  currentSection: null,
  currentSub: null,
  currentTab: 'course',
  answers: {},
  examMode: false,
  examTime: 0,
  examInterval: null,
  examQuestions: null
};

// ============ PROGRESS (localStorage) ============
function getProgress() {
  try { return JSON.parse(localStorage.getItem('concours_progress') || '{}'); }
  catch (e) { return {}; }
}

function saveProgress(key, score, total) {
  const p = getProgress();
  p[key] = { score, total, date: new Date().toISOString() };
  localStorage.setItem('concours_progress', JSON.stringify(p));
  updateProgressUI();
}

// ============ DRAFTS (localStorage) ============
function getDrafts() {
  try { return JSON.parse(localStorage.getItem('concours_drafts') || '{}'); }
  catch (e) { return {}; }
}

function saveDraft(key, answers) {
  const d = getDrafts();
  d[key] = Object.assign({}, answers);
  localStorage.setItem('concours_drafts', JSON.stringify(d));
  updateProgressUI();
}

function clearDraft(key) {
  const d = getDrafts();
  delete d[key];
  localStorage.setItem('concours_drafts', JSON.stringify(d));
  updateProgressUI();
}

function updateProgressUI() {
  const p = getProgress();
  let totalSections = 0, completedSections = 0;
  Object.keys(DATA).forEach(sec => {
    const subs = DATA[sec].subs;
    Object.keys(subs).forEach(sub => {
      if (subs[sub].quiz && subs[sub].quiz.length > 0) {
        totalSections++;
        if (p[sec + '_' + sub]) completedSections++;
      }
    });
  });
  const pct = totalSections ? Math.round(completedSections / totalSections * 100) : 0;
  const bar = document.getElementById('globalProgress');
  const txt = document.getElementById('globalProgressText');
  if (bar) bar.style.width = pct + '%';
  if (txt) txt.textContent = 'Progression : ' + pct + '%';
  document.querySelectorAll('.done-dot').forEach(d => {
    d.classList.toggle('completed', !!p[d.dataset.key]);
  });
  document.querySelectorAll('.card-progress-fill').forEach(b => {
    const sec = b.dataset.section;
    if (!DATA[sec]) return;
    const subs = DATA[sec].subs;
    let t = 0, c = 0;
    Object.keys(subs).forEach(sub => {
      if (subs[sub].quiz && subs[sub].quiz.length > 0) { t++; if (p[sec + '_' + sub]) c++; }
    });
    b.style.width = (t ? Math.round(c / t * 100) : 0) + '%';
  });
}

// ============ SIDEBAR ============
function renderSidebar() {
  const p = getProgress();
  const drafts = getDrafts();
  let h = '';
  h += '<div class="nav-section"><div class="nav-item' + (state.currentView === 'home' ? ' active' : '') + '" onclick="goHome()">Accueil</div></div>';
  h += '<div class="nav-section"><div class="nav-item" onclick="startExam()">Examen Blanc</div></div>';
  Object.keys(DATA).forEach(sk => {
    const s = DATA[sk];
    const isOpen = state.currentSection === sk;
    h += '<div class="nav-section">';
    h += '<div class="nav-section-title" onclick="toggleNav(\'' + sk + '\')">';
    h += '<span class="arrow ' + (isOpen ? 'open' : '') + '">&#9654;</span> ';
    h += s.icon + ' ' + s.title;
    h += '</div>';
    h += '<div class="nav-items ' + (isOpen ? 'open' : '') + '" id="nav_' + sk + '">';
    Object.keys(s.subs).forEach(subk => {
      const sub = s.subs[subk];
      const isActive = state.currentSection === sk && state.currentSub === subk;
      const key = sk + '_' + subk;
      const isDone = p[key];
      const inProgress = !isDone && drafts[key] && Object.keys(drafts[key]).some(k => !k.startsWith('s'));
      h += '<div class="nav-item' + (isActive ? ' active' : '') + '" onclick="goTo(\'' + sk + '\',\'' + subk + '\')">';
      h += '<span class="done-dot' + (isDone ? ' completed' : (inProgress ? ' in-progress' : '')) + '" data-key="' + key + '"></span>';
      h += sub.title;
      h += '</div>';
    });
    h += '</div></div>';
  });
  const nav = document.getElementById('sidebarNav');
  if (nav) nav.innerHTML = h;
}

function toggleNav(sk) {
  const el = document.getElementById('nav_' + sk);
  if (el) {
    el.classList.toggle('open');
    el.previousElementSibling.querySelector('.arrow').classList.toggle('open');
  }
}

// ============ NAVIGATION ============
function goHome() {
  state.currentView = 'home';
  state.currentSection = null;
  state.currentSub = null;
  state.examMode = false;
  state.examQuestions = null;
  stopExamTimer();
  renderSidebar();
  renderMain();
  closeSidebarMobile();
}

function goTo(sec, sub) {
  state.currentView = 'section';
  state.currentSection = sec;
  state.currentSub = sub;
  state.currentTab = 'course';
  state.answers = getDrafts()[sec + '_' + sub] || {};
  state.examMode = false;
  state.examQuestions = null;
  stopExamTimer();
  renderSidebar();
  renderMain();
  closeSidebarMobile();
  window.scrollTo(0, 0);
}

function openSection(sk) {
  goTo(sk, Object.keys(DATA[sk].subs)[0]);
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function closeSidebarMobile() {
  document.getElementById('sidebar').classList.remove('open');
}

// ============ MAIN RENDERING ============
function renderMain() {
  const el = document.getElementById('mainContent');
  if (!el) return;
  if (state.examMode) { renderExam(el); return; }
  if (state.currentView === 'home') { renderHome(el); return; }
  renderSection(el);
}

function setContent(el, html) {
  el.innerHTML = html;
}

function renderHome(el) {
  let h = '<div class="main-header"><div>';
  h += '<h1>Bienvenue Manon !</h1>';
  h += "<p class=\"breadcrumb\">Tes r\u00e9visions pour le Concours Commun Externe \u2014 Adjoint Administratif Principal 2e Classe</p>";
  h += '</div>';
  h += '<button class="btn btn-accent" onclick="startExam()">Examen Blanc</button>';
  h += '</div>';
  h += '<div class="home-grid">';
  Object.keys(DATA).forEach(sk => {
    const s = DATA[sk];
    const nbSubs = Object.keys(s.subs).length;
    h += '<div class="home-card" onclick="openSection(\'' + sk + '\')">';
    h += '<div class="icon">' + s.icon + '</div>';
    h += '<h3>' + s.title + '</h3>';
    h += '<p>' + nbSubs + ' chapitre' + (nbSubs > 1 ? 's' : '') + '</p>';
    h += '<div class="card-progress"><div class="card-progress-fill" data-section="' + sk + '"></div></div>';
    h += '</div>';
  });
  h += '</div>';
  setContent(el, h);
  updateProgressUI();
}

function renderSection(el) {
  const sec = DATA[state.currentSection];
  const sub = sec.subs[state.currentSub];
  let h = '<div class="main-header"><div>';
  h += '<h1>' + sub.title + '</h1>';
  h += '<p class="breadcrumb">' + sec.title + ' &rsaquo; ' + sub.title + '</p>';
  h += '</div>';
  h += '<button class="btn btn-outline btn-sm" onclick="goHome()">Accueil</button></div>';

  const hasQuiz = sub.quiz && sub.quiz.length > 0;
  if (hasQuiz) {
    h += '<div class="tabs">';
    h += '<div class="tab ' + (state.currentTab === 'course' ? 'active' : '') + '" onclick="switchTab(\'course\')">Cours</div>';
    h += '<div class="tab ' + (state.currentTab === 'quiz' ? 'active' : '') + '" onclick="switchTab(\'quiz\')">Test (' + sub.quiz.length + ' questions)</div>';
    h += '</div>';
  }

  if (state.currentTab === 'course') {
    h += '<div class="card"><div class="course-content">' + sub.course + '</div></div>';
    if (hasQuiz) {
      h += '<div style="text-align:center;margin:20px 0"><button class="btn btn-primary" onclick="switchTab(\'quiz\')">Passer au test &rarr;</button></div>';
    }
    const subKeys = Object.keys(sec.subs);
    const idx = subKeys.indexOf(state.currentSub);
    h += '<div style="display:flex;justify-content:space-between;margin-top:20px">';
    if (idx > 0) {
      h += '<button class="btn btn-outline btn-sm" onclick="goTo(\'' + state.currentSection + '\',\'' + subKeys[idx - 1] + '\')">&larr; ' + sec.subs[subKeys[idx - 1]].title + '</button>';
    } else { h += '<div></div>'; }
    if (idx < subKeys.length - 1) {
      h += '<button class="btn btn-outline btn-sm" onclick="goTo(\'' + state.currentSection + '\',\'' + subKeys[idx + 1] + '\')">' + sec.subs[subKeys[idx + 1]].title + ' &rarr;</button>';
    } else { h += '<div></div>'; }
    h += '</div>';
  } else {
    h += renderQuiz(sub.quiz, state.currentSection + '_' + state.currentSub);
  }
  setContent(el, h);
}

function switchTab(tab) {
  state.currentTab = tab;
  if (tab === 'quiz') {
    const key = state.currentSection + '_' + state.currentSub;
    state.answers = getDrafts()[key] || {};
  } else {
    state.answers = {};
  }
  renderMain();
  window.scrollTo(0, 0);
}

// ============ QUIZ ENGINE ============
function renderQuiz(questions, progressKey) {
  let h = '<div class="quiz-container">';
  const hasAnswers = Object.keys(state.answers).some(k => !k.startsWith('s'));
  if (hasAnswers) {
    h += '<div style="text-align:right;margin-bottom:12px">';
    h += '<button class="btn btn-outline btn-sm" onclick="resetQuiz(\'' + progressKey + '\')">' + "R\u00e9initialiser" + '</button>';
    h += '</div>';
  }
  questions.forEach((q, i) => {
    const answered = state.answers[i] !== undefined;
    const isCorrect = answered && state.answers[i] === q.answer;
    h += '<div class="question-card ' + (answered ? (isCorrect ? 'correct' : 'incorrect') : '') + '">';
    h += '<div class="question-num">Question ' + (i + 1) + ' / ' + questions.length + '</div>';
    h += '<div class="question-text">' + q.q + '</div>';
    h += '<div class="options">';
    q.options.forEach((opt, j) => {
      let cls = 'option';
      if (answered) {
        if (j === q.answer) cls += ' correct-answer';
        else if (j === state.answers[i] && j !== q.answer) cls += ' wrong-answer';
      } else if (state.answers['s' + i] === j) {
        cls += ' selected';
      }
      h += '<div class="' + cls + '" onclick="selOpt(' + i + ',' + j + ')">';
      h += '<span class="radio"></span>' + opt;
      h += '</div>';
    });
    h += '</div>';

    if (!answered && state.answers['s' + i] !== undefined) {
      h += '<div style="margin-top:12px;text-align:right">';
      h += '<button class="btn btn-primary btn-sm" onclick="valAns(' + i + ',\'' + progressKey + '\')">Valider</button>';
      h += '</div>';
    }

    const status = answered ? (isCorrect ? '<strong style="color:var(--success)">Bonne réponse !</strong> ' : '<strong style="color:var(--error)">Mauvaise réponse.</strong> ') : '';
    h += '<div class="explanation ' + (answered ? 'show' : '') + '">' + status + (q.explanation || '') + '</div>';
    h += '</div>';
  });

  const answeredCount = Object.keys(state.answers).filter(k => !k.startsWith('s')).length;
  if (answeredCount === questions.length) {
    const correct = questions.filter((q, i) => state.answers[i] === q.answer).length;
    const pct = Math.round(correct / questions.length * 100);
    h += '<div class="score-card"><div class="score">' + correct + ' / ' + questions.length + '</div>';
    h += '<div class="score-label">' + pct + '% de bonnes réponses</div></div>';
    h += '<div class="quiz-actions">';
    h += '<button class="btn btn-primary" onclick="retryQuiz()">Recommencer</button>';
    h += '<button class="btn btn-outline" onclick="switchTab(\'course\')">Revoir le cours</button>';
    h += '</div>';
    if (!state.examMode) {
      saveProgress(progressKey, correct, questions.length);
      clearDraft(progressKey);
    }
  }

  h += '</div>';
  return h;
}

function selOpt(qi, oi) {
  if (state.answers[qi] !== undefined) return;
  state.answers['s' + qi] = oi;
  if (!state.examMode) {
    saveDraft(state.currentSection + '_' + state.currentSub, state.answers);
  }
  renderMain();
}

function valAns(qi, pk) {
  state.answers[qi] = state.answers['s' + qi];
  delete state.answers['s' + qi];
  if (!state.examMode) saveDraft(pk, state.answers);
  renderMain();
  setTimeout(() => {
    const cards = document.querySelectorAll('.question-card');
    if (cards[qi]) cards[qi].scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
}

function retryQuiz() {
  const key = state.currentSection + '_' + state.currentSub;
  state.answers = {};
  clearDraft(key);
  renderMain();
  window.scrollTo(0, 0);
}

function resetQuiz(key) {
  state.answers = {};
  clearDraft(key);
  const p = getProgress();
  delete p[key];
  localStorage.setItem('concours_progress', JSON.stringify(p));
  updateProgressUI();
  renderMain();
  window.scrollTo(0, 0);
}

// ============ EXAM MODE ============
function startExam() {
  if (!confirm('Lancer un examen blanc ?\n\nComme au vrai concours, vous aurez 2 épreuves :\n• Épreuve 1 : Compréhension de texte (10 questions)\n• Épreuve 2 : Français + Mathématiques (46 questions)\n\nDurée totale : 3h (1h30 par épreuve)')) return;
  state.examMode = true;
  state.currentView = 'exam';
  state.answers = {};
  state.examTime = 180 * 60;
  state.examQuestions = null;
  renderSidebar();
  renderMain();
  startExamTimer();
  closeSidebarMobile();
}

function startExamTimer() {
  document.getElementById('examTimer').style.display = 'block';
  updateTimerDisplay();
  state.examInterval = setInterval(() => {
    state.examTime--;
    if (state.examTime <= 0) {
      stopExamTimer();
      alert("Temps \u00e9coul\u00e9 !");
      finishExam();
      return;
    }
    if (state.examTime <= 300) document.getElementById('examTimer').classList.add('warning');
    updateTimerDisplay();
  }, 1000);
}

function stopExamTimer() {
  clearInterval(state.examInterval);
  const timer = document.getElementById('examTimer');
  if (timer) {
    timer.style.display = 'none';
    timer.classList.remove('warning');
  }
}

function updateTimerDisplay() {
  const m = Math.floor(state.examTime / 60);
  const s = state.examTime % 60;
  document.getElementById('timerDisplay').textContent =
    String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function renderExam(el) {
  if (!state.examQuestions) {
    // Épreuve 1 : Compréhension de texte
    let comprehension = [];
    if (DATA.francais && DATA.francais.subs.comprehension) {
      const q = DATA.francais.subs.comprehension.quiz;
      if (q) q.forEach(x => comprehension.push(x));
    }
    shuffle(comprehension);
    const epreuve1 = comprehension.slice(0, Math.min(10, comprehension.length));

    // Épreuve 2 : Français (hors compréhension) + Mathématiques — tirage proportionnel
    let francaisPool = [];
    if (DATA.francais) {
      Object.keys(DATA.francais.subs).forEach(sub => {
        if (sub === 'comprehension') return;
        const q = DATA.francais.subs[sub].quiz;
        if (q) q.forEach(x => francaisPool.push(x));
      });
    }
    let mathPool = [];
    if (DATA.mathematiques) {
      Object.keys(DATA.mathematiques.subs).forEach(sub => {
        const q = DATA.mathematiques.subs[sub].quiz;
        if (q) q.forEach(x => mathPool.push(x));
      });
    }
    shuffle(francaisPool);
    shuffle(mathPool);
    const frQ = francaisPool.slice(0, Math.min(20, francaisPool.length));
    const maQ = mathPool.slice(0, Math.min(26, mathPool.length));
    const epreuve2 = frQ.concat(maQ);
    shuffle(epreuve2);

    state.examQuestions = { epreuve1, epreuve2 };
  }

  const e1 = state.examQuestions.epreuve1;
  const e2 = state.examQuestions.epreuve2;
  const all = e1.concat(e2);

  let h = "<div class=\"main-header\"><h1>Examen Blanc</h1>";
  h += "<button class=\"btn btn-outline btn-sm\" onclick=\"if(confirm('Quitter ?')){goHome()}\">Quitter</button></div>";

  h += '<div class="card" style="margin-bottom:20px;border-left:4px solid var(--accent)">';
  h += '<h2 style="color:var(--accent)">Épreuve 1 — Compréhension de texte</h2>';
  h += '<p style="color:var(--text-light);font-size:.85rem">Durée réelle : 1h30 — Coefficient 3 — ' + e1.length + ' questions</p>';
  h += '</div>';
  h += renderQuizRange(all, 0, e1.length, 'exam');

  h += '<div class="card" style="margin:30px 0 20px;border-left:4px solid var(--primary)">';
  h += '<h2 style="color:var(--primary)">Épreuve 2 — Français & Mathématiques</h2>';
  h += '<p style="color:var(--text-light);font-size:.85rem">Durée réelle : 1h30 — Coefficient 3 — ' + e2.length + ' questions</p>';
  h += '</div>';
  h += renderQuizRange(all, e1.length, all.length, 'exam');

  setContent(el, h);
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function renderQuizRange(questions, start, end, progressKey) {
  let h = '<div class="quiz-container">';
  for (let i = start; i < end; i++) {
    const q = questions[i];
    const answered = state.answers[i] !== undefined;
    const isCorrect = answered && state.answers[i] === q.answer;
    h += '<div class="question-card ' + (answered ? (isCorrect ? 'correct' : 'incorrect') : '') + '">';
    h += '<div class="question-num">Question ' + (i + 1) + ' / ' + questions.length + '</div>';
    h += '<div class="question-text">' + q.q + '</div>';
    h += '<div class="options">';
    q.options.forEach((opt, j) => {
      let cls = 'option';
      if (answered) {
        if (j === q.answer) cls += ' correct-answer';
        else if (j === state.answers[i] && j !== q.answer) cls += ' wrong-answer';
      } else if (state.answers['s' + i] === j) {
        cls += ' selected';
      }
      h += '<div class="' + cls + '" onclick="selOpt(' + i + ',' + j + ')">';
      h += '<span class="radio"></span>' + opt;
      h += '</div>';
    });
    h += '</div>';
    if (!answered && state.answers['s' + i] !== undefined) {
      h += '<div style="margin-top:12px;text-align:right">';
      h += '<button class="btn btn-primary btn-sm" onclick="valAns(' + i + ',\'' + progressKey + '\')">Valider</button>';
      h += '</div>';
    }
    const status = answered ? (isCorrect ? '<strong style="color:var(--success)">Bonne réponse !</strong> ' : '<strong style="color:var(--error)">Mauvaise réponse.</strong> ') : '';
    h += '<div class="explanation ' + (answered ? 'show' : '') + '">' + status + (q.explanation || '') + '</div>';
    h += '</div>';
  }

  // Score partiel si toutes les questions de cette section sont répondues
  const sectionAnswered = Array.from({length: end - start}, (_, k) => start + k).every(i => state.answers[i] !== undefined);
  if (sectionAnswered) {
    let correct = 0;
    for (let i = start; i < end; i++) {
      if (state.answers[i] === questions[i].answer) correct++;
    }
    const total = end - start;
    const pct = Math.round(correct / total * 100);
    h += '<div class="score-card"><div class="score">' + correct + ' / ' + total + '</div>';
    h += '<div class="score-label">' + pct + '% de bonnes réponses</div></div>';
  }
  h += '</div>';
  return h;
}

function finishExam() {
  stopExamTimer();
  if (state.examQuestions) {
    const all = state.examQuestions.epreuve1.concat(state.examQuestions.epreuve2);
    all.forEach((q, i) => {
      if (state.answers[i] === undefined) state.answers[i] = -1;
    });
  }
  renderMain();
}

// ============ INIT ============
function initApp() {
  renderSidebar();
  renderMain();
}
