// سراب — موقع العرض. مفيش أي مكتبة، ومفيش أي شبكة.
// حاجتين بس: إعادة رسم العلامة، ودخول الأقسام بهدوء وهي بتتحرك.

(function () {
  "use strict";

  var mark = document.querySelector(".mark");
  var replay = document.querySelector("[data-replay]");
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // العلامة بترسم نفسها مرة واحدة. الزر بيعيدها من الأول لو حد فاته الرسم.
  if (mark && replay) {
    if (still) replay.hidden = true;
    replay.addEventListener("click", function () {
      mark.classList.remove("play");
      void mark.getBoundingClientRect().width; // يجبر المتصفح يحسب من الأول
      mark.classList.add("play");
    });
  }

  if (still || !("IntersectionObserver" in window)) return;

  var groups = [
    ".section h2",
    ".steps li",
    ".frame",
    ".palette li",
    ".spec-row",
    ".facts li",
    ".dl-card"
  ];

  var items = [];
  groups.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i * 60, 240) + "ms";
      items.push(el);
    });
  });

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  items.forEach(function (el) { io.observe(el); });
})();
