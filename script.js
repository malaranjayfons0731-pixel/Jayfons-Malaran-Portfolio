// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
  menu.classList.toggle('open');
});

// Close the menu after tapping a link
menu.addEventListener('click', () => {
  menu.classList.remove('open');
});