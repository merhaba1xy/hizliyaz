/* Hızlı Yaz - hızlı yazma oyunu mantığı */

const WORDS = {
  kolay: [
    'masa', 'kalem', 'kitap', 'su', 'güneş', 'kedi', 'köpek', 'ev', 'okul', 'arkadaş',
    'yazı', 'hız', 'kelime', 'parmak', 'klavye', 'oyun', 'rekor', 'zaman', 'doğru', 'yanlış',
    'güzel', 'iyi', 'yeni', 'büyük', 'küçük', 'bugün', 'yarın', 'şimdi', 'hep', 'birlikte',
    'çiçek', 'ağaç', 'deniz', 'gökyüzü', 'yol', 'şehir', 'köy', 'aile', 'sevgi', 'mutluluk'
  ],
  orta: [
    'bilgisayar', 'programlama', 'uygulama', 'tarayıcı', 'hızlı', 'doğruluk', 'alıştırma',
    'geliştirmek', 'başarı', 'çalışkan', 'dikkat', 'yoğunluk', 'ritim', 'akıcı', 'yetenek',
    'yarışma', 'puan', 'sıralama', 'kayıt', 'istatistik', 'performans', 'hedef', 'gelişim',
    'tecrübe', 'algoritma', 'veri', 'ağ', 'sistem', 'kullanıcı', 'arayüz', 'tasarım',
    'renk', 'görsel', 'ses', 'görüntü', 'dosya', 'klasör', 'geçmiş', 'gelecek'
  ],
  zor: [
    'karmaşıklık', 'uyarlanabilirlik', 'güvenilirlik', 'optimizasyon', 'senkronizasyon',
    'entegrasyon', 'mimari', 'soyutlama', 'kalıtım', 'polimorfizm', 'şifreleme', 'doğrulama',
    'aritmetik', 'geometrik', 'istatistiksel', 'hesaplama', 'kavramsallaştırma', 'çözümleme',
    'belgeleme', 'sürdürülebilirlik', 'verimlilik', 'etkileşim', 'duyarlılık', 'esneklik',
    'uyumluluk', 'yenilikçilik', 'rekabetçilik', 'öngörülebilirlik', 'kararlılık', ' hareketlilik'
  ]
};

const TARGET_LENGTH = { kolay: 320, orta: 520, zor: 800 };
const DIFFICULTY_NOTES = {
  kolay: 'Kolay: kısa ve günlük kelimeler · yaklaşık 90 karakter',
  orta: 'Orta: uzun kelimeler ve daha fazla metin · yaklaşık 140 karakter',
  zor: 'Zor: karmaşık, uzun kelimeler · yaklaşık 190 karakter'
};

const MODE_NOTES = {
  normal: () => 'Normal: sabit süre, uzun metin. Mevcut oyun.',
  reflex: (duration) => `Reflex: tek kelime, tüm kelimeler farklı, ${duration} saniye.`,
  zaman: () => 'Zaman: 5 saniye ile başla, doğru yazdıkça +3 sn, zaman hızlanır.',
  yaris: () => 'Yarış: akan metni yazdırarak arabanı sür; botlara veya online oyunculara karşı yarış.'
};

function getModeNote(mode) {
  const note = MODE_NOTES[mode];
  if (typeof note === 'function') {
    return mode === 'reflex' ? note(state.duration) : note();
  }
  return note;
}

const MODE_LABELS = { normal: 'Normal', reflex: 'Reflex', zaman: 'Zaman', yaris: 'Yarış' };
const SCORE_KEY = 'hizliyaz.scores';
const NAME_KEY = 'hizliyaz.playerName';
const VISITORS_KEY = 'hizliyaz.visitors';
const ADMIN_KEY = 'hizliyaz.adminPassword';
const WEBHOOK_KEY = 'hizliyaz.webhook';
const ACCOUNTS_KEY = 'hizliyaz.accounts';
const GAMELOG_KEY = 'hizliyaz.gamelog';
const FEEDBACK_KEY = 'hizliyaz.feedback';
const KEYERR_KEY = 'hizliyaz.keyErrors';
const PREMIUM_KEY = 'hizliyaz.premium';

const els = {
  words: document.getElementById('words'),
  placeholder: document.getElementById('placeholder'),
  scoreboard: document.getElementById('scoreboard'),
  progressWrap: document.getElementById('progressWrap'),
  gameHint: document.getElementById('gameHint'),
  raceEmbed: document.getElementById('raceEmbed'),
  raceFrame: document.getElementById('raceFrame'),
  typingArea: document.getElementById('typingArea'),
  mobileInput: document.getElementById('mobileInput'),
  startBtn: document.getElementById('startBtn'),
  resetBtn: document.getElementById('resetBtn'),
  againBtn: document.getElementById('againBtn'),
  clearScores: document.getElementById('clearScores'),
  mode: document.getElementById('mode'),
  modeNote: document.getElementById('modeNote'),
  difficulty: document.getElementById('difficulty'),
  difficultyNote: document.getElementById('difficultyNote'),
  duration: document.getElementById('duration'),
  durationGroup: document.getElementById('durationGroup'),
  difficultyGroup: document.getElementById('difficultyGroup'),
  resWords: document.getElementById('resWords'),
  overview: {
    normal: document.getElementById('ovNormal'),
    reflex: document.getElementById('ovReflex'),
    zaman: document.getElementById('ovZaman'),
    games: document.getElementById('ovGames')
  },
  leaderboardFilter: document.getElementById('leaderboardFilter'),
  personalTabs: document.getElementById('personalTabs'),
  personalDiffTabs: document.getElementById('personalDiffTabs'),
  statTime: document.getElementById('statTime'),
  statWpm: document.getElementById('statWpm'),
  statAccuracy: document.getElementById('statAccuracy'),
  statErrors: document.getElementById('statErrors'),
  progressBar: document.getElementById('progressBar'),
  result: document.getElementById('result'),
  resultIcon: document.getElementById('resultIcon'),
  resultTitle: document.getElementById('resultTitle'),
  resultMessage: document.getElementById('resultMessage'),
  resWpm: document.getElementById('resWpm'),
  resAccuracy: document.getElementById('resAccuracy'),
  resCorrect: document.getElementById('resCorrect'),
  resErrors: document.getElementById('resErrors'),
  leaderboardBody: document.getElementById('leaderboardBody'),
  changeName: document.getElementById('changeName'),
  deleteAccountTop: document.getElementById('deleteAccountTop'),
  clearVisitors: document.getElementById('clearVisitors'),
  feedbackMissingForm: document.getElementById('feedbackMissingForm'),
  feedbackMissingText: document.getElementById('feedbackMissingText'),
  feedbackRequestForm: document.getElementById('feedbackRequestForm'),
  feedbackRequestText: document.getElementById('feedbackRequestText'),
  feedbackBugForm: document.getElementById('feedbackBugForm'),
  feedbackBugText: document.getElementById('feedbackBugText'),
  feedbackPending: document.getElementById('feedbackPending'),
  feedbackDone: document.getElementById('feedbackDone'),
  clearFeedback: document.getElementById('clearFeedback'),
  accountsList: document.getElementById('accountsList'),
  closeAdmin: document.getElementById('closeAdmin'),
  saveWebhook: document.getElementById('saveWebhook'),
  webhookInput: document.getElementById('webhookInput'),
  adminPanel: document.getElementById('adminPanel'),
  personalBestNote: document.getElementById('personalBestNote'),
  personalSummary: document.getElementById('personalSummary'),
  pbNormal: document.getElementById('pbNormal'),
  pbReflex: document.getElementById('pbReflex'),
  pbZaman: document.getElementById('pbZaman'),
  pbGames: document.getElementById('pbGames'),
  personalGames: document.getElementById('personalGames'),
  playerModal: document.getElementById('playerModal'),
  playerModalTitle: document.getElementById('playerModalTitle'),
  playerModalSummary: document.getElementById('playerModalSummary'),
  playerGames: document.getElementById('playerGames'),
  closePlayerModal: document.getElementById('closePlayerModal'),
  visitorsList: document.getElementById('visitorsList'),
  currentNameLabel: document.getElementById('currentNameLabel'),
  profileAvatar: document.getElementById('profileAvatar'),
  profileName: document.getElementById('profileName'),
  profileTitle: document.getElementById('profileTitle'),
  profileLevel: document.getElementById('profileLevel'),
  profileProgressLabel: document.getElementById('profileProgressLabel'),
  profileProgressCount: document.getElementById('profileProgressCount'),
  profileProgressFill: document.getElementById('profileProgressFill'),
  profileToday: document.getElementById('profileToday'),
  profileGoal: document.getElementById('profileGoal'),
  profileBadge: document.getElementById('profileBadge'),
  profileMotto: document.getElementById('profileMotto'),
  nameModal: document.getElementById('nameModal'),
  nameModalTitle: document.getElementById('nameModalTitle'),
  nameForm: document.getElementById('nameForm'),
  nameInput: document.getElementById('nameInput'),
  nameError: document.getElementById('nameError'),
  switchName: document.getElementById('switchName'),
  deleteAccount: document.getElementById('deleteAccount'),
  continueAccount: document.getElementById('continueAccount'),
  nameModalMessage: document.getElementById('nameModalMessage'),
  heroBest: document.getElementById('heroBest'),
  heroGames: document.getElementById('heroGames'),
  heroAccuracy: document.getElementById('heroAccuracy')
};

