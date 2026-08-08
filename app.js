const menuButton = document.querySelector('.menu-button');
const mainNav = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const phoneColors = {
  midnight: ['#111722', '#3b4350'],
  lilac: ['#a298c0', '#d0c7eb'],
  coral: ['#456d91', '#7fa8c8'],
  titanium: ['#6a6d73', '#a3a5aa'],
};

const colorName = document.querySelector('.selected-color');
const root = document.documentElement;

document.querySelectorAll('.color-swatch').forEach((swatch) => {
  swatch.addEventListener('click', () => {
    const selected = swatch.dataset.color;
    const [device, edge] = phoneColors[selected];
    root.style.setProperty('--device', device);
    root.style.setProperty('--device-edge', edge);
    colorName.textContent = swatch.dataset.label.toUpperCase();
    document.querySelectorAll('.color-swatch').forEach((item) => item.classList.toggle('is-active', item === swatch));
  });
});
