const TOTAL = 14;
let current = 1;
let isAnimating = false;

/* ── SLIDE NAVIGATION ── */
function updateUI() {
  const pct = ((current - 1) / (TOTAL - 1)) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
  const counter = String(current).padStart(2,'0') + ' / ' + String(TOTAL).padStart(2,'0');
  document.getElementById('slide-counter').textContent = counter;
  document.getElementById('slide-num-badge').textContent = counter;

  const activeSlide = document.querySelector('.slide.active');
  if (!activeSlide) return;

  activeSlide.querySelectorAll('.pbar-fill[data-width]').forEach(el => {
    el.style.width = el.dataset.width + '%';
  });
  activeSlide.querySelectorAll('.app-fill[data-fill]').forEach(el => {
    el.style.width = el.dataset.fill + '%';
  });
}

function changeSlide(dir) {
  if (isAnimating) return;
  const next = current + dir;
  if (next < 1 || next > TOTAL) return;

  isAnimating = true;
  const slides = document.querySelectorAll('.slide');
  const currentSlide = slides[current - 1];
  const nextSlide   = slides[next - 1];

  currentSlide.classList.add('exit');
  currentSlide.classList.remove('active');

  setTimeout(() => {
    currentSlide.classList.remove('exit');
    nextSlide.classList.add('active');
    current = next;
    updateUI();
    isAnimating = false;
  }, 360);
}

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') changeSlide(1);
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   changeSlide(-1);
});

/* ── THEME TOGGLE ── */
function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('horus-theme', next);
  document.getElementById('icon-moon').style.display = isDark ? 'block' : 'none';
  document.getElementById('icon-sun').style.display  = isDark ? 'none'  : 'block';
}

// Restore saved theme on load
const saved = localStorage.getItem('horus-theme');
if (saved === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  document.getElementById('icon-moon').style.display = 'none';
  document.getElementById('icon-sun').style.display  = 'block';
}

/* ── INIT ── */
updateUI();