const state = {
  active: false,
  started: false,
  finished: false,
  mode: 'normal',
  difficulty: 'kolay',
  duration: 30,
  text: '',
  chars: [],
  typed: [],
  index: 0,
  startTime: 0,
  deadline: 0,
  timerRemaining: 0,
  lastTick: 0,
  wordsCompleted: 0,
  totalErrors: 0,
  usedWords: new Set(),
  ticker: null,
  lastKeyTime: 0
};

let playerName = readStorage(NAME_KEY, '') || '';
let leaderboardFilterMode = 'all';
let personalTabMode = 'all';
let personalTabDifficulty = 'all';

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Gizli mod gibi durumlarda kayıt atlanır, oyun yine çalışır. */
  }
}

function pickWord(difficulty, used) {
  const pool = WORDS[difficulty].map((word) => word.trim());
  let attempts = 0;
  while (attempts < 200) {
    const word = pool[Math.floor(Math.random() * pool.length)];
    if (!used.has(word)) return word;
    attempts += 1;
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

function buildText(difficulty) {
  const used = new Set();
  let text = '';
  while (text.length < TARGET_LENGTH[difficulty]) {
    const word = pickWord(difficulty, used);
    used.add(word);
    text += (text ? ' ' : '') + word;
    if (used.size >= WORDS[difficulty].length) used.clear();
  }
  return text;
}

function renderText() {
  els.words.replaceChildren();
  state.chars = Array.from(state.text, (char) => {
    const span = document.createElement('span');
    span.className = 'char' + (char === ' ' ? ' space' : '');
    span.textContent = char;
    els.words.appendChild(span);
    return span;
  });
}

function counts() {
  const correct = state.typed.filter((value) => value === true).length;
  // Hatalar Backspace ile silinse de oyun boyunca sayılmaya devam eder.
  const errors = state.totalErrors;
  return { correct, errors, attempts: state.typed.length };
}

function elapsedMinutes() {
  return state.started ? Math.max((Date.now() - state.startTime) / 60000, 1 / 60000) : 0;
}

function currentStats() {
  const { correct, errors, attempts } = counts();
  const minutes = elapsedMinutes();
  return {
    wpm: minutes ? Math.round(correct / 5 / minutes) : 0,
    accuracy: attempts ? Math.round((correct / attempts) * 100) : 100,
    correct,
    errors
  };
}

function updateHighlight() {
  state.chars.forEach((span, i) => {
    span.classList.toggle('correct', i < state.index && state.typed[i] === true);
    span.classList.toggle('wrong', i < state.index && state.typed[i] === false);
    span.classList.toggle('current', i === state.index && state.active);
  });
}

function updateStats() {
  const stats = currentStats();
  let remaining = 0;
  if (state.mode === 'zaman') {
    remaining = state.started ? Math.max(0, Math.ceil(state.timerRemaining)) : 5;
  } else {
    const duration = state.duration;
    remaining = state.started ? Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000)) : duration;
  }
  els.statTime.textContent = remaining;
  els.statWpm.textContent = stats.wpm;
  els.statAccuracy.textContent = stats.accuracy;
  els.statErrors.textContent = stats.errors;
  let progress = 0;
  if (state.mode !== 'zaman' && state.started) {
    const duration = state.duration;
    progress = Math.min(100, ((duration * 1000 - (state.deadline - Date.now())) / (duration * 1000)) * 100);
  } else if (state.mode === 'zaman' && state.started) {
    progress = Math.min(100, ((5 - state.timerRemaining) / 5) * 100);
  }
  els.progressBar.style.width = Math.max(0, progress) + '%';
}

function focusInput() {
  if (window.matchMedia('(pointer: coarse)').matches) {
    els.mobileInput.focus();
  } else {
    els.typingArea.focus();
  }
}

function startGame() {
  if (state.mode === 'yaris') {
    try { els.raceFrame.focus({ preventScroll: true }); } catch (error) { /* iframe odaklanamadı */ }
    return;
  }
  clearInterval(state.ticker);
  state.active = true;
  state.started = false;
  state.finished = false;
  state.usedWords = new Set();
  state.wordsCompleted = 0;
  state.totalErrors = 0;
  state.typed = [];
  state.index = 0;
  state.startTime = 0;
  state.deadline = 0;
  state.timerRemaining = 0;
  state.lastTick = 0;
  state.lastKeyTime = 0;
  state.keyStats = null;

  if (state.mode === 'normal') {
    state.text = buildText(state.difficulty);
  } else {
    state.text = pickWord(state.difficulty, state.usedWords);
    state.usedWords.add(state.text);
  }

  els.result.hidden = true;
  els.placeholder.hidden = true;
  els.words.hidden = false;
  renderText();
  updateHighlight();
  updateStats();
  els.startBtn.textContent = 'Yeniden Başla';
  focusInput();
}

