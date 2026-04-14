/* =============================================================
   Study Helper — script.js
   Supports: English (en), Russian (ru), Uzbek (uz)
   ============================================================= */

'use strict';

// ── i18n Translations ────────────────────────────────────────
const i18n = {
  en: {
    siteTitle:     'Study Helper',
    heroGreeting:  'Good {{timeOfDay}}, Student! 👋',
    heroSub:       'Stay focused. Stay consistent.',
    scheduleTitle: 'Daily Schedule',
    todoTitle:     'Homework To-Do',
    todoPlaceholder:'Add a new task…',
    todoEmpty:     'No tasks yet. Add one above!',
    tipsTitle:     'Study Tips',
    footer:        'Made with ❤️ for students everywhere',
    tabToday:      'Today',
    tabHistory:    'History',
    historyTitle:  'Past Days',
    historyEmpty:  'No history yet. Come back tomorrow!',
    historyCompleted: 'completed',
    schedule: [
      { time: '07:00 – 08:00', task: 'Morning routine & breakfast' },
      { time: '08:00 – 10:00', task: 'Math & Science review' },
      { time: '10:00 – 10:15', task: '☕ Short break' },
      { time: '10:15 – 12:00', task: 'Literature & Language' },
      { time: '12:00 – 13:00', task: '🍽️ Lunch & rest' },
      { time: '13:00 – 15:00', task: 'History & Geography' },
      { time: '15:00 – 15:15', task: '🚶 Walk break' },
      { time: '15:15 – 17:00', task: 'Homework & practice problems' },
      { time: '17:00 – 18:00', task: '🎮 Free time' },
      { time: '21:00 – 21:30', task: '📖 Evening reading' },
    ],
    tips: [
      { emoji: '🍅', text: 'Use the Pomodoro technique: 25 min focus + 5 min break.' },
      { emoji: '📝', text: 'Take handwritten notes – it boosts memory retention.' },
      { emoji: '🌙', text: 'Sleep 8 hours – your brain consolidates knowledge while you sleep.' },
      { emoji: '🔇', text: 'Remove distractions: phone on silent, social media blocked.' },
      { emoji: '🏋️', text: 'Exercise daily – even 20 min improves concentration and mood.' },
    ],
    timeOfDay: { morning: 'morning', afternoon: 'afternoon', evening: 'evening', night: 'night' },
  },

  ru: {
    siteTitle:     'Помощник Студента',
    heroGreeting:  'Доброе {{timeOfDay}}, Студент! 👋',
    heroSub:       'Будь сосредоточен. Будь последовательным.',
    scheduleTitle: 'Расписание дня',
    todoTitle:     'Домашние задания',
    todoPlaceholder:'Добавить задачу…',
    todoEmpty:     'Задач пока нет. Добавь выше!',
    tipsTitle:     'Советы по учёбе',
    footer:        'Сделано с ❤️ для студентов',
    tabToday:      'Сегодня',
    tabHistory:    'История',
    historyTitle:  'Прошлые дни',
    historyEmpty:  'История пуста. Возвращайся завтра!',
    historyCompleted: 'выполнено',
    schedule: [
      { time: '07:00 – 08:00', task: 'Утренняя рутина и завтрак' },
      { time: '08:00 – 10:00', task: 'Математика и естественные науки' },
      { time: '10:00 – 10:15', task: '☕ Короткий перерыв' },
      { time: '10:15 – 12:00', task: 'Литература и язык' },
      { time: '12:00 – 13:00', task: '🍽️ Обед и отдых' },
      { time: '13:00 – 15:00', task: 'История и география' },
      { time: '15:00 – 15:15', task: '🚶 Прогулка' },
      { time: '15:15 – 17:00', task: 'Домашняя работа и задачи' },
      { time: '17:00 – 18:00', task: '🎮 Свободное время' },
      { time: '21:00 – 21:30', task: '📖 Вечернее чтение' },
    ],
    tips: [
      { emoji: '🍅', text: 'Метод Помодоро: 25 минут работы + 5 минут отдыха.' },
      { emoji: '📝', text: 'Делай рукописные заметки — это улучшает запоминание.' },
      { emoji: '🌙', text: 'Спи 8 часов — мозг закрепляет знания во время сна.' },
      { emoji: '🔇', text: 'Убирай отвлекающие факторы: телефон в беззвучный, соцсети заблокируй.' },
      { emoji: '🏋️', text: 'Занимайся спортом — даже 20 минут улучшают концентрацию и настроение.' },
    ],
    timeOfDay: { morning: 'утро', afternoon: 'день', evening: 'вечер', night: 'ночь' },
  },

  uz: {
    siteTitle:     'O\'quv Yordamchisi',
    heroGreeting:  '{{timeOfDay}}, Talaba! 👋',
    heroSub:       'Diqqatli bo\'l. Izchil bo\'l.',
    scheduleTitle: 'Kunlik Jadval',
    todoTitle:     'Uy Vazifalari',
    todoPlaceholder:'Yangi vazifa qo\'shish…',
    todoEmpty:     'Hozircha vazifalar yo\'q. Yuqorida qo\'shing!',
    tipsTitle:     'O\'qish Maslahatlari',
    footer:        '❤️ bilan barcha talabalar uchun yaratildi',
    tabToday:      'Bugun',
    tabHistory:    'Tarix',
    historyTitle:  'O\'tgan kunlar',
    historyEmpty:  'Hozircha tarix yo\'q. Ertaga qaytib keling!',
    historyCompleted: 'bajarildi',
    schedule: [
      { time: '07:00 – 08:00', task: 'Ertalabki tartib va nonushta' },
      { time: '08:00 – 10:00', task: 'Matematika va tabiiy fanlar' },
      { time: '10:00 – 10:15', task: '☕ Qisqa tanaffus' },
      { time: '10:15 – 12:00', task: 'Adabiyot va til' },
      { time: '12:00 – 13:00', task: '🍽️ Tushlik va dam olish' },
      { time: '13:00 – 15:00', task: 'Tarix va geografiya' },
      { time: '15:00 – 15:15', task: '🚶 Sayr tanaffusi' },
      { time: '15:15 – 17:00', task: 'Uy vazifalari va mashqlar' },
      { time: '17:00 – 18:00', task: '🎮 Erkin vaqt' },
      { time: '21:00 – 21:30', task: '📖 Kechki o\'qish' },
    ],
    tips: [
      { emoji: '🍅', text: 'Pomodoro usulidan foydalaning: 25 daqiqa ish + 5 daqiqa tanaffus.' },
      { emoji: '📝', text: 'Qo\'lda yozib boring — bu xotirani mustahkamlaydi.' },
      { emoji: '🌙', text: '8 soat uxlang — miya uyquda bilimlarni mustahkamlaydi.' },
      { emoji: '🔇', text: 'Chalg\'ituvchi narsalarni olib tashlang: telefon jimjit, ijtimoiy tarmoqlar bloklangan.' },
      { emoji: '🏋️', text: 'Har kuni sport bilan shug\'ulaning — 20 daqiqa ham diqqat va kayfiyatni yaxshilaydi.' },
    ],
    timeOfDay: { morning: 'Xayrli tong', afternoon: 'Xayrli kun', evening: 'Xayrli kech', night: 'Xayrli tun' },
  },
};

