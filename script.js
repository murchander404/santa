// 1. Мгновенно выбираем случайную тему (0, 1 или 2) до отрисовки страницы
(function applyRandomTheme() {
  const themes = ['theme-0', 'theme-1', 'theme-2'];
  const randomIndex = Math.floor(Math.random() * themes.length);
  document.documentElement.classList.add(themes[randomIndex]);
})();

// 2. После готовности HTML вешаем клик на печать и подгружаем данные по ?id=...
document.addEventListener('DOMContentLoaded', async () => {
  const envelope = document.getElementById('envelope');
  const sealBtn = document.getElementById('seal-btn');
  const hintText = document.getElementById('hint-text');

  // Открытие конверта по нажатию на кругляшок
  sealBtn.addEventListener('click', () => {
    envelope.classList.add('open');
    hintText.style.opacity = '0';
  });

  // Читаем параметр ?id=... из ссылки
  const params = new URLSearchParams(window.location.search);
  const userId = params.get('id');

  const nameEl = document.getElementById('user-name');
  const deptEl = document.getElementById('user-dept');
  const wishEl = document.getElementById('user-wish');
  const initialsEl = document.getElementById('user-initials');

  if (!userId) {
    deptEl.textContent = 'Проверка связи';
    nameEl.textContent = 'Ссылка без ID';
    wishEl.textContent = 'Добавь в адресную строку ?id=21384213f3 для проверки карточки.';
    return;
  }

  try {
    const response = await fetch('data.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Ошибка загрузки data.json');

    const users = await response.json();
    const person = users[userId];

    if (!person) {
      deptEl.textContent = 'Не найдено';
      nameEl.textContent = 'Участник не найден';
      wishEl.textContent = 'Проверь QR-код или обратись к организатору Тайного Санты.';
      return;
    }

    // Подставляем данные в карточку
    nameEl.textContent = `${person.lastName} ${person.firstName}`;
    deptEl.textContent = person.department;
    wishEl.textContent = person.wish;

    // Собираем инициалы для круглого бейджа
    const firstInitial = person.firstName ? person.firstName[0] : '';
    const lastInitial = person.lastName ? person.lastName[0] : '';
    initialsEl.textContent = (lastInitial + firstInitial).toUpperCase() || '🎁';
  } catch (err) {
    deptEl.textContent = 'Ошибка';
    nameEl.textContent = 'Не удалось открыть письмо';
    wishEl.textContent = 'Если открываешь файл локально с диска, запусти через Live Server в VS Code или на GitHub Pages.';
  }
});