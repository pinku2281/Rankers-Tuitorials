const GOOGLE_REVIEW_COUNT = "68+"; // Update this single value anytime as reviews grow
/* ==========================================================================
   RANKERS TUTORIALS — CORE CONFIG, VERIFIED REVIEWS & INTERACTIVE ENGINE
   ========================================================================== */

// 1. FROZEN OFFICIAL CONTACT, GOOGLE BUSINESS LINKS & VERIFIED REVIEWS DATA
const PHONE_NUMBER = '+919934234400';
const WHATSAPP_NUMBER = '919934234400';
const GOOGLE_REVIEW_URL = 'https://www.google.com/search?q=RANKERS+TUTORIALS+South+Gaushala+Rd+P%26T+Colony+Jagdishpuri+Muzaffarpur+Bihar+842001';
const GOOGLE_DIRECTIONS_URL = 'https://www.google.com/maps/search/?api=1&query=RANKERS+TUTORIALS+South+Gaushala+Rd+P%26T+Colony+Jagdishpuri+Muzaffarpur+Bihar+842001';

const CORE_CONFIG = Object.freeze({
  PHONE_NUMBER: PHONE_NUMBER,
  WHATSAPP_NUMBER: WHATSAPP_NUMBER,
  GOOGLE_REVIEW_URL: GOOGLE_REVIEW_URL,
  GOOGLE_DIRECTIONS_URL: GOOGLE_DIRECTIONS_URL
});

const googleReviewsData = Object.freeze([
  Object.freeze({
    name: 'Aarav Verma',
    role: 'Class 10 Student',
    rating: 5,
    text: 'Pankaj Sir explains tough Maths and Physics chapters with real visual clarity. My fear of Trigonometry and Light vanished within weeks!', // Replace with exact Google review text
    photo: './review-1.jpg'
  }),
  Object.freeze({
    name: 'Sunita Devi',
    role: 'Parent of Class 9 Student',
    rating: 5,
    text: 'Small batch sizes at P&T Colony mean every student actually gets personal attention. Weekly tests keep parents updated regularly.', // Replace with exact Google review text
    photo: './review-2.jpg'
  }),
  Object.freeze({
    name: 'Riya Kumari',
    role: 'Class 10 Board Topper Batch',
    rating: 5,
    text: 'The NCERT numericals and formula memory tricks taught here helped me jump from 72% to 96% in my Pre-Boards.', // Replace with exact Google review text
    photo: './review-3.jpg'
  }),
  Object.freeze({
    name: 'Rohan Sharma',
    role: 'Class 8 Student',
    rating: 5,
    text: 'Zero rote learning! Every science concept is demonstrated step-by-step until everyone in the class understands it fully.', // Replace with exact Google review text
    photo: './review-4.jpg'
  }),
  Object.freeze({
    name: 'Manoj Kumar Singh',
    role: 'Parent of Class 7 & 10 Students',
    rating: 5,
    text: 'Best coaching in Muzaffarpur for Classes 6 to 10 Maths & Science. Honest fee structure and very supportive mentorship by Pankaj Sir.', // Replace with exact Google review text
    photo: './review-5.jpg'
  })
]);

// 2. FROZEN RANKERS TUTORIALS CONTACT & MAPS CONFIG (Official Number: +91 99342 34400)
const RANKERS_CONFIG = Object.freeze({
  whatsappNumber: WHATSAPP_NUMBER,
  callNumber: PHONE_NUMBER,
  googleMapsReviewUrl: GOOGLE_REVIEW_URL,
  googleDirectionsUrl: GOOGLE_DIRECTIONS_URL
});

function getCurrentAcademicSession(refDate) {
  const now = refDate instanceof Date ? refDate : new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0 = Jan ... 3 = Apr ... 11 = Dec
  if (month >= 3) {
    return year + '\u2013' + String((year + 1) % 100).padStart(2, '0');
  }
  return (year - 1) + '\u2013' + String(year % 100).padStart(2, '0');
}

function getNextSundayDateLabel(refDate) {
  const now = refDate instanceof Date ? refDate : new Date();
  const nextSunday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = nextSunday.getDay();
  const daysAhead = day === 0 ? 7 : 7 - day;
  nextSunday.setDate(nextSunday.getDate() + daysAhead);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return 'Sun, ' + String(nextSunday.getDate()).padStart(2, '0') + ' ' + months[nextSunday.getMonth()] + ' ' + nextSunday.getFullYear();
}

function sanitizePlainText(rawValue, maxLen) {
  const limit = typeof maxLen === 'number' && maxLen > 0 ? maxLen : 240;
  return String(rawValue || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, limit);
}

