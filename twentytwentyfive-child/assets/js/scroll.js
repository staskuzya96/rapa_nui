document.addEventListener("scroll", function () {
  document.querySelectorAll(".progress-block").forEach(block => {

    const rect = block.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight && rect.bottom > 0) {

      const progress = Math.min(
        1,
        (windowHeight - rect.top) / (windowHeight + rect.height)
      );

      const fill = block.querySelector(".progress-fill");
      if (fill) {
        fill.style.height = (progress * 120) + "%";
      }
    }
  });
});
