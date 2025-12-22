// project.js — scoped scripts for project.html
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('pj-root');
    if (!root) return;

    var reveals = Array.prototype.slice.call(
      root.querySelectorAll('.pj-reveal')
    );

    /* --------------------------------
       Reveal animations (IntersectionObserver)
    -------------------------------- */
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      reveals.forEach(function (el) {
        el.classList.add('pj-visible');
      });
    } else {
      var io = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('pj-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.12
      });

      reveals.forEach(function (el) {
        io.observe(el);
      });
    }

    /* --------------------------------
       Hero image: fade-in on load
    -------------------------------- */
    var img = root.querySelector('.pj-image');
    if (img) {
      // Start hidden (CSS-safe)
      img.style.opacity = '0';

      var onLoad = function () {
        img.style.transition =
          'opacity .45s ease, transform .6s cubic-bezier(.2,.9,.2,1)';
        img.style.opacity = '1';
      };

      if (img.complete && img.naturalHeight !== 0) {
        onLoad();
      } else {
        img.addEventListener('load', onLoad);
      }
    }

    /* --------------------------------
       Keyboard safety for back link
    -------------------------------- */
    var back = root.querySelector('.pj-back');
    if (back) {
      back.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          back.click();
        }
      });
    }
  });
})();