// ── State ────────────────────────────────────────────────────
let currentLang    = localStorage.getItem('studyLang') || 'en';
let currentView    = 'today';
let tasks          = JSON.parse(localStorage.getItem('studyTasks')    || '[]');
let scheduleDone   = JSON.parse(localStorage.getItem('scheduleDone')  || 'null') || new Array(10).fill(false);
let scheduleLastDate = localStorage.getItem('scheduleLastDate') || '';
let scheduleHistory  = JSON.parse(localStorage.getItem('scheduleHistory') || '[]');

// ── Helpers ───────────────────────────────────────────────────
function todayStr() {
  return new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
}

function getTimeOfDay() {
  const h = new Date().getHours();
  if (h >= 5  && h < 12) return 'morning';
  if (h >= 12 && h < 17) return 'afternoon';
  if (h >= 17 && h < 21) return 'evening';
  return 'night';
}

function t(key) {
  return i18n[currentLang][key] || i18n.en[key] || key;
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function saveTasks() {
  localStorage.setItem('studyTasks', JSON.stringify(tasks));
}

function saveSchedule() {
  localStorage.setItem('scheduleDone', JSON.stringify(scheduleDone));
}

// ── Daily Reset ───────────────────────────────────────────────
function checkDailyReset() {
  const today = todayStr();

  if (scheduleLastDate && scheduleLastDate !== today) {
    // Archive yesterday's data before resetting
    const entry = {
      date:  scheduleLastDate,
      done:  [...scheduleDone],
      items: i18n.en.schedule.map(s => ({ time: s.time, task: s.task })),
    };
    scheduleHistory.unshift(entry); // newest first
    if (scheduleHistory.length > 30) scheduleHistory = scheduleHistory.slice(0, 30);
    localStorage.setItem('scheduleHistory', JSON.stringify(scheduleHistory));

    // Reset today
    scheduleDone = new Array(10).fill(false);
    saveSchedule();
  }

  // Always stamp today
  if (scheduleLastDate !== today) {
    scheduleLastDate = today;
    localStorage.setItem('scheduleLastDate', today);
  }
}

// ── View switcher ─────────────────────────────────────────────
function showView(view) {
  currentView = view;
  document.getElementById('view-today').style.display   = view === 'today'   ? '' : 'none';
  document.getElementById('view-history').style.display = view === 'history' ? '' : 'none';
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
  if (view === 'history') renderHistory();
}

// ── Render: Hero ──────────────────────────────────────────────
function renderHero() {
  const now    = new Date();
  const locale = { en: 'en-US', ru: 'ru-RU', uz: 'uz-UZ' }[currentLang] || 'en-US';
  document.getElementById('hero-date').textContent = now.toLocaleDateString(locale, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  const tod      = getTimeOfDay();
  const todLabel = i18n[currentLang].timeOfDay[tod];
  const greeting = t('heroGreeting').replace('{{timeOfDay}}', todLabel);
  document.querySelector('[data-i18n="heroGreeting"]').textContent = greeting;
}

// ── Render: Schedule ──────────────────────────────────────────
function renderSchedule() {
  const list = document.getElementById('schedule-list');
  list.innerHTML = '';
  i18n[currentLang].schedule.forEach((item, idx) => {
    const done = !!scheduleDone[idx];
    const li   = document.createElement('li');
    li.className = 'schedule-item' + (done ? ' schedule-done' : '');
    li.innerHTML = `
      <span class="schedule-time">${item.time}</span>
      <span class="schedule-task">${item.task}</span>
      <button
        class="schedule-check-btn${done ? ' checked' : ''}"
        onclick="toggleSchedule(${idx})"
        aria-label="${done ? 'Mark incomplete' : 'Mark complete'}"
        title="${done ? 'Mark incomplete' : 'Mark complete'}"
      >${done ? '✓' : '○'}</button>`;
    list.appendChild(li);
  });
}

function toggleSchedule(idx) {
  scheduleDone[idx] = !scheduleDone[idx];
  saveSchedule();
  renderSchedule();
}

// ── Render: To-Do ─────────────────────────────────────────────
function renderTasks() {
  const list  = document.getElementById('todo-list');
  const empty = document.getElementById('todo-empty');
  [...list.querySelectorAll('.todo-item')].forEach(el => el.remove());

  if (tasks.length === 0) { empty.style.display = ''; return; }
  empty.style.display = 'none';

  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.idx = idx;
    li.innerHTML = `
      <input class="todo-checkbox" type="checkbox" id="task-${idx}"
             aria-label="Mark done" ${task.done ? 'checked' : ''}
             onchange="toggleTask(${idx})" />
      <label class="todo-text ${task.done ? 'done' : ''}" for="task-${idx}">${escHtml(task.text)}</label>
      <button class="todo-remove" onclick="removeTask(${idx})"
              aria-label="Remove task" title="Remove">✕</button>`;
    list.appendChild(li);
  });
}