function resetGame() {
  clearInterval(state.ticker);
  Object.assign(state, {
    active: false, started: false, finished: false, text: '', chars: [], typed: [],
    index: 0, startTime: 0, deadline: 0, timerRemaining: 0, lastTick: 0, wordsCompleted: 0,
    totalErrors: 0, keyStats: null
  });
  state.usedWords = new Set();
  els.words.replaceChildren();
  els.words.hidden = true;
  els.placeholder.hidden = false;
  els.result.hidden = true;
  els.startBtn.textContent = 'Başla';
  els.progressBar.style.width = '0%';
  updateStats();
}

function startTimer() {
  state.started = true;
  state.startTime = Date.now();
  state.lastTick = Date.now();
  if (state.mode === 'zaman') {
    state.timerRemaining = 5;
    state.ticker = setInterval(() => {
      const now = Date.now();
      const delta = (now - state.lastTick) / 1000;
      state.lastTick = now;
      const elapsed = (now - state.startTime) / 1000;
      const multiplier = 1 + Math.floor(elapsed / 20) * 0.5;
      state.timerRemaining -= delta * multiplier;
      updateStats();
      if (state.timerRemaining <= 0) {
        state.timerRemaining = 0;
        endGame('time');
      }
    }, 100);
  } else {
    const duration = state.duration;
    state.deadline = Date.now() + duration * 1000;
    state.ticker = setInterval(() => {
      updateStats();
      if (Date.now() >= state.deadline) endGame('time');
    }, 120);
  }
  updateHighlight();
}

function recordKeyResult(expected, correct) {
  if (!expected || expected === ' ') return;
  if (!state.keyStats) {
    state.keyStats = { attempts: {}, errors: {}, totalAttempts: 0, totalErrors: 0 };
  }
  const key = expected.toLocaleLowerCase('tr-TR');
  state.keyStats.attempts[key] = (state.keyStats.attempts[key] || 0) + 1;
  if (!correct) state.keyStats.errors[key] = (state.keyStats.errors[key] || 0) + 1;
  state.keyStats.totalAttempts += 1;
  if (!correct) state.keyStats.totalErrors += 1;
}

function flushKeyStats() {
  if (!state.keyStats || !state.keyStats.totalAttempts) return;
  const data = readStorage(KEYERR_KEY, { attempts: {}, errors: {}, totalAttempts: 0, totalErrors: 0 });
  data.attempts = data.attempts || {};
  data.errors = data.errors || {};
  Object.entries(state.keyStats.attempts).forEach(([key, value]) => {
    data.attempts[key] = (data.attempts[key] || 0) + value;
  });
  Object.entries(state.keyStats.errors).forEach(([key, value]) => {
    data.errors[key] = (data.errors[key] || 0) + value;
  });
  data.totalAttempts = (data.totalAttempts || 0) + state.keyStats.totalAttempts;
  data.totalErrors = (data.totalErrors || 0) + state.keyStats.totalErrors;
  data.lastUpdated = Date.now();
  writeStorage(KEYERR_KEY, data);
  state.keyStats = null;
}

function typeChar(key) {
  if (!state.active || state.finished || state.index >= state.text.length) return;
  if (!state.started) startTimer();
  const correct = key === state.text[state.index];
  recordKeyResult(state.text[state.index], correct);
  if (!correct) state.totalErrors += 1;
  state.typed[state.index] = correct;
  state.index += 1;
  updateHighlight();
  updateStats();
  if (state.index >= state.text.length) {
    const { correct } = counts();
    if (correct === state.text.length) {
      state.wordsCompleted += 1;
      if (state.mode === 'zaman') state.timerRemaining += 3;
      if (state.mode === 'normal') {
        state.text = buildText(state.difficulty);
      } else {
        const next = pickWord(state.difficulty, state.usedWords);
        state.usedWords.add(next);
        state.text = next;
      }
      state.typed = [];
      state.index = 0;
      renderText();
      updateHighlight();
      updateStats();
    } else if (state.mode === 'reflex') {
      // wrong word ends reflex mode
      endGame('done');
    }
    // zaman mode: wrong word does not end game or grant time; player fixes with Backspace
  }
}

function undoChar() {
  if (!state.active || state.index === 0) return;
  state.index -= 1;
  state.typed.pop();
  updateHighlight();
  updateStats();
}

function messageFor(stats, reason, mode, primaryScore) {
  if (reason === 'focus') return 'Oyun durduruldu.';
  if (reason === 'done' && mode === 'normal') return 'Metnin tamamını yazdın!';
  if (mode === 'reflex') return `${primaryScore} kelime yazdın. Hızlı refleks! ⚡`;
  if (mode === 'zaman') return `${primaryScore} kelime yazdın. Süreyi iyi kullandın! ⏱️`;
  if (stats.wpm >= 90) return 'İnanılmaz! Parmakların uçuyor 🚀';
  if (stats.wpm >= 60) return 'Harika bir hız! Rekorunu kaydettik. 🔥';
  if (stats.wpm >= 35) return 'Fena değil! Daha hızlı olmak için tekrar dene. 💪';
  return 'Ritim kazanmak için birkaç kez daha dene. 🌱';
}

function endGame(reason) {
  if (!state.active) return;
  clearInterval(state.ticker);
  state.active = false;
  state.finished = true;
  updateHighlight();

  const stats = currentStats();
  const primaryScore = state.mode === 'normal' ? stats.wpm : state.wordsCompleted;
  els.resWpm.textContent = stats.wpm;
  els.resAccuracy.textContent = stats.accuracy;
  els.resCorrect.textContent = stats.correct;
  els.resErrors.textContent = stats.errors;
  els.resWords.textContent = state.mode === 'normal' ? '' : `Yazılan kelime: ${state.wordsCompleted}`;
  els.resultIcon.textContent = reason === 'focus' ? '⏸️' : primaryScore >= (state.mode === 'normal' ? 60 : 10) ? '🏆' : '⌨️';
  els.resultTitle.textContent = reason === 'time' ? 'Süre bitti!' : reason === 'done' ? 'Metni bitirdin!' : 'Oyun durdu';
  els.resultMessage.textContent = messageFor(stats, reason, state.mode, primaryScore);
  els.result.hidden = false;
  els.progressBar.style.width = '100%';

  flushKeyStats();
  if (state.started) saveScore(stats, primaryScore);
  renderLeaderboard();
  updateHeroStats();
  updateOverview();
  updatePersonalBest();
}

