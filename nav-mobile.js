// Mobile Hamburger Menu & Service Worker Registration for GetTimeAndDate
(function () {
  'use strict';

  function initMobileNav() {
    var btn = document.getElementById('mobileMenuBtn');
    var navBar = document.querySelector('.main-nav-bar');
    if (!btn || !navBar) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      navBar.classList.toggle('mobile-open');
    });

    navBar.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        navBar.classList.remove('mobile-open');
      });
    });

    document.addEventListener('click', function (e) {
      if (navBar.classList.contains('mobile-open') && !navBar.contains(e.target) && !btn.contains(e.target)) {
        navBar.classList.remove('mobile-open');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNav);
  } else {
    initMobileNav();
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then(function (reg) {
      reg.update();
    }).catch(function () {});
  }
})();
