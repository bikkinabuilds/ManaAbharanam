/* ============================================================
   మన Abharanam — Scripts (jQuery)
   ============================================================ */

$(function () {
  "use strict";

  /* ----- Brand entrance: arm hidden state now, play after load ----- */
  document.body.classList.add("anim-ready");
  $(window).on("load", function () {
    document.body.classList.add("is-loaded");
  });
  /* Fallback so the brand always reveals even if 'load' is delayed */
  setTimeout(function () {
    document.body.classList.add("is-loaded");
  }, 1200);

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