function saveScore(stats, primaryScore) {
  const scores = readStorage(SCORE_KEY, []);
  const name = playerName || 'Oyuncu';
  const newEntry = {
    name,
    mode: state.mode,
    score: primaryScore,
    wpm: stats.wpm,
    accuracy: stats.accuracy,
    difficulty: state.difficulty,
    duration: state.duration,
    words: state.wordsCompleted,
    date: new Date().toLocaleDateString('tr-TR'),
    premium: readStorage(PREMIUM_KEY, false) === true
  };

  const gameLog = readStorage(GAMELOG_KEY, []);
  gameLog.unshift({ ...newEntry, ts: Date.now() });
  writeStorage(GAMELOG_KEY, gameLog.slice(0, 500));

  const existingIndex = scores.findIndex((item) => item.name === name && item.mode === state.mode && item.difficulty === state.difficulty);
  if (existingIndex !== -1) {
    const existing = scores[existingIndex];
    if (primaryScore > (existing.score || existing.wpm || 0)) {
      scores[existingIndex] = newEntry;
    } else {
      // Do not add a worse or equal score; keep the best one.
      renderLeaderboard();
      updateOverview();
      return;
    }
  } else {
    scores.push(newEntry);
  }

  scores.sort((a, b) => (b.score || b.wpm || 0) - (a.score || a.wpm || 0) || b.accuracy - a.accuracy);
  writeStorage(SCORE_KEY, scores.slice(0, 10));
}

function openPlayerDetail(name) {
  const games = readStorage(GAMELOG_KEY, []).filter((game) => game.name === name);

  const bestByKey = new Map();
  games.forEach((game) => {
    const key = `${game.mode || 'normal'}::${game.difficulty || 'kolay'}`;
    const current = bestByKey.get(key);
    if (!current || (game.score || game.wpm || 0) > (current.score || current.wpm || 0)) {
      bestByKey.set(key, game);
    }
  });
  const bestGames = Array.from(bestByKey.values()).sort((a, b) => (a.mode || '').localeCompare(b.mode || '') || (a.difficulty || '').localeCompare(b.difficulty || ''));

  els.playerModalTitle.textContent = `${name} - oyun detayı`;
  const best = bestGames.length ? Math.max(...bestGames.map((game) => game.score || game.wpm || 0)) : 0;
  const modeCounts = bestGames.reduce((acc, game) => {
    acc[game.mode] = (acc[game.mode] || 0) + 1;
    return acc;
  }, {});
  const modeText = Object.entries(modeCounts).map(([mode, count]) => `${MODE_LABELS[mode] || mode}: ${count}`).join(' · ');
  els.playerModalSummary.textContent = `En iyi kayıtlar: ${bestGames.length}${modeText ? ' · ' + modeText : ''} · En iyi ${best}`;
  els.playerGames.replaceChildren();
  if (!bestGames.length) {
    const li = document.createElement('li');
    li.textContent = 'Kayıt yok.';
    els.playerGames.appendChild(li);
  } else {
    bestGames.forEach((game) => {
      const li = document.createElement('li');
      const mode = document.createElement('span');
      mode.className = 'game-mode';
      mode.textContent = `${MODE_LABELS[game.mode] || game.mode || 'Normal'} · ${{ kolay: 'Kolay', orta: 'Orta', zor: 'Zor' }[game.difficulty] || game.difficulty}`;
      const score = document.createElement('span');
      score.className = 'game-score';
      score.textContent = game.score ?? game.wpm ?? 0;
      const meta = document.createElement('span');
      meta.className = 'game-meta';
      meta.textContent = game.date || '';
      li.append(mode, score, meta);
      els.playerGames.appendChild(li);
    });
  }
  els.playerModal.hidden = false;
}

function renderLeaderboard() {
  let rows = [];

  const scores = readStorage(SCORE_KEY, []);
  if (leaderboardFilterMode === 'all') {
    const byPlayer = new Map();
    scores.forEach((score) => {
      if (!byPlayer.has(score.name)) byPlayer.set(score.name, []);
      byPlayer.get(score.name).push(score);
    });
    rows = Array.from(byPlayer.entries()).map(([name, entries]) => {
      let best = entries[0];
      entries.forEach((entry) => {
        if ((entry.score || entry.wpm || 0) > (best.score || best.wpm || 0)) best = entry;
      });
      return {
        name,
        mode: 'all',
        score: best.score || best.wpm || 0,
        date: best.date || entries[0]?.date || '—',
        premium: !!best.premium
      };
    });
  } else {
    const filtered = scores.filter((score) => score.mode === leaderboardFilterMode);
    const byPlayer = new Map();
    filtered.forEach((score) => {
      const current = byPlayer.get(score.name);
      if (!current || (score.score || score.wpm || 0) > (current.score || current.wpm || 0)) {
        byPlayer.set(score.name, score);
      }
    });
    rows = Array.from(byPlayer.values()).map((score) => ({
      name: score.name || '—',
      mode: score.mode,
      score: score.score ?? score.wpm ?? 0,
      date: score.date || '—',
      premium: !!score.premium
    }));
  }
  rows.sort((a, b) => b.score - a.score);
  rows = rows.slice(0, 20);

  if (!rows.length) {
    els.leaderboardBody.innerHTML = '<tr><td colspan="4" class="empty">Bu modda henüz oyun oynanmadı. İlk rekoru sen kır! 🏁</td></tr>';
    return;
  }

  els.leaderboardBody.replaceChildren(...rows.map((row, i) => {
    const tr = document.createElement('tr');
    const rankTd = document.createElement('td');
    rankTd.textContent = String(i + 1);
    const nameTd = document.createElement('td');
    nameTd.appendChild(document.createTextNode(row.name));
    if (row.premium) {
      tr.classList.add('is-premium');
      const badge = document.createElement('span');
      badge.className = 'premium-badge';
      badge.textContent = '⭐ Premium';
      nameTd.appendChild(badge);
    }
    const dateTd = document.createElement('td');
    dateTd.textContent = String(row.date || '');
    tr.appendChild(rankTd);
    tr.appendChild(nameTd);
    tr.appendChild(dateTd);
    const detailTd = document.createElement('td');
    const detailBtn = document.createElement('button');
    detailBtn.className = 'btn-mini';
    detailBtn.textContent = 'Detay';
    detailBtn.addEventListener('click', () => openPlayerDetail(row.name));
    detailTd.appendChild(detailBtn);
    tr.appendChild(detailTd);
    return tr;
  }));
}

function bestForMode(games, mode) {
  const list = games.filter((game) => game.mode === mode);
  if (!list.length) return '—';
  let best = 0;
  list.forEach((game) => {
    const value = mode === 'normal'
      ? (game.wpm ?? game.score ?? 0)
      : (game.score ?? game.words ?? 0);
    if (Number(value) > best) best = Number(value);
  });
  return best;
}

