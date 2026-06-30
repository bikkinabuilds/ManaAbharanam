/* ============================================================
   మన Abharanam — Scripts (jQuery)
   ============================================================ */

$(function () {
  "use strict";

  /* ----- Navbar: darken on scroll ----- */
  var $nav = $("#mainNav");
  function handleNavScroll() {
    $nav.toggleClass("scrolled", $(window).scrollTop() > 40);
  }
  handleNavScroll();
  $(window).on("scroll", handleNavScroll);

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

  /* ----- Fade-in on scroll (IntersectionObserver) ----- */
  var revealEls = document.querySelectorAll(".reveal");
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
