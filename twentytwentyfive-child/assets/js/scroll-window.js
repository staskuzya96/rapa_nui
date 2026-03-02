window.addEventListener('load', function () {

  const image = document.querySelector('.rongo-img');
  const container = document.querySelector('.rongo');

  if (!image || !container) return;

  let isActive = false;

  function handleScroll() {

    if (!isActive) return;

    const rect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const maxMove = image.offsetHeight - container.offsetHeight;

    const start = windowHeight;
    const end = -container.offsetHeight;

    const progress = (start - rect.top) / (start - end);
    const clamped = Math.max(0, Math.min(1, progress));

    image.style.transform = `translateY(-${clamped * maxMove}px)`;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isActive = entry.isIntersecting;
    });
  }, {
    threshold: 0.1
  });

  observer.observe(container);

  window.addEventListener('scroll', handleScroll);
});
