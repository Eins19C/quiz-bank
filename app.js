/* 随堂测题库 — 四门课程刷题与主观题查阅（无依赖，可直接双击 index.html 运行） */
(() => {
  'use strict';

  const OLD_META = window.QUIZ_META;
  const OLD_QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];
  const NEW_COURSES = Array.isArray(window.QUIZ_COURSES) ? window.QUIZ_COURSES : [];

  const TYPE_LABELS = { single: '单选题', multiple: '多选题', judge: '判断题' };
  const TYPE_SHORT = { single: '单选', multiple: '多选', judge: '判断' };
  const TYPE_ORDER = ['single', 'multiple', 'judge'];
  const SUBJECTIVE_LABELS = { term: '名词解释', short: '简答题' };
  const SUBJECTIVE_ORDER = ['term', 'short'];
  const MISTAKE_STORAGE_KEY = 'quiz_mistake_book_v1';
  const MISTAKE_MASTERY_STREAK = 2;

  const COURSE_STYLE = {
    suijiangce: { accent: 'teal', icon: '随' },
    mis: { accent: 'blue', icon: '管' },
    dm: { accent: 'amber', icon: '挖' },
    sustainability: { accent: 'purple', icon: '责' },
  };

  const $ = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function clear(node) {
    node.replaceChildren();
  }

  function normalizeQuery(text) {
    return String(text === undefined || text === null ? '' : text).trim().toLowerCase();
  }

  /* ---------- 构建课程数据（随堂测旧数据 + 三门新课程） ---------- */

  function buildCourseBank() {
    const courses = [];
    const loadErrors = [];

    if (OLD_META && OLD_QUESTIONS.length) {
      const oldTypeCounts = OLD_META.typeCounts || {};
      courses.push({
        id: 'suijiangce',
        name: '随堂测',
        subtitle: OLD_META.subtitle || '第二讲 — 第九讲 · 学习通测试卷',
        sourceLabel: '随堂测题目与答案汇总',
        description: `覆盖第二讲至第九讲随堂测与学习通测试卷，共 ${OLD_QUESTIONS.length} 道客观题，适合随机刷题与错题重练。`,
        sourceFile: OLD_META.sourceFile || '随堂测题目与答案汇总.docx',
        accent: COURSE_STYLE.suijiangce.accent,
        icon: COURSE_STYLE.suijiangce.icon,
        objective: {
          total: OLD_QUESTIONS.length,
          typeOrder: (OLD_META.typeOrder || TYPE_ORDER).filter((type) => oldTypeCounts[type]),
          typeLabels: TYPE_LABELS,
          typeCounts: oldTypeCounts,
          sections: OLD_META.sections || [],
          questions: OLD_QUESTIONS,
        },
        subjective: null,
      });
    } else {
      loadErrors.push('随堂测题库（questions.js）');
    }

    NEW_COURSES.forEach((raw) => {
      if (!raw || !raw.objective || !Array.isArray(raw.objective.questions) || !raw.objective.questions.length) return;
      const style = COURSE_STYLE[raw.id] || { accent: 'teal', icon: '课' };
      const typeCounts = raw.objective.typeCounts || {};
      courses.push({
        ...raw,
        accent: style.accent,
        icon: style.icon,
        objective: {
          ...raw.objective,
          typeOrder: (raw.objective.typeOrder || TYPE_ORDER).filter((type) => typeCounts[type]),
          typeLabels: TYPE_LABELS,
        },
      });
    });

    if (NEW_COURSES.length < 3) {
      loadErrors.push('新课程题库（courses.js）');
    }

    return { courses, loadErrors };
  }

  const { courses: COURSES, loadErrors: LOAD_ERRORS } = buildCourseBank();

  /* ---------- 状态与 DOM ---------- */

  const state = {
    screen: 'portal',
    courseId: null,
    courseTab: 'objective',
    selectedScopeByCourse: {},
    selectedCountByCourse: {},
    subjectiveFilters: {},
    subjectiveCache: {},
    mistakeBook: {},
    mistakeStorageOk: true,
    questionIndexByCourse: {},
    session: null,
    lastOrder: [],
  };

  const dom = {
    portal: $('screenPortal'),
    course: $('screenCourse'),
    quiz: $('screenQuiz'),
    result: $('screenResult'),
    quitBtn: $('quitBtn'),

    portalStats: $('portalStats'),
    portalNotice: $('portalNotice'),
    courseGrid: $('courseGrid'),

    backToPortalBtn: $('backToPortalBtn'),
    courseKicker: $('courseKicker'),
    courseTitle: $('courseTitle'),
    courseSubtitle: $('courseSubtitle'),
    courseDesc: $('courseDesc'),
    courseSummaryChips: $('courseSummaryChips'),
    courseTabs: $('courseTabs'),
    practicePanel: $('practicePanel'),
    mistakePanel: $('mistakePanel'),
    subjectivePanel: $('subjectivePanel'),
    typeSummary: $('typeSummary'),
    scopeGrid: $('scopeGrid'),
    questionCount: $('questionCount'),
    questionCountAll: $('questionCountAll'),
    questionCountHint: $('questionCountHint'),
    startSummary: $('startSummary'),
    startBtn: $('startBtn'),

    subjectiveCount: $('subjectiveCount'),
    subjectiveChapterFilters: $('subjectiveChapterFilters'),
    subjectiveTypeRow: $('subjectiveTypeRow'),
    subjectiveTypeFilters: $('subjectiveTypeFilters'),
    subjectiveSearch: $('subjectiveSearch'),
    subjectiveClearBtn: $('subjectiveClearBtn'),
    subjectiveList: $('subjectiveList'),
    subjectiveEmpty: $('subjectiveEmpty'),
    subjectiveEmptyClearBtn: $('subjectiveEmptyClearBtn'),

    mistakeCount: $('mistakeCount'),
    mistakeClearBtn: $('mistakeClearBtn'),
    mistakeToolbar: $('mistakeToolbar'),
    mistakeStorageNote: $('mistakeStorageNote'),
    startMistakeBtn: $('startMistakeBtn'),
    startMistakeLabel: $('startMistakeLabel'),
    mistakeList: $('mistakeList'),
    mistakeEmpty: $('mistakeEmpty'),
    goObjectiveFromMistakesBtn: $('goObjectiveFromMistakesBtn'),

    qNow: $('qNow'),
    qTotal: $('qTotal'),
    scoreCorrect: $('scoreCorrect'),
    scoreWrong: $('scoreWrong'),
    progressTrack: $('progressTrack'),
    progressFill: $('progressFill'),
    questionCard: $('questionCard'),
    qCourse: $('qCourse'),
    qSection: $('qSection'),
    qType: $('qType'),
    qTopic: $('qTopic'),
    questionStem: $('questionStem'),
    questionFigures: $('questionFigures'),
    questionHint: $('questionHint'),
    options: $('options'),
    multiBar: $('multiBar'),
    multiStatus: $('multiStatus'),
    confirmBtn: $('confirmBtn'),
    feedbackSlot: $('feedbackSlot'),
    keyHint: $('keyHint'),
    nextBtn: $('nextBtn'),

    scoreRing: $('scoreRing'),
    resultPct: $('resultPct'),
    resultTitle: $('resultTitle'),
    resultMessage: $('resultMessage'),
    resultScope: $('resultScope'),
    resultCorrect: $('resultCorrect'),
    resultWrong: $('resultWrong'),
    resultTotal: $('resultTotal'),
    resultMistakes: $('resultMistakes'),
    resultMistakesText: $('resultMistakesText'),
    resultMistakeBtn: $('resultMistakeBtn'),
    retryBtn: $('retryBtn'),
    retryLabel: $('retryLabel'),
    wrongOnlyBtn: $('wrongOnlyBtn'),
    wrongOnlyLabel: $('wrongOnlyLabel'),
    backToCourseBtn: $('backToCourseBtn'),
    wrongSection: $('wrongSection'),
  };

  function currentCourse() {
    return COURSES.find((course) => course.id === state.courseId) || null;
  }

  function courseTypeOrder(course) {
    return (course.objective.typeOrder || TYPE_ORDER).filter((type) => (course.objective.typeCounts[type] || 0) > 0);
  }

  function courseUnitLabel(course) {
    if (course.unitLabel) return course.unitLabel;
    return course.id === 'suijiangce' ? '个练习单元' : '个章节';
  }

  function courseUnitCount(course) {
    if (Number.isFinite(course.unitCount)) return course.unitCount;
    return (course.objective.sections || []).length;
  }

  /* ---------- 随机与洗牌 ---------- */

  function randomInt(max) {
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      const limit = Math.floor(0x100000000 / max) * max;
      const buffer = new Uint32Array(1);
      let value;
      do {
        window.crypto.getRandomValues(buffer);
        value = buffer[0];
      } while (value >= limit);
      return value % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffleList(pool, avoidOrder) {
    const list = pool.slice();
    if (list.length < 2) return list;

    const orderKey = (items) => items.map((item) => item.id).join('|');
    const avoidKey = Array.isArray(avoidOrder) ? avoidOrder.join('|') : '';
    let attempts = 0;

    do {
      for (let i = list.length - 1; i > 0; i -= 1) {
        const j = randomInt(i + 1);
        [list[i], list[j]] = [list[j], list[i]];
      }
      attempts += 1;
    } while (orderKey(list) === avoidKey && attempts < 12);

    // 对极小的题组，若 12 次后仍与原顺序相同，直接交换前两题兜底。
    if (orderKey(list) === avoidKey) {
      [list[0], list[1]] = [list[1], list[0]];
    }
    return list;
  }

  /* ---------- 易错题存储与轮次结算 ---------- */

  function hashText(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
  }

  function buildQuestionIndex(course) {
    if (state.questionIndexByCourse[course.id]) return state.questionIndexByCourse[course.id];
    const index = new Map();
    course.objective.questions.forEach((question, sourceIndex) => {
      const fingerprint = hashText([
        course.id,
        question.section || '',
        question.stem || '',
        (question.options || []).map((option) => `${option.key}:${option.text}`).join('|'),
        (question.answer || []).join(','),
      ].join('\u241e'));
      index.set(question.id, { question, sourceIndex, fp: fingerprint });
    });
    state.questionIndexByCourse[course.id] = index;
    return index;
  }

  function parseStoredMistakeBook(raw) {
    if (!raw) return {};
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return {};
      if (!parsed.courses || typeof parsed.courses !== 'object' || Array.isArray(parsed.courses)) return {};
      const book = {};
      Object.keys(parsed.courses).forEach((courseId) => {
        const source = parsed.courses[courseId];
        if (!source || typeof source !== 'object' || Array.isArray(source)) return;
        const entries = {};
        Object.keys(source).forEach((questionId) => {
          const entry = source[questionId];
          if (!entry || typeof entry !== 'object') return;
          const wrongCount = Number(entry.wrongCount);
          const streak = Number(entry.streak);
          if (!Number.isFinite(wrongCount) || wrongCount < 1) return;
          if (!Number.isFinite(streak) || streak < 0 || streak >= MISTAKE_MASTERY_STREAK) return;
          entries[questionId] = {
            fp: typeof entry.fp === 'string' ? entry.fp : '',
            wrongCount: Math.floor(wrongCount),
            streak: Math.floor(streak),
            lastWrongAt: Number.isFinite(Number(entry.lastWrongAt)) ? Number(entry.lastWrongAt) : 0,
            updatedAt: Number.isFinite(Number(entry.updatedAt)) ? Number(entry.updatedAt) : 0,
          };
        });
        if (Object.keys(entries).length) book[courseId] = entries;
      });
      return book;
    } catch (_error) {
      return {};
    }
  }

  function sanitizeMistakeEntries(course) {
    const entries = state.mistakeBook[course.id];
    if (!entries) return;
    const index = buildQuestionIndex(course);
    Object.keys(entries).forEach((questionId) => {
      const info = index.get(questionId);
      const entry = entries[questionId];
      if (!info || !entry || entry.fp !== info.fp) delete entries[questionId];
    });
    if (!Object.keys(entries).length) delete state.mistakeBook[course.id];
  }

  function saveMistakeBook() {
    if (!state.mistakeStorageOk) return false;
    try {
      const courses = {};
      Object.keys(state.mistakeBook).forEach((courseId) => {
        const entries = state.mistakeBook[courseId];
        if (entries && Object.keys(entries).length) courses[courseId] = entries;
      });
      window.localStorage.setItem(MISTAKE_STORAGE_KEY, JSON.stringify({ version: 1, courses }));
      return true;
    } catch (_error) {
      state.mistakeStorageOk = false;
      return false;
    }
  }

  function loadMistakeBook() {
    let raw = null;
    let storageOk = true;
    try {
      const testKey = '__quiz_mistake_storage_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      raw = window.localStorage.getItem(MISTAKE_STORAGE_KEY);
    } catch (_error) {
      storageOk = false;
    }
    state.mistakeStorageOk = storageOk;
    state.mistakeBook = parseStoredMistakeBook(raw);
    COURSES.forEach((course) => sanitizeMistakeEntries(course));
    if (storageOk) saveMistakeBook();
  }

  function mistakeEntriesFor(courseId) {
    if (!state.mistakeBook[courseId]) state.mistakeBook[courseId] = {};
    return state.mistakeBook[courseId];
  }

  function mistakeCount(courseId) {
    return Object.keys(state.mistakeBook[courseId] || {}).length;
  }

  function getMistakeItems(course) {
    sanitizeMistakeEntries(course);
    const index = buildQuestionIndex(course);
    const entries = state.mistakeBook[course.id] || {};
    return Object.keys(entries)
      .map((questionId) => ({ id: questionId, entry: entries[questionId], info: index.get(questionId) }))
      .filter((item) => item.info && item.entry)
      .sort((a, b) =>
        b.entry.wrongCount - a.entry.wrongCount ||
        a.entry.streak - b.entry.streak ||
        b.entry.lastWrongAt - a.entry.lastWrongAt ||
        a.info.sourceIndex - b.info.sourceIndex
      )
      .map((item) => ({ question: item.info.question, entry: item.entry }));
  }

  function applyRoundToMistakes(session) {
    const course = COURSES.find((item) => item.id === session.courseId);
    if (!course || !session.answers.length) {
      return { added: 0, resolved: 0, remaining: mistakeCount(session.courseId) };
    }
    sanitizeMistakeEntries(course);
    const index = buildQuestionIndex(course);
    const entries = mistakeEntriesFor(course.id);
    const now = Date.now();
    let added = 0;
    let resolved = 0;

    session.answers.forEach((record) => {
      const info = index.get(record.questionId);
      if (!info) return;
      const existing = entries[record.questionId];
      if (!record.correct) {
        if (existing) {
          existing.wrongCount += 1;
          existing.streak = 0;
          existing.lastWrongAt = now;
          existing.updatedAt = now;
        } else {
          entries[record.questionId] = {
            fp: info.fp,
            wrongCount: 1,
            streak: 0,
            lastWrongAt: now,
            updatedAt: now,
          };
          added += 1;
        }
      } else if (existing) {
        existing.streak += 1;
        existing.updatedAt = now;
        if (existing.streak >= MISTAKE_MASTERY_STREAK) {
          delete entries[record.questionId];
          resolved += 1;
        }
      }
    });

    if (!Object.keys(entries).length) delete state.mistakeBook[course.id];
    saveMistakeBook();
    return { added, resolved, remaining: mistakeCount(course.id) };
  }

  /* ---------- 屏幕切换与页面标题 ---------- */

  function updateDocumentTitle() {
    const base = '随堂测题库';
    if (state.screen === 'quiz' || state.screen === 'result') {
      const session = state.session;
      if (session) {
        document.title = `${session.courseName} · ${state.screen === 'quiz' ? '答题' : '本轮结果'} · ${base}`;
        return;
      }
    } else if (state.screen === 'course') {
      const course = currentCourse();
      if (course) {
        document.title = `${course.name} · ${base}`;
        return;
      }
    }
    document.title = base;
  }

  function showScreen(name) {
    state.screen = name;
    dom.portal.hidden = name !== 'portal';
    dom.course.hidden = name !== 'course';
    dom.quiz.hidden = name !== 'quiz';
    dom.result.hidden = name !== 'result';
    dom.quitBtn.hidden = name !== 'quiz';
    document.body.dataset.screen = name;
    updateDocumentTitle();
  }

  /* ---------- 门户首页 ---------- */

  function renderPortal() {
    const objectiveTotal = COURSES.reduce((sum, course) => sum + course.objective.total, 0);
    const subjectiveTotal = COURSES.reduce((sum, course) => sum + (course.subjective ? course.subjective.total : 0), 0);

    clear(dom.portalStats);
    [
      [String(COURSES.length), '门课程'],
      [String(objectiveTotal), '道客观题'],
      [String(subjectiveTotal), '道主观题'],
    ].forEach(([value, label]) => {
      const item = el('div', 'portal-stat');
      item.append(el('strong', '', value), el('span', '', label));
      dom.portalStats.append(item);
    });

    if (LOAD_ERRORS.length) {
      dom.portalNotice.hidden = false;
      dom.portalNotice.textContent = `以下题库没有成功加载：${LOAD_ERRORS.join('、')}。请确认 questions.js、courses.js 与 index.html 位于同一目录。`;
    } else {
      dom.portalNotice.hidden = true;
      dom.portalNotice.textContent = '';
    }

    clear(dom.courseGrid);
    if (!COURSES.length) {
      dom.courseGrid.append(el('p', 'load-error', '题库加载失败：请确认 questions.js、courses.js 与 index.html 位于同一目录，然后重新打开页面。'));
      return;
    }
    COURSES.forEach((course, index) => {
      dom.courseGrid.append(buildCourseCard(course, index));
    });
  }

  function buildCourseCard(course, index) {
    const objective = course.objective;
    const subjective = course.subjective;
    const subjectiveCount = subjective ? subjective.total : 0;
    const card = el('button', `course-card course-card--${course.accent}`);
    card.type = 'button';
    card.dataset.courseId = course.id;
    card.setAttribute(
      'aria-label',
      `进入${course.name}课程：${objective.total} 道客观题${subjectiveCount ? `，${subjectiveCount} 道主观题` : ''}`
    );

    const top = el('span', 'course-card-top');
    top.append(
      el('span', 'course-icon', course.icon),
      el('span', 'course-index', `${String(index + 1).padStart(2, '0')} / ${String(COURSES.length).padStart(2, '0')}`)
    );

    const name = el('span', 'course-name', course.name);
    const subtitle = el('span', 'course-subtitle', course.subtitle || '');
    const desc = el('span', 'course-desc', course.description || '');

    const metrics = el('span', 'course-metrics');
    const metricDefs = subjective && subjective.total
      ? [
          [String(objective.total), '道客观题'],
          [String(subjectiveCount), '道主观题'],
          [String(courseUnitCount(course)), courseUnitLabel(course)],
        ]
      : [
          [String(objective.total), '道客观题'],
          [String(courseUnitCount(course)), courseUnitLabel(course)],
          [String(courseTypeOrder(course).length), '种题型'],
        ];
    metricDefs.forEach(([value, label]) => {
      const metric = el('span', 'course-metric');
      metric.append(el('strong', '', value), el('span', '', label));
      metrics.append(metric);
    });

    const tags = el('span', 'course-tags');
    courseTypeOrder(course).forEach((type) => {
      tags.append(el('span', 'course-tag', `${TYPE_SHORT[type] || TYPE_LABELS[type]} ${objective.typeCounts[type]}`));
    });
    if (subjective && subjective.total) {
      (subjective.typeOrder || SUBJECTIVE_ORDER).forEach((type) => {
        if (subjective.typeCounts && subjective.typeCounts[type]) {
          tags.append(el('span', 'course-tag course-tag--subjective', `${SUBJECTIVE_LABELS[type] || type} ${subjective.typeCounts[type]}`));
        }
      });
    }

    const enter = el('span', 'course-enter');
    const arrow = el('span', 'btn-arrow', '→');
    arrow.setAttribute('aria-hidden', 'true');
    enter.append(el('span', '', '进入课程'), arrow);

    card.append(top, name, subtitle, desc, metrics, tags, enter);
    card.addEventListener('click', () => enterCourse(course.id));
    return card;
  }

  /* ---------- 课程页 ---------- */

  function enterCourse(courseId) {
    const course = COURSES.find((item) => item.id === courseId);
    if (!course) return;
    state.courseId = courseId;
    state.courseTab = 'objective';
    const savedScope = state.selectedScopeByCourse[courseId] || 'all';
    if (savedScope !== 'all' && !(course.objective.sections || []).some((section) => section.name === savedScope)) {
      state.selectedScopeByCourse[courseId] = 'all';
    }
    renderCourse();
    showScreen('course');
    window.scrollTo(0, 0);
    try {
      dom.courseTitle.focus({ preventScroll: true });
    } catch (_error) {
      // 忽略旧浏览器的 preventScroll 兼容问题
    }
  }

  function renderCourse() {
    const course = currentCourse();
    if (!course) return;
    const index = COURSES.indexOf(course);

    dom.courseKicker.textContent = `课程板块 · ${String(index + 1).padStart(2, '0')} / ${String(COURSES.length).padStart(2, '0')}`;
    dom.courseTitle.textContent = course.name;
    dom.courseSubtitle.textContent = course.subtitle || '';
    dom.courseDesc.textContent = course.description || '';

    clear(dom.courseSummaryChips);
    const summaryDefs = [[String(course.objective.total), '道客观题']];
    if (course.subjective && course.subjective.total) {
      summaryDefs.push([String(course.subjective.total), '道主观题']);
    }
    summaryDefs.push([String(courseUnitCount(course)), courseUnitLabel(course)]);
    summaryDefs.forEach(([value, label]) => {
      const chip = el('span', 'summary-chip');
      chip.append(el('strong', '', value), document.createTextNode(` ${label}`));
      dom.courseSummaryChips.append(chip);
    });
    if (course.sourceLabel) {
      dom.courseSummaryChips.append(el('span', 'summary-chip summary-chip--muted', course.sourceLabel));
    }

    renderCourseTabs(course);
    renderObjectiveSetup(course);
    updateCoursePanels(course);
  }

  function courseTabDefs(course) {
    const defs = [
      { key: 'objective', label: '客观题刷题', count: course.objective.total, panel: 'practicePanel' },
      { key: 'mistakes', label: '易错题', count: mistakeCount(course.id), panel: 'mistakePanel' },
    ];
    if (course.subjective && course.subjective.total) {
      defs.push({ key: 'subjective', label: '主观题', count: course.subjective.total, panel: 'subjectivePanel' });
    }
    return defs;
  }

  function renderCourseTabs(course) {
    clear(dom.courseTabs);
    dom.courseTabs.hidden = false;
    courseTabDefs(course).forEach((def) => {
      const button = el('button', 'mode-tab');
      button.type = 'button';
      button.id = `courseTab-${def.key}`;
      button.setAttribute('role', 'tab');
      button.dataset.tab = def.key;
      button.setAttribute('aria-controls', def.panel);
      button.append(
        el('span', 'mode-tab-label', def.label),
        el('span', 'mode-tab-count', `${def.count} 道`)
      );
      button.addEventListener('click', () => switchCourseTab(def.key));
      dom.courseTabs.append(button);
    });
  }

  function updateCoursePanels(course) {
    const defs = courseTabDefs(course);
    const allowed = defs.map((def) => def.key);
    const activeTab = allowed.includes(state.courseTab) ? state.courseTab : 'objective';
    state.courseTab = activeTab;

    dom.practicePanel.hidden = activeTab !== 'objective';
    dom.mistakePanel.hidden = activeTab !== 'mistakes';
    dom.subjectivePanel.hidden = activeTab !== 'subjective';

    dom.practicePanel.setAttribute('aria-labelledby', 'courseTab-objective');
    dom.mistakePanel.setAttribute('aria-labelledby', 'courseTab-mistakes');
    if (allowed.includes('subjective')) {
      dom.subjectivePanel.setAttribute('aria-labelledby', 'courseTab-subjective');
    } else {
      dom.subjectivePanel.removeAttribute('aria-labelledby');
    }

    dom.courseTabs.querySelectorAll('.mode-tab').forEach((button) => {
      const selected = button.dataset.tab === activeTab;
      button.setAttribute('aria-selected', selected ? 'true' : 'false');
      button.tabIndex = selected ? 0 : -1;
    });

    if (activeTab === 'mistakes') {
      renderMistakeBoard(course);
    } else if (activeTab === 'subjective') {
      renderSubjectiveBoard(course);
    }
  }

  function switchCourseTab(tab) {
    const course = currentCourse();
    if (!course) return;
    const allowed = courseTabDefs(course).map((def) => def.key);
    if (!allowed.includes(tab) || state.courseTab === tab) return;
    state.courseTab = tab;
    updateCoursePanels(course);
    window.scrollTo(0, 0);
  }

  /* ---------- 客观题练习范围 ---------- */

  function getScopeInfo(course) {
    const allQuestions = course.objective.questions || [];
    const sections = course.objective.sections || [];
    let selected = state.selectedScopeByCourse[course.id] || 'all';
    if (selected !== 'all' && !sections.some((section) => section.name === selected)) {
      selected = 'all';
    }
    const pool = selected === 'all'
      ? allQuestions.slice()
      : allQuestions.filter((question) => question.section === selected);
    return {
      value: selected,
      name: selected === 'all' ? '全部题目' : selected,
      pool,
      total: pool.length,
    };
  }

  function countSettingFor(course) {
    const setting = state.selectedCountByCourse[course.id];
    if (setting && setting.mode === 'fixed' && Number.isInteger(setting.value) && setting.value >= 1) {
      return setting;
    }
    return { mode: 'all' };
  }

  function syncCountSettingToScope(course, scopeInfo) {
    const setting = countSettingFor(course);
    if (setting.mode === 'all') {
      state.selectedCountByCourse[course.id] = { mode: 'all' };
    } else if (setting.value > scopeInfo.total) {
      state.selectedCountByCourse[course.id] = { mode: 'fixed', value: scopeInfo.total };
    }
  }

  function getEffectiveCount(course, scopeInfo) {
    if (!scopeInfo.total) return 0;
    const setting = countSettingFor(course);
    if (setting.mode === 'all') return scopeInfo.total;
    return Math.min(setting.value, scopeInfo.total);
  }

  function parseCountInput(raw) {
    const text = String(raw === undefined || raw === null ? '' : raw).trim();
    if (text === '') return { valid: true, mode: 'all' };
    if (!/^\d+$/.test(text)) return { valid: false };
    const value = Number(text);
    if (!Number.isSafeInteger(value) || value < 1) return { valid: false };
    return { valid: true, mode: 'fixed', value };
  }

  function setCountHint(text, isError) {
    dom.questionCountHint.textContent = text;
    dom.questionCountHint.classList.toggle('is-error', Boolean(isError));
  }

  function defaultCountHint(scopeInfo) {
    return `当前范围共 ${scopeInfo.total} 题；可输入 1–${scopeInfo.total} 的整数，留空或点“全部”抽取全部题目`;
  }

  function renderCountControl(course, scopeInfo) {
    const setting = countSettingFor(course);
    const effective = getEffectiveCount(course, scopeInfo);
    dom.questionCount.max = String(scopeInfo.total);
    dom.questionCount.value = setting.mode === 'fixed' ? String(effective) : '';
    dom.questionCount.classList.remove('is-invalid');
    dom.questionCount.removeAttribute('aria-invalid');
    dom.questionCountAll.setAttribute('aria-pressed', setting.mode === 'all' ? 'true' : 'false');
    dom.startBtn.disabled = false;
    setCountHint(defaultCountHint(scopeInfo), false);
  }

  function handleQuestionCountInput() {
    const course = currentCourse();
    if (!course || state.screen !== 'course' || state.courseTab !== 'objective') return;
    const scopeInfo = getScopeInfo(course);
    const parsed = parseCountInput(dom.questionCount.value);
    if (!parsed.valid) {
      dom.questionCount.classList.add('is-invalid');
      dom.questionCount.setAttribute('aria-invalid', 'true');
      dom.questionCountAll.setAttribute('aria-pressed', 'false');
      dom.startBtn.disabled = true;
      setCountHint(`请输入 1–${scopeInfo.total} 的整数，或留空抽取全部题目`, true);
      return;
    }
    dom.questionCount.classList.remove('is-invalid');
    dom.questionCount.removeAttribute('aria-invalid');
    dom.startBtn.disabled = false;
    if (parsed.mode === 'all') {
      state.selectedCountByCourse[course.id] = { mode: 'all' };
      dom.questionCountAll.setAttribute('aria-pressed', 'true');
    } else {
      const value = Math.min(parsed.value, scopeInfo.total);
      state.selectedCountByCourse[course.id] = { mode: 'fixed', value };
      if (parsed.value > scopeInfo.total) {
        dom.questionCount.value = String(value);
      }
      dom.questionCountAll.setAttribute('aria-pressed', 'false');
    }
    setCountHint(defaultCountHint(scopeInfo), false);
    updateStartSummary(course);
  }

  function restoreQuestionCountControl() {
    const course = currentCourse();
    if (!course || state.screen !== 'course' || state.courseTab !== 'objective') return;
    const scopeInfo = getScopeInfo(course);
    syncCountSettingToScope(course, scopeInfo);
    renderCountControl(course, scopeInfo);
    updateStartSummary(course);
  }

  function handleQuestionCountAll() {
    const course = currentCourse();
    if (!course || state.screen !== 'course' || state.courseTab !== 'objective') return;
    state.selectedCountByCourse[course.id] = { mode: 'all' };
    const scopeInfo = getScopeInfo(course);
    renderCountControl(course, scopeInfo);
    updateStartSummary(course);
  }

  function renderObjectiveSetup(course) {
    clear(dom.typeSummary);
    courseTypeOrder(course).forEach((type) => {
      const chip = el('span', 'type-chip');
      chip.append(
        el('span', `type-dot type-dot--${type}`),
        document.createTextNode(`${TYPE_LABELS[type] || type} ${course.objective.typeCounts[type]}`)
      );
      dom.typeSummary.append(chip);
    });

    const allQuestions = course.objective.questions || [];
    const options = [
      { value: 'all', name: '全部题目', count: allQuestions.length },
      ...(course.objective.sections || []).map((section) => ({
        value: section.name,
        name: section.name,
        count: allQuestions.filter((question) => question.section === section.name).length,
      })),
    ];

    let selected = state.selectedScopeByCourse[course.id] || 'all';
    if (selected !== 'all' && !options.some((option) => option.value === selected)) {
      selected = 'all';
    }
    state.selectedScopeByCourse[course.id] = selected;

    clear(dom.scopeGrid);
    options.forEach((option, index) => {
      const label = el('label', 'scope-option');
      const input = el('input');
      input.type = 'radio';
      input.name = 'scope';
      input.value = option.value;
      input.id = `scope-${course.id}-${index}`;
      input.checked = option.value === selected;

      const card = el('span', 'scope-card');
      card.append(el('span', 'scope-name', option.name), el('span', 'scope-count', `${option.count} 题`));
      label.append(input, card);

      input.addEventListener('change', () => {
        if (input.checked) {
          state.selectedScopeByCourse[course.id] = option.value;
          const scopeInfo = getScopeInfo(course);
          syncCountSettingToScope(course, scopeInfo);
          renderCountControl(course, scopeInfo);
          updateStartSummary(course);
        }
      });
      dom.scopeGrid.append(label);
    });

    const scopeInfo = getScopeInfo(course);
    syncCountSettingToScope(course, scopeInfo);
    renderCountControl(course, scopeInfo);
    updateStartSummary(course);
  }

  function updateStartSummary(course) {
    const scopeInfo = getScopeInfo(course);
    const count = getEffectiveCount(course, scopeInfo);
    if (count >= scopeInfo.total) {
      dom.startSummary.textContent = `本轮共 ${scopeInfo.total} 题 · 题目顺序将随机打乱`;
    } else {
      dom.startSummary.textContent = `本轮从 ${scopeInfo.total} 题中随机抽取 ${count} 题 · 题目顺序将随机打乱`;
    }
  }

  function startFromCourse() {
    const course = currentCourse();
    if (!course) return;
    const scopeInfo = getScopeInfo(course);
    if (!scopeInfo.pool.length) return;
    const parsed = parseCountInput(dom.questionCount.value);
    if (!parsed.valid) {
      handleQuestionCountInput();
      return;
    }
    if (parsed.mode === 'all') {
      state.selectedCountByCourse[course.id] = { mode: 'all' };
    } else {
      state.selectedCountByCourse[course.id] = {
        mode: 'fixed',
        value: Math.min(parsed.value, scopeInfo.total),
      };
    }
    const count = getEffectiveCount(course, scopeInfo);
    const drawCount = count < scopeInfo.total ? count : null;
    startSession(
      scopeInfo.pool,
      {
        course,
        scopeValue: scopeInfo.value,
        scopeName: scopeInfo.name,
      },
      { sourceTab: 'objective', drawCount }
    );
  }

  /* ---------- 主观题板块 ---------- */

  function subjectiveFiltersFor(course) {
    if (!state.subjectiveFilters[course.id]) {
      state.subjectiveFilters[course.id] = { section: 'all', type: 'all', query: '' };
    }
    return state.subjectiveFilters[course.id];
  }

  function buildSubjectiveSearchText(item) {
    const parts = [item.question || ''];
    (item.answerBlocks || []).forEach((block) => {
      if (block.type === 'text') {
        parts.push(block.text || '');
      } else if (block.type === 'table') {
        (block.rows || []).forEach((row) => row.forEach((cell) => parts.push(cell || '')));
      }
    });
    return normalizeQuery(parts.join(' '));
  }

  function getSubjectiveCache(course) {
    if (state.subjectiveCache[course.id]) return state.subjectiveCache[course.id];
    const subjective = course.subjective;
    const chapterOrder = new Map((subjective.sections || []).map((section, index) => [section.name, index]));
    const typeOrderMap = new Map((subjective.typeOrder || SUBJECTIVE_ORDER).map((type, index) => [type, index]));
    const items = subjective.items.slice().sort((a, b) => {
      const chapterA = chapterOrder.has(a.section) ? chapterOrder.get(a.section) : 999;
      const chapterB = chapterOrder.has(b.section) ? chapterOrder.get(b.section) : 999;
      if (chapterA !== chapterB) return chapterA - chapterB;
      const typeA = typeOrderMap.has(a.type) ? typeOrderMap.get(a.type) : 999;
      const typeB = typeOrderMap.has(b.type) ? typeOrderMap.get(b.type) : 999;
      if (typeA !== typeB) return typeA - typeB;
      return a.number - b.number;
    });
    const cards = items.map((item) => ({
      element: buildSubjectiveCard(item),
      section: item.section,
      type: item.type,
      haystack: buildSubjectiveSearchText(item),
    }));
    const cache = {
      cards,
      total: subjective.total,
      sections: subjective.sections || [],
      types: (subjective.typeOrder || SUBJECTIVE_ORDER).filter(
        (type) => subjective.typeCounts && subjective.typeCounts[type]
      ),
    };
    state.subjectiveCache[course.id] = cache;
    return cache;
  }

  function renderSubjectiveBoard(course) {
    const subjective = course.subjective;
    if (!subjective) return;
    const cache = getSubjectiveCache(course);
    const filters = subjectiveFiltersFor(course);

    clear(dom.subjectiveChapterFilters);
    const chapterDefs = [
      { value: 'all', label: '全部章节', count: subjective.total },
      ...cache.sections.map((section) => ({ value: section.name, label: section.name, count: section.count })),
    ];
    chapterDefs.forEach((def) => {
      const active = filters.section === def.value;
      const button = el('button', `filter-chip${active ? ' is-active' : ''}`, `${def.label} ${def.count}`);
      button.type = 'button';
      button.dataset.value = def.value;
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
      button.addEventListener('click', () => {
        filters.section = def.value;
        applySubjectiveFilters(course.id);
      });
      dom.subjectiveChapterFilters.append(button);
    });

    clear(dom.subjectiveTypeFilters);
    const showTypeFilter = cache.types.length > 1;
    dom.subjectiveTypeRow.hidden = !showTypeFilter;
    if (showTypeFilter) {
      const typeDefs = [
        { value: 'all', label: '全部', count: subjective.total },
        ...cache.types.map((type) => ({
          value: type,
          label: SUBJECTIVE_LABELS[type] || type,
          count: subjective.typeCounts[type] || 0,
        })),
      ];
      typeDefs.forEach((def) => {
        const active = filters.type === def.value;
        const button = el('button', `filter-chip${active ? ' is-active' : ''}`, `${def.label} ${def.count}`);
        button.type = 'button';
        button.dataset.value = def.value;
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
        button.addEventListener('click', () => {
          filters.type = def.value;
          applySubjectiveFilters(course.id);
        });
        dom.subjectiveTypeFilters.append(button);
      });
    }

    dom.subjectiveSearch.value = filters.query || '';
    dom.subjectiveList.replaceChildren(...cache.cards.map((card) => card.element));
    applySubjectiveFilters(course.id);
  }

  function applySubjectiveFilters(courseId) {
    const course = COURSES.find((item) => item.id === courseId);
    const cache = state.subjectiveCache[courseId];
    const filters = state.subjectiveFilters[courseId];
    if (!course || !cache || !filters) return;

    dom.subjectiveChapterFilters.querySelectorAll('.filter-chip').forEach((button) => {
      const active = button.dataset.value === filters.section;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    dom.subjectiveTypeFilters.querySelectorAll('.filter-chip').forEach((button) => {
      const active = button.dataset.value === filters.type;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const query = normalizeQuery(filters.query);
    let visible = 0;
    cache.cards.forEach((card) => {
      const matchesSection = filters.section === 'all' || card.section === filters.section;
      const matchesType = filters.type === 'all' || card.type === filters.type;
      const matchesQuery = !query || card.haystack.includes(query);
      const show = matchesSection && matchesType && matchesQuery;
      card.element.hidden = !show;
      if (show) visible += 1;
    });

    dom.subjectiveList.hidden = visible === 0;
    dom.subjectiveEmpty.hidden = visible !== 0;
    dom.subjectiveCount.textContent = `显示 ${visible} / ${cache.total} 道`;
    const hasFilters = filters.section !== 'all' || filters.type !== 'all' || Boolean(query);
    dom.subjectiveClearBtn.hidden = !hasFilters;
  }

  function clearSubjectiveFilters() {
    const course = currentCourse();
    if (!course || !course.subjective) return;
    const filters = subjectiveFiltersFor(course);
    filters.section = 'all';
    filters.type = 'all';
    filters.query = '';
    dom.subjectiveSearch.value = '';
    applySubjectiveFilters(course.id);
  }

  function buildSubjectiveCard(item) {
    const card = el('article', 'subjective-card');
    card.dataset.itemId = item.id;

    const head = el('header', 'subjective-card-head');
    head.append(
      el('span', 'pill pill-section', item.section),
      el('span', `pill pill-subjective pill-subjective--${item.type}`, SUBJECTIVE_LABELS[item.type] || item.type)
    );
    card.append(head);
    card.append(el('h3', 'subjective-question', item.question));

    const answer = el('div', 'subjective-answer');
    answer.append(el('p', 'subjective-answer-label', '参考答案'));
    const body = el('div', 'subjective-answer-body');
    (item.answerBlocks || []).forEach((block) => {
      if (block.type === 'text') {
        body.append(el('p', 'answer-paragraph', block.text));
      } else if (block.type === 'image') {
        body.append(buildImageFigure(block, 'answer-figure', 'lazy'));
      } else if (block.type === 'table') {
        body.append(buildAnswerTable(block.rows || []));
      }
    });
    answer.append(body);
    card.append(answer);
    return card;
  }

  function buildImageFigure(image, className, loading) {
    const figure = el('figure', className || 'answer-figure');
    const img = document.createElement('img');
    img.src = image.src;
    img.alt = image.alt || '配图';
    img.loading = loading || 'lazy';
    img.decoding = 'async';
    if (image.width) img.width = image.width;
    if (image.height) img.height = image.height;
    figure.append(img);
    return figure;
  }

  function buildAnswerTable(rows) {
    const wrapper = el('div', 'answer-table-wrap');
    if (!Array.isArray(rows) || !rows.length) return wrapper;

    const table = el('table', 'answer-table');
    const headRow = rows[0] || [];
    if (headRow.length) {
      const thead = el('thead');
      const tr = el('tr');
      headRow.forEach((text) => {
        const th = el('th', '', text);
        th.scope = 'col';
        tr.append(th);
      });
      thead.append(tr);
      table.append(thead);
    }
    const bodyRows = rows.slice(1);
    if (bodyRows.length) {
      const tbody = el('tbody');
      bodyRows.forEach((row) => {
        const tr = el('tr');
        row.forEach((text) => tr.append(el('td', '', text)));
        tbody.append(tr);
      });
      table.append(tbody);
    }
    wrapper.append(table);
    return wrapper;
  }

  /* ---------- 易错题板块 ---------- */

  function buildMistakeCard(question, entry) {
    const card = el('article', 'mistake-card');
    card.dataset.questionId = question.id;

    const head = el('header', 'mistake-card-head');
    head.append(
      el('span', 'pill pill-section', question.section),
      el('span', `pill pill-type type-${question.type}`, TYPE_LABELS[question.type] || '题目')
    );
    if (question.topic) head.append(el('span', 'mistake-topic', question.topic));
    const stats = el('span', 'mistake-stats');
    stats.append(
      el('span', 'mistake-stat mistake-stat--wrong', `答错 ${entry.wrongCount} 次`),
      el('span', `mistake-stat mistake-stat--streak${entry.streak >= 1 ? ' is-progress' : ''}`, `已连对 ${entry.streak} / ${MISTAKE_MASTERY_STREAK} 次`)
    );
    head.append(stats);
    card.append(head);

    card.append(el('h3', 'mistake-stem', question.stem));
    const figures = el('div', 'question-figures');
    fillStemFigures(figures, question, 'lazy');
    if (!figures.hidden) card.append(figures);

    const options = el('div', 'review-options mistake-options');
    question.options.forEach((option) => {
      const isCorrectOption = question.answer.includes(option.key);
      const row = el('div', `review-option${isCorrectOption ? ' is-correct' : ''}`);
      row.append(
        el('span', 'option-key', option.key),
        el('span', 'review-option-text', option.text),
        el('span', 'review-option-mark', isCorrectOption ? '✓' : '')
      );
      options.append(row);
    });
    card.append(options);

    const answer = el('div', 'mistake-answer');
    answer.append(
      el('span', 'mistake-answer-tag', '正确答案'),
      el('span', 'mistake-answer-value', compactAnswer(question, question.answer))
    );
    card.append(answer);

    if (question.explanation) {
      const explanation = el('div', 'explanation');
      explanation.append(
        el('h3', 'explanation-title', '解析'),
        el('p', 'explanation-text', question.explanation)
      );
      if (question.explanationAdjusted) {
        explanation.append(el('p', 'explanation-note', '注：原文档此处的选项字母与题面不一致，已按题面对齐。'));
      }
      card.append(explanation);
    }

    return card;
  }

  function renderMistakeBoard(course) {
    const items = getMistakeItems(course);
    const count = items.length;

    dom.mistakeCount.textContent = count > 0 ? `当前 ${count} 道易错题` : '当前暂无易错题';
    dom.mistakeStorageNote.textContent = state.mistakeStorageOk
      ? '数据保存在本机浏览器中，刷新或重新打开后仍会保留；只影响当前课程。'
      : '当前浏览器无法使用本地保存，易错题只在本次打开页面期间有效。';
    dom.mistakeClearBtn.hidden = count === 0;
    dom.mistakeToolbar.hidden = count === 0;
    dom.mistakeEmpty.hidden = count !== 0;
    dom.mistakeList.hidden = count === 0;
    dom.startMistakeBtn.disabled = count === 0;
    dom.startMistakeLabel.textContent = `开始练习易错题（${count} 道）`;

    clear(dom.mistakeList);
    items.forEach((item) => {
      dom.mistakeList.append(buildMistakeCard(item.question, item.entry));
    });
  }

  function formatMistakeDelta(delta) {
    const parts = [];
    if (delta.added > 0) parts.push(`新增 ${delta.added} 道`);
    if (delta.resolved > 0) parts.push(`移出 ${delta.resolved} 道`);
    const remainingText = delta.remaining > 0 ? `当前共 ${delta.remaining} 道` : '当前暂无易错题';
    if (parts.length) {
      parts.push(remainingText);
      return parts.join(' · ');
    }
    if (delta.remaining > 0) return `名单无增减 · ${remainingText}`;
    return '当前暂无易错题';
  }

  function startMistakePractice() {
    const course = currentCourse();
    if (!course) return;
    const questions = getMistakeItems(course).map((item) => item.question);
    if (!questions.length) return;
    startSession(
      questions,
      { course, scopeValue: null, scopeName: '易错题' },
      { isMistakeDrill: true, sourceTab: 'mistakes' }
    );
  }

  function clearCourseMistakes() {
    const course = currentCourse();
    if (!course || mistakeCount(course.id) === 0) return;
    if (!window.confirm(`确定清空《${course.name}》的全部易错题吗？此操作无法恢复。`)) return;
    delete state.mistakeBook[course.id];
    saveMistakeBook();
    renderCourseTabs(course);
    updateCoursePanels(course);
    try {
      dom.goObjectiveFromMistakesBtn.focus({ preventScroll: true });
    } catch (_error) {
      // 忽略
    }
  }

  /* ---------- 会话控制 ---------- */

  function startSession(pool, context, options = {}) {
    const requested = Number.isInteger(options.drawCount) ? options.drawCount : null;
    const drawCount = requested !== null ? Math.min(Math.max(requested, 1), pool.length) : pool.length;
    const shuffled = shuffleList(pool, state.lastOrder);
    const selected = drawCount < shuffled.length ? shuffled.slice(0, drawCount) : shuffled;
    state.lastOrder = selected.map((question) => question.id);
    state.session = {
      questions: selected,
      basePool: pool.slice(),
      drawCount: selected.length,
      scopeTotal: pool.length,
      isSampled: selected.length < pool.length,
      courseId: context.course.id,
      courseName: context.course.name,
      scopeValue: context.scopeValue,
      scopeName: context.scopeName,
      isWrongDrill: Boolean(options.isWrongDrill),
      isMistakeDrill: Boolean(options.isMistakeDrill),
      sourceTab: options.sourceTab || 'objective',
      mistakesApplied: false,
      mistakeDelta: null,
      index: 0,
      answers: [],
      selection: [],
      answered: false,
    };
    showScreen('quiz');
    renderQuestion();
    window.scrollTo(0, 0);
  }

  function goPortal() {
    state.session = null;
    state.courseId = null;
    state.courseTab = 'objective';
    renderPortal();
    showScreen('portal');
    window.scrollTo(0, 0);
  }

  function returnToCourse(preferredTab) {
    const session = state.session;
    const courseId = session ? session.courseId : state.courseId;
    let targetTab = typeof preferredTab === 'string' && preferredTab
      ? preferredTab
      : (session && session.sourceTab) || state.courseTab || 'objective';
    state.session = null;
    if (courseId && COURSES.some((course) => course.id === courseId)) {
      state.courseId = courseId;
      const course = currentCourse();
      if (course) {
        const allowed = courseTabDefs(course).map((def) => def.key);
        if (!allowed.includes(targetTab)) targetTab = 'objective';
      }
      state.courseTab = targetTab;
      renderCourse();
      showScreen('course');
      window.scrollTo(0, 0);
      try {
        dom.courseTitle.focus({ preventScroll: true });
      } catch (_error) {
        // 忽略
      }
    } else {
      goPortal();
    }
  }

  function currentQuestion() {
    if (!state.session) return null;
    return state.session.questions[state.session.index] || null;
  }

  /* ---------- 答题渲染 ---------- */

  function fillStemFigures(container, question, loading) {
    clear(container);
    const images = Array.isArray(question.stemImages) ? question.stemImages : [];
    container.hidden = images.length === 0;
    images.forEach((image) => {
      container.append(buildImageFigure(image, 'question-figure', loading));
    });
  }

  function renderQuestion() {
    const session = state.session;
    const question = currentQuestion();
    if (!session || !question) return;

    session.answered = false;
    session.selection = [];

    const total = session.questions.length;
    const position = session.index + 1;
    const pct = Math.round((position / total) * 100);

    dom.qNow.textContent = String(position);
    dom.qTotal.textContent = String(total);
    dom.progressFill.style.width = `${pct}%`;
    dom.progressTrack.setAttribute('aria-valuenow', String(pct));
    dom.progressTrack.setAttribute('aria-valuetext', `第 ${position} 题，共 ${total} 题`);
    updateScoreStrip();

    dom.qCourse.textContent = session.courseName;
    dom.qSection.textContent = question.section;
    dom.qType.textContent = TYPE_LABELS[question.type] || '题目';
    dom.qType.className = `pill pill-type type-${question.type}`;

    if (question.topic) {
      dom.qTopic.textContent = question.topic;
      dom.qTopic.hidden = false;
    } else {
      dom.qTopic.textContent = '';
      dom.qTopic.hidden = true;
    }

    dom.questionStem.textContent = question.stem;
    fillStemFigures(dom.questionFigures, question, 'eager');

    if (question.type === 'multiple') {
      dom.questionHint.textContent = '多选题：选出所有正确选项，然后点击“确认答案”。';
    } else if (question.type === 'judge') {
      dom.questionHint.textContent = '判断题：点击“正确”或“错误”作答，选择后立即判定。';
    } else {
      dom.questionHint.textContent = '单选题：点击一个选项即可作答，选择后立即判定。';
    }

    clear(dom.options);
    dom.options.className = 'options';
    if (question.type === 'judge') dom.options.classList.add('options--judge');
    if (question.type === 'multiple') dom.options.classList.add('options--multi');

    question.options.forEach((option) => {
      const button = el('button', 'option');
      button.type = 'button';
      button.dataset.key = option.key;
      button.setAttribute('aria-pressed', 'false');
      button.append(
        el('span', 'option-key', option.key),
        el('span', 'option-text', option.text),
        el('span', 'option-mark', '')
      );
      button.addEventListener('click', () => handleOptionClick(option.key));
      dom.options.append(button);
    });

    if (question.type === 'multiple') {
      dom.multiBar.hidden = false;
      dom.confirmBtn.disabled = true;
      dom.confirmBtn.textContent = '确认答案';
      dom.multiStatus.textContent = '已选 0 项';
    } else {
      dom.multiBar.hidden = true;
    }

    clear(dom.feedbackSlot);
    dom.nextBtn.hidden = true;
    clear(dom.nextBtn);

    if (question.type === 'single') {
      dom.keyHint.textContent = '点击选项即可作答 · 键盘：A–D 或 1–4';
    } else if (question.type === 'judge') {
      dom.keyHint.textContent = '点击“正确 / 错误”即可作答 · 键盘：1 / 2';
    } else {
      dom.keyHint.textContent = '可多选 · 选好后按 Enter 或点击“确认答案”';
    }

    dom.questionCard.classList.remove('question-enter');
    // 触发重排，让每一题的入场动画都能重新播放
    void dom.questionCard.offsetWidth;
    dom.questionCard.classList.add('question-enter');

    try {
      dom.questionStem.focus({ preventScroll: true });
    } catch (_error) {
      // 老浏览器不支持 preventScroll 时忽略即可
    }
  }

  function updateScoreStrip() {
    const answers = state.session ? state.session.answers : [];
    const correct = answers.filter((record) => record.correct).length;
    const wrong = answers.length - correct;
    dom.scoreCorrect.textContent = String(correct);
    dom.scoreWrong.textContent = String(wrong);
  }

  /* ---------- 作答 ---------- */

  function handleOptionClick(key) {
    const session = state.session;
    if (!session || session.answered) return;
    const question = currentQuestion();
    if (!question) return;

    if (question.type === 'multiple') {
      const index = session.selection.indexOf(key);
      if (index >= 0) session.selection.splice(index, 1);
      else session.selection.push(key);
      syncMultiSelection();
    } else {
      submitAnswer([key]);
    }
  }

  function syncMultiSelection() {
    const session = state.session;
    if (!session) return;
    dom.options.querySelectorAll('.option').forEach((button) => {
      const selected = session.selection.includes(button.dataset.key);
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
      const mark = button.querySelector('.option-mark');
      if (mark) mark.textContent = selected ? '✓' : '';
    });
    dom.multiStatus.textContent = `已选 ${session.selection.length} 项`;
    dom.confirmBtn.disabled = session.selection.length === 0;
  }

  function submitAnswer(keys) {
    const session = state.session;
    const question = currentQuestion();
    if (!session || !question || session.answered) return;

    const optionOrder = question.options.map((option) => option.key);
    const selected = optionOrder.filter((key) => keys.includes(key));
    if (!selected.length) return;

    const answerSet = new Set(question.answer);
    const selectedSet = new Set(selected);
    const isCorrect =
      selectedSet.size === answerSet.size &&
      Array.from(selectedSet).every((key) => answerSet.has(key));

    session.selection = selected.slice();
    session.answered = true;
    session.answers.push({
      questionId: question.id,
      question,
      selected: selected.slice(),
      correct: isCorrect,
    });

    lockOptions(question, selected, isCorrect);
    dom.multiBar.hidden = true;
    dom.feedbackSlot.replaceChildren(buildFeedback(question, selected, isCorrect));
    dom.nextBtn.hidden = false;
    populateNextButton();
    dom.keyHint.textContent = '按 Enter 键继续';
    updateScoreStrip();
  }

  function lockOptions(question, selected, isCorrect) {
    dom.options.querySelectorAll('.option').forEach((button) => {
      const key = button.dataset.key;
      const isCorrectOption = question.answer.includes(key);
      const isChosen = selected.includes(key);
      const mark = button.querySelector('.option-mark');

      button.disabled = true;
      button.classList.remove('is-selected', 'is-correct', 'is-wrong', 'is-missed', 'is-dimmed');
      button.setAttribute('aria-pressed', isChosen ? 'true' : 'false');
      if (mark) mark.textContent = '';

      if (question.type === 'multiple') {
        if (isCorrectOption && isChosen) {
          button.classList.add('is-correct');
          if (mark) mark.textContent = '✓';
        } else if (isCorrectOption && !isChosen) {
          button.classList.add('is-missed');
          if (mark) mark.textContent = '漏选';
        } else if (!isCorrectOption && isChosen) {
          button.classList.add('is-wrong');
          if (mark) mark.textContent = '✕';
        } else {
          button.classList.add('is-dimmed');
        }
      } else if (isCorrectOption) {
        button.classList.add('is-correct');
        if (mark) mark.textContent = '✓';
      } else if (isChosen) {
        button.classList.add('is-wrong');
        if (mark) mark.textContent = '✕';
      } else {
        button.classList.add('is-dimmed');
      }
    });
  }

  /* ---------- 答案格式化 ---------- */

  function judgeLabel(question, key) {
    const option = question.options.find((item) => item.key === key);
    return option ? option.text : key;
  }

  function compactAnswer(question, keys) {
    if (!keys || !keys.length) return '未作答';
    if (question.type === 'judge') {
      return keys.map((key) => judgeLabel(question, key)).join('、');
    }
    if (question.type === 'multiple') {
      return keys.join('、');
    }
    const option = question.options.find((item) => item.key === keys[0]);
    return option ? `${option.key}. ${option.text}` : keys.join('、');
  }

  /* ---------- 反馈面板 ---------- */

  function buildFeedback(question, selected, isCorrect) {
    const box = el('section', `feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`);

    const banner = el('div', 'feedback-banner');
    const icon = el('span', 'feedback-icon', isCorrect ? '✓' : '✕');
    icon.setAttribute('aria-hidden', 'true');

    const heading = el('div', 'feedback-heading');
    let subtext;
    if (isCorrect) {
      subtext = question.explanation ? '选得不错，再读一遍解析加深印象。' : '选得不错，继续保持。';
    } else {
      subtext = question.explanation ? '请对照正确答案与解析，再进入下一题。' : '请对照正确答案，再进入下一题。';
    }
    heading.append(
      el('strong', '', isCorrect ? '回答正确' : '回答错误'),
      el('span', '', subtext)
    );
    banner.append(icon, heading);
    box.append(banner);

    if (!isCorrect) {
      const panel = el('div', 'answer-panel');

      const yoursRow = el('div', 'answer-row answer-row--yours');
      yoursRow.append(
        el('span', 'answer-tag', '你的答案'),
        el('span', 'answer-value', compactAnswer(question, selected))
      );
      panel.append(yoursRow);

      const correctRow = el('div', 'answer-row answer-row--correct');
      correctRow.append(el('span', 'answer-tag', '正确答案'));
      const value = el('div', 'answer-value');
      if (question.type === 'multiple') {
        const list = el('ul', 'correct-options');
        question.answer.forEach((key) => {
          const option = question.options.find((item) => item.key === key);
          if (!option) return;
          const item = el('li');
          item.append(
            el('span', 'mini-key', key),
            el('span', 'correct-option-text', option.text)
          );
          list.append(item);
        });
        value.append(list);
      } else {
        value.textContent = compactAnswer(question, question.answer);
      }
      correctRow.append(value);
      panel.append(correctRow);
      box.append(panel);
    }

    if (question.explanation) {
      const explanation = el('div', 'explanation');
      explanation.append(
        el('h3', 'explanation-title', '解析'),
        el('p', 'explanation-text', question.explanation)
      );
      if (question.explanationAdjusted) {
        explanation.append(el('p', 'explanation-note', '注：原文档此处的选项字母与题面不一致，已按题面对齐。'));
      }
      box.append(explanation);
    }

    return box;
  }

  function populateNextButton() {
    const session = state.session;
    if (!session) return;
    const isLast = session.index >= session.questions.length - 1;
    dom.nextBtn.replaceChildren();
    dom.nextBtn.append(document.createTextNode(isLast ? '查看结果' : '下一题'));
    const arrow = el('span', 'btn-arrow', '→');
    arrow.setAttribute('aria-hidden', 'true');
    dom.nextBtn.append(arrow);
  }

  function nextQuestion() {
    const session = state.session;
    if (!session || !session.answered) return;

    if (session.index >= session.questions.length - 1) {
      showResult();
      return;
    }

    session.index += 1;
    session.answered = false;
    session.selection = [];
    renderQuestion();
    window.scrollTo(0, 0);
  }

  /* ---------- 结果页 ---------- */

  function resultCopy(percent, wrongCount) {
    if (percent === 100) {
      return {
        title: '全部答对，漂亮！',
        message: '本轮题目全部拿下，状态非常稳。可以返回课程换个范围，或者再来一轮保持手感。',
      };
    }
    if (percent >= 80) {
      return {
        title: '状态很稳，继续保持',
        message: `只差一点点就满分，把 ${wrongCount} 道错题再过一遍就更扎实了。`,
      };
    }
    if (percent >= 60) {
      return {
        title: '基础在线，再巩固一下',
        message: `大部分题目都答对了，重点看看 ${wrongCount} 道错题对应的知识点。`,
      };
    }
    return {
      title: '错题是最好的提分点',
      message: `本轮答错 ${wrongCount} 道，先从下面的错题入手，对照正确答案再过一遍，再来一轮会好很多。`,
    };
  }

  function showResult() {
    const session = state.session;
    if (!session) return;
    const total = session.questions.length;
    const correct = session.answers.filter((record) => record.correct).length;
    const wrong = total - correct;
    const percent = total ? Math.round((correct / total) * 100) : 0;

    if (!session.mistakesApplied) {
      session.mistakeDelta = applyRoundToMistakes(session);
      session.mistakesApplied = true;
    }

    const band = percent === 100 ? 'perfect' : percent >= 80 ? 'good' : percent >= 60 ? 'mid' : 'low';
    dom.scoreRing.classList.remove('perfect', 'good', 'mid', 'low');
    dom.scoreRing.classList.add(band);
    dom.scoreRing.style.setProperty('--pct', String(percent));
    dom.scoreRing.setAttribute('aria-label', `正确率 ${percent}%`);
    dom.resultPct.textContent = `${percent}%`;

    const copy = resultCopy(percent, wrong);
    dom.resultTitle.textContent = copy.title;
    dom.resultMessage.textContent = copy.message;
    let scopeLabel;
    if (session.isWrongDrill) {
      scopeLabel = `${session.courseName} · 错题重练`;
    } else if (session.isMistakeDrill) {
      scopeLabel = `${session.courseName} · 易错题练习`;
    } else {
      scopeLabel = `${session.courseName} · ${session.scopeName}`;
    }
    if (session.isSampled && !session.isWrongDrill && !session.isMistakeDrill) {
      dom.resultScope.textContent = `练习范围：${scopeLabel} · 随机抽取 ${total} 题（范围共 ${session.scopeTotal} 题）`;
    } else {
      dom.resultScope.textContent = `练习范围：${scopeLabel} · 共 ${total} 题`;
    }
    dom.resultCorrect.textContent = String(correct);
    dom.resultWrong.textContent = String(wrong);
    dom.resultTotal.textContent = String(total);
    dom.resultMistakesText.textContent = formatMistakeDelta(session.mistakeDelta);

    dom.retryLabel.textContent = session.isWrongDrill
      ? `再练这 ${total} 题 · 重新打乱`
      : session.isMistakeDrill
        ? `再练这 ${total} 道易错题 · 重新打乱`
        : session.isSampled
          ? '再来一轮 · 重新抽取'
          : '再来一轮 · 重新打乱';
    dom.wrongOnlyBtn.disabled = wrong === 0;
    dom.wrongOnlyLabel.textContent = wrong === 0 ? '本轮没有错题' : `只刷本轮错题（${wrong} 题）`;

    const wrongRecords = session.answers.filter((record) => !record.correct);
    renderWrongSection(wrongRecords);

    showScreen('result');
    window.scrollTo(0, 0);
    try {
      dom.resultTitle.focus({ preventScroll: true });
    } catch (_error) {
      // 忽略
    }
  }

  function renderWrongSection(wrongRecords) {
    clear(dom.wrongSection);

    const head = el('div', 'wrong-head');
    const headCopy = el('div');
    headCopy.append(
      el('h2', '', '本轮错题'),
      el('p', '', wrongRecords.length ? '对照正确答案和已有解析，把每一道错题弄明白。' : '')
    );
    head.append(headCopy);
    if (wrongRecords.length) {
      head.append(el('span', 'wrong-count', `${wrongRecords.length} 道`));
    }
    dom.wrongSection.append(head);

    if (!wrongRecords.length) {
      const empty = el('div', 'empty-wrong');
      empty.append(el('span', 'empty-wrong-icon', '✓'));
      const copy = el('div');
      copy.append(
        el('strong', '', '本轮没有错题，漂亮！'),
        el('span', '', '可以返回课程换个范围，或者再来一轮保持手感。')
      );
      empty.append(copy);
      dom.wrongSection.append(empty);
      return;
    }

    const list = el('div', 'review-list');
    wrongRecords.forEach((record, index) => {
      list.append(buildReviewItem(record, index));
    });
    dom.wrongSection.append(list);
  }

  function buildReviewItem(record, index) {
    const question = record.question;
    const selected = record.selected;
    const article = el('article', 'review-item');

    const top = el('div', 'review-top');
    top.append(
      el('span', 'review-index', `错题 ${index + 1}`),
      el('span', 'pill pill-section', question.section),
      el('span', `pill pill-type type-${question.type}`, TYPE_LABELS[question.type] || '题目')
    );
    if (question.topic) top.append(el('span', 'review-topic', question.topic));
    article.append(top);

    article.append(el('h3', 'review-stem', question.stem));
    const figures = el('div', 'question-figures');
    fillStemFigures(figures, question, 'lazy');
    if (!figures.hidden) article.append(figures);

    const options = el('div', 'review-options');
    question.options.forEach((option) => {
      const isCorrectOption = question.answer.includes(option.key);
      const isChosen = selected.includes(option.key);
      const row = el('div', 'review-option');
      let mark = '';

      if (question.type === 'multiple') {
        if (isCorrectOption && isChosen) {
          row.classList.add('is-correct');
          mark = '✓';
        } else if (isCorrectOption && !isChosen) {
          row.classList.add('is-missed');
          mark = '漏选';
        } else if (!isCorrectOption && isChosen) {
          row.classList.add('is-wrong');
          mark = '✕';
        } else {
          row.classList.add('is-dimmed');
        }
      } else if (isCorrectOption) {
        row.classList.add('is-correct');
        mark = '✓';
      } else if (isChosen) {
        row.classList.add('is-wrong');
        mark = '✕';
      } else {
        row.classList.add('is-dimmed');
      }

      row.append(
        el('span', 'option-key', option.key),
        el('span', 'review-option-text', option.text),
        el('span', 'review-option-mark', mark)
      );
      options.append(row);
    });
    article.append(options);

    const compare = el('div', 'review-compare');
    const yours = el('div', 'compare-card compare-card--yours');
    yours.append(el('span', '', '你的答案'), el('strong', '', compactAnswer(question, selected)));
    const right = el('div', 'compare-card compare-card--correct');
    right.append(el('span', '', '正确答案'), el('strong', '', compactAnswer(question, question.answer)));
    compare.append(yours, right);
    article.append(compare);

    if (question.explanation) {
      const explanation = el('div', 'review-explanation');
      explanation.append(
        el('h4', '', '解析'),
        el('p', '', question.explanation)
      );
      if (question.explanationAdjusted) {
        explanation.append(el('p', 'explanation-note', '注：原文档此处的选项字母与题面不一致，已按题面对齐。'));
      }
      article.append(explanation);
    }

    return article;
  }

  /* ---------- 结果页操作 ---------- */

  function retrySameScope() {
    const session = state.session;
    if (!session) return;
    const course = COURSES.find((item) => item.id === session.courseId);
    if (!course) return;
    startSession(
      session.basePool,
      { course, scopeValue: session.scopeValue, scopeName: session.scopeName },
      {
        isWrongDrill: session.isWrongDrill,
        isMistakeDrill: session.isMistakeDrill,
        sourceTab: session.sourceTab || 'objective',
        drawCount: session.isSampled ? session.drawCount : null,
      }
    );
  }

  function startWrongOnly() {
    const session = state.session;
    if (!session) return;
    const wrongQuestions = session.answers
      .filter((record) => !record.correct)
      .map((record) => record.question);
    if (!wrongQuestions.length) return;
    const course = COURSES.find((item) => item.id === session.courseId);
    if (!course) return;
    startSession(
      wrongQuestions,
      { course, scopeValue: null, scopeName: '本轮错题' },
      { isWrongDrill: true, sourceTab: session.sourceTab || 'objective' }
    );
  }

  /* ---------- 键盘操作 ---------- */

  function handleKeydown(event) {
    if (state.screen !== 'quiz') return;
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;

    const session = state.session;
    const question = currentQuestion();
    if (!session || !question) return;

    const target = event.target;
    const key = event.key;

    if (key === 'Enter') {
      if (session.answered) {
        if (target instanceof Element && target.closest('#nextBtn, #quitBtn')) return;
        event.preventDefault();
        nextQuestion();
        return;
      }

      if (question.type === 'multiple') {
        if (target instanceof Element && target.closest('#confirmBtn')) return;
        if (session.selection.length > 0) {
          event.preventDefault();
          submitAnswer(session.selection.slice());
        }
      }
      return;
    }

    if (session.answered) return;

    let optionIndex = -1;
    const upper = key.length === 1 ? key.toUpperCase() : '';

    if (/^[1-9]$/.test(key)) {
      optionIndex = Number(key) - 1;
    } else if (question.type !== 'judge' && /^[A-Z]$/.test(upper)) {
      optionIndex = upper.charCodeAt(0) - 65;
    }

    if (optionIndex < 0 || optionIndex >= question.options.length) return;

    event.preventDefault();
    const optionKey = question.options[optionIndex].key;
    if (question.type === 'multiple') {
      handleOptionClick(optionKey);
    } else {
      submitAnswer([optionKey]);
    }
  }

  function handleCourseTabsKeydown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const tabs = Array.from(dom.courseTabs.querySelectorAll('.mode-tab'));
    if (tabs.length < 2) return;
    const index = tabs.indexOf(document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    const next = tabs[(index + offset + tabs.length) % tabs.length];
    next.focus();
    next.click();
  }

  /* ---------- 初始化与事件绑定 ---------- */

  function bindEvents() {
    dom.startBtn.addEventListener('click', startFromCourse);
    dom.questionCount.addEventListener('input', handleQuestionCountInput);
    dom.questionCount.addEventListener('blur', restoreQuestionCountControl);
    dom.questionCountAll.addEventListener('click', handleQuestionCountAll);
    dom.confirmBtn.addEventListener('click', () => {
      const session = state.session;
      if (!session || session.answered) return;
      submitAnswer(session.selection.slice());
    });
    dom.nextBtn.addEventListener('click', nextQuestion);
    dom.retryBtn.addEventListener('click', retrySameScope);
    dom.wrongOnlyBtn.addEventListener('click', startWrongOnly);
    dom.backToCourseBtn.addEventListener('click', () => returnToCourse());
    dom.backToPortalBtn.addEventListener('click', goPortal);
    dom.resultMistakeBtn.addEventListener('click', () => returnToCourse('mistakes'));
    dom.startMistakeBtn.addEventListener('click', startMistakePractice);
    dom.mistakeClearBtn.addEventListener('click', clearCourseMistakes);
    dom.goObjectiveFromMistakesBtn.addEventListener('click', () => switchCourseTab('objective'));
    dom.quitBtn.addEventListener('click', () => {
      if (!state.session) return;
      if (window.confirm('确定退出本轮练习吗？当前进度不会保留。')) {
        returnToCourse();
      }
    });

    dom.subjectiveSearch.addEventListener('input', () => {
      const course = currentCourse();
      if (!course || !course.subjective || state.screen !== 'course' || state.courseTab !== 'subjective') return;
      const filters = subjectiveFiltersFor(course);
      filters.query = dom.subjectiveSearch.value;
      applySubjectiveFilters(course.id);
    });
    dom.subjectiveClearBtn.addEventListener('click', clearSubjectiveFilters);
    dom.subjectiveEmptyClearBtn.addEventListener('click', clearSubjectiveFilters);
    dom.courseTabs.addEventListener('keydown', handleCourseTabsKeydown);
    document.addEventListener('keydown', handleKeydown);
  }

  function init() {
    loadMistakeBook();
    bindEvents();
    renderPortal();
    showScreen('portal');
  }

  init();
})();
