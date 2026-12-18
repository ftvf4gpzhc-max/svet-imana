const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
}
const checklist = document.querySelector('#checklist');
if (checklist) {
  const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const count = document.querySelector('#progress-count');
  const fill = document.querySelector('#progress-fill');
  const message = document.querySelector('#tracker-message');
  const storageKey = 'iman-path-daily-checklist';
  function update() {
    const done = boxes.filter(box => box.checked).length;
    count.textContent = `${done}/${boxes.length}`;
    fill.style.width = `${done / boxes.length * 100}%`;
    message.textContent = done === boxes.length
      ? 'Ма шаа Аллах! Пусть Аллах примет твои благие дела.'
      : done === 0 ? 'Начни с одного небольшого шага.' : 'Продолжай в своём темпе. Постоянство важно.';
    try { localStorage.setItem(storageKey, JSON.stringify(boxes.map(box => box.checked))); } catch (e) {}
  }
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    boxes.forEach((box, i) => box.checked = Boolean(saved[i]));
  } catch (e) {}
  boxes.forEach(box => box.addEventListener('change', update));
  document.querySelector('#reset-day').addEventListener('click', () => {
    boxes.forEach(box => box.checked = false);
    update();
  });
  update();
}