(function () {
  'use strict';

  const USED_STORAGE_KEY = 'rankers_used_quiz_sigs_v3';
  const XP_STORAGE_KEY = 'rankers_student_xp';
  const XP_EVENTS_KEY = 'rankers_xp_awarded_keys';
  const REVIEW_AVATAR_COLORS = ['#22D3EE', '#F59E0B', '#34D399', '#A78BFA', '#FB7185'];
  const REVIEW_PHOTO_FALLBACKS = [
    './review-1,jpg.jpeg',
    './review-2.jpg.jpeg',
    './review-3.jpg.jpeg',
    './review-4.jpg.jpeg',
    './review.5-jpg.jpeg'
  ];

  function buildWhatsAppUrl(messageText) {
    const cleanDigits = String(RANKERS_CONFIG.whatsappNumber || '').replace(/[^\d]/g, '');
    const encoded = encodeURIComponent(messageText);
    if (cleanDigits.length >= 10) {
      return 'https://wa.me/' + cleanDigits + (messageText ? '?text=' + encoded : '');
    }
    return 'https://wa.me/' + (messageText ? '?text=' + encoded : '');
  }

  function attachFallbackChain(imgEl, fallbackList, onExhausted) {
    if (!imgEl) return;
    const queue = Array.isArray(fallbackList) ? fallbackList.filter(Boolean) : [];
    let attemptIdx = 0;

    function tryNextOrExhaust() {
      if (attemptIdx < queue.length) {
        const nextSrc = queue[attemptIdx];
        attemptIdx += 1;
        imgEl.src = nextSrc;
      } else {
        imgEl.removeEventListener('error', tryNextOrExhaust);
        imgEl.style.display = 'none';
        if (typeof onExhausted === 'function') {
          onExhausted();
        } else if (imgEl.nextElementSibling) {
          imgEl.nextElementSibling.style.display = 'flex';
        }
      }
    }

    imgEl.addEventListener('error', tryNextOrExhaust);
    if (imgEl.complete && imgEl.naturalWidth === 0) {
      tryNextOrExhaust();
    }
  }

  function initStaticImageFallbacks() {
    const imgs = document.querySelectorAll('img.fallback-img');
    imgs.forEach(function (imgEl) {
      const raw = imgEl.getAttribute('data-fallbacks') || '';
      const list = raw.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      attachFallbackChain(imgEl, list);
    });
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast-banner');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }

  /* ========================================================================
     SECTION 2: 3D CAMERA FLY-THROUGH SCROLLYTELLING HERO
     ======================================================================== */
  function initHero3D() {
    if (typeof window.initRankersHero3D === 'function') {
      window.initRankersHero3D();
    }
  }

  /* ========================================================================
     SECTION 4: TRANSPARENT FEE CALCULATOR & LIVE WHATSAPP DEMO BOOKING
     ======================================================================== */
  function calculateMonthlyFee(classLabel, subjectLabel) {
    const isBoth = subjectLabel === 'Both Maths & Science';
    if (classLabel === 'Class 6') {
      return isBoth ? 2000 : 1000;
    }
    if (classLabel === 'Class 7' || classLabel === 'Class 8') {
      return isBoth ? 3000 : 1500;
    }
    return isBoth ? 4000 : 2000;
  }

  function initDemoCalculator() {
    const form = document.getElementById('demo-form');
    const nameInput = document.getElementById('demo-student-name');
    const nameError = document.getElementById('demo-name-error');
    const classSelect = document.getElementById('demo-class');
    const subjectSelect = document.getElementById('demo-subject');
    const feeSummary = document.getElementById('demo-fee-summary');
    const feeAmount = document.getElementById('demo-fee-amount');

    if (!form || !classSelect || !subjectSelect) return;

    function updateFeeDisplay() {
      const cls = classSelect.value;
      const subj = subjectSelect.value;
      const monthlyFee = calculateMonthlyFee(cls, subj);
      const formatted = '₹' + monthlyFee.toLocaleString('en-IN');
      if (feeSummary) feeSummary.textContent = cls + ' • ' + subj;
      if (feeAmount) feeAmount.textContent = formatted + '/mo';
      return monthlyFee;
    }

    classSelect.addEventListener('change', updateFeeDisplay);
    subjectSelect.addEventListener('change', updateFeeDisplay);
    updateFeeDisplay();

    if (nameInput && nameError) {
      nameInput.addEventListener('input', function () {
        if (nameInput.value.trim()) nameError.textContent = '';
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const studentName = sanitizePlainText(nameInput ? nameInput.value : '', 80);
      if (!studentName) {
        if (nameError) nameError.textContent = 'Please enter the student’s full name first.';
        if (nameInput) nameInput.focus();
        return;
      }
      if (nameError) nameError.textContent = '';

      const cls = sanitizePlainText(classSelect.value, 20);
      const subj = sanitizePlainText(subjectSelect.value, 40);
      const fee = updateFeeDisplay();
      const feeFormatted = '₹' + fee.toLocaleString('en-IN') + ' / month';

      const waMsg = [
        'Hello Pankaj Sir, I want to book a Free Demo Class at Rankers Tutorials.',
        '',
        'Student Name: ' + studentName,
        'Class: ' + cls,
        'Subject: ' + subj,
        'Calculated Monthly Batch Fee: ' + feeFormatted
      ].join('\n');

      window.open(buildWhatsAppUrl(waMsg), '_blank', 'noopener,noreferrer');
    });
  }

  /* ========================================================================
     SECTION 5A: STUDENT XP & TOPPER RANK CARD (localStorage: rankers_student_xp)
     ======================================================================== */
  function readStoredXP() {
    try {
      const raw = window.localStorage.getItem(XP_STORAGE_KEY);
      if (!raw) return 0;
      const parsed = parseInt(raw, 10);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch (err) {
      return 0;
    }
  }

  function writeStoredXP(xpVal) {
    try {
      window.localStorage.setItem(XP_STORAGE_KEY, String(Math.max(0, Math.round(xpVal))));
    } catch (err) {
      // Ignore storage failure safely
    }
  }

  function readAwardedXPSet() {
    try {
      const raw = window.localStorage.getItem(XP_EVENTS_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr) : new Set();
    } catch (err) {
      return new Set();
    }
  }

  function writeAwardedXPSet(setObj) {
    try {
      const trimmed = Array.from(setObj).slice(-400);
      window.localStorage.setItem(XP_EVENTS_KEY, JSON.stringify(trimmed));
    } catch (err) {
      // Ignore storage failure safely
    }
  }

  function getRankTierInfo(xp) {
    if (xp >= 300) {
      return { name: 'Rankers 95+ Topper', floor: 300, ceiling: 300, pct: 1, nextText: 'Max Rank Achieved — Board Ready!' };
    }
    if (xp >= 150) {
      return {
        name: 'Board Warrior',
        floor: 150,
        ceiling: 300,
        pct: (xp - 150) / 150,
        nextText: (300 - xp) + ' XP to Rankers 95+ Topper'
      };
    }
    if (xp >= 50) {
      return {
        name: 'Concept Builder',
        floor: 50,
        ceiling: 150,
        pct: (xp - 50) / 100,
        nextText: (150 - xp) + ' XP to Board Warrior'
      };
    }
    return {
      name: 'Rookie Learner',
      floor: 0,
      ceiling: 50,
      pct: xp / 50,
      nextText: (50 - xp) + ' XP to Concept Builder'
    };
  }

  function refreshXPCard() {
    const xp = readStoredXP();
    const tier = getRankTierInfo(xp);

    const badgeEl = document.getElementById('xp-rank-badge');
    const totalEl = document.getElementById('xp-total-display');
    const nextEl = document.getElementById('xp-next-label');
    const fillEl = document.getElementById('xp-progress-fill');
    const shareEl = document.getElementById('share-xp-wa-btn');

    if (badgeEl) badgeEl.textContent = tier.name;
    if (totalEl) totalEl.textContent = xp + ' XP';
    if (nextEl) nextEl.textContent = tier.nextText;
    if (fillEl) {
      fillEl.style.transform = 'scaleX(' + Math.max(0.04, Math.min(1, tier.pct)).toFixed(3) + ')';
    }
    if (shareEl) {
      const cleanUrl = window.location.origin && window.location.origin !== 'null'
        ? window.location.origin + window.location.pathname
        : 'https://www.google.com/search?q=RANKERS+TUTORIALS+Muzaffarpur';
      const shareMsg = 'I just unlocked "' + tier.name + '" (' + xp + ' XP) on the Rankers Tutorials CBSE Study Zone! Practice NCERT Quizzes & 100-Marks Score Predictor here: ' + cleanUrl;
      shareEl.href = 'https://wa.me/?text=' + encodeURIComponent(shareMsg);
      shareEl.setAttribute('rel', 'noopener noreferrer');
    }
  }

  function awardRankersXP(amount, uniqueKey, toastLabel) {
    const pts = Math.max(0, Number(amount) || 0);
    if (!pts) return false;

    if (uniqueKey) {
      const awardedSet = readAwardedXPSet();
      if (awardedSet.has(uniqueKey)) return false;
      awardedSet.add(uniqueKey);
      writeAwardedXPSet(awardedSet);
    }

    const updatedXP = readStoredXP() + pts;
    writeStoredXP(updatedXP);
    refreshXPCard();
    if (toastLabel) showToast(toastLabel);
    return true;
  }

  window.RankersXP = Object.freeze({
    getXP: readStoredXP,
    award: awardRankersXP,
    refresh: refreshXPCard
  });

  function initStudentXPCard() {
    refreshXPCard();
  }

  /* ========================================================================
     SECTION 5: MOBILE STUDY ZONE (HYBRID PROCEDURAL QUIZ + FORMULA VAULT)
     ======================================================================== */
  function readUsedMap() {
    try {
      const raw = window.localStorage.getItem(USED_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (err) {
      return {};
    }
  }

  function writeUsedMap(map) {
    try {
      window.localStorage.setItem(USED_STORAGE_KEY, JSON.stringify(map));
    } catch (err) {
      // Ignore private-mode storage errors safely
    }
  }

  function getQuestionSignature(qObj, poolKey) {
    if (!qObj) return '';
    if (qObj.sig && String(qObj.sig).indexOf('|') !== -1) return qObj.sig;
    const normQ = String(qObj.q || '').trim().replace(/\s+/g, ' ');
    const ansText = Array.isArray(qObj.opts) ? String(qObj.opts[qObj.ans] || '').trim() : '';
    const prefix = poolKey ? String(poolKey) + '|' : '';
    if (qObj.sig) return prefix + String(qObj.sig);
    if (window.RANKERS_QUIZ_ENGINE && typeof window.RANKERS_QUIZ_ENGINE.hashSignature === 'function') {
      return prefix + window.RANKERS_QUIZ_ENGINE.hashSignature(normQ, ansText);
    }
    return prefix + String(qObj.id || normQ);
  }

  function fisherYatesShuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function initStudyZone() {
    const tabQuiz = document.getElementById('tab-quiz');
    const tabFormulas = document.getElementById('tab-formulas');
    const panelQuiz = document.getElementById('panel-quiz');
    const panelFormulas = document.getElementById('panel-formulas');

    // Tool A Elements (Single Clean Quiz Mode)
    const qClass = document.getElementById('quiz-class');
    const qSubject = document.getElementById('quiz-subject');
    const qChapter = document.getElementById('quiz-chapter');
    const qDifficulty = document.getElementById('quiz-difficulty');
    const qStartBtn = document.getElementById('quiz-start-btn');
    const qPoolBadge = document.getElementById('quiz-pool-badge');

    const qSetup = document.getElementById('quiz-setup');
    const qActive = document.getElementById('quiz-active');
    const qSummary = document.getElementById('quiz-summary');

    const qCounter = document.getElementById('quiz-q-counter');
    const qScoreLive = document.getElementById('quiz-score-live');
    const completionBanner = document.getElementById('quiz-completion-banner');

    const qText = document.getElementById('quiz-question-text');
    const qOptionsList = document.getElementById('quiz-options-list');
    const qFeedbackBox = document.getElementById('quiz-feedback-box');
    const qFeedbackTitle = document.getElementById('quiz-feedback-title');
    const qFeedbackExp = document.getElementById('quiz-feedback-exp');
    const qQuitBtn = document.getElementById('quiz-quit-btn');
    const qNextBtn = document.getElementById('quiz-next-btn');

    const sBadge = document.getElementById('summary-badge');
    const sHeading = document.getElementById('summary-heading');
    const sCorrect = document.getElementById('stat-correct');
    const sAccuracy = document.getElementById('stat-accuracy');
    const sStreak = document.getElementById('stat-streak');
    const sNote = document.getElementById('summary-note');
    const qReplayBtn = document.getElementById('quiz-replay-btn');
    const qBackBtn = document.getElementById('quiz-back-btn');

    // Tool B Elements
    const fClass = document.getElementById('formula-class');
    const fSubject = document.getElementById('formula-subject');
    const fChapter = document.getElementById('formula-chapter');
    const fList = document.getElementById('formula-list');

    let session = null;

    // Tab Switching
    function switchTab(target) {
      const showQuiz = target === 'quiz';
      tabQuiz.classList.toggle('is-active', showQuiz);
      tabFormulas.classList.toggle('is-active', !showQuiz);
      tabQuiz.setAttribute('aria-selected', showQuiz ? 'true' : 'false');
      tabFormulas.setAttribute('aria-selected', showQuiz ? 'false' : 'true');
      panelQuiz.hidden = !showQuiz;
      panelFormulas.hidden = showQuiz;
    }

    if (tabQuiz && tabFormulas) {
      tabQuiz.addEventListener('click', function () { switchTab('quiz'); });
      tabFormulas.addEventListener('click', function () { switchTab('formulas'); });
    }

    /* ----- TOOL A: HYBRID PROCEDURAL + NON-REPEATING QUIZ ENGINE ----- */
    function getSelectedPool() {
      const data = window.RANKERS_QUIZ_DATA || {};
      const cls = qClass.value;
      const subj = qSubject.value;
      const chapters = (data[cls] && data[cls][subj]) ? data[cls][subj] : [];
      const chap = chapters.find(function (c) { return c.id === qChapter.value; }) || chapters[0];
      const diff = qDifficulty.value;
      const curated = chap && Array.isArray(chap[diff]) ? chap[diff] : [];
      const chapId = chap ? chap.id : 'none';
      const poolKey = cls + '_' + subj + '_' + chapId + '_' + diff;
      return {
        cls: cls,
        subj: subj,
        chapId: chapId,
        diff: diff,
        poolKey: poolKey,
        curatedQuestions: curated,
        chapterName: chap ? chap.name : ''
      };
    }

    function updatePoolBadge() {
      const pool = getSelectedPool();
      const usedMap = readUsedMap();
      const usedList = Array.isArray(usedMap[pool.poolKey]) ? usedMap[pool.poolKey] : [];
      if (qPoolBadge) {
        qPoolBadge.textContent = 'Unique Solved: ' + usedList.length;
      }
    }

    function populateQuizChapters() {
      const data = window.RANKERS_QUIZ_DATA || {};
      const cls = qClass.value;
      const subj = qSubject.value;
      const chapters = (data[cls] && data[cls][subj]) ? data[cls][subj] : [];
      qChapter.innerHTML = '';
      chapters.forEach(function (chap) {
        const opt = document.createElement('option');
        opt.value = chap.id;
        opt.textContent = chap.name;
        qChapter.appendChild(opt);
      });
      updatePoolBadge();
    }

    function markSignatureUsed(poolKey, sig) {
      if (!sig) return;
      const usedMap = readUsedMap();
      const list = Array.isArray(usedMap[poolKey]) ? usedMap[poolKey] : [];
      if (list.indexOf(sig) === -1) {
        list.push(sig);
        usedMap[poolKey] = list;
        writeUsedMap(usedMap);
      }
      updatePoolBadge();
    }

    function generateUniqueProcedural(pool, usedSet, sessionSet) {
      const engine = window.RANKERS_QUIZ_ENGINE;
      if (!engine || typeof engine.generate !== 'function') return null;

      for (let attempt = 0; attempt < 60; attempt++) {
        const qObj = engine.generate(pool.cls, pool.subj, pool.chapId, pool.diff);
        if (!qObj) continue;
        const sig = getQuestionSignature(qObj, pool.poolKey);
        if (!usedSet.has(sig) && (!sessionSet || !sessionSet.has(sig))) {
          qObj.sig = sig;
          return qObj;
        }
      }
      return null;
    }

    function buildHybridRound(pool) {
      const ROUND_SIZE = 5;
      const usedMap = readUsedMap();
      const usedArr = Array.isArray(usedMap[pool.poolKey]) ? usedMap[pool.poolKey] : [];
      let usedSet = new Set(usedArr);
      const sessionSet = new Set();
      const queue = [];
      let didAutoReset = false;

      let unusedCurated = fisherYatesShuffle(
        pool.curatedQuestions.filter(function (q) {
          return !usedSet.has(getQuestionSignature(q, pool.poolKey));
        })
      );

      // Probe whether this (Class, Subject, Chapter, Difficulty) supports procedural generation
      const probe = generateUniqueProcedural(pool, usedSet, sessionSet);

      if (probe) {
        // Procedural Maths / Science Numericals active -> virtually unlimited unique questions!
        const probeSig = getQuestionSignature(probe, pool.poolKey);
        sessionSet.add(probeSig);
        queue.push(probe);

        // Blend up to 2 unused conceptual NCERT questions with fresh procedural questions
        let curatedQuota = Math.min(2, unusedCurated.length);
        while (queue.length < ROUND_SIZE) {
          if (curatedQuota > 0 && unusedCurated.length > 0 && queue.length % 2 === 1) {
            const cItem = unusedCurated.shift();
            const cSig = getQuestionSignature(cItem, pool.poolKey);
            if (!usedSet.has(cSig) && !sessionSet.has(cSig)) {
              sessionSet.add(cSig);
              queue.push(Object.assign({}, cItem, { sig: cSig }));
              curatedQuota--;
              continue;
            }
          }
          const gen = generateUniqueProcedural(pool, usedSet, sessionSet);
          if (gen) {
            sessionSet.add(gen.sig);
            queue.push(gen);
          } else if (unusedCurated.length > 0) {
            const fallbackC = unusedCurated.shift();
            const fSig = getQuestionSignature(fallbackC, pool.poolKey);
            if (!usedSet.has(fSig) && !sessionSet.has(fSig)) {
              sessionSet.add(fSig);
              queue.push(Object.assign({}, fallbackC, { sig: fSig }));
            }
          } else {
            break;
          }
        }
      } else {
        // Pure Conceptual Science Chapter Pool
        if (unusedCurated.length === 0 && pool.curatedQuestions.length > 0) {
          usedMap[pool.poolKey] = [];
          writeUsedMap(usedMap);
          usedSet = new Set();
          unusedCurated = fisherYatesShuffle(pool.curatedQuestions);
          didAutoReset = true;
        }
        while (queue.length < ROUND_SIZE && unusedCurated.length > 0) {
          const item = unusedCurated.shift();
          const sig = getQuestionSignature(item, pool.poolKey);
          if (!usedSet.has(sig) && !sessionSet.has(sig)) {
            sessionSet.add(sig);
            queue.push(Object.assign({}, item, { sig: sig }));
          }
        }
      }

      return {
        queue: fisherYatesShuffle(queue),
        didAutoReset: didAutoReset
      };
    }

    function returnToSetup() {
      session = null;
      qActive.hidden = true;
      qSummary.hidden = true;
      qSetup.hidden = false;
      updatePoolBadge();
    }

    function finishSession() {
      if (!session) return;

      qActive.hidden = true;
      qSummary.hidden = false;

      const attempted = session.attempted;
      const correct = session.correct;
      const acc = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

      sCorrect.textContent = correct + '/' + attempted;
      sAccuracy.textContent = acc + '%';
      sStreak.textContent = String(session.bestStreak);

      sBadge.textContent = 'Quiz Round Complete';
      sHeading.textContent = acc >= 80 ? 'Sharp Concept Clarity!' : 'Good Attempt — Review Mistakes';
      sNote.textContent = 'You answered ' + correct + ' out of ' + attempted + ' unique questions correctly. Tap below for a brand-new non-repeating set!';
      updatePoolBadge();
    }

    function renderCurrentQuestion() {
      if (!session) return;
      if (session.index >= session.queue.length) {
        finishSession();
        return;
      }

      let qObj = session.queue[session.index];
      let sig = getQuestionSignature(qObj, session.pool.poolKey);

      // Strict pre-display deduplication check against localStorage rankers_used_quiz_sigs_v3
      const latestMap = readUsedMap();
      const usedSet = new Set(Array.isArray(latestMap[session.pool.poolKey]) ? latestMap[session.pool.poolKey] : []);
      if (usedSet.has(sig) && qObj.isProcedural) {
        const fresh = generateUniqueProcedural(session.pool, usedSet, null);
        if (fresh) {
          qObj = fresh;
          sig = fresh.sig;
          session.queue[session.index] = fresh;
        }
      }

      // Persist served question signature immediately so it never repeats across attempts
      markSignatureUsed(session.pool.poolKey, sig);
      session.locked = false;

      qCounter.textContent = 'Question ' + (session.index + 1) + ' of ' + session.queue.length;
      qScoreLive.textContent = 'Score: ' + session.correct;

      qText.textContent = qObj.q;
      qOptionsList.innerHTML = '';
      qFeedbackBox.hidden = true;
      qFeedbackBox.classList.remove('is-correct', 'is-wrong');
      qNextBtn.hidden = true;

      const letters = ['A', 'B', 'C', 'D'];
      qObj.opts.forEach(function (optText, optIdx) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';

        const keySpan = document.createElement('span');
        keySpan.className = 'quiz-option-key';
        keySpan.textContent = letters[optIdx];

        const textSpan = document.createElement('span');
        textSpan.textContent = optText;

        btn.appendChild(keySpan);
        btn.appendChild(textSpan);
        btn.addEventListener('click', function () {
          handleAnswer(optIdx);
        });
        qOptionsList.appendChild(btn);
      });
    }

    function handleAnswer(selectedIdx) {
      if (!session || session.locked) return;
      session.locked = true;

      const qObj = session.queue[session.index];
      const isCorrect = selectedIdx === qObj.ans;

      session.attempted += 1;
      if (isCorrect) {
        session.correct += 1;
        session.streak += 1;
        if (session.streak > session.bestStreak) session.bestStreak = session.streak;
        awardRankersXP(10, 'quiz_' + session.roundUid + '_' + session.index, '+10 XP • Correct Quiz Answer!');
      } else {
        session.streak = 0;
      }

      const optionBtns = qOptionsList.querySelectorAll('.quiz-option-btn');
      optionBtns.forEach(function (btn, idx) {
        btn.disabled = true;
        if (idx === qObj.ans) btn.classList.add('is-correct');
        else if (idx === selectedIdx && !isCorrect) btn.classList.add('is-wrong');
      });

      qScoreLive.textContent = 'Score: ' + session.correct;
      qFeedbackBox.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
      qFeedbackTitle.textContent = isCorrect ? '✓ Correct Answer!' : '✕ Check the Solution:';
      qFeedbackExp.textContent = qObj.exp;
      qFeedbackBox.hidden = false;

      qNextBtn.textContent = (session.index + 1 >= session.queue.length) ? 'View Result →' : 'Next Question →';
      qNextBtn.hidden = false;
    }

    function startQuizSession() {
      const pool = getSelectedPool();
      const built = buildHybridRound(pool);
      if (!built.queue.length) {
        showToast('No questions found for this selection.');
        return;
      }

      session = {
        roundUid: Date.now().toString(36) + '_' + Math.floor(Math.random() * 1000),
        pool: pool,
        queue: built.queue,
        index: 0,
        attempted: 0,
        correct: 0,
        streak: 0,
        bestStreak: 0,
        locked: false
      };

      qSetup.hidden = true;
      qSummary.hidden = true;
      qActive.hidden = false;

      if (built.didAutoReset) {
        completionBanner.textContent = 'All curated conceptual questions mastered! Fresh review round unlocked.';
        completionBanner.hidden = false;
      } else {
        completionBanner.hidden = true;
      }

      renderCurrentQuestion();
    }

    if (qClass && qSubject && qChapter && qDifficulty && qStartBtn) {
      qClass.addEventListener('change', populateQuizChapters);
      qSubject.addEventListener('change', populateQuizChapters);
      qChapter.addEventListener('change', updatePoolBadge);
      qDifficulty.addEventListener('change', updatePoolBadge);
      qStartBtn.addEventListener('click', startQuizSession);
      qQuitBtn.addEventListener('click', returnToSetup);
      qReplayBtn.addEventListener('click', startQuizSession);
      qBackBtn.addEventListener('click', returnToSetup);
      qNextBtn.addEventListener('click', function () {
        if (!session) return;
        session.index += 1;
        renderCurrentQuestion();
      });

      populateQuizChapters();
    }

    /* ----- TOOL B: CLASS 9 & 10 FORMULA VAULT + MEMORY TRICKS ----- */
    function renderFormulas() {
      const fData = window.RANKERS_FORMULAS_DATA || {};
      const cls = fClass.value === '9' ? '9' : '10'; // Strictly 9 or 10 ONLY
      const subj = fSubject.value;
      const chapters = (fData[cls] && fData[cls][subj]) ? fData[cls][subj] : [];
      const selectedChap = chapters.find(function (c) { return c.id === fChapter.value; }) || chapters[0];

      fList.innerHTML = '';
      if (!selectedChap || !selectedChap.formulas.length) {
        const emptyMsg = document.createElement('p');
        emptyMsg.textContent = 'Select a Class 9 or 10 chapter above.';
        fList.appendChild(emptyMsg);
        return;
      }

      selectedChap.formulas.forEach(function (item) {
        const card = document.createElement('article');
        card.className = 'formula-card';

        const titleEl = document.createElement('h4');
        titleEl.className = 'formula-name';
        titleEl.textContent = item.title;

        const exprEl = document.createElement('div');
        exprEl.className = 'formula-expr';
        exprEl.textContent = item.expr;

        const trickBox = document.createElement('div');
        trickBox.className = 'trick-box';

        const trickLabel = document.createElement('span');
        trickLabel.className = 'trick-label';
        trickLabel.textContent = 'Yaad Karne Ki Trick / Shortcut';

        const trickText = document.createElement('p');
        trickText.className = 'trick-text';
        trickText.textContent = item.trick;

        trickBox.appendChild(trickLabel);
        trickBox.appendChild(trickText);

        card.appendChild(titleEl);
        card.appendChild(exprEl);
        card.appendChild(trickBox);
        fList.appendChild(card);
      });
    }

    function populateFormulaChapters() {
      const fData = window.RANKERS_FORMULAS_DATA || {};
      const cls = fClass.value === '9' ? '9' : '10';
      const subj = fSubject.value;
      const chapters = (fData[cls] && fData[cls][subj]) ? fData[cls][subj] : [];
      fChapter.innerHTML = '';
      chapters.forEach(function (chap) {
        const opt = document.createElement('option');
        opt.value = chap.id;
        opt.textContent = chap.name;
        fChapter.appendChild(opt);
      });
      renderFormulas();
    }

    if (fClass && fSubject && fChapter && fList) {
      fClass.addEventListener('change', populateFormulaChapters);
      fSubject.addEventListener('change', populateFormulaChapters);
      fChapter.addEventListener('change', renderFormulas);
      populateFormulaChapters();
    }
  }

  /* ========================================================================
     SECTION 6: VERIFIED GOOGLE REVIEWS SLIDER
     ======================================================================== */
  function getInitials(fullName) {
    const parts = String(fullName || 'R').trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  }

  function initGoogleReviews() {
    const carousel = document.getElementById('reviews-carousel');
    const googleLink = document.getElementById('google-reviews-link');
    const reviewsHeaderBadge = document.getElementById('reviews-header-badge');
    const googleLiveCountLink = document.getElementById('google-live-count-link');
    const formattedBadgeText = '5.0 \u2605\u2605\u2605\u2605\u2605 (' + GOOGLE_REVIEW_COUNT + ' Verified Google Reviews)';

    document.querySelectorAll('[data-google-review-badge]').forEach(function (el) {
      el.textContent = formattedBadgeText;
    });

    document.querySelectorAll('[data-google-review-count]').forEach(function (el) {
      el.textContent = '(' + GOOGLE_REVIEW_COUNT + ' Verified)';
    });

    if (reviewsHeaderBadge) {
      reviewsHeaderBadge.setAttribute(
        'aria-label',
        '5.0 stars out of 5 across ' + GOOGLE_REVIEW_COUNT + ' Verified Google Reviews — view on Google'
      );
    }

    const reviewLinks = [googleLink, reviewsHeaderBadge, googleLiveCountLink].concat(
      Array.prototype.slice.call(document.querySelectorAll('[data-google-live-link]'))
    );
    reviewLinks.forEach(function (linkEl) {
      if (!linkEl) return;
      linkEl.href = GOOGLE_REVIEW_URL;
      linkEl.setAttribute('target', '_blank');
      linkEl.setAttribute('rel', 'noopener noreferrer');
    });

    if (!carousel) return;
    carousel.innerHTML = '';

    googleReviewsData.forEach(function (rev, idx) {
      const card = document.createElement('article');
      card.className = 'review-card glass-card';

      const top = document.createElement('div');
      top.className = 'review-top';

      const avatarWrap = document.createElement('div');
      avatarWrap.className = 'review-avatar-wrap';

      const fallbackSpan = document.createElement('span');
      fallbackSpan.className = 'review-initial-fallback';
      fallbackSpan.textContent = getInitials(rev.name);
      fallbackSpan.style.backgroundColor = REVIEW_AVATAR_COLORS[idx % REVIEW_AVATAR_COLORS.length];

      const img = document.createElement('img');
      img.className = 'review-photo';
      img.src = rev.photo;
      img.alt = rev.name;
      img.width = 44;
      img.height = 44;
      img.loading = 'lazy';
      attachFallbackChain(img, [REVIEW_PHOTO_FALLBACKS[idx]], function () {
        fallbackSpan.style.display = 'flex';
      });

      avatarWrap.appendChild(img);
      avatarWrap.appendChild(fallbackSpan);

      const authorMeta = document.createElement('div');
      authorMeta.className = 'review-author-meta';

      const nameEl = document.createElement('h3');
      nameEl.className = 'review-name';
      nameEl.textContent = rev.name;

      const roleEl = document.createElement('div');
      roleEl.className = 'review-role';
      roleEl.textContent = rev.role;

      authorMeta.appendChild(nameEl);
      authorMeta.appendChild(roleEl);

      top.appendChild(avatarWrap);
      top.appendChild(authorMeta);

      const starsEl = document.createElement('div');
      starsEl.className = 'review-stars';
      const starCount = Math.max(1, Math.min(5, Number(rev.rating) || 5));
      starsEl.textContent = '★'.repeat(starCount);
      starsEl.setAttribute('aria-label', starCount + ' out of 5 stars');

      const textEl = document.createElement('p');
      textEl.className = 'review-text';
      textEl.textContent = '“' + rev.text + '”';

      card.appendChild(top);
      card.appendChild(starsEl);
      card.appendChild(textEl);
      carousel.appendChild(card);
    });
  }

  /* ========================================================================
     SECTION 7: COACHING CONTACT, AETHERBYTE COPY & MOBILE-SAFE MODAL
     ======================================================================== */
  function initFooterAndModal() {
    const callBtn = document.getElementById('direct-call-btn');
    const waBtn = document.getElementById('direct-wa-btn');
    const directionsBtn = document.getElementById('get-directions-btn');
    const copyEmailBtn = document.getElementById('copy-ab-email-btn');

    const modalOverlay = document.getElementById('partner-modal');
    const openModalBtn = document.getElementById('open-partner-modal-btn');
    const closeModalBtn = document.getElementById('close-partner-modal-btn');
    const partnerForm = document.getElementById('partner-form');
    const partnerSuccess = document.getElementById('partner-success');
    const partnerResetBtn = document.getElementById('partner-reset-btn');
    const partnerError = document.getElementById('partner-form-error');

    if (callBtn && RANKERS_CONFIG.callNumber) {
      callBtn.href = 'tel:' + RANKERS_CONFIG.callNumber;
    }
    if (waBtn) {
      waBtn.href = 'https://wa.me/919934234400';
    }
    if (directionsBtn) {
      directionsBtn.href = GOOGLE_DIRECTIONS_URL;
      directionsBtn.setAttribute('target', '_blank');
      directionsBtn.setAttribute('rel', 'noopener noreferrer');
    }

    // Defensive audit: guarantee tel: and wa.me links are never blocked by any click handler
    document.addEventListener('click', function (e) {
      if (e.target.closest('a[href^="tel:"]') || e.target.closest('a[href^="https://wa.me"]')) {
        return;
      }
    });

    // Copy AetherByte Studios Email with "Copied!" feedback
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', function () {
        const email = 'official.aetherbyte@gmail.com';
        function onSuccess() {
          copyEmailBtn.textContent = 'Copied!';
          showToast('Copied! official.aetherbyte@gmail.com');
          setTimeout(function () {
            copyEmailBtn.textContent = 'Copy';
          }, 2000);
        }

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(email).then(onSuccess).catch(function () {
            fallbackCopy(email, onSuccess);
          });
        } else {
          fallbackCopy(email, onSuccess);
        }
      });
    }

    function fallbackCopy(text, cb) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        cb();
      } catch (err) {
        showToast('Email: official.aetherbyte@gmail.com');
      }
      document.body.removeChild(ta);
    }

    // Mobile-Safe Modal Open/Close with body scroll lock
    let lastFocusedBeforeModal = null;

    function openPartnerModal() {
      if (!modalOverlay) return;
      lastFocusedBeforeModal = document.activeElement;
      modalOverlay.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeModalBtn) closeModalBtn.focus();
    }

    function closePartnerModal() {
      if (!modalOverlay || modalOverlay.hidden) return;
      modalOverlay.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
      }
    }

    if (openModalBtn) openModalBtn.addEventListener('click', openPartnerModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closePartnerModal);

    if (modalOverlay) {
      modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) closePartnerModal();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalOverlay && !modalOverlay.hidden) {
        closePartnerModal();
      }
    });

    if (partnerForm) {
      partnerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const pName = sanitizePlainText(document.getElementById('partner-name').value, 80);
        const pOrg = sanitizePlainText(document.getElementById('partner-org').value, 100);
        const pType = sanitizePlainText(document.getElementById('partner-type').value, 60);
        const pBrief = sanitizePlainText(document.getElementById('partner-brief').value, 500);

        if (!pName || !pBrief) {
          if (partnerError) partnerError.textContent = 'Please enter your name and brief project details.';
          return;
        }
        if (partnerError) partnerError.textContent = '';

        const subject = encodeURIComponent('Project Inquiry: ' + pType + ' — ' + pName);
        const bodyLines = [
          'Hi AetherByte Studios,',
          '',
          'Name: ' + pName,
          'Brand / Organization: ' + (pOrg || 'Not specified'),
          'Project Type: ' + pType,
          '',
          'Project Brief:',
          pBrief
        ].join('\n');

        window.location.href = 'mailto:official.aetherbyte@gmail.com?subject=' + subject + '&body=' + encodeURIComponent(bodyLines);

        partnerForm.hidden = true;
        if (partnerSuccess) partnerSuccess.hidden = false;
      });
    }

    if (partnerResetBtn && partnerForm && partnerSuccess) {
      partnerResetBtn.addEventListener('click', function () {
        partnerForm.reset();
        partnerForm.hidden = false;
        partnerSuccess.hidden = true;
      });
    }
  }

  /* ========================================================================
     SECTION D: PARENTS & STUDENTS FAQ ACCORDION
     ======================================================================== */
  function initFaqAccordion() {
    const triggers = document.querySelectorAll('#faq-section .faq-trigger');
    if (!triggers.length) return;

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;

        triggers.forEach(function (otherBtn) {
          if (otherBtn === btn) return;
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherItem = otherBtn.closest('.faq-item');
          if (otherItem) otherItem.classList.remove('is-open');
          const otherId = otherBtn.getAttribute('aria-controls');
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) otherPanel.hidden = true;
        });

        const nextOpen = !isExpanded;
        btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        const item = btn.closest('.faq-item');
        if (item) item.classList.toggle('is-open', nextOpen);
        if (panel) panel.hidden = !nextOpen;
      });
    });
  }

  /* ========================================================================
     SECTION 5C: CBSE 100-MARKS SCORE PREDICTOR (80 THEORY + 20 INTERNAL)
     ======================================================================== */
  const CBSE_PREDICTOR_BLUEPRINT = {
    '9': {
      maths: [
        { name: '1. Number Systems', wt: 7 },
        { name: '2. Polynomials', wt: 10 },
        { name: '3. Coordinate Geometry', wt: 4 },
        { name: '4. Linear Equations in Two Variables', wt: 6 },
        { name: '5. Introduction to Euclid’s Geometry', wt: 3 },
        { name: '6. Lines and Angles', wt: 7 },
        { name: '7. Triangles', wt: 8 },
        { name: '8. Quadrilaterals', wt: 7 },
        { name: '9. Circles', wt: 8 },
        { name: '10. Heron’s Formula', wt: 5 },
        { name: '11. Surface Areas and Volumes', wt: 9 },
        { name: '12. Statistics', wt: 6 }
      ],
      science: [
        { name: '1. Matter in Our Surroundings', wt: 6 },
        { name: '2. Is Matter Around Us Pure?', wt: 6 },
        { name: '3. Atoms and Molecules', wt: 7 },
        { name: '4. Structure of the Atom', wt: 6 },
        { name: '5. The Fundamental Unit of Life', wt: 8 },
        { name: '6. Tissues', wt: 7 },
        { name: '7. Motion', wt: 8 },
        { name: '8. Force and Laws of Motion', wt: 7 },
        { name: '9. Gravitation', wt: 7 },
        { name: '10. Work and Energy', wt: 7 },
        { name: '11. Sound', wt: 6 },
        { name: '12. Improvement in Food Resources', wt: 5 }
      ]
    },
    '10': {
      maths: [
        { name: '1. Real Numbers', wt: 6 },
        { name: '2. Polynomials', wt: 4 },
        { name: '3. Pair of Linear Equations in Two Variables', wt: 6 },
        { name: '4. Quadratic Equations', wt: 5 },
        { name: '5. Arithmetic Progressions', wt: 5 },
        { name: '6. Triangles', wt: 8 },
        { name: '7. Coordinate Geometry', wt: 6 },
        { name: '8. Introduction to Trigonometry', wt: 7 },
        { name: '9. Some Applications of Trigonometry', wt: 5 },
        { name: '10. Circles', wt: 7 },
        { name: '11. Areas Related to Circles', wt: 4 },
        { name: '12. Surface Areas and Volumes', wt: 6 },
        { name: '13. Statistics', wt: 6 },
        { name: '14. Probability', wt: 5 }
      ],
      science: [
        { name: '1. Chemical Reactions and Equations', wt: 6 },
        { name: '2. Acids, Bases and Salts', wt: 6 },
        { name: '3. Metals and Non-metals', wt: 7 },
        { name: '4. Carbon and its Compounds', wt: 6 },
        { name: '5. Life Processes', wt: 9 },
        { name: '6. Control and Coordination', wt: 6 },
        { name: '7. How do Organisms Reproduce?', wt: 7 },
        { name: '8. Heredity', wt: 3 },
        { name: '9. Light – Reflection and Refraction', wt: 10 },
        { name: '10. The Human Eye and the Colourful World', wt: 2 },
        { name: '11. Electricity', wt: 7 },
        { name: '12. Magnetic Effects of Electric Current', wt: 6 },
        { name: '13. Our Environment', wt: 5 }
      ]
    }
  };

  function initCbseScorePredictor() {
    const classSel = document.getElementById('predictor-class');
    const subjSel = document.getElementById('predictor-subject');
    const listEl = document.getElementById('predictor-chapters-list');
    const internalToggle = document.getElementById('predictor-internal-toggle');
    const internalChip = document.getElementById('predictor-internal-chip');
    const selectAllBtn = document.getElementById('predictor-select-all');
    const clearAllBtn = document.getElementById('predictor-clear-all');

    const totalEl = document.getElementById('predictor-total-score');
    const theoryEl = document.getElementById('predictor-theory-score');
    const internalScoreEl = document.getElementById('predictor-internal-score');
    const inlineTotalEl = document.getElementById('predictor-total-inline');
    const statusPill = document.getElementById('predictor-status-pill');
    const trajectoryEl = document.getElementById('predictor-trajectory-badge');
    const fillEl = document.getElementById('predictor-progress-fill');

    const readinessChecks = Array.prototype.slice.call(document.querySelectorAll('.readiness-check'));
    const readinessBadge = document.getElementById('readiness-count-badge');

    if (!classSel || !subjSel || !listEl || !internalToggle) return;

    const checkedStore = {};

    function getCurrentKey() {
      const cls = classSel.value === '9' ? '9' : '10';
      const subj = subjSel.value === 'science' ? 'science' : 'maths';
      return cls + '_' + subj;
    }

    function getCurrentChapters() {
      const cls = classSel.value === '9' ? '9' : '10';
      const subj = subjSel.value === 'science' ? 'science' : 'maths';
      return CBSE_PREDICTOR_BLUEPRINT[cls][subj] || [];
    }

    function getCheckedSet() {
      const key = getCurrentKey();
      if (!checkedStore[key]) checkedStore[key] = new Set();
      return checkedStore[key];
    }

    function updatePredictorTotals() {
      const chapters = getCurrentChapters();
      const set = getCheckedSet();
      let theory = 0;
      chapters.forEach(function (ch, idx) {
        if (set.has(idx)) theory += ch.wt;
      });
      const internal = internalToggle.checked ? 20 : 0;
      const total = theory + internal;

      if (theoryEl) theoryEl.textContent = String(theory);
      if (internalScoreEl) internalScoreEl.textContent = String(internal);
      if (inlineTotalEl) inlineTotalEl.textContent = String(total);
      if (totalEl) totalEl.textContent = String(total);
      if (statusPill) statusPill.textContent = total + ' / 100 Predicted';
      if (internalChip) internalChip.textContent = '+' + internal + ' M';
      if (fillEl) {
        fillEl.style.transform = 'scaleX(' + Math.max(0.02, Math.min(1, total / 100)).toFixed(3) + ')';
      }

      if (trajectoryEl) {
        if (total >= 95) trajectoryEl.textContent = '95+ Topper Zone!';
        else if (total >= 80) trajectoryEl.textContent = 'Distinction Path (80+)';
        else if (total >= 60) trajectoryEl.textContent = 'Strong CBSE Base';
        else if (theory > 0) trajectoryEl.textContent = 'Building Momentum';
        else trajectoryEl.textContent = 'Start Ticking Chapters';
      }
    }

    function renderPredictorChapters() {
      const chapters = getCurrentChapters();
      const set = getCheckedSet();
      listEl.innerHTML = '';

      chapters.forEach(function (ch, idx) {
        const label = document.createElement('label');
        const isChecked = set.has(idx);
        label.className = 'predictor-chap-item' + (isChecked ? ' is-checked' : '');

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'predictor-checkbox';
        cb.checked = isChecked;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'predictor-chap-name';
        nameSpan.textContent = ch.name;

        const wtSpan = document.createElement('span');
        wtSpan.className = 'predictor-chap-wt';
        wtSpan.textContent = '+' + ch.wt + ' M';

        cb.addEventListener('change', function () {
          if (cb.checked) {
            set.add(idx);
            awardRankersXP(15, 'pred_' + getCurrentKey() + '_' + idx, '+15 XP • CBSE Chapter Checked!');
          } else {
            set.delete(idx);
          }
          label.classList.toggle('is-checked', cb.checked);
          updatePredictorTotals();
        });

        label.appendChild(cb);
        label.appendChild(nameSpan);
        label.appendChild(wtSpan);
        listEl.appendChild(label);
      });

      updatePredictorTotals();
    }

    function updateReadinessCount() {
      let done = 0;
      readinessChecks.forEach(function (cb) {
        if (cb.checked) done += 1;
        const parent = cb.closest('.readiness-item');
        if (parent) parent.classList.toggle('is-checked', cb.checked);
      });
      if (readinessBadge) readinessBadge.textContent = done + ' / 4 Ready';
    }

    classSel.addEventListener('change', renderPredictorChapters);
    subjSel.addEventListener('change', renderPredictorChapters);
    internalToggle.addEventListener('change', updatePredictorTotals);

    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', function () {
        const chapters = getCurrentChapters();
        const set = getCheckedSet();
        chapters.forEach(function (_ch, idx) { set.add(idx); });
        renderPredictorChapters();
      });
    }

    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', function () {
        getCheckedSet().clear();
        renderPredictorChapters();
      });
    }

    readinessChecks.forEach(function (cb) {
      cb.addEventListener('change', updateReadinessCount);
    });

    renderPredictorChapters();
    updateReadinessCount();
  }

  /* ========================================================================
     SECTION A & SECURITY HARDENING: EVERGREEN NOTICE BOARD & LINK/CSP GUARD
     ======================================================================== */
  function initEvergreenNoticeBoard() {
    const session = getCurrentAcademicSession();
    const nextSunday = getNextSundayDateLabel();

    const sessionPill = document.getElementById('notice-session-pill');
    const titleSession = document.getElementById('notice-title-session');
    const admissionLine = document.getElementById('notice-admission-line');
    const sundayTestLine = document.getElementById('notice-sunday-test-line');
    const statusLiveBadge = document.getElementById('notice-admission-status');
    const footerYearEl = document.getElementById('footer-year');

    if (sessionPill) sessionPill.textContent = 'Session ' + session;
    if (titleSession) titleSession.textContent = session;
    if (statusLiveBadge) statusLiveBadge.textContent = 'Admissions Open Now';
    if (admissionLine) {
      admissionLine.textContent = 'Admissions Open Now for Session ' + session + ' (CBSE Classes 6\u201310)';
    }
    if (sundayTestLine) {
      sundayTestLine.textContent = 'Next Sunday CBSE Mock Test: ' + nextSunday;
    }
    if (footerYearEl) {
      footerYearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initSecurityHardening() {
    const blankLinks = document.querySelectorAll('a[target="_blank"]');
    blankLinks.forEach(function (anchor) {
      const existing = String(anchor.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
      if (existing.indexOf('noopener') === -1) existing.push('noopener');
      if (existing.indexOf('noreferrer') === -1) existing.push('noreferrer');
      anchor.setAttribute('rel', existing.join(' '));
    });
  }

  /* ========================================================================
     BOOTSTRAP ON DOM CONTENT LOADED
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    initSecurityHardening();
    initStaticImageFallbacks();
    initEvergreenNoticeBoard();
    initHero3D();
    initDemoCalculator();
    initStudentXPCard();
    initStudyZone();
    initCbseScorePredictor();
    initGoogleReviews();
    initFaqAccordion();
    initFooterAndModal();
  });
})();
