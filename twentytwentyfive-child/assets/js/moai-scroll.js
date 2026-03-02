document.addEventListener("DOMContentLoaded", function () {

  gsap.registerPlugin(ScrollTrigger);

  const section = document.querySelector(".moai-scroll-section");
  const sticky = document.querySelector(".moai-sticky");
  const left = document.querySelector(".moai-left");
  const right = document.querySelector(".moai-right");

  if (!section || !sticky || !left || !right) return;

  function initScroll() {

    ScrollTrigger.getAll().forEach(t => t.kill());

    const viewportHeight = window.innerHeight;

    const leftHeight = left.scrollHeight;
    const rightHeight = right.scrollHeight;

    const maxHeight = Math.max(leftHeight, rightHeight);

    
    const extraOffset = 50;
    const scrollDistance = maxHeight - viewportHeight + extraOffset;

    if (scrollDistance <= 0) return;

    gsap.to([left, right], {
      y: -scrollDistance,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=" + scrollDistance,
        scrub: true,
        pin: sticky,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

  }

  initScroll();
  window.addEventListener("resize", initScroll);

});
