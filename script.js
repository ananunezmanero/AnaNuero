// document-ready debug log (left as in original)
document.addEventListener('DOMContentLoaded', () => {
  console.log("Visual Fix clone loaded");
});

(function () {
  // Prevent double injection
  if (window.__animationsInjected) return;
  window.__animationsInjected = true;

  document.addEventListener('DOMContentLoaded', function () {
    /* Logo intro */
    const logoImg = document.querySelector('.logo img');
    if (logoImg) {
      logoImg.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1), opacity .5s ease';
      logoImg.style.transform = 'scale(.86)';
      logoImg.style.opacity = '0';
      requestAnimationFrame(() =>
        setTimeout(() => {
          logoImg.style.transform = 'scale(1)';
          logoImg.style.opacity = '1';
        }, 90)
      );
    }

    /* Reveal on scroll (IntersectionObserver) */
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length) {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      revealEls.forEach(el => {
        const children = el.querySelectorAll('.reveal-child');
        children.forEach((ch, i) => ch.style.transitionDelay = `${i * 80}ms`);
        io.observe(el);
      });
    }

    /* Parallax for big-name */
    const bigName = document.querySelector('.big-name');
    if (bigName) {
      let ticking = false;
      function updateParallax() {
        const sc = window.scrollY;
        bigName.style.transform = `translate3d(0, ${-(sc * 0.12)}px, 0)`;
        ticking = false;
      }
      window.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      }, { passive: true });
    }

    /* Header hide/show on scroll */
    const header = document.querySelector('.header');
    if (header) {
      let last = window.scrollY, tickingHeader = false;
      function handleHeader() {
        const cur = window.scrollY;
        if (cur > last && cur > 80) {
          header.classList.add('header-hidden');
        } else {
          header.classList.remove('header-hidden');
        }
        last = cur <= 0 ? 0 : cur;
        tickingHeader = false;
      }
      window.addEventListener('scroll', () => {
        if (!tickingHeader) {
          window.requestAnimationFrame(handleHeader);
          tickingHeader = true;
        }
      }, { passive: true });
    }

    /* Smooth scroll for internal anchors */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (ev) => {
        const href = a.getAttribute('href');
        if (href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            ev.preventDefault();
            const headerOffset = document.querySelector('.header') ? document.querySelector('.header').offsetHeight : 0;
            const rect = target.getBoundingClientRect();
            const top = rect.top + window.scrollY - headerOffset - 12;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }
      });
    });

  });
})();