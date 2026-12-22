// The candle effect.
// Computer (mouse): the page starts dark and the cursor is a candle.
// Phone (touch): the page starts with the lights on, because a dark screen
// with no cursor confuses people. The button can still turn the candle on.
// Visitors who ask for reduced motion also start with the lights on.
// The visitor's own choice is saved and wins on the next visit.
// Test the phone version on a computer with ?mobile in the URL.

const root = document.documentElement;
const params = new URLSearchParams(location.search);
const touch = params.has('mobile') || matchMedia('(hover: none), (pointer: coarse)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const setXY = (x, y) => {
  root.style.setProperty('--x', x + 'px');
  root.style.setProperty('--y', y + 'px');
};

if (touch) {
  root.classList.add('touch');
  const center = () => setXY(innerWidth / 2, innerHeight * 0.45);
  center();
  addEventListener('resize', center);
  // hold a finger down to carry the candle. Let go and it goes back to the middle.
  addEventListener('pointerdown', e => {
    if (e.target.closest('a, button')) return;
    root.classList.add('holding');
    setXY(e.clientX, e.clientY);
  });
  addEventListener('pointermove', e => { if (root.classList.contains('holding')) setXY(e.clientX, e.clientY); });
  addEventListener('pointerup', () => { root.classList.remove('holding'); center(); });
  addEventListener('pointercancel', () => { root.classList.remove('holding'); center(); });
} else {
  addEventListener('pointermove', e => setXY(e.clientX, e.clientY));
}

const button = document.querySelector('.switch');
const label = button.querySelector('.label, .eyebrow');
const setLit = (on, save) => {
  root.classList.toggle('lit', on);
  if (label) label.textContent = on ? 'Candle' : 'Lights on';
  button.setAttribute('aria-pressed', on ? 'false' : 'true');
  if (save) localStorage.setItem('lit', on ? '1' : '0');
};

const saved = localStorage.getItem('lit');
setLit(saved !== null ? saved === '1' : (touch || calm), false);
button.addEventListener('click', () => setLit(!root.classList.contains('lit'), true));