function updateHeroStats() {
  const games = readStorage(GAMELOG_KEY, []).filter((game) => game.name === playerName);
  if (!playerName || !games.length) {
    els.heroBest.textContent = '—';
    els.heroGames.textContent = '0';
    els.heroAccuracy.textContent = '—';
    return;
  }
  const bestWpm = Math.max(...games.map((game) => Number(game.wpm) || 0));
  const accuracySum = games.reduce((sum, game) => sum + (Number(game.accuracy) || 0), 0);
  els.heroBest.textContent = bestWpm || '—';
  els.heroGames.textContent = games.length;
  els.heroAccuracy.textContent = Math.round(accuracySum / games.length) + '%';
}

function updateOverview() {
  const games = readStorage(GAMELOG_KEY, []);
  els.overview.normal.textContent = bestForMode(games, 'normal');
  els.overview.reflex.textContent = bestForMode(games, 'reflex');
  els.overview.zaman.textContent = bestForMode(games, 'zaman');
  els.overview.games.textContent = games.length;
}

function renderPersonalGames() {
  const games = readStorage(GAMELOG_KEY, []).filter((game) => game.name === playerName);
  let filtered = personalTabMode === 'all' ? games : games.filter((game) => game.mode === personalTabMode);
  if (personalTabDifficulty !== 'all') filtered = filtered.filter((game) => game.difficulty === personalTabDifficulty);
  els.personalGames.replaceChildren();
  if (!filtered.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'Henüz oyun yok.';
    els.personalGames.appendChild(li);
    return;
  }
  filtered.slice(0, 5).forEach((game) => {
    const li = document.createElement('li');
    const mode = document.createElement('span');
    mode.className = 'game-mode';
    mode.textContent = `${MODE_LABELS[game.mode] || game.mode || 'Normal'} · ${{ kolay: 'Kolay', orta: 'Orta', zor: 'Zor' }[game.difficulty] || game.difficulty}`;
    const score = document.createElement('span');
    score.className = 'game-score';
    score.textContent = game.score ?? game.wpm ?? 0;
    const meta = document.createElement('span');
    meta.className = 'game-meta';
    meta.textContent = game.date || '';
    li.append(mode, score, meta);
    els.personalGames.appendChild(li);
  });
}

function updatePersonalBest() {
  if (!playerName) {
    els.personalBestNote.textContent = 'İsim girerek rekorlarını gör.';
    els.personalSummary.textContent = '';
    els.personalGames.replaceChildren();
    els.pbNormal.textContent = '—';
    els.pbReflex.textContent = '—';
    els.pbZaman.textContent = '—';
    els.pbGames.textContent = '0';
    return;
  }
  els.personalBestNote.textContent = `Oyuncu: ${playerName}`;
  const games = readStorage(GAMELOG_KEY, []).filter((game) => game.name === playerName);
  els.pbNormal.textContent = bestForMode(games, 'normal');
  els.pbReflex.textContent = bestForMode(games, 'reflex');
  els.pbZaman.textContent = bestForMode(games, 'zaman');
  els.pbGames.textContent = games.length;
  const best = games.length ? Math.max(...games.map((game) => game.score || game.wpm || 0)) : 0;
  const lastGame = games[0];
  els.personalSummary.textContent = games.length
    ? `Toplam ${games.length} oyun · En iyi ${best} · Son oyun: ${lastGame ? lastGame.mode + ' ' + (lastGame.score || lastGame.wpm || 0) + ' (' + lastGame.date + ')' : '—'}`
    : 'Henüz oyun oynamadın.';

  renderPersonalGames();
  updateProfileCard();
}

function setupSegmented(element, onSelect) {
  element.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-value]');
    if (!button) return;
    element.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === button));
    onSelect(button.dataset.value);
  });
}

function changeSetting(key, value) {
  /* Oyun sürerken ayar değiştirilirse mevcut tur iptal edilir. */
  const wasRace = state.mode === 'yaris';
  resetGame();
  state[key] = value;
  els.statTime.textContent = state.duration;
  if (key === 'difficulty') els.difficultyNote.textContent = DIFFICULTY_NOTES[value];
  if (key === 'mode') {
    const isRace = value === 'yaris';
    els.modeNote.textContent = getModeNote(value);
    els.durationGroup.style.display = (!isRace && (value === 'normal' || value === 'reflex')) ? '' : 'none';
    els.difficultyGroup.style.display = isRace ? 'none' : '';
    // Yarış modunda "Başla" gereksiz (yarış kendi ekranında başlıyor); Sıfırla kalsın.
    els.startBtn.hidden = isRace;
    els.resetBtn.hidden = false;
    els.scoreboard.hidden = isRace;
    els.progressWrap.hidden = isRace;
    els.typingArea.hidden = isRace;
    els.mobileInput.hidden = isRace;
    els.gameHint.hidden = isRace;
    els.raceEmbed.hidden = !isRace;
    if (isRace) {
      const src = els.raceFrame.getAttribute('src') || '';
      if (src.indexOf('embed=1') === -1) els.raceFrame.src = 'pixel-yaris.html?embed=1&v=' + Date.now();
    } else if (wasRace) {
      els.raceFrame.src = 'about:blank';
    }
    updateStats();
  }
}

setupSegmented(els.mode, (value) => changeSetting('mode', value));
setupSegmented(els.difficulty, (value) => changeSetting('difficulty', value));
setupSegmented(els.duration, (value) => changeSetting('duration', Number(value)));

els.leaderboardFilter.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-mode]');
  if (!button) return;
  els.leaderboardFilter.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === button));
  leaderboardFilterMode = button.dataset.mode;
  renderLeaderboard();
});

els.personalTabs.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-mode]');
  if (!button) return;
  els.personalTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === button));
  personalTabMode = button.dataset.mode;
  personalTabDifficulty = 'all';
  els.personalDiffTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.diff === 'all'));
  els.personalDiffTabs.hidden = personalTabMode === 'all';
  renderPersonalGames();
});

els.personalDiffTabs.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-diff]');
  if (!button) return;
  els.personalDiffTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === button));
  personalTabDifficulty = button.dataset.diff;
  renderPersonalGames();
});

els.startBtn.addEventListener('click', startGame);
els.againBtn.addEventListener('click', startGame);
els.resetBtn.addEventListener('click', () => {
  if (mode === 'yaris') {
    // Yarış iframe'ini temiz başlangıca al.
    const src = 'pixel-yaris.html?embed=1&v=' + Date.now();
    if (els.raceFrame) els.raceFrame.src = src;
    return;
  }
  resetGame();
});
els.typingArea.addEventListener('click', focusInput);

els.clearScores.addEventListener('click', () => {
  if (!confirm('Tüm rekorlar silinsin mi? Bu işlem geri alınamaz.')) return;
  writeStorage(SCORE_KEY, []);
  writeStorage(GAMELOG_KEY, []);
  renderLeaderboard();
  updateHeroStats();
  updateOverview();
  updatePersonalBest();
});

