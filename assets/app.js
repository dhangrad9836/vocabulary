/* ------------------------------------------------------------------
   Advanced Word Power — vocabulary trainer
   No dependencies, no build step. Runs straight from GitHub Pages
   (or even a local file, since the scripts are not ES modules).
------------------------------------------------------------------- */
(function () {
  'use strict';

  /* ================================================================ data */
  const BOOK = window.VOCAB || { chapters: [] };
  const CHAPTERS = BOOK.chapters;
  const WORDS = [];
  CHAPTERS.forEach(function (ch) {
    ch.words.forEach(function (w) {
      WORDS.push(Object.assign({}, w, { chapter: ch.id, chapterTitle: ch.title }));
    });
  });
  const TOTAL = WORDS.length;

  const KEY = 'advanced-word-power-v1';
  const DAY = 86400000;

  /* ============================================================= storage */
  function blankDB() {
    return {
      cards: {},
      speak: {},
      quizzes: [],
      streak: { last: null, count: 0 },
      settings: { rate: 0.95 }
    };
  }

  let db = blankDB();
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (raw && typeof raw === 'object') {
      db.cards = raw.cards || {};
      db.speak = raw.speak || {};
      db.quizzes = Array.isArray(raw.quizzes) ? raw.quizzes : [];
      db.streak = raw.streak || { last: null, count: 0 };
      db.settings = Object.assign({ rate: 0.95 }, raw.settings || {});
    }
  } catch (err) {
    /* storage blocked (private mode); everything still works in memory */
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch (err) { /* ignore quota / privacy errors */ }
  }

  /* ============================================================= helpers */
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function dayKey(d) {
    const date = d || new Date();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return date.getFullYear() + '-' + m + '-' + dd;
  }

  function hashStr(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }

  function attr(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  function chapterById(id) {
    return CHAPTERS.find(function (c) { return c.id === Number(id); });
  }

  function cardOf(w) { return db.cards[w.word] || null; }

  function isDue(w) {
    const c = cardOf(w);
    return !c || (c.due || 0) <= Date.now();
  }

  function statusOf(w) {
    const c = cardOf(w);
    if (!c) return 'new';
    return (c.interval || 0) >= 21 ? 'solid' : 'learning';
  }

  function counts() {
    let due = 0, fresh = 0, learning = 0, solid = 0;
    WORDS.forEach(function (w) {
      const st = statusOf(w);
      if (st === 'new') fresh++;
      else if (st === 'solid') solid++;
      else learning++;
      if (isDue(w)) due++;
    });
    return { due: due, fresh: fresh, learning: learning, solid: solid };
  }

  function touchStreak() {
    const today = dayKey();
    if (db.streak.last === today) return;
    const yesterday = dayKey(new Date(Date.now() - DAY));
    db.streak.count = db.streak.last === yesterday ? (db.streak.count || 0) + 1 : 1;
    db.streak.last = today;
    save();
  }

  /* ================================================================= SRS */
  function nextInterval(card, rating) {
    if (rating === 'again') return 0;
    const reps = card ? (card.reps || 0) : 0;
    const interval = card ? (card.interval || 0) : 0;
    let days;
    if (reps === 0) days = 1;
    else if (reps === 1) days = 3;
    else days = Math.round(interval * (rating === 'easy' ? 2.6 : 1.9));
    if (rating === 'easy') days = Math.max(days, 2);
    return Math.min(Math.max(days, 1), 180);
  }

  function intervalLabel(w, rating) {
    if (rating === 'again') return '10 min';
    const d = nextInterval(cardOf(w), rating);
    return d === 1 ? '1 day' : d + ' days';
  }

  function grade(w, rating) {
    const c = cardOf(w) || { reps: 0, interval: 0, ease: 2.4, lapses: 0, due: 0, seen: 0 };
    c.seen = (c.seen || 0) + 1;
    c.last = Date.now();
    if (rating === 'again') {
      c.lapses = (c.lapses || 0) + 1;
      c.reps = 0;
      c.interval = 0;
      c.due = Date.now() + 10 * 60000;
    } else {
      c.interval = nextInterval(c, rating);
      c.reps = (c.reps || 0) + 1;
      c.due = Date.now() + c.interval * DAY;
    }
    db.cards[w.word] = c;
    touchStreak();
    save();
  }

  /* ============================================================= speech */
  let voices = [];
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    voices = window.speechSynthesis.getVoices() || [];
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
  }

  function say(text) {
    if (!('speechSynthesis' in window)) {
      toast('This browser has no speech support.');
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = db.settings.rate || 0.95;
    u.pitch = 1;
    const preferred = voices.find(function (v) {
      return /^en/i.test(v.lang) && /(natural|google|samantha|aria|zira|serena|daniel)/i.test(v.name);
    });
    const fallback = voices.find(function (v) { return /^en/i.test(v.lang); });
    if (preferred || fallback) u.voice = preferred || fallback;
    window.speechSynthesis.speak(u);
  }

  /* =============================================================== toast */
  let toastTimer = null;
  function toast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ================================================================ nav */
  const NAV = [
    { id: 'home', label: 'Today' },
    { id: 'learn', label: 'Learn' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'speak', label: 'Speak' },
    { id: 'words', label: 'Word list' }
  ];
  const ROUTES = NAV.map(function (n) { return n.id; });
  const viewEl = document.getElementById('view');
  const navEl = document.getElementById('nav');

  function currentRoute() {
    const h = (location.hash || '').replace('#', '');
    return ROUTES.indexOf(h) > -1 ? h : 'home';
  }

  function paintNav(active) {
    navEl.innerHTML = NAV.map(function (n) {
      return '<button type="button" data-act="tab" data-to="' + n.id + '"' +
        (n.id === active ? ' aria-current="page"' : '') + '>' + n.label + '</button>';
    }).join('');
  }

  function go(route) {
    if (location.hash === '#' + route) render();
    else location.hash = route;
  }

  function render() {
    clearTicker();
    const route = currentRoute();
    let html;
    if (route === 'learn') html = viewLearn();
    else if (route === 'quiz') html = viewQuiz();
    else if (route === 'speak') html = viewSpeak();
    else if (route === 'words') html = viewWords();
    else html = viewHome();
    viewEl.innerHTML = html;
    paintNav(route);
    afterRender(route);
  }

  /* =============================================================== home */
  function viewHome() {
    const c = counts();
    const started = c.learning + c.solid;
    const pct = Math.round((started / TOTAL) * 100);
    const quizAvg = averageScore();

    const chapters = CHAPTERS.map(function (ch) {
      let known = 0;
      ch.words.forEach(function (w) { if (statusOf(w) !== 'new') known++; });
      const p = Math.round((known / ch.words.length) * 100);
      return '' +
        '<button type="button" class="chapter" data-act="study" data-chapter="' + ch.id + '">' +
          '<span class="chapter-top"><span class="chapter-num">Chapter ' + ch.id + '</span>' +
            '<span class="chapter-pct">' + (p === 0 ? 'new' : p + '%') + '</span></span>' +
          '<h3>' + ch.title + '</h3>' +
          '<span class="chapter-words">' + known + ' of ' + ch.words.length + ' started</span>' +
          '<span class="bar"><i style="width:' + p + '%"></i></span>' +
        '</button>';
    }).join('');

    const recent = db.quizzes.slice(0, 3).map(function (q) {
      return '<li><b>' + q.correct + ' / ' + q.total + '</b> &nbsp;·&nbsp; ' + q.label +
        ' &nbsp;·&nbsp; ' + new Date(q.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + '</li>';
    }).join('');

    return '' +
      '<section class="hero">' +
        '<div>' +
          '<p class="eyebrow">' + CHAPTERS.length + ' chapters · ' + TOTAL + ' words</p>' +
          '<h1>Build a vocabulary you can actually say out loud.</h1>' +
          '<p class="lede">Review the words that are due, quiz yourself on meanings, then practise each one in your own spoken sentences. Ten minutes a day is enough.</p>' +
          '<div class="hero-actions">' +
            '<button type="button" class="btn primary" data-act="study" data-chapter="">' +
              (c.due ? 'Review ' + c.due + ' due word' + (c.due === 1 ? '' : 's') : 'Start studying') +
            '</button>' +
            '<button type="button" class="btn" data-act="tab" data-to="speak">Speaking drill</button>' +
          '</div>' +
        '</div>' +
        '<div class="stat-grid">' +
          '<div class="stat"><span class="n">' + started + '<small> / ' + TOTAL + '</small></span><span class="k">Words started</span></div>' +
          '<div class="stat"><span class="n">' + c.solid + '</span><span class="k">Solid recall</span></div>' +
          '<div class="stat"><span class="n">' + (db.streak.count || 0) + '</span><span class="k">Day streak</span></div>' +
          '<div class="stat"><span class="n">' + (quizAvg === null ? '—' : quizAvg + '<small>%</small>') + '</span><span class="k">Quiz average</span></div>' +
        '</div>' +
      '</section>' +

      '<div class="section-title"><h2>Chapters</h2><p>' + pct + '% of the book started</p></div>' +
      '<div class="chapter-grid">' + chapters + '</div>' +

      '<div class="section-title"><h2>How a session works</h2><p>Three passes, one word at a time</p></div>' +
      '<div class="how">' +
        '<div><h3>1 · Learn</h3><p>Flip each card, hear it, then grade yourself. Cards return just before you would forget them.</p></div>' +
        '<div><h3>2 · Quiz</h3><p>Match definitions, pick the right word, and fill blanks from real sentences.</p></div>' +
        '<div><h3>3 · Speak</h3><p>One prompt, sixty seconds, out loud. Rate how it felt and come back tomorrow.</p></div>' +
      '</div>' +

      (recent ? '<div class="section-title"><h2>Recent quizzes</h2><p>Last three attempts</p></div><ul class="missed">' + recent + '</ul>' : '') +

      '<div class="reset-row">' +
        '<p>' + (db.streak.last ? 'Last practised ' + db.streak.last + '.' : 'No practice recorded yet.') + ' Progress lives in this browser only.</p>' +
        '<button type="button" class="linkish" data-act="reset">Reset all progress</button>' +
      '</div>';
  }

  function averageScore() {
    if (!db.quizzes.length) return null;
    const recent = db.quizzes.slice(0, 6);
    const pct = recent.reduce(function (sum, q) {
      return sum + (q.total ? (q.correct / q.total) * 100 : 0);
    }, 0) / recent.length;
    return Math.round(pct);
  }

  /* ============================================================== learn */
  const learn = { queue: [], i: 0, revealed: false, chapter: null, graded: 0 };

  function buildQueue(chapterId, everything) {
    const pool = chapterId ? WORDS.filter(function (w) { return w.chapter === chapterId; }) : WORDS;
    const now = Date.now();

    if (everything) return shuffle(pool);

    const due = pool.filter(function (w) {
      const c = cardOf(w);
      return !c || (c.due || 0) <= now;
    });
    if (due.length) return shuffle(due);
    return [];
  }

  function startLearn(chapterId) {
    let queue = buildQueue(chapterId ? Number(chapterId) : null, false);
    if (!queue.length) queue = buildQueue(chapterId ? Number(chapterId) : null, true);
    learn.chapter = chapterId ? Number(chapterId) : null;
    learn.queue = queue;
    learn.i = 0;
    learn.revealed = false;
    learn.graded = 0;
    go('learn');
  }

  function viewLearn() {
    if (!learn.queue.length) {
      const c = counts();
      return '' +
        '<div class="study-head"><span class="pill">Learn</span></div>' +
        '<div class="empty">' +
          '<h2>' + (c.due ? 'Choose where to start' : 'Nothing is due right now') + '</h2>' +
          '<p>' + (c.due
            ? c.due + ' words are waiting for a review.'
            : 'Everything you have studied is scheduled for later. You can still run through any chapter as extra practice.') + '</p>' +
          '<div class="hero-actions">' +
            '<button type="button" class="btn primary" data-act="study" data-chapter="">' +
              (c.due ? 'Review everything due' : 'Study all 100 words') +
            '</button>' +
            '<button type="button" class="btn" data-act="tab" data-to="quiz">Take a quiz</button>' +
          '</div>' +
        '</div>' +
        chapterPicker();
    }

    if (learn.i >= learn.queue.length) {
      const title = learn.chapter ? 'Chapter ' + learn.chapter + ' · ' + chapterById(learn.chapter).title : 'All chapters';
      return '' +
        '<div class="empty">' +
          '<p class="eyebrow">Session complete</p>' +
          '<h2>' + learn.graded + ' word' + (learn.graded === 1 ? '' : 's') + ' reviewed</h2>' +
          '<p>' + title + '. Cards you found hard will come back sooner.</p>' +
          '<div class="hero-actions">' +
            '<button type="button" class="btn primary" data-act="tab" data-to="quiz">Quiz yourself</button>' +
            '<button type="button" class="btn" data-act="study" data-chapter="' + (learn.chapter || '') + '">Go again</button>' +
            '<button type="button" class="btn ghost" data-act="tab" data-to="home">Back to today</button>' +
          '</div>' +
        '</div>';
    }

    const w = learn.queue[learn.i];
    const c = cardOf(w);
    const tag = !c ? 'New word' : ((c.interval || 0) >= 21 ? 'Solid recall' : 'Review');

    return '' +
      '<div class="flash-wrap">' +
        '<div class="study-head">' +
          '<span class="pill">Chapter ' + w.chapter + ' · ' + w.chapterTitle + '</span>' +
          '<span>Card ' + (learn.i + 1) + ' of ' + learn.queue.length + ' · ' + tag + '</span>' +
        '</div>' +

        '<div class="flash">' +
          '<div><span class="pos">' + w.pos + '</span> &nbsp; <span class="say">/' + w.say + '/</span></div>' +
          '<h2 class="word">' + w.word + '</h2>' +
          '<button type="button" class="btn small hear" data-act="hear" data-word="' + w.word + '">Hear it</button>' +

          (learn.revealed
            ? '<div class="reveal">' +
                '<p class="def">' + w.def + '</p>' +
                '<p class="syn"><em>Synonyms</em>' + w.syn.join(' · ') + '</p>' +
                '<p class="ex">“' + w.ex + '”</p>' +
              '</div>'
            : '<button type="button" class="btn primary wide" data-act="reveal" style="margin-top:18px">Show meaning <kbd>space</kbd></button>') +
        '</div>' +

        (learn.revealed
          ? '<div class="grades">' +
              '<button type="button" data-act="grade" data-g="again">Again <small>' + intervalLabel(w, 'again') + '</small></button>' +
              '<button type="button" data-act="grade" data-g="good">Good <small>in ' + intervalLabel(w, 'good') + '</small></button>' +
              '<button type="button" data-act="grade" data-g="easy">Easy <small>in ' + intervalLabel(w, 'easy') + '</small></button>' +
            '</div>' +
            '<p class="hint">Keys: <kbd>1</kbd> again · <kbd>2</kbd> good · <kbd>3</kbd> easy</p>'
          : '<p class="hint">Say the word out loud before you flip it.</p>') +
      '</div>';
  }

  function chapterPicker() {
    const chips = CHAPTERS.map(function (ch) {
      return '<button type="button" data-act="study" data-chapter="' + ch.id + '">' +
        ch.id + ' · ' + ch.title + '</button>';
    }).join('');
    return '<div class="section-title"><h2>Pick a chapter</h2><p>10 words each</p></div><div class="chips">' + chips + '</div>';
  }

  function gradeCurrent(rating) {
    const w = learn.queue[learn.i];
    if (!w) return;
    grade(w, rating);
    learn.graded++;
    learn.i++;
    learn.revealed = false;
    render();
  }

  /* =============================================================== quiz */
  const TYPES = ['def2word', 'word2def', 'cloze'];
  const quiz = {
    started: false, questions: [], i: 0, answered: false,
    picks: [], scope: 'all', done: false, missed: [], label: '', recorded: false
  };

  function clozeOf(w) {
    const base = w.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('\\b' + base + '\\b', 'i');
    if (!re.test(w.ex)) return null;
    return w.ex.replace(re, '______');
  }

  function makeQuestion(w, type) {
    const others = shuffle(WORDS.filter(function (x) { return x.word !== w.word; }));

    if (type === 'cloze') {
      const sentence = clozeOf(w);
      if (!sentence) return makeQuestion(w, 'def2word');
      const options = shuffle([w].concat(others.slice(0, 3)));
      return {
        type: 'cloze', word: w, label: 'Fill the blank',
        prompt: sentence,
        options: options.map(function (o) { return o.word; }),
        answer: w.word
      };
    }
    if (type === 'word2def') {
      const options = shuffle([w].concat(others.slice(0, 3)));
      return {
        type: 'word2def', word: w, label: 'What does this word mean?',
        prompt: w.word,
        options: options.map(function (o) { return o.def; }),
        answer: w.def
      };
    }
    const options = shuffle([w].concat(others.slice(0, 3)));
    return {
      type: 'def2word', word: w, label: 'Which word means this?',
      prompt: w.def,
      options: options.map(function (o) { return o.word; }),
      answer: w.word
    };
  }

  function startQuiz(scope, onlyWords) {
    let pool;
    if (onlyWords) pool = onlyWords;
    else if (scope === 'all') pool = WORDS;
    else pool = WORDS.filter(function (w) { return w.chapter === Number(scope); });

    const picked = shuffle(pool).slice(0, Math.min(10, pool.length));
    quiz.questions = picked.map(function (w, i) { return makeQuestion(w, TYPES[i % TYPES.length]); });
    quiz.i = 0;
    quiz.answered = false;
    quiz.picks = [];
    quiz.missed = [];
    quiz.scope = scope;
    quiz.done = false;
    quiz.started = true;
    quiz.recorded = false;
    const ch = scope === 'all' ? null : chapterById(scope);
    quiz.label = onlyWords ? 'Missed words' : ch ? 'Chapter ' + ch.id + ' · ' + ch.title : 'All chapters';
    go('quiz');
  }

  function viewQuiz() {
    if (!quiz.started) {
      return '' +
        '<div class="quiz-shell">' +
          '<p class="eyebrow">Quiz</p>' +
          '<h1 style="font-size:30px;margin-bottom:8px">Ten questions, mixed formats</h1>' +
          '<p style="color:var(--muted);font-size:14.5px;margin-bottom:26px">Definitions, matching words, and sentences with the word removed. Correct answers count as a review.</p>' +
          '<div class="field">' +
            '<label for="quiz-scope">Scope</label>' +
            '<select id="quiz-scope">' +
              '<option value="all">All 10 chapters</option>' +
              CHAPTERS.map(function (ch) {
                return '<option value="' + ch.id + '">Chapter ' + ch.id + ' · ' + ch.title + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<button type="button" class="btn primary wide" data-act="quiz-start">Start quiz</button>' +
        '</div>';
    }

    if (quiz.done) {
      const correct = quiz.picks.filter(function (p) { return p.correct; }).length;
      const total = quiz.questions.length;
      const pct = Math.round((correct / total) * 100);
      const missedList = quiz.missed.map(function (w) {
        return '<li><b>' + w.word + '</b> — ' + w.def + '</li>';
      }).join('');

      return '' +
        '<div class="quiz-shell">' +
          '<div class="score-big">' + correct + ' / ' + total + '</div>' +
          '<p class="score-sub">' + quiz.label + ' · ' +
            (pct === 100 ? 'Perfect run.' : pct >= 70 ? 'Good recall — the misses are queued for review.' : 'The missed words will come back soon in Learn.') +
          '</p>' +
          (missedList ? '<ul class="missed">' + missedList + '</ul>' : '') +
          '<div class="hero-actions">' +
            (quiz.missed.length
              ? '<button type="button" class="btn primary" data-act="quiz-missed">Practise the ' + quiz.missed.length + ' missed</button>'
              : '') +
            '<button type="button" class="btn" data-act="quiz-again">New quiz</button>' +
            '<button type="button" class="btn ghost" data-act="tab" data-to="speak">Now say them out loud</button>' +
          '</div>' +
        '</div>';
    }

    const q = quiz.questions[quiz.i];
    const chosen = quiz.answered ? quiz.picks[quiz.picks.length - 1].chosen : null;
    const options = q.options.map(function (opt, idx) {
      let cls = 'opt';
      if (quiz.answered) {
        if (opt === q.answer) cls += ' right';
        else if (opt === chosen) cls += ' wrong';
      }
      return '<button type="button" class="' + cls + '" data-act="answer" data-idx="' + idx + '"' +
        (quiz.answered ? ' disabled' : '') + '>' +
        '<span class="letter">' + 'ABCD'[idx] + '</span><span>' + opt + '</span></button>';
    }).join('');

    let feedback = '';
    if (quiz.answered) {
      const wasRight = chosen === q.answer;
      feedback = '<div class="feedback" aria-live="polite">' +
        '<p class="verdict ' + (wasRight ? 'yes' : 'no') + '">' +
          (wasRight ? 'Correct.' : 'Not quite — the answer is “' + q.answer + '”.') +
        '</p>' +
        '<p class="detail"><b>' + q.word.word + '</b> — ' + q.word.def +
          '<span class="ex">“' + q.word.ex + '”</span></p>' +
        '<button type="button" class="btn primary" data-act="quiz-next">' +
          (quiz.i + 1 >= quiz.questions.length ? 'See results' : 'Next question') + '</button>' +
        '</div>';
    }

    return '' +
      '<div class="quiz-shell">' +
        '<div class="quiz-head"><span>Question <b>' + (quiz.i + 1) + '</b> of ' + quiz.questions.length + '</span>' +
          '<span>' + quiz.label + '</span></div>' +
        '<div class="bar"><i style="width:' + Math.round((quiz.i / quiz.questions.length) * 100) + '%"></i></div>' +
        '<div class="q-card">' +
          '<p class="q-label">' + q.label + '</p>' +
          '<p class="q-prompt' + (q.type === 'cloze' ? ' blank' : '') + '">' + q.prompt + '</p>' +
          '<div class="options">' + options + '</div>' +
          feedback +
        '</div>' +
      '</div>';
  }

  function answerQuiz(idx) {
    if (quiz.answered) return;
    const q = quiz.questions[quiz.i];
    const chosen = q.options[idx];
    if (typeof chosen === 'undefined') return;
    const correct = chosen === q.answer;
    quiz.answered = true;
    quiz.picks.push({ chosen: chosen, correct: correct, word: q.word });
    grade(q.word, correct ? 'good' : 'again');
    if (!correct) quiz.missed.push(q.word);
    render();
  }

  function nextQuestion() {
    if (!quiz.answered) return;
    if (quiz.i + 1 >= quiz.questions.length) {
      quiz.done = true;
      if (!quiz.recorded) {
        quiz.recorded = true;
        db.quizzes.unshift({
          ts: Date.now(),
          correct: quiz.picks.filter(function (p) { return p.correct; }).length,
          total: quiz.questions.length,
          label: quiz.label
        });
        db.quizzes = db.quizzes.slice(0, 12);
        save();
      }
    } else {
      quiz.i++;
      quiz.answered = false;
    }
    render();
  }

  /* ============================================================== speak */
  const PROMPTS = {
    adjective: [
      'Describe something you have seen that you would call {word}. Be specific.',
      'Explain {word} using a scene from your own life, not a dictionary definition.',
      'What is the opposite of {word}? Describe two scenes that show the difference.',
      'Use {word} to describe a person, a place and a situation — one sentence each, out loud.'
    ],
    noun: [
      'You have thirty seconds to explain {word} to a coworker who has never heard it. Go.',
      'Describe a real situation that involved {word}. What did you notice first?',
      'Use {word} in a sentence about your work or studies, then say why the word fits.',
      'Name something that is the opposite of {word}, then explain the difference aloud.'
    ],
    verb: [
      'Talk through a time someone chose to {word} something. What happened next?',
      'Use {word} in three sentences out loud: about work, about friends, about the news.',
      'Describe a person who tends to {word}. What do other people notice about them?',
      'Explain what it means to {word}, then say why someone might avoid doing it.'
    ]
  };

  function promptsFor(w) {
    const kind = w.pos.indexOf('v') === 0 ? 'verb' : w.pos.indexOf('n') === 0 ? 'noun' : 'adjective';
    const bank = PROMPTS[kind];
    const start = hashStr(w.word) % bank.length;
    const fill = function (s) { return s.replace('{word}', w.word); };
    return [fill(bank[start]), fill(bank[(start + 1) % bank.length])];
  }

  const speak = { queue: [], i: 0, chapter: null, left: 60, timer: null, rated: 0, total: 0 };

  function buildSpeakQueue(chapterId) {
    const pool = chapterId ? WORDS.filter(function (w) { return w.chapter === chapterId; }) : WORDS;
    const order = shuffle(pool).sort(function (a, b) {
      const sa = statusOf(a) === 'solid' ? 1 : 0;
      const sb = statusOf(b) === 'solid' ? 1 : 0;
      return sa - sb;
    });
    return order.slice(0, 6);
  }

  function startSpeak(chapterId) {
    speak.chapter = chapterId ? Number(chapterId) : null;
    speak.queue = buildSpeakQueue(speak.chapter);
    speak.i = 0;
    speak.rated = 0;
    speak.total = speak.queue.length;
    speak.left = 60;
    go('speak');
  }

  function viewSpeak() {
    const spoken = Object.keys(db.speak).length;

    if (!speak.queue.length) {
      return '' +
        '<div class="quiz-shell">' +
          '<p class="eyebrow">Speaking drill</p>' +
          '<h1 style="font-size:30px;margin-bottom:8px">Say the word, not just recognise it.</h1>' +
          '<p style="color:var(--muted);font-size:14.5px;margin-bottom:24px">Six words. For each one you get two prompts, sixty seconds to answer out loud, and the option to record yourself and listen back. Nothing leaves this browser.</p>' +
          '<div class="field">' +
            '<label for="speak-scope">Words from</label>' +
            '<select id="speak-scope">' +
              '<option value="all">All chapters</option>' +
              CHAPTERS.map(function (ch) {
                return '<option value="' + ch.id + '">Chapter ' + ch.id + ' · ' + ch.title + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<button type="button" class="btn primary wide" data-act="speak-start">Start drill</button>' +
          '<p class="hint">You have spoken ' + spoken + ' of ' + TOTAL + ' words at least once.</p>' +
        '</div>';
    }

    if (speak.i >= speak.queue.length) {
      return '' +
        '<div class="empty">' +
          '<p class="eyebrow">Drill complete</p>' +
          '<h2>' + speak.total + ' words said out loud</h2>' +
          '<p>' + (speak.rated >= Math.ceil(speak.total / 2)
            ? 'Marked confident on ' + speak.rated + ' of them. Come back tomorrow and try a different set.'
            : 'Listen back to one recording and notice which word felt least natural. That one is worth repeating.') + '</p>' +
          '<div class="hero-actions">' +
            '<button type="button" class="btn primary" data-act="speak-start">Another six</button>' +
            '<button type="button" class="btn" data-act="tab" data-to="learn">Back to flashcards</button>' +
          '</div>' +
        '</div>';
    }

    const w = speak.queue[speak.i];
    const prompts = promptsFor(w);

    return '' +
      '<div class="quiz-shell">' +
        '<div class="study-head">' +
          '<span class="pill">Chapter ' + w.chapter + ' · ' + w.chapterTitle + '</span>' +
          '<span>Word ' + (speak.i + 1) + ' of ' + speak.queue.length + '</span>' +
        '</div>' +
        '<div class="speak-card">' +
          '<div class="word-row">' +
            '<h2 class="word">' + w.word + '</h2>' +
            '<span class="say" style="color:var(--muted);font-size:13px">/' + w.say + '/ · ' + w.pos + '</span>' +
            '<button type="button" class="btn small" data-act="hear" data-word="' + w.word + '">Hear it</button>' +
          '</div>' +
          '<p class="def">' + w.def + '</p>' +
          '<p class="ex">“' + w.ex + '”</p>' +
          '<ul class="prompts">' +
            '<li>' + prompts[0] + '</li>' +
            '<li>' + prompts[1] + '</li>' +
          '</ul>' +

          '<div class="timer">' +
            '<div class="timer-head"><span>Answer out loud</span><b id="t-left">1:00</b></div>' +
            '<div class="bar"><i id="t-bar" style="width:0%"></i></div>' +
          '</div>' +

          '<div class="rec-row">' +
            '<button type="button" class="btn" data-act="timer">Start 60 seconds</button>' +
            '<button type="button" class="btn" data-act="rec" id="rec-btn">Record</button>' +
            '<span class="rec-note">Optional — stays on this device</span>' +
          '</div>' +
          '<audio id="playback" controls hidden></audio>' +

          '<div class="self-rate">' +
            '<button type="button" class="yes" data-act="speak-rate" data-good="1">Used it comfortably</button>' +
            '<button type="button" class="no" data-act="speak-rate" data-good="0">Need another pass</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function paintTimer() {
    const left = document.getElementById('t-left');
    const bar = document.getElementById('t-bar');
    if (!left || !bar) return;
    const secs = speak.left;
    left.textContent = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
    const used = Math.round(((60 - secs) / 60) * 100);
    bar.style.width = used + '%';
    bar.classList.toggle('done', secs === 0);
  }

  function startTimer() {
    stopTimer();
    speak.left = 60;
    paintTimer();
    speak.timer = setInterval(function () {
      speak.left = Math.max(0, speak.left - 1);
      paintTimer();
      if (speak.left === 0) stopTimer();
    }, 1000);
  }

  function stopTimer() {
    if (speak.timer) {
      clearInterval(speak.timer);
      speak.timer = null;
    }
  }

  /* ------------------------------------------------------- self-recording */
  let recorder = null;
  let chunks = [];
  let audioUrl = null;

  function setRecUI(active) {
    const btn = document.getElementById('rec-btn');
    if (btn) {
      btn.textContent = active ? 'Stop' : 'Record';
      btn.classList.toggle('primary', active);
    }
  }

  function cleanupAudio() {
    if (recorder && recorder.state === 'recording') {
      try { recorder.stop(); } catch (err) { /* already stopping */ }
    }
    recorder = null;
    chunks = [];
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      audioUrl = null;
    }
    setRecUI(false);
  }

  async function toggleRecording() {
    if (recorder && recorder.state === 'recording') {
      recorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      toast('Recording is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = [];
      const rec = new MediaRecorder(stream);
      rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        const blob = new Blob(chunks, { type: 'audio/webm' });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        audioUrl = URL.createObjectURL(blob);
        const box = document.getElementById('playback');
        if (box) {
          box.src = audioUrl;
          box.hidden = false;
        }
        recorder = null;
        setRecUI(false);
      };
      recorder = rec;
      rec.start();
      setRecUI(true);
    } catch (err) {
      toast('Microphone permission was blocked, so recording is off.');
    }
  }

  function rateSpeak(confident) {
    const w = speak.queue[speak.i];
    if (!w) return;
    const prev = db.speak[w.word] || { done: 0 };
    db.speak[w.word] = {
      done: (prev.done || 0) + 1,
      confident: !!confident,
      ts: Date.now()
    };
    if (confident) speak.rated++;
    touchStreak();
    save();
    stopTimer();
    cleanupAudio();
    speak.i++;
    speak.left = 60;
    render();
  }

  /* ============================================================== words */
  const wordView = { q: '', chapter: 0, open: {} };

  function viewWords() {
    const chips = '<div class="chips" id="chips">' +
      '<button type="button" data-act="filter" data-chapter="0" aria-pressed="' + (wordView.chapter === 0) + '">All chapters</button>' +
      CHAPTERS.map(function (ch) {
        return '<button type="button" data-act="filter" data-chapter="' + ch.id + '" aria-pressed="' +
          (wordView.chapter === ch.id) + '">Ch ' + ch.id + ' · ' + ch.title + '</button>';
      }).join('') +
      '</div>';

    return '' +
      '<p class="eyebrow">Word list</p>' +
      '<h1 style="font-size:30px;margin-bottom:6px">All ' + TOTAL + ' words</h1>' +
      '<p style="color:var(--muted);font-size:14px;margin-bottom:22px">Tap any word for its meaning, synonyms and example sentence.</p>' +
      '<div class="word-tools"><input type="search" id="search" placeholder="Search a word or meaning…" value="' + attr(wordView.q) + '" aria-label="Search words"></div>' +
      chips +
      '<div id="word-list">' + wordsHTML() + '</div>';
  }

  function wordsHTML() {
    const q = wordView.q.trim().toLowerCase();
    const rows = WORDS.filter(function (w) {
      if (wordView.chapter && w.chapter !== wordView.chapter) return false;
      if (!q) return true;
      return (w.word + ' ' + w.def + ' ' + w.syn.join(' ')).toLowerCase().indexOf(q) > -1;
    });

    if (!rows.length) {
      return '<p style="color:var(--muted);font-size:14px;padding:20px 0">No words match that search.</p>';
    }

    return rows.map(function (w) {
      const open = !!wordView.open[w.word];
      const st = statusOf(w);
      return '<article class="wrow">' +
        '<button type="button" class="wrow-head" data-act="toggle-word" data-word="' + w.word + '" aria-expanded="' + open + '">' +
          '<span class="dot ' + st + '" title="' + (st === 'new' ? 'Not started' : st === 'solid' ? 'Solid' : 'Learning') + '"></span>' +
          '<span class="wrow-word">' + w.word + '</span>' +
          '<span class="wrow-meta">' + w.pos + ' · Ch ' + w.chapter + '</span>' +
        '</button>' +
        (open
          ? '<div class="wrow-body">' +
              '<p class="def">' + w.def + '</p>' +
              '<p class="syn">' + w.syn.join(' · ') + ' &nbsp;·&nbsp; /' + w.say + '/</p>' +
              '<p class="ex">“' + w.ex + '”</p>' +
              '<button type="button" class="btn small" data-act="hear" data-word="' + w.word + '" style="margin-top:10px">Hear it</button>' +
            '</div>'
          : '') +
      '</button></article>';
    }).join('');
  }

  function paintWordList() {
    const box = document.getElementById('word-list');
    if (box) box.innerHTML = wordsHTML();
  }

  /* ============================================================ actions */
  function afterRender(route) {
    if (route === 'speak' && speak.queue.length && speak.i < speak.queue.length) {
      paintTimer();
    }
    if (route === 'words') {
      const input = document.getElementById('search');
      if (input && wordView.q) input.focus();
    }
  }

  function clearTicker() {
    stopTimer();
  }

  document.addEventListener('click', function (event) {
    const el = event.target.closest('[data-act]');
    if (!el) return;
    const act = el.getAttribute('data-act');

    if (act === 'tab') {
      go(el.getAttribute('data-to'));
      return;
    }

    if (act === 'study') {
      startLearn(el.getAttribute('data-chapter'));
      return;
    }

    if (act === 'reveal') {
      learn.revealed = true;
      render();
      return;
    }

    if (act === 'grade') {
      gradeCurrent(el.getAttribute('data-g'));
      return;
    }

    if (act === 'hear') {
      say(el.getAttribute('data-word'));
      return;
    }

    if (act === 'quiz-start') {
      const sel = document.getElementById('quiz-scope');
      startQuiz(sel ? sel.value : 'all');
      return;
    }

    if (act === 'answer') {
      answerQuiz(Number(el.getAttribute('data-idx')));
      return;
    }

    if (act === 'quiz-next') {
      nextQuestion();
      return;
    }

    if (act === 'quiz-again') {
      quiz.started = false;
      quiz.done = false;
      render();
      return;
    }

    if (act === 'quiz-missed') {
      startQuiz(quiz.scope, quiz.missed.slice());
      return;
    }

    if (act === 'speak-start') {
      const sel = document.getElementById('speak-scope');
      startSpeak(sel ? sel.value : 'all');
      return;
    }

    if (act === 'speak-rate') {
      rateSpeak(el.getAttribute('data-good') === '1');
      return;
    }

    if (act === 'timer') {
      if (speak.timer) {
        stopTimer();
        el.textContent = 'Start 60 seconds';
      } else {
        startTimer();
        el.textContent = 'Restart';
      }
      return;
    }

    if (act === 'rec') {
      toggleRecording();
      return;
    }

    if (act === 'filter') {
      wordView.chapter = Number(el.getAttribute('data-chapter')) || 0;
      viewEl.innerHTML = viewWords();
      paintNav('words');
      afterRender('words');
      return;
    }

    if (act === 'toggle-word') {
      const word = el.getAttribute('data-word');
      wordView.open[word] = !wordView.open[word];
      paintWordList();
      return;
    }

    if (act === 'reset') {
      const ok = window.confirm('Reset every card, quiz score and speaking record? This cannot be undone.');
      if (!ok) return;
      db = blankDB();
      save();
      learn.queue = [];
      speak.queue = [];
      quiz.started = false;
      toast('Progress reset.');
      render();
    }
  });

  document.addEventListener('input', function (event) {
    if (event.target.id === 'search') {
      wordView.q = event.target.value;
      paintWordList();
    }
  });

  document.addEventListener('keydown', function (event) {
    const tag = (event.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    const route = currentRoute();

    if (route === 'learn') {
      if (event.key === ' ' || event.key === 'Enter') {
        if (!learn.revealed && learn.queue.length && learn.i < learn.queue.length) {
          event.preventDefault();
          learn.revealed = true;
          render();
        }
      } else if (learn.revealed && ['1', '2', '3'].indexOf(event.key) > -1) {
        event.preventDefault();
        gradeCurrent({ 1: 'again', 2: 'good', 3: 'easy' }[event.key]);
      }
      return;
    }

    if (route === 'quiz' && quiz.started && !quiz.done) {
      if (['1', '2', '3', '4'].indexOf(event.key) > -1 && !quiz.answered) {
        event.preventDefault();
        answerQuiz(Number(event.key) - 1);
      } else if (event.key === 'Enter' && quiz.answered) {
        event.preventDefault();
        nextQuestion();
      }
    }
  });

  window.addEventListener('hashchange', function () {
    clearTicker();
    cleanupAudio();
    window.scrollTo(0, 0);
    render();
  });

  window.addEventListener('beforeunload', function () {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
  });

  /* =============================================================== boot */
  if (!location.hash) {
    history.replaceState(null, '', '#home');
  }
  const startChapter = new URLSearchParams(location.search).get('chapter');
  if (currentRoute() === 'learn' && startChapter) {
    startLearn(startChapter);
  } else {
    render();
  }
})();
