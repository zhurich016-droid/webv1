const stats = document.querySelectorAll('[data-count]');
const year = document.querySelector('#year');
const highlightButton = document.querySelector('#highlightButton');
const highlightPanel = document.querySelector('.highlight-panel');
const experienceSection = document.querySelector('#experience');

if (year) {
  year.textContent = new Date().getFullYear();
}

const animateNumber = (element) => {
  const target = Number(element.dataset.count || 0);
  const suffix = element.dataset.suffix || '';
  const prefix = element.dataset.prefix || '';
  const duration = 1200;
  const startTime = performance.now();

  const step = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const value = Math.round(target * progress);
    element.textContent = `${prefix}${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateNumber(entry.target);
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.35 }
);

stats.forEach((item) => observer.observe(item));

highlightButton?.addEventListener('click', () => {
  experienceSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  highlightPanel?.classList.add('highlighted');

  setTimeout(() => {
    highlightPanel?.classList.remove('highlighted');
  }, 1400);
});
