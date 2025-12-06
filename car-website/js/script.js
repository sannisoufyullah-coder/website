// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mainNav = document.getElementById('main-nav');

menuBtn && menuBtn.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

// Close menu when clicking a nav link (mobile)
mainNav && mainNav.addEventListener('click', (e) => {
  if(e.target.tagName === 'A') mainNav.classList.remove('open');
});
