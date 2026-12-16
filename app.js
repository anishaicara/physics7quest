// Physics Quest — Main Interactive App Controller

(function () {
  const ALL_LESSONS = [
    window.MEASUREMENT_DATA,
    window.MOTION_TIME_DATA,
    window.ELECTRIC_CURRENT_DATA,
    window.HEAT_DATA,
    window.LIGHT_DATA
  ];

  const RANKS = [
    { minXp: 0, title: 'Spark Apprentice', emoji: '🌟' },
    { minXp: 100, title: 'Circuit Builder', emoji: '💡' },
    { minXp: 250, title: 'Volt Explorer', emoji: '⚡' },
    { minXp: 500, title: 'Magnet Master', emoji: '🧲' },
    { minXp: 900, title: 'Physics Champion', emoji: '🏆' }
  ];

  const BADGES = [
    { id: 'first-spark', emoji: '⚡', title: 'First Spark', desc: 'Earn your first 20 XP', check: s => s.xp >= 20 },
    { id: 'story-reader', emoji: '📖', title: 'Visual Learner', desc: 'Complete 3 visual story cards', check: s => s.completedStories.length >= 3 },
    { id: 'electric-scholar', emoji: '💡', title: 'Electric Scholar', desc: 'Complete all 6 Electric Current stories', check: s => window.ELECTRIC_CURRENT_DATA.stories.every(st => s.completedStories.includes(st.id)) },
    { id: 'thermal-master', emoji: '🔥', title: 'Thermal Master', desc: 'Complete all 6 Heat chapter stories', check: s => window.HEAT_DATA.stories.every(st => s.completedStories.includes(st.id)) },
    { id: 'optics-explorer', emoji: '🔦', title: 'Optics Explorer', desc: 'Complete all 6 Light chapter stories', check: s => window.LIGHT_DATA.stories.every(st => s.completedStories.includes(st.id)) },
    { id: 'streak-5', emoji: '🔥', title: '5x Hot Streak', desc: 'Answer 5 quiz questions right in a row', check: s => s.bestStreak >= 5 },
    { id: 'quiz-ace', emoji: '🎯', title: 'Quiz Ace', desc: 'Answer 20 total quiz questions correctly', check: s => s.totalCorrect >= 20 },
    { id: 'lab-scientist', emoji: '🔬', title: 'Lab Scientist', desc: 'Experiment in 2 Interactive Labs', check: s => s.completedLabs.length >= 2 }
  ];

  const STORAGE_KEY = 'physics_quest_v1';

  let state = loadState();
  let view = { page: 'home', lessonId: 'electric-current', tab: 'stories', storyIndex: 0 };
  let activeQuiz = null;
  let audioCtx = null;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        return {
          xp: saved.xp || 0,
          streak: saved.streak || 0,
          bestStreak: saved.bestStreak || 0,
          totalCorrect: saved.totalCorrect || 0,
          totalAnswered: saved.totalAnswered || 0,
          completedStories: saved.completedStories || [],
          completedLabs: saved.completedLabs || [],
          answeredQuestions: saved.answeredQuestions || {},
          muted: !!saved.muted
        };
      }
    } catch (e) {}
    return {
      xp: 0,
      streak: 0,
      bestStreak: 0,
      totalCorrect: 0,
      totalAnswered: 0,
      completedStories: [],
      completedLabs: [],
      answeredQuestions: {},
      muted: false
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    updateTopbar();
  }

  function playTone(type) {
    if (state.muted) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'correct') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.linearRampToValueAtTime(170, now + 0.2);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'fanfare') {
        osc.type = 'triangle';
        [523, 659, 784, 1046].forEach((f, i) => osc.frequency.setValueAtTime(f, now + i * 0.09));
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.52);
      }
    } catch (e) {}
  }

  function showToast(msg) {
    const toast = document.getElementById('xp-toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function launchConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#4f46e5', '#f59e0b', '#10b981', '#ef4444', '#0ea5e9', '#ec4899'];
    for (let i = 0; i < 36; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = `${Math.random() * 100}%`;
      el.style.background = colors[i % colors.length];
      el.style.animationDelay = `${Math.random() * 0.35}s`;
      container.appendChild(el);
      setTimeout(() => el.remove(), 2200);
    }
  }

  function awardXp(amount, label) {
    state.xp += amount;
    saveState();
    showToast(`+${amount} XP ⚡ ${label || ''}`);
  }

  function completeLab(labId, amount, label) {
    if (state.completedLabs.includes(labId)) return;
    state.completedLabs.push(labId);
    awardXp(amount, label);
  }

  function getRank(xp) {
    let current = RANKS[0];
    for (const r of RANKS) {
      if (xp >= r.minXp) current = r;
    }
    return current;
  }

  function updateTopbar() {
    const rank = getRank(state.xp);
    document.getElementById('rank-label').textContent = rank.title;
    document.querySelector('#stat-rank .stat-emoji').textContent = rank.emoji;
    document.getElementById('xp-count').textContent = state.xp;
    document.getElementById('streak-count').textContent = state.streak;
    document.getElementById('btn-sound').textContent = state.muted ? '🔇' : '🔊';
  }

  function getLessonProgress(lesson) {
    const totalStories = lesson.stories.length;
    const doneStories = lesson.stories.filter(s => state.completedStories.includes(s.id)).length;
    const totalQ = lesson.level1.length + (lesson.level2 ? lesson.level2.length : 0);
    const doneQ = Object.keys(state.answeredQuestions).filter(k => k.startsWith(lesson.id + ':')).length;
    const pct = Math.min(100, Math.round(((doneStories + doneQ) / Math.max(1, totalStories + totalQ)) * 100));
    return { doneStories, totalStories, doneQ, totalQ, pct };
  }

  // ---- HOME VIEW ----
  function renderHome() {
    window.PhysicsLabs.cleanup();
    activeQuiz = null;
    const app = document.getElementById('app');
    const ecProg = getLessonProgress(window.ELECTRIC_CURRENT_DATA);
    const totalAllStories = ALL_LESSONS.reduce((acc, l) => acc + l.stories.length, 0);
    const totalAllQ = ALL_LESSONS.reduce((acc, l) => acc + l.level1.length + (l.level2 ? l.level2.length : 0), 0);
    const doneAllStories = state.completedStories.length;
    const doneAllQ = Object.keys(state.answeredQuestions).length;
    const overallPct = Math.min(100, Math.round(((doneAllStories + doneAllQ) / Math.max(1, totalAllStories + totalAllQ)) * 100));
    const accuracy = state.totalAnswered ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;

    app.innerHTML = `
      <section class="hero-card">
        <div>
          <div class="hero-badge">🎓 Foundation Class VII • Complete 5-Chapter Textbook Edition</div>
          <h1>Learn Physics by Playing, Seeing & Scoring Points!</h1>
          <p>All <strong>5 Class VII Chapters</strong> — Measurement, Motion & Time, Electric Current, Heat, and Light — packed with <strong>30 visual lessons</strong>, <strong>13 live labs</strong>, and <strong>${totalAllQ} textbook MCQs</strong>!</p>
          <div class="hero-actions">
            <button class="btn btn-amber" id="hero-start-ms">📏 Ch 1: Measurement</button>
            <button class="btn btn-white" id="hero-start-mt">🚀 Ch 2: Motion</button>
            <button class="btn btn-white" id="hero-start-ec">⚡ Ch 3: Current</button>
            <button class="btn btn-white" id="hero-start-heat">🔥 Ch 4: Heat</button>
            <button class="btn btn-white" id="hero-start-light">🔦 Ch 5: Light</button>
          </div>
        </div>
        <div class="hero-progress-box">
          <h3><span>Overall Class VII Mastery</span><span>${overallPct}%</span></h3>
          <div class="progress-track"><div class="progress-fill" style="width:${overallPct}%"></div></div>
          <div class="hero-mini-stats">
            <div class="hero-mini-stat"><strong>${state.xp}</strong><span>Total XP</span></div>
            <div class="hero-mini-stat"><strong>${state.bestStreak}🔥</strong><span>Best Streak</span></div>
            <div class="hero-mini-stat"><strong>${accuracy}%</strong><span>Accuracy</span></div>
          </div>
        </div>
      </section>

      <div class="section-header">
        <h2>📚 Choose Your Physics Lesson (5 Chapters)</h2>
      </div>
      <section class="lessons-grid" id="lessons-grid"></section>

      <div class="section-header">
        <h2>🏅 Your Physics Badges</h2>
      </div>
      <section class="badges-grid" id="badges-grid"></section>
    `;

    document.getElementById('hero-start-ms').onclick = () => openLesson('measurement', 'stories');
    document.getElementById('hero-start-mt').onclick = () => openLesson('motion-time', 'stories');
    document.getElementById('hero-start-ec').onclick = () => openLesson('electric-current', 'stories');
    document.getElementById('hero-start-heat').onclick = () => openLesson('heat-temperature', 'stories');
    document.getElementById('hero-start-light').onclick = () => openLesson('light', 'stories');

    const grid = document.getElementById('lessons-grid');
    ALL_LESSONS.forEach(lesson => {
      const p = getLessonProgress(lesson);
      const card = document.createElement('article');
      card.className = `lesson-card ${lesson.featured ? 'featured' : ''}`;
      card.style.setProperty('--card-accent', lesson.accent);
      card.style.setProperty('--card-soft', lesson.soft);
      card.innerHTML = `
        <div class="lesson-card-top">
          <div class="lesson-icon">${lesson.icon}</div>
          <span class="lesson-tag">${lesson.badge}</span>
        </div>
        <h3>${lesson.title}</h3>
        <p>${lesson.description}</p>
        <div class="lesson-meta">
          <span>📖 ${p.doneStories}/${p.totalStories} Stories</span>
          <span>📝 ${p.doneQ}/${p.totalQ} MCQs</span>
        </div>
        <div class="lesson-bar-track"><div class="lesson-bar-fill" style="width:${p.pct}%"></div></div>
      `;
      card.onclick = () => openLesson(lesson.id, 'stories');
      grid.appendChild(card);
    });

    const bGrid = document.getElementById('badges-grid');
    BADGES.forEach(b => {
      const unlocked = b.check(state);
      const el = document.createElement('div');
      el.className = `badge-card ${unlocked ? 'unlocked' : 'locked'}`;
      el.innerHTML = `
        <div class="badge-emoji">${b.emoji}</div>
        <h4>${b.title}</h4>
        <p>${b.desc}</p>
      `;
      bGrid.appendChild(el);
    });
  }

  // ---- LESSON VIEW ----
  function openLesson(lessonId, tab) {
    window.PhysicsLabs.cleanup();
    activeQuiz = null;
    view = { page: 'lesson', lessonId, tab: tab || 'stories', storyIndex: 0 };
    renderLesson();
  }

  function renderLesson() {
    const lesson = ALL_LESSONS.find(l => l.id === view.lessonId) || ALL_LESSONS[0];
    const app = document.getElementById('app');

    app.innerHTML = `
      <div class="lesson-header-bar">
        <div class="lesson-header-left">
          <button class="btn btn-ghost" id="btn-back-home">← All Lessons</button>
          <div>
            <h2 style="font-size:1.45rem;display:flex;align-items:center;gap:8px;">
              <span>${lesson.icon}</span> ${lesson.title}
            </h2>
            <div style="font-size:0.86rem;color:var(--text-muted);font-weight:600;">${lesson.subtitle}</div>
          </div>
        </div>
        <div class="tab-switcher">
          <button class="tab-btn ${view.tab === 'stories' ? 'active' : ''}" data-tab="stories">🖼️ Picture Lessons</button>
          <button class="tab-btn ${view.tab === 'labs' ? 'active' : ''}" data-tab="labs">🔬 Science Labs</button>
          <button class="tab-btn ${view.tab === 'quiz' ? 'active' : ''}" data-tab="quiz">🎯 Quiz Arena</button>
        </div>
      </div>
      <div id="lesson-body"></div>
    `;

    document.getElementById('btn-back-home').onclick = () => {
      view.page = 'home';
      renderHome();
    };

    app.querySelectorAll('[data-tab]').forEach(btn => {
      btn.onclick = () => {
        window.PhysicsLabs.cleanup();
        activeQuiz = null;
        view.tab = btn.dataset.tab;
        renderLesson();
      };
    });

    const body = document.getElementById('lesson-body');
    if (view.tab === 'stories') renderStoriesTab(lesson, body);
    else if (view.tab === 'labs') renderLabsTab(lesson, body);
    else renderQuizTab(lesson, body);
  }

  // ---- TAB 1: PICTURE LESSONS ----
  function renderStoriesTab(lesson, container) {
    const idx = Math.min(view.storyIndex, lesson.stories.length - 1);
    const story = lesson.stories[idx];
    const isDone = state.completedStories.includes(story.id);

    container.innerHTML = `
      <div class="story-nav" id="story-nav"></div>
      <article class="story-card">
        <div class="story-grid">
          <div class="story-visual-box">
            ${story.image ? `<img src="${story.image}" alt="${story.title}" />` : story.customSvg}
            <div class="visual-caption">${story.caption}</div>
          </div>
          <div class="story-content">
            <div class="concept-badge">${story.badge}</div>
            <h2>${story.title}</h2>
            <p class="story-lead">${story.lead}</p>
            <ul class="key-points">
              ${story.points.map(pt => `<li>${pt}</li>`).join('')}
            </ul>
            <div class="fun-fact-box">
              <strong>💡 Did You Know?</strong>
              ${story.funFact}
            </div>
          </div>
        </div>

        <div class="quick-check-box" id="quick-check-box">
          <h4>⚡ Mini Challenge (+15 XP)</h4>
          <p style="font-weight:700;font-size:0.96rem;">${story.quickCheck.question}</p>
          <div class="quick-options" id="quick-options"></div>
          <div id="quick-feedback" style="margin-top:12px;font-weight:700;font-size:0.9rem;"></div>
        </div>

        <div class="story-footer">
          <button class="btn btn-ghost" id="btn-prev-story" ${idx === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>← Previous Topic</button>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${idx < lesson.stories.length - 1
              ? `<button class="btn btn-primary" id="btn-next-story">Next Topic →</button>`
              : `<button class="btn btn-amber" id="btn-go-labs">🔬 Try Interactive Labs →</button>`
            }
          </div>
        </div>
      </article>
    `;

    const nav = document.getElementById('story-nav');
    lesson.stories.forEach((st, i) => {
      const done = state.completedStories.includes(st.id);
      const pill = document.createElement('button');
      pill.className = `story-pill ${i === idx ? 'active' : ''} ${done ? 'done' : ''}`;
      pill.textContent = `${done ? '✅ ' : ''}${st.title}`;
      pill.onclick = () => {
        view.storyIndex = i;
        renderStoriesTab(lesson, container);
      };
      nav.appendChild(pill);
    });

    const optsBox = document.getElementById('quick-options');
    const fb = document.getElementById('quick-feedback');
    let answered = false;

    story.quickCheck.options.forEach((optText, i) => {
      const btn = document.createElement('button');
      btn.className = 'quick-opt-btn';
      btn.textContent = optText;
      btn.onclick = () => {
        if (answered) return;
        answered = true;
        const right = i === story.quickCheck.correct;
        btn.classList.add(right ? 'correct' : 'wrong');
        if (!right) {
          optsBox.children[story.quickCheck.correct].classList.add('correct');
          playTone('wrong');
          fb.style.color = '#991b1b';
          fb.textContent = `Not quite! ${story.quickCheck.explanation}`;
        } else {
          playTone('correct');
          fb.style.color = '#065f46';
          fb.textContent = `🎉 ${story.quickCheck.explanation}`;
          if (!isDone) {
            state.completedStories.push(story.id);
            awardXp(15, 'Topic Mastered!');
            nav.children[idx].classList.add('done');
            nav.children[idx].textContent = `✅ ${story.title}`;
          }
        }
      };
      optsBox.appendChild(btn);
    });

    if (idx > 0) {
      document.getElementById('btn-prev-story').onclick = () => {
        view.storyIndex = idx - 1;
        renderStoriesTab(lesson, container);
      };
    }
    const nextBtn = document.getElementById('btn-next-story');
    if (nextBtn) {
      nextBtn.onclick = () => {
        view.storyIndex = idx + 1;
        renderStoriesTab(lesson, container);
      };
    }
    const labsBtn = document.getElementById('btn-go-labs');
    if (labsBtn) {
      labsBtn.onclick = () => {
        view.tab = 'labs';
        renderLesson();
      };
    }
  }

  // ---- TAB 2: INTERACTIVE LABS ----
  function renderLabsTab(lesson, container) {
    if (lesson.id === 'electric-current') {
      window.PhysicsLabs.renderElectricCurrentLabs(container, () => state.muted, completeLab);
    } else if (lesson.id === 'heat-temperature') {
      window.PhysicsLabs.renderHeatLabs(container, completeLab);
    } else if (lesson.id === 'light') {
      window.PhysicsLabs.renderLightLabs(container, completeLab);
    } else {
      window.PhysicsLabs.renderOtherLessonLab(lesson.id, container, completeLab);
    }
  }

  // ---- TAB 3: QUIZ ARENA ----
  function renderQuizTab(lesson, container) {
    if (activeQuiz) {
      renderActiveQuiz(container);
      return;
    }

    const hasLevel2 = lesson.level2 && lesson.level2.length > 0;
    container.innerHTML = `
      <div class="section-header">
        <h2>🎯 Choose Your Quiz Challenge</h2>
      </div>
      <div class="quiz-mode-grid">
        <div class="quiz-mode-card" id="mode-lightning">
          <div class="mode-icon">⚡</div>
          <h3>Lightning 10 Quiz</h3>
          <p>A fun, shuffled 10-question mix from this chapter. Great for quick daily practice!</p>
          <span class="quiz-xp-badge">+20 XP per right answer + Streak Bonus</span>
        </div>

        <div class="quiz-mode-card" id="mode-level1">
          <div class="mode-icon">📘</div>
          <h3>Level I: Foundation (${lesson.level1.length} Qs)</h3>
          <p>Practice every single Level I textbook MCQ in order with clear visual diagrams and explanations.</p>
          <span class="quiz-xp-badge">+20 XP per right answer</span>
        </div>

        ${hasLevel2 ? `
          <div class="quiz-mode-card" id="mode-level2">
            <div class="mode-icon">🚀</div>
            <h3>Level II: Challenge (${lesson.level2.length} Qs)</h3>
            <p>${lesson.id === 'electric-current'
              ? 'Numericals (I = Q/t), NSO/NSTSE circuit puzzles, Assertion-Reason, and the Electric Bell Case Study!'
              : lesson.id === 'light'
              ? 'Reflection numericals, inclined mirror puzzles, Assertion-Reason, and the Solar Cooker Case Study!'
              : 'Numericals, unit conversions, real-world physics reasoning, and Assertion-Reason challenges!'}</p>
            <span class="quiz-xp-badge">+30 XP per right answer</span>
          </div>
        ` : ''}

        ${lesson.id === 'measurement' ? `
          <div class="quiz-mode-card" id="mode-special">
            <div class="mode-icon">📏</div>
            <h3>Assertion-Reason & Units Case Study</h3>
            <p>Focused 9-question boss round featuring Q31–Q39 from Pages 24–25 of your textbook!</p>
            <span class="quiz-xp-badge">+40 XP per right answer</span>
          </div>
        ` : ''}

        ${lesson.id === 'motion-time' ? `
          <div class="quiz-mode-card" id="mode-special">
            <div class="mode-icon">🏁</div>
            <h3>Case Studies & Acceleration Boss Round</h3>
            <p>Focused 8-question boss round featuring Two Cyclists, Car & Bus Case Studies & Acceleration Numericals!</p>
            <span class="quiz-xp-badge">+40 XP per right answer</span>
          </div>
        ` : ''}

        ${lesson.id === 'electric-current' ? `
          <div class="quiz-mode-card" id="mode-special">
            <div class="mode-icon">🔔</div>
            <h3>Assertion-Reason & Bell Case Study</h3>
            <p>Focused 6-question boss round featuring Q32–Q37 from Page 79 of your textbook!</p>
            <span class="quiz-xp-badge">+40 XP per right answer</span>
          </div>
        ` : ''}

        ${lesson.id === 'heat-temperature' ? `
          <div class="quiz-mode-card" id="mode-special">
            <div class="mode-icon">🌡️</div>
            <h3>Assertion-Reason & Thermometer Case Study</h3>
            <p>Focused 11-question boss round featuring all Assertion-Reason & the 3-Beaker Case Study from Pages 102–108!</p>
            <span class="quiz-xp-badge">+40 XP per right answer</span>
          </div>
        ` : ''}

        ${lesson.id === 'light' ? `
          <div class="quiz-mode-card" id="mode-special">
            <div class="mode-icon">☀️</div>
            <h3>Assertion-Reason & Solar Cooker Case Study</h3>
            <p>Focused 6-question boss round featuring Q33–Q35 & Q42–Q44 from Pages 133–134 of your textbook!</p>
            <span class="quiz-xp-badge">+40 XP per right answer</span>
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('mode-lightning').onclick = () => startQuizMode(lesson, 'lightning');
    document.getElementById('mode-level1').onclick = () => startQuizMode(lesson, 'level1');
    if (hasLevel2) {
      document.getElementById('mode-level2').onclick = () => startQuizMode(lesson, 'level2');
    }
    const specialCard = document.getElementById('mode-special');
    if (specialCard) {
      specialCard.onclick = () => startQuizMode(lesson, 'special');
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuizMode(lesson, mode) {
    let questions = [];
    let xpPerQ = 20;
    let title = '';

    if (mode === 'lightning') {
      const pool = [
        ...lesson.level1.map(q => ({ ...q, _key: `${lesson.id}:L1:${q.num}` })),
        ...(lesson.level2 || []).map(q => ({ ...q, _key: `${lesson.id}:L2:${q.num}` }))
      ];
      questions = shuffle(pool).slice(0, Math.min(10, pool.length));
      title = '⚡ Lightning Quiz';
      xpPerQ = 20;
    } else if (mode === 'level1') {
      questions = lesson.level1.map(q => ({ ...q, _key: `${lesson.id}:L1:${q.num}` }));
      title = '📘 Level I: Foundation';
      xpPerQ = 20;
    } else if (mode === 'level2') {
      questions = lesson.level2.map(q => ({ ...q, _key: `${lesson.id}:L2:${q.num}` }));
      title = '🚀 Level II: Challenge';
      xpPerQ = 30;
    } else if (mode === 'special') {
      if (lesson.id === 'light') {
        const specialNums = [33, 34, 35, 42, 43, 44];
        questions = lesson.level2
          .filter(q => specialNums.includes(q.num))
          .map(q => ({ ...q, _key: `${lesson.id}:L2:${q.num}` }));
        title = '☀️ Assertion-Reason & Solar Cooker Case Study';
      } else if (lesson.id === 'heat-temperature') {
        const specialNums = [6, 7, 8, 9, 15, 23, 24, 28, 29, 30, 31];
        questions = lesson.level2
          .filter(q => specialNums.includes(q.num))
          .map(q => ({ ...q, _key: `${lesson.id}:L2:${q.num}` }));
        title = '🌡️ Assertion-Reason & Thermometer Case Study';
      } else if (lesson.id === 'measurement') {
        questions = lesson.level2
          .filter(q => q.num >= 31)
          .map(q => ({ ...q, _key: `${lesson.id}:L2:${q.num}` }));
        title = '📏 Assertion-Reason & Systems of Units Case Study';
      } else if (lesson.id === 'motion-time') {
        questions = lesson.level2
          .filter(q => q.num >= 35)
          .map(q => ({ ...q, _key: `${lesson.id}:L2:${q.num}` }));
        title = '🏁 Cyclists, Car & Bus Case Studies Boss Round';
      } else {
        questions = lesson.level2.slice(31).map(q => ({ ...q, _key: `${lesson.id}:L2:${q.num}` }));
        title = '🔔 Assertion-Reason & Electric Bell Case Study';
      }
      xpPerQ = 40;
    }

    activeQuiz = {
      lesson,
      title,
      xpPerQ,
      questions,
      index: 0,
      correctCount: 0,
      earnedXp: 0,
      missedQuestions: [],
      answered: false
    };

    const body = document.getElementById('lesson-body');
    if (body) renderActiveQuiz(body);
  }

  function renderActiveQuiz(container) {
    const qState = activeQuiz;
    if (qState.index >= qState.questions.length) {
      renderQuizSummary(container);
      return;
    }

    const item = qState.questions[qState.index];
    const pct = Math.round(((qState.index) / qState.questions.length) * 100);
    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-top">
          <span style="font-weight:800;color:var(--primary);">${qState.title}</span>
          <span style="font-weight:700;color:var(--text-muted);">Question ${qState.index + 1} of ${qState.questions.length} • Score: ${qState.correctCount}</span>
        </div>
        <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>

        <div class="quiz-topic-tag">📌 ${item.topic} (Q${item.num})</div>

        ${item.caseStudy ? `<div class="case-study-box"><strong>📖 Case Study Passage:</strong><br/>${item.caseStudy}</div>` : ''}
        ${item.diagramSvg ? `<div class="quiz-diagram-box">${item.diagramSvg}</div>` : ''}

        <div class="quiz-question-text">${item.q}</div>

        <div class="quiz-options" id="quiz-opts"></div>
        <div id="quiz-exp"></div>

        <div class="quiz-actions">
          <button class="btn btn-ghost" id="btn-quit-quiz">← Exit Quiz</button>
          <button class="btn btn-primary" id="btn-next-q" style="display:none;">
            ${qState.index + 1 === qState.questions.length ? 'Finish & See Score 🏆' : 'Next Question →'}
          </button>
        </div>
      </div>
    `;

    const optsEl = document.getElementById('quiz-opts');
    const expEl = document.getElementById('quiz-exp');
    const nextBtn = document.getElementById('btn-next-q');

    item.options.forEach((optText, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${optText}</span>`;
      btn.onclick = () => {
        if (qState.answered) return;
        qState.answered = true;
        state.totalAnswered += 1;

        const isCorrect = i === item.answer;
        Array.from(optsEl.children).forEach(b => (b.disabled = true));

        if (isCorrect) {
          btn.classList.add('correct');
          qState.correctCount += 1;
          state.totalCorrect += 1;
          state.streak += 1;
          if (state.streak > state.bestStreak) state.bestStreak = state.streak;
          state.answeredQuestions[item._key] = true;

          const streakBonus = state.streak >= 3 ? 5 : 0;
          const totalGain = qState.xpPerQ + streakBonus;
          qState.earnedXp += totalGain;
          awardXp(totalGain, streakBonus ? `🔥 ${state.streak}x Streak Bonus!` : 'Correct!');
          playTone('correct');

          expEl.innerHTML = `<div class="quiz-explanation correct"><strong>✅ Brilliant! (+${totalGain} XP)</strong><br/>${item.explanation}</div>`;
        } else {
          btn.classList.add('wrong');
          optsEl.children[item.answer].classList.add('correct');
          qState.missedQuestions.push(item);
          state.streak = 0;
          saveState();
          playTone('wrong');

          expEl.innerHTML = `<div class="quiz-explanation wrong"><strong>❌ Good try! Correct Answer: ${letters[item.answer]}</strong><br/>${item.explanation}</div>`;
        }

        nextBtn.style.display = 'inline-flex';
      };
      optsEl.appendChild(btn);
    });

    document.getElementById('btn-quit-quiz').onclick = () => {
      activeQuiz = null;
      renderQuizTab(qState.lesson, container);
    };

    nextBtn.onclick = () => {
      qState.index += 1;
      qState.answered = false;
      renderActiveQuiz(container);
    };
  }

  function renderQuizSummary(container) {
    const qState = activeQuiz;
    const total = qState.questions.length;
    const pct = Math.round((qState.correctCount / total) * 100);
    playTone('fanfare');
    if (pct >= 60) launchConfetti();

    const trophy = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : '🌟';
    const headline =
      pct >= 90 ? 'Outstanding Physics Champion!' : pct >= 70 ? 'Awesome Job! Keep Going!' : 'Great Practice! Try Again to Beat Your Score!';

    container.innerHTML = `
      <div class="summary-card">
        <div class="summary-trophy">${trophy}</div>
        <h2>${headline}</h2>
        <p style="color:var(--text-muted);margin-top:6px;">You completed <strong>${qState.title}</strong></p>
        <div class="summary-stats">
          <div class="summary-stat"><strong>${qState.correctCount}/${total}</strong><span>Correct</span></div>
          <div class="summary-stat"><strong>${pct}%</strong><span>Accuracy</span></div>
          <div class="summary-stat"><strong>+${qState.earnedXp}</strong><span>XP Earned</span></div>
        </div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          ${qState.missedQuestions.length > 0
            ? `<button class="btn btn-emerald" id="btn-review-missed">🔁 Review Mistakes (${qState.missedQuestions.length})</button>`
            : ''}
          <button class="btn btn-primary" id="btn-retry-quiz">🔄 Play Again</button>
          <button class="btn btn-ghost" id="btn-quiz-menu">📋 Choose Another Mode</button>
          <button class="btn btn-amber" id="btn-sum-home">🏠 Home Dashboard</button>
        </div>
      </div>
    `;

    const reviewBtn = document.getElementById('btn-review-missed');
    if (reviewBtn) {
      reviewBtn.onclick = () => {
        activeQuiz = {
          lesson: qState.lesson,
          title: '🔁 Mistake Review Round',
          xpPerQ: qState.xpPerQ,
          questions: qState.missedQuestions.slice(),
          index: 0,
          correctCount: 0,
          earnedXp: 0,
          missedQuestions: [],
          answered: false
        };
        renderActiveQuiz(container);
      };
    }
    document.getElementById('btn-retry-quiz').onclick = () => {
      activeQuiz.index = 0;
      activeQuiz.correctCount = 0;
      activeQuiz.earnedXp = 0;
      activeQuiz.missedQuestions = [];
      activeQuiz.answered = false;
      renderActiveQuiz(container);
    };
    document.getElementById('btn-quiz-menu').onclick = () => {
      activeQuiz = null;
      renderQuizTab(qState.lesson, container);
    };
    document.getElementById('btn-sum-home').onclick = () => {
      activeQuiz = null;
      view.page = 'home';
      renderHome();
    };
  }

  // ---- INIT ----
  document.getElementById('btn-home').onclick = () => {
    view.page = 'home';
    renderHome();
  };

  document.getElementById('btn-sound').onclick = () => {
    state.muted = !state.muted;
    saveState();
  };

  // Formula Modal
  const formulaModal = document.getElementById('formula-modal');
  const toggleFormulaModal = (open) => {
    formulaModal.classList.toggle('open', open);
    formulaModal.setAttribute('aria-hidden', String(!open));
  };
  document.getElementById('btn-formulas').onclick = () => toggleFormulaModal(true);
  document.getElementById('btn-close-formulas').onclick = () => toggleFormulaModal(false);
  formulaModal.onclick = (e) => {
    if (e.target === formulaModal) toggleFormulaModal(false);
  };

  // Reset Progress
  document.getElementById('btn-reset-progress').onclick = () => {
    if (!confirm('Reset all XP, badges, and lesson progress?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    saveState();
    view = { page: 'home', lessonId: 'electric-current', tab: 'stories', storyIndex: 0 };
    renderHome();
    showToast('Progress reset! Ready for a fresh start 🌟');
  };

  // Keyboard shortcuts for Quiz & Modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && formulaModal.classList.contains('open')) {
      toggleFormulaModal(false);
      return;
    }
    if (!activeQuiz || view.tab !== 'quiz') return;
    const key = e.key.toLowerCase();
    const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
    if (!activeQuiz.answered && key in map) {
      const opts = document.querySelectorAll('#quiz-opts .quiz-opt');
      if (opts[map[key]]) opts[map[key]].click();
    } else if (activeQuiz.answered && e.key === 'Enter') {
      const nextBtn = document.getElementById('btn-next-q');
      if (nextBtn && nextBtn.style.display !== 'none') nextBtn.click();
    }
  });

  updateTopbar();
  renderHome();
})();