const AVATAR_KEY = 'hizliyaz.avatar';
const AVATAR_CHOICES = ['🦊','🐼','🦁','🐯','🐸','🐵','🦄','🐙','🦖','🚀','🏎️','⚡'];
function readAvatarChoice() {
  try { const v = parseInt(localStorage.getItem(AVATAR_KEY), 10); return Number.isFinite(v) ? ((v % AVATAR_CHOICES.length) + AVATAR_CHOICES.length) % AVATAR_CHOICES.length : -1; } catch (e) { return -1; }
}
function writeAvatarChoice(i) { try { localStorage.setItem(AVATAR_KEY, String(i)); } catch (e) {} }
function nameHue(name) {
  let h = 0; const s = String(name || 'H');
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 360;
  return h;
}
function profileTitleFor(level) {
  if (level >= 20) return 'Efsane Yazıcı';
  if (level >= 12) return 'Usta Yazıcı';
  if (level >= 7) return 'Hız Ustası';
  if (level >= 4) return 'Klavyeci';
  if (level >= 2) return 'Çırak';
  return 'Yeni Başlayan';
}
function profileBadgeFor(games, bestWpm, bestZaman) {
  if (bestWpm >= 80) return '80+ WPM';
  if (bestZaman >= 20) return 'Zaman Ustası';
  if (games >= 25) return 'Maratoncu';
  if (games >= 10) return 'Isınan Klavye';
  if (games >= 3) return 'İlk Adımlar';
  return 'Yeni';
}
function updateProfileCard() {
  if (!els.profileName) return;
  const name = playerName || 'Oyuncu';
  const games = readStorage(GAMELOG_KEY, []).filter((g) => g.name === playerName);
  const total = games.length;
  const level = Math.floor(total / 5) + 1;
  const inLevel = total % 5;
  const nextNeed = 5;
  const todayStr = new Date().toLocaleDateString('tr-TR');
  const todayCount = games.filter((g) => g.date === todayStr).length;
  const goal = 3;
  const bestWpm = Math.max(0, ...games.map((g) => Number(g.wpm) || 0));
  const bestZaman = Math.max(0, ...games.filter((g)=>g.mode==='zaman').map((g)=>Number(g.score||g.words||0)));
  const hue = nameHue(name);
  const avatarIdx = readAvatarChoice();
  const avatarText = avatarIdx >= 0 ? AVATAR_CHOICES[avatarIdx] : (name.trim().charAt(0) || 'H').toLocaleUpperCase('tr-TR');

  els.profileName.textContent = name;
  els.profileTitle.textContent = profileTitleFor(level);
  els.profileLevel.textContent = String(level);
  els.profileProgressLabel.textContent = 'Sonraki seviye';
  els.profileProgressCount.textContent = inLevel + ' / ' + nextNeed + ' oyun';
  els.profileProgressFill.style.width = Math.round((inLevel / nextNeed) * 100) + '%';
  els.profileToday.textContent = todayCount + ' oyun';
  els.profileGoal.textContent = Math.min(todayCount, goal) + ' / ' + goal;
  els.profileBadge.textContent = profileBadgeFor(total, bestWpm, bestZaman);
  els.profileAvatar.textContent = avatarText;
  els.profileAvatar.style.background = 'linear-gradient(135deg, hsl(' + hue + ' 70% 52%), hsl(' + ((hue+45)%360) + ' 75% 42%))';

  let motto = 'Hedefin: bugün 3 oyun oyna ve seriyi başlat.';
  if (!playerName) motto = 'İsmini gir, profilin ve rekorların burada görünsün.';
  else if (todayCount >= goal) motto = 'Günlük hedef tamam! Bir oyun daha atıp rekor dene.';
  else if (total === 0) motto = 'İlk oyununu oyna, profilin canlansın.';
  else if (todayCount === 0) motto = 'Bugün henüz oynamadın. Kısa bir turla başla!';
  else motto = 'Harika gidiyorsun! Günlük hedefe ' + (goal - todayCount) + ' oyun kaldı.';
  els.profileMotto.textContent = motto;
}
function updateNameLabel() {
  els.currentNameLabel.replaceChildren();
  const strong = document.createElement('strong');
  strong.textContent = playerName || 'Oyuncu';
  els.currentNameLabel.append('İsim: ', strong);
  if (els.deleteAccountTop) els.deleteAccountTop.hidden = !playerName;
  updateProfileCard();
}

function renderVisitors() {
  const visits = readStorage(VISITORS_KEY, []);
  els.visitorsList.replaceChildren();
  if (!visits.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'Henüz giriş kaydı yok.';
    els.visitorsList.appendChild(li);
    return;
  }
  visits.forEach((visit) => {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.className = 'visitor-name';
    name.textContent = visit.name || 'Oyuncu';
    const time = document.createElement('span');
    time.className = 'visitor-time';
    time.textContent = visit.time;
    li.append(name, time);
    els.visitorsList.appendChild(li);
  });
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast toast-success';
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function feedbackRow(entry, done) {
  const li = document.createElement('li');
  if (done) li.className = 'is-done';

  const body = document.createElement('div');
  const meta = document.createElement('span');
  meta.className = 'feedback-meta';
  meta.textContent = `${entry.category || 'Bildirim'} · ${entry.name || 'Oyuncu'} · ${entry.createdAt || ''}`;
  const text = document.createElement('span');
  text.className = 'feedback-text';
  text.textContent = entry.text;
  body.append(meta, text);
  li.appendChild(body);

  if (done) {
    const mark = document.createElement('span');
    mark.className = 'feedback-done';
    mark.textContent = 'Tamamlandı';
    li.appendChild(mark);
    return li;
  }

  const tick = document.createElement('button');
  tick.type = 'button';
  tick.className = 'btn-mini';
  tick.textContent = '✓ Tamamlandı';
  tick.setAttribute('aria-label', 'Bildirimi tamamlandı olarak işaretle');
  tick.addEventListener('click', () => {
    const entries = readStorage(FEEDBACK_KEY, []);
    const target = entries.find((item) => item.id === entry.id);
    if (target) {
      target.done = true;
      target.doneAt = new Date().toLocaleString('tr-TR');
      writeStorage(FEEDBACK_KEY, entries);
    }
    renderFeedback();
  });
  li.appendChild(tick);
  return li;
}

function renderFeedback() {
  const entries = readStorage(FEEDBACK_KEY, []);
  const groups = [
    [els.feedbackPending, entries.filter((item) => !item.done), 'Bekleyen bildirim yok.'],
    [els.feedbackDone, entries.filter((item) => item.done), 'Henüz tamamlanan bildirim yok.']
  ];
  groups.forEach(([list, items, emptyText]) => {
    list.replaceChildren();
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = emptyText;
      list.appendChild(li);
      return;
    }
    items.forEach((entry) => list.appendChild(feedbackRow(entry, Boolean(entry.done))));
  });
}

function bindFeedback(form, input, category, toastMessage) {
  if (!form || !input) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const entries = readStorage(FEEDBACK_KEY, []);
    entries.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      category: category,
      text: text,
      name: playerName || 'Oyuncu',
      createdAt: new Date().toLocaleString('tr-TR'),
      done: false
    });
    writeStorage(FEEDBACK_KEY, entries);
    input.value = '';
    renderFeedback();
    showToast(toastMessage);
  });
}