// ── To-Do Actions ─────────────────────────────────────────────
function addTask() {
  const input = document.getElementById('task-input');
  const text  = input.value.trim();
  if (!text) { input.focus(); return; }
  tasks.push({ text, done: false });
  saveTasks(); renderTasks();
  input.value = ''; input.focus();
}

function removeTask(idx) {
  tasks.splice(idx, 1);
  saveTasks(); renderTasks();
}

function toggleTask(idx) {
  tasks[idx].done = !tasks[idx].done;
  saveTasks(); renderTasks();
}

document.getElementById('task-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

// ── Render: Tips ──────────────────────────────────────────────
function renderTips() {
  const list = document.getElementById('tips-list');
  list.innerHTML = '';
  i18n[currentLang].tips.forEach(tip => {
    const li = document.createElement('li');
    li.className = 'tip-item';
    li.innerHTML = `<span class="tip-emoji">${tip.emoji}</span><span class="tip-text">${tip.text}</span>`;
    list.appendChild(li);
  });
}

// ── Render: History ───────────────────────────────────────────
function renderHistory() {
  const container = document.getElementById('history-list');
  container.innerHTML = '';

  if (scheduleHistory.length === 0) {
    container.innerHTML = `<p class="history-empty">${t('historyEmpty')}</p>`;
    return;
  }

  const locale = { en: 'en-US', ru: 'ru-RU', uz: 'uz-UZ' }[currentLang] || 'en-US';

  scheduleHistory.forEach(day => {
    const total     = day.items.length;
    const doneCount = day.done.filter(Boolean).length;
    const pct       = Math.round((doneCount / total) * 100);

    // Format date — add T12:00 to avoid timezone day-shift
    const dateObj   = new Date(day.date + 'T12:00:00');
    const dateLabel = dateObj.toLocaleDateString(locale, {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    const badgeClass = pct === 100 ? 'badge-perfect' : pct >= 50 ? 'badge-good' : 'badge-low';

    const card = document.createElement('div');
    card.className = 'history-card';
    card.innerHTML = `
      <div class="history-card-header">
        <span class="history-date">${dateLabel}</span>
        <span class="history-badge ${badgeClass}">${doneCount}/${total} ${t('historyCompleted')}</span>
      </div>
      <div class="history-progress-wrap">
        <div class="history-progress-bar" style="width:${pct}%"></div>
      </div>
      <ul class="history-items">
        ${day.items.map((item, i) => `
          <li class="history-item ${day.done[i] ? 'h-done' : 'h-undone'}">
            <span class="h-icon">${day.done[i] ? '✓' : '✕'}</span>
            <span class="h-time">${item.time}</span>
            <span class="h-task">${item.task}</span>
          </li>`).join('')}
      </ul>`;
    container.appendChild(card);
  });
}

// ── Static i18n ───────────────────────────────────────────────
function applyStaticTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (key === 'heroGreeting') return;
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.title = t('siteTitle');
  document.documentElement.lang = currentLang;
}

// ── Language switcher ─────────────────────────────────────────
function setLang(lang) {
  if (!i18n[lang]) return;
  currentLang = lang;
  localStorage.setItem('studyLang', lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.id === `lang-${lang}`);
  });
  renderAll();
}

// ── Full render ───────────────────────────────────────────────
function renderAll() {
  applyStaticTranslations();
  renderHero();
  renderSchedule();
  renderTasks();
  renderTips();
  if (currentView === 'history') renderHistory();
}

// ── Init ──────────────────────────────────────────────────────
(function init() {
  checkDailyReset();

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.id === `lang-${currentLang}`);
  });

  renderAll();
  setInterval(renderHero, 60_000);
})();
