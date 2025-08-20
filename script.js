// Small interactive behaviors
document.getElementById('rerun')?.addEventListener('click', function () {
  // simulate a quick rerun: update values and animate progress
  const scoreEl = document.getElementById('score');
  let score = Math.floor(60 + Math.random() * 40);
  scoreEl.textContent = score;
  const bar = document.querySelector('.summary-card .progress-bar');
  if (bar) {
    bar.style.width = score + '%';
    bar.setAttribute('aria-valuenow', score);
  }
});

// Optionally: smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});