bindFeedback(els.feedbackMissingForm, els.feedbackMissingText, 'Eksik', 'Eksikliğin en kısa sürede giderilecektir.');
bindFeedback(els.feedbackRequestForm, els.feedbackRequestText, 'İstek', 'İsteğin en kısa sürede değerlendirilecektir.');
bindFeedback(els.feedbackBugForm, els.feedbackBugText, 'Hata', 'Hatan en kısa sürede çözülecektir.');

const feedbackTabs = Array.from(document.querySelectorAll('.feedback-tab'));
feedbackTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    feedbackTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.feedback-panel').forEach((panel) => {
      panel.hidden = panel.id !== tab.dataset.feedbackPanel;
    });
  });
});

function logVisitor(name) {
  const entry = { name: name || 'Oyuncu', time: new Date().toLocaleString('tr-TR') };
  const visits = readStorage(VISITORS_KEY, []);
  visits.unshift(entry);
  writeStorage(VISITORS_KEY, visits.slice(0, 20));
  renderVisitors();

  const webhook = readStorage(WEBHOOK_KEY, '');
  if (webhook) {
    try {
      fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: entry.name, time: entry.time, userAgent: navigator.userAgent })
      }).catch(() => {});
    } catch (error) {
      /* Webhook başarısız olursa oyun etkilenmez. */
    }
  }
}

function setNameError(message) {
  if (!els.nameError) return;
  els.nameError.textContent = message || '';
  els.nameError.hidden = !message;
  els.nameInput.classList.toggle('has-error', !!message);
}

function showNewNameModal() {
  els.nameModalTitle.textContent = 'Oyuncu adın ne?';
  els.nameModalMessage.textContent = 'Bu isim rekorlarında görünecek. Enter veya Kaydet ve Başla ile devam edebilirsin.';
  setNameError('');
  els.nameInput.hidden = false;
  els.nameInput.value = '';
  els.switchName.hidden = true;
  els.deleteAccount.hidden = true;
  els.continueAccount.hidden = false;
  els.continueAccount.textContent = 'Kaydet ve Başla';
  els.continueAccount.onclick = commitName;
  els.nameModal.hidden = false;
  els.nameInput.focus();
}

function showReturningModal() {
  els.nameModalTitle.textContent = 'Hesabın bulundu';
  els.nameModalMessage.textContent = `Daha önce "${playerName}" olarak girdin. Bu hesapla devam etmek ister misin?`;
  setNameError('');
  els.nameInput.hidden = true;
  els.switchName.hidden = false;
  els.deleteAccount.hidden = false;
  els.continueAccount.hidden = false;
  els.continueAccount.textContent = 'Devam Et';
  els.continueAccount.onclick = () => {
    registerAccount(playerName);
    updateNameLabel();
    updatePersonalBest();
    logVisitor(playerName);
    closeNameModal();
  };
  els.nameModal.hidden = false;
}

function openNameModal() {
  if (playerName) showReturningModal();
  else showNewNameModal();
}

function closeNameModal() {
  els.nameModal.hidden = true;
}

function accountExists(name) {
  const accounts = readStorage(ACCOUNTS_KEY, []);
  return accounts.some((account) => (account.name || '').toLowerCase() === (name || '').toLowerCase());
}

function registerAccount(name) {
  const accounts = readStorage(ACCOUNTS_KEY, []).filter((account) => account && (account.name || '').trim());
  if (!accounts.some((account) => (account.name || '').toLowerCase() === name.toLowerCase())) {
    accounts.push({ name, createdAt: new Date().toLocaleString('tr-TR') });
  }
  writeStorage(ACCOUNTS_KEY, accounts);
  renderAccounts();
}

function pruneOrphanRecords() {
  const accounts = readStorage(ACCOUNTS_KEY, []).filter((account) => account && (account.name || '').trim());
  if (!accounts.length) return;
  const names = new Set(accounts.map((account) => account.name.toLowerCase()));
  const keepKnownNames = (items) => items.filter((item) => item && names.has((item.name || '').toLowerCase()));

  const games = readStorage(GAMELOG_KEY, []);
  const cleanGames = keepKnownNames(games);
  if (cleanGames.length !== games.length) writeStorage(GAMELOG_KEY, cleanGames);

  const scores = readStorage(SCORE_KEY, []);
  const cleanScores = keepKnownNames(scores);
  if (cleanScores.length !== scores.length) writeStorage(SCORE_KEY, cleanScores);
}

function commitName() {
  const value = els.nameInput.value.trim().slice(0, 16);
  if (!value) {
    setNameError('Devam etmek için bir isim yazmalısın.');
    els.nameInput.focus();
    return;
  }
  if (value.toLowerCase() !== (playerName || '').toLowerCase() && accountExists(value)) {
    setNameError('Bu isim zaten kullanılıyor. Farklı bir isim seç.');
    els.nameInput.focus();
    return;
  }
  setNameError('');
  playerName = value;
  writeStorage(NAME_KEY, playerName);
  registerAccount(playerName);
  updateNameLabel();
  updateHeroStats();
  updatePersonalBest();
  logVisitor(playerName);
  closeNameModal();
}

function deleteAccount() {
  const ok = confirm(`"${playerName}" hesabı silinecek ve bu isme ait tüm sıralama kayıtları sıfırlanacak. Devam edilsin mi?`);
  if (!ok) return;
  const scores = readStorage(SCORE_KEY, []).filter((item) => item.name !== playerName);
  writeStorage(SCORE_KEY, scores);
  const gameLog = readStorage(GAMELOG_KEY, []).filter((game) => game.name !== playerName);
  writeStorage(GAMELOG_KEY, gameLog);
  const accounts = readStorage(ACCOUNTS_KEY, []).filter((account) => account.name !== playerName);
  writeStorage(ACCOUNTS_KEY, accounts);
  playerName = '';
  writeStorage(NAME_KEY, '');
  updateNameLabel();
  updatePersonalBest();
  renderAccounts();
  renderLeaderboard();
  updateHeroStats();
  updateOverview();
  showNewNameModal();
}

els.nameForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (els.nameInput.hidden) return;
  commitName();
});

els.nameModal.addEventListener('click', (event) => {
  if (event.target === els.nameModal && !els.nameInput.hidden) commitName();
});

els.nameInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    if (!els.nameInput.hidden) commitName();
  }
});

els.nameInput.addEventListener('input', () => setNameError(''));

els.switchName.addEventListener('click', deleteAccount);

els.deleteAccount.addEventListener('click', deleteAccount);

els.clearVisitors.addEventListener('click', () => {
  if (!confirm('Giriş logları temizlensin mi?')) return;
  writeStorage(VISITORS_KEY, []);
  renderVisitors();
});

els.clearFeedback.addEventListener('click', () => {
  if (!confirm('Bildirimler temizlensin mi?')) return;
  writeStorage(FEEDBACK_KEY, []);
  renderFeedback();
});

