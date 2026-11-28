// Fade in each section the first time it scrolls into view.
const items = document.querySelectorAll('.reveal');

if (!('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('in'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach((el) => observer.observe(el));
}

// Optional: click a diagram or photo to enlarge it. Click again or press Escape to close.
document.querySelectorAll('.zoomable').forEach((btn) => {
  btn.addEventListener('click', () => btn.classList.toggle('is-zoomed'));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.zoomable.is-zoomed').forEach((b) => b.classList.remove('is-zoomed'));
  }
});