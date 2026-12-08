(function () {
  'use strict';

  var DATA = window.EXAM_KNOWLEDGE;
  var TOTAL_SCORE = 100;
  var TYPE_CONFIG = {
    single: { label: '\u5355\u9009\u9898', count: 30, score: 2 },
    multi: { label: '\u591a\u9009\u9898', count: 10, score: 2 },
    short: { label: '\u7b80\u7b54\u9898', count: 5, score: 4 }
  };

  var state = {
    questions: [],
    answers: {},
    graded: [],
    reviewMode: 'all',
    startedAt: 0,
    timerId: null,
    toastId: null
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function cleanText(value) {
    return String(value === undefined || value === null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  function escapeHtml(value) {
    return cleanText(value).replace(/[&<>"']/g, function (ch) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[ch];
    });
  }

  function nl2br(value) {
    return escapeHtml(value).replace(/\n/g, '<br>');
  }

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function uniqueStrings(arr) {
    var seen = {};
    var out = [];
    arr.forEach(function (value) {
      var text = cleanText(value);
      if (text && !seen[text]) {
        seen[text] = true;
        out.push(text);
      }
    });
    return out;
  }

  function includes(arr, value) {
    return arr.indexOf(value) !== -1;
  }

  function normalizeAnswer(value) {
    return cleanText(value).toLowerCase().replace(/\s+/g, '');
  }

  function getPool() {
    var subject = byId('subjectSelect').value;
    var level = byId('levelSelect').value;
    var subjectData = DATA.subjects[subject];
    if (!subjectData) return [];
    return subjectData.points.filter(function (point) {
      return point.difficulty === level;
    });
  }

  function init() {
    if (!DATA || !DATA.subjects) {
      document.body.innerHTML = '<div style="padding:32px;font-family:sans-serif">\u9898\u5e93\u6570\u636e\u672a\u52a0\u8f7d\uff0c\u8bf7\u786e\u8ba4 exam-data.js \u4e0e index.html \u5728\u540c\u4e00\u76ee\u5f55\u3002</div>';
      return;
    }

    fillSelects();
    bindEvents();
    updatePoolInfo();
    showSection('setup');
  }

  function fillSelects() {
    var subjectSelect = byId('subjectSelect');
    var levelSelect = byId('levelSelect');

    DATA.meta.subjectOrder.forEach(function (key) {
      var option = document.createElement('option');
      option.value = key;
      option.textContent = DATA.meta.subjectLabels[key] || key;
      subjectSelect.appendChild(option);
    });

    DATA.meta.levels.forEach(function (level) {
      var option = document.createElement('option');
      option.value = level;
      option.textContent = level;
      levelSelect.appendChild(option);
    });
  }

  function bindEvents() {
    byId('subjectSelect').addEventListener('change', updatePoolInfo);
    byId('levelSelect').addEventListener('change', updatePoolInfo);
    byId('startBtn').addEventListener('click', startExam);
    byId('submitBtn').addEventListener('click', submitExam);
    byId('submitBtnBottom').addEventListener('click', submitExam);
    byId('againBtn').addEventListener('click', startExam);
    byId('backBtn').addEventListener('click', backToSetup);
    byId('reviewAllBtn').addEventListener('click', function () { setReviewMode('all'); });
    byId('wrongOnlyBtn').addEventListener('click', function () { setReviewMode('wrong'); });

    byId('questionList').addEventListener('change', onAnswerChange);
    byId('questionList').addEventListener('input', onAnswerChange);
  }

  function updatePoolInfo() {
    var pool = getPool();
    var subjectLabel = DATA.meta.subjectLabels[byId('subjectSelect').value];
    var level = byId('levelSelect').value;
    byId('poolInfo').innerHTML =
      '\u5f53\u524d\u7ec4\u5408\uff1a<b>' + escapeHtml(subjectLabel) + ' / ' + escapeHtml(level) +
      '</b>\uff0c\u53ef\u7528\u5df2\u6838\u9500\u77e5\u8bc6\u70b9 <b>' + pool.length + '</b> \u4e2a\uff1b\u6bcf\u6b21\u968f\u673a\u62bd\u53d6 <b>45</b> \u9898\u3002' +
      (pool.length < 55 ? ' <span style="color:#c62828">\u53ef\u7528\u77e5\u8bc6\u70b9\u4e0d\u8db3\uff0c\u8bf7\u66f4\u6362\u7ec4\u5408\u3002</span>' : '');
    byId('startBtn').disabled = pool.length < 55;
  }

  function showSection(name) {
    ['setup', 'exam', 'result'].forEach(function (id) {
      byId(id).classList.toggle('hidden', id !== name);
    });
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startExam() {
    var pool = getPool();
    if (pool.length < 55) {
      showToast('\u5f53\u524d\u7ec4\u5408\u53ef\u7528\u77e5\u8bc6\u70b9\u4e0d\u8db3 55 \u4e2a\uff0c\u8bf7\u66f4\u6362\u79d1\u76ee\u6216\u7ea7\u522b\u3002');
      return;
    }

    state.questions = buildQuestions(pool);
    state.answers = {};
    state.graded = [];
    state.reviewMode = 'all';

    var subjectLabel = DATA.meta.subjectLabels[byId('subjectSelect').value];
    var level = byId('levelSelect').value;
    byId('examTitle').textContent = subjectLabel + ' \u00b7 ' + level;

    renderExamQuestions();
    updateProgress();
    showSection('exam');
    startTimer();
    scrollTop();
  }

  function buildQuestions(pool) {
    var shuffled = shuffle(pool);
    var questions = [];

    var singlePoints = shuffled.slice(0, TYPE_CONFIG.single.count);
    singlePoints.forEach(function (point, index) {
      questions.push(makeSingle(point, pool, index + 1));
    });

    var remaining = shuffled.slice(TYPE_CONFIG.single.count);
    for (var i = 0; i < TYPE_CONFIG.multi.count; i++) {
      var pair = takePair(remaining);
      questions.push(makeMulti(pair[0], pair[1], pool, TYPE_CONFIG.single.count + i + 1));
    }

    var shortPoints = remaining.slice(0, TYPE_CONFIG.short.count);
    if (shortPoints.length < TYPE_CONFIG.short.count) {
      shortPoints = shuffle(pool).slice(0, TYPE_CONFIG.short.count);
    }
    shortPoints.forEach(function (point, index) {
      questions.push(makeShort(point, TYPE_CONFIG.single.count + TYPE_CONFIG.multi.count + index + 1));
    });

    return questions;
  }

  function takePair(pool) {
    var first = pool.shift();
    var secondIndex = -1;
    for (var i = 0; i < pool.length; i++) {
      if (pool[i].domain === first.domain) {
        secondIndex = i;
        break;
      }
    }
    if (secondIndex === -1) secondIndex = 0;
    var second = pool.splice(secondIndex, 1)[0];
    return [first, second];
  }

  function makeSingle(point, pool, number) {
    var correct = cleanText(point.content) || cleanText(point.title);
    var candidates = pool.filter(function (item) {
      return item.id !== point.id && cleanText(item.content) !== correct;
    });
    var sameDomain = candidates.filter(function (item) {
      return item.domain === point.domain;
    });
    var source = sameDomain.length >= 3 ? sameDomain : candidates;
    var distractors = uniqueStrings(shuffle(source).map(function (item) {
      return item.content;
    })).slice(0, 3);

    var optionTexts = uniqueStrings([correct].concat(distractors));
    while (optionTexts.length < 4) {
      optionTexts.push('\u672c\u9898\u6682\u65e0\u66f4\u591a\u540c\u8d28\u5e72\u6270\u9879\uff0c\u8bf7\u9009\u62e9\u5176\u4ed6\u9009\u9879\u3002');
    }

    var options = shuffle(optionTexts).map(function (text) {
      return { text: text, correct: text === correct };
    });
    options.forEach(function (option, index) {
      option.key = String.fromCharCode(65 + index);
    });

    var stems = [
      '\u5173\u4e8e\u300c' + point.title + '\u300d\uff0c\u4e0b\u5217\u8bf4\u6cd5\u6b63\u786e\u7684\u662f\uff1f',
      '\u4e0b\u5217\u54ea\u4e00\u9879\u7b26\u5408\u300c' + point.title + '\u300d\u7684\u63cf\u8ff0\uff1f',
      '\u300c' + point.title + '\u300d\u7684\u6b63\u786e\u8868\u8ff0\u662f\u54ea\u4e00\u9879\uff1f'
    ];

    return {
      id: 'q' + number,
      number: number,
      type: 'single',
      typeLabel: TYPE_CONFIG.single.label,
      score: TYPE_CONFIG.single.score,
      stem: pick(stems),
      options: options,
      answer: [options.filter(function (option) { return option.correct; })[0].key],
      explanation: '\u4f9d\u636e\uff1a' + point.basis + '\n' + point.content,
      kp: point.title,
      domain: point.domain,
      keywords: []
    };
  }

  function makeMulti(first, second, pool, number) {
    var correctPoints = [first, second];
    var correctTexts = uniqueStrings([
      cleanText(first.content) || cleanText(first.title),
      cleanText(second.content) || cleanText(second.title)
    ]);

    var candidates = pool.filter(function (item) {
      return item.id !== first.id && item.id !== second.id && !includes(correctTexts, cleanText(item.content));
    });
    var sameDomain = candidates.filter(function (item) {
      return item.domain === first.domain || item.domain === second.domain;
    });
    var source = sameDomain.length >= 2 ? sameDomain : candidates;
    var distractors = uniqueStrings(shuffle(source).map(function (item) {
      return item.content;
    })).slice(0, 4 - correctTexts.length);

    var options = shuffle(correctTexts.concat(distractors)).map(function (text) {
      return { text: text, correct: includes(correctTexts, text) };
    });
    options.forEach(function (option, index) {
      option.key = String.fromCharCode(65 + index);
    });

    var explanation = correctPoints.map(function (point, index) {
      return (index + 1) + '. \u3010' + point.title + '\u3011' + point.content + '\n   \u4f9d\u636e\uff1a' + point.basis;
    }).join('\n');

    return {
      id: 'q' + number,
      number: number,
      type: 'multi',
      typeLabel: TYPE_CONFIG.multi.label,
      score: TYPE_CONFIG.multi.score,
      stem: '\u5173\u4e8e\u672c\u7ec4\u77e5\u8bc6\u70b9\uff0c\u4e0b\u5217\u54ea\u4e9b\u63cf\u8ff0\u662f\u6b63\u786e\u7684\uff1f\uff08\u5168\u5bf9\u5f97 2 \u5206\uff09',
      options: options,
      answer: options.filter(function (option) { return option.correct; }).map(function (option) { return option.key; }),
      explanation: explanation,
      kp: first.title + ' / ' + second.title,
      domain: first.domain === second.domain ? first.domain : first.domain + '+' + second.domain,
      keywords: []
    };
  }

  function makeShort(point, number) {
    var answerText = cleanText(point.content) + '\n\u4e3b\u8981\u4f9d\u636e\uff1a' + cleanText(point.basis);
    return {
      id: 'q' + number,
      number: number,
      type: 'short',
      typeLabel: TYPE_CONFIG.short.label,
      score: TYPE_CONFIG.short.score,
      stem: '\u8bf7\u7b80\u8ff0\u300c' + point.title + '\u300d\u7684\u5173\u952e\u5185\u5bb9\uff0c\u5e76\u8bf4\u660e\u4e3b\u8981\u4f9d\u636e\u3002',
      options: [],
      answer: [],
      answerText: answerText,
      explanation: '\u53c2\u8003\u7b54\u6848\uff1a' + answerText + '\n\u8bc4\u5206\u65f6\u6309\u5173\u952e\u8bcd\u8986\u76d6\u7387\u81ea\u52a8\u5224\u5206\u3002',
      kp: point.title,
      domain: point.domain,
      keywords: extractKeywords(point)
    };
  }

  function extractKeywords(point) {
    var title = cleanText(point.title);
    var content = cleanText(point.content);
    var combined = title + ' ' + content;
    var codes = combined.match(/[A-Za-z][A-Za-z0-9./+_-]{1,}|[0-9]+(?:\.[0-9]+)?(?:[A-Za-z/]*)?/g) || [];
    var titleParts = title.match(/[\u4e00-\u9fa5]{2,12}|[A-Za-z0-9][A-Za-z0-9./+_-]{1,}/g) || [];
    var phrases = content.match(/[\u4e00-\u9fa5]{4,12}/g) || [];
    return uniqueStrings(titleParts.concat(codes.slice(0, 4), phrases.slice(0, 5))).slice(0, 6);
  }

  function findQuestion(id) {
    for (var i = 0; i < state.questions.length; i++) {
      if (state.questions[i].id === id) return state.questions[i];
    }
    return null;
  }

  function renderExamQuestions() {
    var html = state.questions.map(function (question) {
      return '<article class="question-card" data-qid="' + question.id + '">' +
        '<div class="question-head">' +
          '<span class="q-num">' + question.number + '</span>' +
          '<span class="type-badge">' + escapeHtml(question.typeLabel) + '</span>' +
          '<span class="domain-badge">' + escapeHtml(question.domain) + '</span>' +
          '<span class="domain-badge">' + escapeHtml(question.kp) + '</span>' +
        '</div>' +
        '<div class="stem">' + escapeHtml(question.stem) + '</div>' +
        renderInputArea(question, false, null, null) +
        '</article>';
    }).join('');
    byId('questionList').innerHTML = html;
  }

  function renderInputArea(question, readOnly, userAnswer, correctAnswer) {
    if (question.type === 'short') {
      var value = readOnly ? (userAnswer || '') : (state.answers[question.id] || '');
      return '<textarea class="short-answer" data-qid="' + question.id + '" rows="4"' +
        (readOnly ? ' disabled' : '') + ' placeholder="\u8bf7\u8f93\u5165\u7b80\u7b54\u5185\u5bb9">' + escapeHtml(value) + '</textarea>';
    }

    var inputType = question.type === 'single' ? 'radio' : 'checkbox';
    var selectedValues = readOnly ? toArray(userAnswer) : toArray(state.answers[question.id]);
    var correctValues = readOnly ? toArray(correctAnswer) : [];

    return '<div class="options">' + question.options.map(function (option) {
      var selected = includes(selectedValues, option.key);
      var correct = includes(correctValues, option.key);
      var cls = 'option';
      if (readOnly && correct) cls += ' option-correct';
      if (readOnly && selected && !correct) cls += ' option-wrong';
      if (readOnly && selected && correct) cls += ' option-picked-correct';

      return '<label class="' + cls + '">' +
        '<input type="' + inputType + '" name="' + question.id + '" value="' + option.key + '"' +
        (selected ? ' checked' : '') + (readOnly ? ' disabled' : '') + '>' +
        '<span class="option-key">' + option.key + '</span>' +
        '<span class="option-text">' + escapeHtml(option.text) + '</span>' +
        '</label>';
    }).join('') + '</div>';
  }

  function toArray(value) {
    if (Array.isArray(value)) return value;
    if (value === undefined || value === null || value === '') return [];
    return [value];
  }

  function onAnswerChange(event) {
    var target = event.target;
    var card = target.closest ? target.closest('.question-card') : null;
    if (!card) return;
    var id = card.getAttribute('data-qid');
    var question = findQuestion(id);
    if (!question) return;

    if (question.type === 'single') {
      state.answers[id] = target.value;
    } else if (question.type === 'multi') {
      var values = [];
      var inputs = card.querySelectorAll('input[type="checkbox"]:checked');
      for (var i = 0; i < inputs.length; i++) values.push(inputs[i].value);
      state.answers[id] = values;
    } else {
      state.answers[id] = target.value;
    }
    updateProgress();
  }

  function isAnswered(question) {
    var answer = state.answers[question.id];
    if (question.type === 'short') return cleanText(answer).length > 0;
    return toArray(answer).length > 0;
  }

  function updateProgress() {
    var answered = state.questions.filter(isAnswered).length;
    byId('answeredCount').textContent = answered;
    byId('progressBar').style.width = (answered / state.questions.length * 100) + '%';
  }

  function startTimer() {
    stopTimer();
    state.startedAt = Date.now();
    updateTimer();
    state.timerId = window.setInterval(updateTimer, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimer() {
    var elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
    var minutes = Math.floor(elapsed / 60);
    var seconds = elapsed % 60;
    byId('timer').textContent =
      (minutes < 10 ? '0' : '') + minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
  }

  function submitExam() {
    var unanswered = state.questions.filter(function (question) {
      return !isAnswered(question);
    }).length;
    if (unanswered > 0 && !window.confirm('\u8fd8\u6709 ' + unanswered + ' \u9898\u672a\u4f5c\u7b54\uff0c\u786e\u5b9a\u4ea4\u5377\u5417\uff1f')) {
      return;
    }

    stopTimer();
    gradeExam();
    renderResult();
    showSection('result');
    scrollTop();
  }

  function gradeExam() {
    state.graded = state.questions.map(function (question) {
      var userAnswer = state.answers[question.id];
      var got = 0;
      var hits = [];

      if (question.type === 'single') {
        got = cleanText(userAnswer) === question.answer[0] ? question.score : 0;
      } else if (question.type === 'multi') {
        var user = toArray(userAnswer).slice().sort().join(',');
        var correct = question.answer.slice().sort().join(',');
        got = user && user === correct ? question.score : 0;
      } else {
        var result = scoreShort(question, userAnswer);
        got = result.score;
        hits = result.hits;
      }

      return {
        id: question.id,
        number: question.number,
        type: question.type,
        typeLabel: question.typeLabel,
        score: question.score,
        stem: question.stem,
        options: question.options,
        answer: question.answer,
        answerText: question.answerText,
        explanation: question.explanation,
        kp: question.kp,
        domain: question.domain,
        keywords: question.keywords,
        userAnswer: userAnswer,
        got: got,
        hits: hits
      };
    });
  }

  function scoreShort(question, userAnswer) {
    var text = normalizeAnswer(userAnswer);
    if (!text || !question.keywords || !question.keywords.length) {
      return { score: text ? question.score : 0, hits: [] };
    }
    var hits = question.keywords.filter(function (keyword) {
      return text.indexOf(normalizeAnswer(keyword)) !== -1;
    });
    var ratio = hits.length / question.keywords.length;
    var score = ratio >= 0.7 ? question.score : (ratio >= 0.4 ? Math.floor(question.score / 2) : 0);
    return { score: score, hits: hits };
  }

  function renderResult() {
    var total = state.graded.reduce(function (sum, item) { return sum + item.got; }, 0);
    byId('scoreValue').textContent = total;
    byId('scorePercent').textContent = Math.round(total / TOTAL_SCORE * 100) + '%';

    var rows = Object.keys(TYPE_CONFIG).map(function (key) {
      var config = TYPE_CONFIG[key];
      var items = state.graded.filter(function (item) { return item.type === key; });
      var got = items.reduce(function (sum, item) { return sum + item.got; }, 0);
      var max = config.count * config.score;
      var width = Math.round(got / max * 100);
      return '<div class="breakdown-row">' +
        '<span>' + config.label + '</span>' +
        '<span class="breakdown-bar"><span style="width:' + width + '%"></span></span>' +
        '<span class="breakdown-value">' + got + '/' + max + '</span>' +
        '</div>';
    }).join('');
    byId('scoreBreakdown').innerHTML = rows;

    setReviewMode('all');
  }

  function setReviewMode(mode) {
    state.reviewMode = mode;
    byId('reviewAllBtn').classList.toggle('active', mode === 'all');
    byId('wrongOnlyBtn').classList.toggle('active', mode === 'wrong');

    var list = state.graded.filter(function (item) {
      return mode === 'all' || item.got < item.score;
    });

    byId('reviewList').innerHTML = list.length ? list.map(renderReviewCard).join('') :
      '<div class="panel">\u6ca1\u6709\u9519\u9898\uff0c\u5168\u90e8\u7b54\u5bf9\u3002</div>';
  }

  function renderReviewCard(item) {
    var scoreClass = item.got === item.score ? 'full' : (item.got > 0 ? 'partial' : 'zero');
    var userText = formatUserAnswer(item);
    var correctText = formatCorrectAnswer(item);
    var keywordText = item.keywords && item.keywords.length
      ? '<div class="keywords">\u547d\u4e2d\u5173\u952e\u8bcd\uff1a' + escapeHtml(item.hits.length ? item.hits.join('\u3001') : '\u65e0') +
        '\uff1b\u8bc4\u5206\u5173\u952e\u8bcd\uff1a' + escapeHtml(item.keywords.join('\u3001')) + '</div>'
      : '';

    return '<article class="review-card">' +
      '<div class="review-head">' +
        '<div class="question-head">' +
          '<span class="q-num">' + item.number + '</span>' +
          '<span class="type-badge">' + escapeHtml(item.typeLabel) + '</span>' +
          '<span class="domain-badge">' + escapeHtml(item.kp) + '</span>' +
        '</div>' +
        '<span class="review-score ' + scoreClass + '">\u5f97\u5206 ' + item.got + '/' + item.score + '</span>' +
      '</div>' +
      '<div class="stem">' + escapeHtml(item.stem) + '</div>' +
      renderInputArea(item, true, item.userAnswer, item.answer) +
      '<div class="answer-grid">' +
        '<div class="answer-box ' + (item.got === item.score ? 'good' : 'bad') + '"><b>\u4f60\u7684\u7b54\u6848</b>' + nl2br(userText) + '</div>' +
        '<div class="answer-box good"><b>' + (item.type === 'short' ? '\u53c2\u8003\u7b54\u6848' : '\u6b63\u786e\u7b54\u6848') + '</b>' + nl2br(correctText) + '</div>' +
      '</div>' +
      '<div class="analysis"><b>\u89e3\u6790</b><br>' + nl2br(item.explanation) + '</div>' +
      keywordText +
      '</article>';
  }

  function formatUserAnswer(item) {
    if (item.type === 'short') return cleanText(item.userAnswer) || '\u672a\u4f5c\u7b54';
    var values = toArray(item.userAnswer);
    if (!values.length) return '\u672a\u4f5c\u7b54';
    return values.map(function (key) {
      var option = findOption(item, key);
      return key + (option ? '. ' + option.text : '');
    }).join('\n');
  }

  function formatCorrectAnswer(item) {
    if (item.type === 'short') return item.answerText || '';
    return item.answer.map(function (key) {
      var option = findOption(item, key);
      return key + (option ? '. ' + option.text : '');
    }).join('\n');
  }

  function findOption(item, key) {
    for (var i = 0; i < item.options.length; i++) {
      if (item.options[i].key === key) return item.options[i];
    }
    return null;
  }

  function backToSetup() {
    stopTimer();
    showSection('setup');
    updatePoolInfo();
    scrollTop();
  }

  function showToast(message) {
    var toast = byId('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    if (state.toastId) window.clearTimeout(state.toastId);
    state.toastId = window.setTimeout(function () {
      toast.classList.add('hidden');
    }, 2600);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