if (els.profileAvatar) {
  els.profileAvatar.addEventListener('click', () => {
    const next = (readAvatarChoice() + 2) % (AVATAR_CHOICES.length + 1) - 1; // -1 means initial
    writeAvatarChoice(next);
    updateProfileCard();
  });
  els.profileAvatar.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); els.profileAvatar.click(); } });
  els.profileAvatar.tabIndex = 0;
  els.profileAvatar.title = 'Avatarı değiştir';
}

els.changeName.addEventListener('click', () => {
  if (playerName) renameAccount(playerName);
  else showNewNameModal();
});

if (els.deleteAccountTop) {
  els.deleteAccountTop.addEventListener('click', deleteAccount);
}
els.closePlayerModal.addEventListener('click', () => { els.playerModal.hidden = true; });

let adminClicks = 0;
let adminClickTimer = null;

function renderAccounts() {
  const accounts = readStorage(ACCOUNTS_KEY, []).filter((account) => account && (account.name || '').trim());
  els.accountsList.replaceChildren();
  if (!accounts.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'Henüz hesap yok.';
    els.accountsList.appendChild(li);
    return;
  }
  accounts.forEach((account) => {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.className = 'account-name';
    name.textContent = account.name;
    const meta = document.createElement('span');
    meta.className = 'account-meta';
    meta.textContent = account.createdAt || '';
    const actions = document.createElement('div');
    actions.className = 'account-actions';
    const renameBtn = document.createElement('button');
    renameBtn.className = 'btn-mini';
    renameBtn.textContent = 'Değiştir';
    renameBtn.addEventListener('click', () => renameAccount(account.name));
    actions.appendChild(renameBtn);
    li.append(name, meta, actions);
    els.accountsList.appendChild(li);
  });
}

function renameAccount(oldName) {
  const newName = prompt(`"${oldName}" için yeni isim:`, oldName);
  if (!newName) return;
  const trimmed = newName.trim().slice(0, 16);
  if (!trimmed) {
    alert('İsim boş olamaz.');
    return;
  }
  if (trimmed.toLowerCase() !== oldName.toLowerCase() && accountExists(trimmed)) {
    alert('Bu isim zaten kullanılıyor.');
    return;
  }
  const accounts = readStorage(ACCOUNTS_KEY, []);
  const account = accounts.find((item) => item.name === oldName);
  if (account) account.name = trimmed;
  writeStorage(ACCOUNTS_KEY, accounts);

  const scores = readStorage(SCORE_KEY, []);
  scores.forEach((score) => {
    if (score.name === oldName) score.name = trimmed;
  });
  writeStorage(SCORE_KEY, scores);

  const gameLog = readStorage(GAMELOG_KEY, []);
  gameLog.forEach((game) => {
    if (game.name === oldName) game.name = trimmed;
  });
  writeStorage(GAMELOG_KEY, gameLog);

  if (playerName === oldName) {
    playerName = trimmed;
    writeStorage(NAME_KEY, playerName);
    updateNameLabel();
  }
  renderAccounts();
  renderLeaderboard();
  updateHeroStats();
  updateOverview();
  updatePersonalBest();
}

function openAdminPanel() {
  const savedPassword = readStorage(ADMIN_KEY, '');
  if (!savedPassword) {
    const first = prompt('Yönetici şifresi belirle:');
    if (!first) return;
    const second = prompt('Şifreyi tekrar yaz:');
    if (first !== second) {
      alert('Şifreler eşleşmedi.');
      return;
    }
    writeStorage(ADMIN_KEY, first);
  }
  const entered = prompt('Yönetici şifresi:');
  if (entered !== readStorage(ADMIN_KEY, '')) {
    alert('Hatalı şifre.');
    return;
  }
  els.webhookInput.value = readStorage(WEBHOOK_KEY, '');
  els.adminPanel.hidden = false;
  renderAccounts();
  renderVisitors();
  renderFeedback();
  els.adminPanel.scrollIntoView({ behavior: 'smooth' });
}

function closeAdminPanel() {
  els.adminPanel.hidden = true;
}

els.closeAdmin.addEventListener('click', closeAdminPanel);
els.saveWebhook.addEventListener('click', () => {
  writeStorage(WEBHOOK_KEY, els.webhookInput.value.trim());
  alert('Webhook kaydedildi. Girişler bu adrese de gönderilecek.');
});

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey && event.shiftKey && (event.key === 'L' || event.key === 'l')) {
    event.preventDefault();
    openAdminPanel();
    return;
  }
});

document.addEventListener('keydown', (event) => {
  if (!els.nameModal.hidden || !els.adminPanel.hidden || event.target === els.nameInput || event.target === els.webhookInput) return;
  if (state.mode === 'yaris') return;
  if (!state.active || state.finished) return;
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.target instanceof HTMLButtonElement) return;
  if (event.key === 'Escape') {
    endGame('focus');
    return;
  }
  if (event.key === 'Backspace') {
    event.preventDefault();
    undoChar();
    return;
  }
  if (event.key.length === 1) {
    event.preventDefault();
    state.lastKeyTime = Date.now();
    typeChar(event.key);
  }
});

/* Dokunmatik klavyelerde keydown gelmediğinde giriş olayını kullan. */
els.mobileInput.addEventListener('input', () => {
  if (!els.nameModal.hidden) return;
  const value = els.mobileInput.value;
  els.mobileInput.value = '';
  if (!state.active || !value) return;
  if (Date.now() - state.lastKeyTime < 80) return;
  state.lastKeyTime = Date.now();
  typeChar(value.slice(-1));
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.active && state.started) endGame('focus');
});

els.modeNote.textContent = getModeNote(state.mode);
els.difficultyNote.textContent = DIFFICULTY_NOTES[state.difficulty];
els.durationGroup.style.display = (state.mode === 'normal' || state.mode === 'reflex') ? '' : 'none';
try {
  if (new URLSearchParams(location.search).get('mod') === 'yaris') {
    els.mode.querySelectorAll('button').forEach((button) => button.classList.toggle('active', button.dataset.value === 'yaris'));
    changeSetting('mode', 'yaris');
  }
} catch (error) { /* URL desteklenmiyorsa normal mod kalır */ }
if (playerName) registerAccount(playerName);
pruneOrphanRecords();
updateNameLabel();
renderAccounts();
renderVisitors();
renderLeaderboard();
updateHeroStats();
updateOverview();
updatePersonalBest();
updateStats();

function continueSavedSession() {
  updateNameLabel();
  updatePersonalBest();
  let alreadyLogged = false;
  try {
    alreadyLogged = sessionStorage.getItem('hizliyaz.visitLogged') === playerName;
    sessionStorage.setItem('hizliyaz.visitLogged', playerName);
  } catch {
    alreadyLogged = false;
  }
  if (!alreadyLogged) logVisitor(playerName);
}

if (playerName) {
  continueSavedSession();
} else {
  openNameModal();
}
