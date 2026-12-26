// script.js
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn, { once: true });
  }

  ready(function () {
    /* -------------------- Lightbox -------------------- */
    // Guard so older Safari won't crash if GLightbox fails to load
    try {
      if (typeof GLightbox === 'function') {
        GLightbox({
          selector: '.glightbox',
          slideEffect: 'fade',
          touchNavigation: true,
          loop: true
        });
      }
    } catch (e) {
      // noop
    }

    /* -------------------- Navbar scroll style -------------------- */
    var navBar = document.querySelector('.navbar');
    if (navBar) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 40) navBar.classList.add('scrolled');
        else navBar.classList.remove('scrolled');
      });
    }

    /* -------------------- GSAP animations -------------------- */
    try {
      if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        // Section content fade/slide
        var sections = gsap.utils.toArray('.section');
        sections.forEach(function (section) {
          var targets = section.querySelectorAll('.cards .card, .grid img, .step, .contact-wrapper > *');
          if (!targets.length) return;
          gsap.from(targets, {
            opacity: 0,
            y: 40,
            stagger: 0.15,
            scrollTrigger: { trigger: section, start: 'top 80%' }
          });
        });

        // Section entrance init
        var secs = gsap.utils.toArray('section.section');
        secs.forEach(function (sec) {
          sec.classList.add('section-init');
          gsap.to(sec, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: sec, start: 'top 80%' },
            onStart: function () { sec.classList.remove('section-init'); }
          });
        });
      }
    } catch (e) {
      // noop
    }

    /* -------------------- Year -------------------- */
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();

    /* -------------------- iOS 100vh fix for dropdown limits -------------------- */
    // sets --vh to the innerHeight unit so we can do calc(var(--vh) * 100)
    function setVH() {
      var vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', vh + 'px');
    }
    setVH();
    window.addEventListener('resize', setVH);

    /* -------------------- Mobile/Tablet menu -------------------- */
    var hamburger = document.querySelector('.hamburger');
    var navLinks = document.querySelector('.nav-links');
    var mqlDesktop = window.matchMedia('(min-width: 1101px)');

    function openMenu() {
      if (!navLinks || !hamburger) return;
      navLinks.classList.add('show');
      hamburger.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open'); // lock background scroll
    }

    function closeMenu() {
      if (!navLinks || !hamburger) return;
      navLinks.classList.remove('show');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }

    function toggleMenu() {
      if (!navLinks) return;
      if (navLinks.classList.contains('show')) closeMenu();
      else openMenu();
    }

    if (hamburger && navLinks) {
      // Click
      hamburger.addEventListener('click', function (e) {
        e.preventDefault();
        toggleMenu();
      });

      // Touch (older iOS sometimes ignores click on non-buttons)
      hamburger.addEventListener('touchend', function (e) {
        e.preventDefault();
        toggleMenu();
      }, { passive: false });

      // Close when a nav link is clicked
      var navAs = navLinks.querySelectorAll('a');
      for (var i = 0; i < navAs.length; i++) {
        navAs[i].addEventListener('click', closeMenu);
      }

      // Close on click outside the panel
      document.addEventListener('click', function (e) {
        if (!navLinks.classList.contains('show')) return;
        var inside = (navLinks.contains(e.target) || hamburger.contains(e.target));
        if (!inside) closeMenu();
      });

      // Close on Esc
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
      });

      // Close when returning to desktop
      if (mqlDesktop && mqlDesktop.addEventListener) {
        mqlDesktop.addEventListener('change', function (e) { if (e.matches) closeMenu(); });
      } else if (mqlDesktop && mqlDesktop.addListener) {
        // older Safari
        mqlDesktop.addListener(function (e) { if (e.matches) closeMenu(); });
      }

      // Close after in-page hash navigation
      window.addEventListener('hashchange', closeMenu);
    }

    /* -------------------- Custom cursor -------------------- */
    var cursor = document.querySelector('.cursor');
    if (cursor) {
      window.addEventListener('mousemove', function (e) {
        cursor.style.top = e.clientY + 'px';
        cursor.style.left = e.clientX + 'px';
      });

      var hoverables = document.querySelectorAll('a, button');
      for (var j = 0; j < hoverables.length; j++) {
        (function (el) {
          el.addEventListener('mouseenter', function () {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
          });
          el.addEventListener('mouseleave', function () {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
          });
        })(hoverables[j]);
      }

      // Cursor color inversion on bright/blue UI — no optional chaining
      var WHITE_ZONE_SELECTOR = '.cta-strip, .cursor-white-zone, .btn.primary, .contact-form button';
      function isInWhiteZone(node) {
        if (!node) return false;
        try {
          if (node.matches && node.matches(WHITE_ZONE_SELECTOR)) return true;
          if (node.closest && node.closest(WHITE_ZONE_SELECTOR)) return true;
        } catch (e) {}
        return false;
      }
      window.addEventListener('mousemove', function (e) {
        var el = document.elementFromPoint(e.clientX, e.clientY);
        if (isInWhiteZone(el)) cursor.classList.add('white');
        else cursor.classList.remove('white');
      });
    }

    /* -------------------- Tilt -------------------- */
    try {
      if (window.VanillaTilt) {
        VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
          perspective: 1000,
          glare: true,
          'max-glare': 0.15,
          scale: 1.05,
          speed: 600
        });
      }
    } catch (e) { /* noop */ }

    /* -------------------- Form -------------------- */
    var form = document.querySelector('.contact-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Demo form: your message was not sent. Please use the phone number or email on this page to make contact.');
        e.target.reset();
      });
    }

    /* -------------------- Testimonials Carousel -------------------- */
    var testimonials = document.querySelectorAll('.testimonial');
    if (testimonials && testimonials.length) {
      var tIdx = 0;
      testimonials[0].classList.add('active');
      setInterval(function () {
        testimonials[tIdx].classList.remove('active');
        tIdx = (tIdx + 1) % testimonials.length;
        testimonials[tIdx].classList.add('active');
      }, 4000);
    }

    /* -------------------- FAQ Accordion -------------------- */
    var faqBtns = document.querySelectorAll('.faq-q');
    for (var k = 0; k < faqBtns.length; k++) {
      faqBtns[k].addEventListener('click', function () {
        var ans = this.nextElementSibling;
        var open = ans.style.maxHeight && ans.style.maxHeight !== '0px';
        ans.style.maxHeight = open ? '0' : ans.scrollHeight + 'px';
      });
    }
  });
})();