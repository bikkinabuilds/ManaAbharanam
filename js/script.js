/* ============================================================
   మన Abharanam — Scripts (jQuery)
   ============================================================ */

$(function () {
  "use strict";

  /* ----- Load-time intro: brand sparkle, eyebrow, hero typewriter ----- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.body.classList.add("anim-ready");

  function runIntro() {
    if (document.body.classList.contains("is-loaded")) return;
    document.body.classList.add("is-loaded");
    startTypewriter();
  }

  function startTypewriter() {
    var el = document.querySelector(".hero-title[data-typewriter]");
    if (!el) return;

    var lines = el.getAttribute("data-typewriter").split("|");

    /* No-JS / reduced-motion: leave the static text untouched */
    if (reduceMotion) return;

    /* Reserve current height so layout doesn't jump while typing */
    el.style.minHeight = el.offsetHeight + "px";

    var caret = '<span class="type-caret"></span>';
    el.innerHTML = caret;

    var li = 0, ci = 0;
    var typeSpeed = 55, linePause = 350;

    function render(partial) {
      var html = "";
      for (var k = 0; k < li; k++) html += lines[k] + "<br>";
      html += partial;
      el.innerHTML = html + caret;
    }

    function tick() {
      if (li >= lines.length) {
        /* Typing complete — remove the blinking caret */
        var c = el.querySelector(".type-caret");
        if (c) c.remove();
        return;
      }
      var line = lines[li];
      if (ci <= line.length) {
        render(line.substring(0, ci));
        ci++;
        setTimeout(tick, typeSpeed);
      } else {
        li++;
        ci = 0;
        setTimeout(tick, linePause);
      }
    }
    tick();
  }

  $(window).on("load", runIntro);
  /* Fallback so the intro always plays even if 'load' is delayed */
  setTimeout(runIntro, 1200);

  /* ----- Navbar darken + back-to-top toggle on scroll ----- */
  var $nav = $("#mainNav");
  var $toTop = $("#backToTop");
  function handleScroll() {
    var y = $(window).scrollTop();
    $nav.toggleClass("scrolled", y > 40);
    $toTop.toggleClass("show", y > 600);
  }
  handleScroll();
  $(window).on("scroll", handleScroll);

  /* ----- Back to top click ----- */
  $toTop.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  /* ----- Smooth scroll for in-page anchor links ----- */
  $('a[href^="#"]').on("click", function (e) {
    var target = $(this.getAttribute("href"));
    if (target.length) {
      e.preventDefault();
      var offset = target.offset().top - 70;
      $("html, body").animate({ scrollTop: offset }, 600);

      /* Collapse mobile menu after click */
      var $collapse = $("#navMenu");
      if ($collapse.hasClass("show")) {
        $collapse.collapse("hide");
      }
    }
  });

  /* ----- Staggered fade-in on scroll (IntersectionObserver) ----- */
  var revealEls = document.querySelectorAll(".reveal");

  /* Assign a small stagger delay to reveals sharing the same row/parent */
  $(".row, .featured-gallery, .insta-grid").each(function () {
    $(this.querySelectorAll(":scope > .reveal")).each(function (i) {
      this.style.setProperty("--reveal-delay", (i % 4) * 0.1 + "s");
    });
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ----- Footer: current year ----- */
  $("#year").text(new Date().getFullYear());
});
