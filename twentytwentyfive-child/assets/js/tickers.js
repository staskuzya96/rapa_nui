function initTickers() {

  const tickers = document.querySelectorAll('.ticker');
  if (!tickers.length) return;

  let lastScrollY = window.scrollY;
  const tickerData = [];

  tickers.forEach(ticker => {

    const track = ticker.querySelector('.ticker-track');
    if (!track) return;

    // Дублируем текст один раз
    track.innerHTML = track.innerHTML + track.innerHTML;

    tickerData.push({
      element: ticker,
      track: track,
      position: 0,
      velocity: 0,
      active: false
    });
  });

  // === Intersection Observer ===

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const obj = tickerData.find(t => t.element === entry.target);
      if (obj) obj.active = entry.isIntersecting;
    });
  }, {
    threshold: 0.2
  });

  tickerData.forEach(t => observer.observe(t.element));

  // === Scroll Reaction ===

  window.addEventListener('scroll', () => {
    const delta = window.scrollY - lastScrollY;

    tickerData.forEach(t => {
      if (t.active) {
        t.velocity = -delta * 0.5; // регулируй чувствительность
      }
    });

    lastScrollY = window.scrollY;
  });

  // === Animation Loop ===

  function animate() {

    tickerData.forEach(t => {

      if (!t.active) return;

      t.position += t.velocity;

      const width = t.track.scrollWidth / 2;

      if (t.position <= -width) t.position = 0;
      if (t.position >= 0) t.position = -width;

      t.track.style.transform = `translateX(${t.position}px)`;

      t.velocity *= 0.92; // инерция
    });

    requestAnimationFrame(animate);
  }

  animate();
}

document.addEventListener('DOMContentLoaded', initTickers);
