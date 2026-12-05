const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// Navigation

function showCurrentView() {
  const viewId = (location.hash || '#tasks').slice(1);

  $$('.view').forEach((view) => {
    view.hidden = view.id !== viewId;
  });

  $$('nav a').forEach((link) => {
    link.classList.toggle('active', link.hash === '#' + viewId);
  });
}

window.addEventListener('hashchange', showCurrentView);
showCurrentView();

// Toast

let toastTimer;

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

$$('[data-toast]').forEach((button) => {
  button.addEventListener('click', () => showToast(button.dataset.toast));
});

// Task filters

const filterChips = $$('.chip');
const taskCards = $$('.task');

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const level = chip.dataset.filter;

    filterChips.forEach((other) => {
      other.classList.toggle('active', other === chip);
    });

    taskCards.forEach((task) => {
      task.hidden = level !== 'all' && task.dataset.level !== level;
    });
  });
});

// Kanban board

const columnNames = ['To do', 'In progress', 'In review', 'Done'];

const kanbanCards = [
  { title: 'Hero section',         column: 0, owner: 'RR' },
  { title: 'Menu layout',          column: 1, owner: 'NS' },
  { title: 'Order form',           column: 1, owner: 'AA' },
  { title: 'Mobile menu',          column: 2, owner: 'RR' },
  { title: 'Brand colors',         column: 3, owner: 'NS' },
  { title: 'Client kickoff notes', column: 3, owner: 'RH' },
];

const kanbanBoard = $('#kanban-board');

function renderCard(card, index) {
  return `
    <button class="kanban-card" data-index="${index}">
      ${card.title}
      <span class="kanban-owner">${card.owner}</span>
    </button>
  `;
}

function renderColumn(name, columnIndex) {
  const cardsInColumn = kanbanCards
    .map((card, index) => ({ card, index }))
    .filter(({ card }) => card.column === columnIndex);

  return `
    <div class="kanban-column">
      <h3>${name}<span class="muted">${cardsInColumn.length}</span></h3>
      ${cardsInColumn.map(({ card, index }) => renderCard(card, index)).join('')}
    </div>
  `;
}

function renderBoard(movedIndex) {
  kanbanBoard.innerHTML = columnNames.map(renderColumn).join('');

  if (movedIndex !== undefined) {
    const movedCard = $(`.kanban-card[data-index="${movedIndex}"]`);
    if (movedCard) movedCard.classList.add('moved');
  }
}

kanbanBoard.addEventListener('click', (event) => {
  const button = event.target.closest('.kanban-card');
  if (!button) return;

  const index = Number(button.dataset.index);
  kanbanCards[index].column = (kanbanCards[index].column + 1) % columnNames.length;
  renderBoard(index);
});

renderBoard();

// Sprint timer

const timerDisplay = $('#timer-display');
const timerButton = $('#timer-button');

let secondsLeft = 4 * 3600 + 12 * 60;
let timerId = null;

function twoDigits(number) {
  return String(number).padStart(2, '0');
}

function updateTimerDisplay() {
  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  timerDisplay.textContent = `${twoDigits(hours)}:${twoDigits(minutes)}:${twoDigits(seconds)}`;
}

timerButton.addEventListener('click', () => {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    timerButton.textContent = 'Resume timer';
    return;
  }

  timerButton.textContent = 'Pause timer';
  timerId = setInterval(() => {
    secondsLeft--;
    updateTimerDisplay();
  }, 1000);
});

// PR checklist

const prCheckboxes = $$('.pr-item');
const prCount = $('#pr-count');

function updatePrCount() {
  const done = prCheckboxes.filter((box) => box.checked).length;
  prCount.textContent = `${done} of ${prCheckboxes.length} items done`;
}

prCheckboxes.forEach((box) => box.addEventListener('change', updatePrCount));
updatePrCount();
