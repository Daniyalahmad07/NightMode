const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'night') {
  body.classList.add('night');
  toggleBtn.textContent = '☀️ Light mode';
}

toggleBtn.addEventListener('click', () => {
  const isNight = body.classList.toggle('night');

  if (isNight) {
    toggleBtn.textContent = '☀️ Light mode';
    localStorage.setItem('theme', 'night');
  } else {
    toggleBtn.textContent = '🌙 Night mode';
    localStorage.setItem('theme', 'light');
  }
});
