// Small enhancements. Every page works without JS.
(function () {
  // Phone menu toggle. Without JS the nav simply shows all links.
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.site-nav');
  if (btn && nav) {
    var close = function () {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    };
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { close(); btn.focus(); }
    });
  }

  // Hero video: play only when the visitor has not asked for reduced motion
  // or reduced data, and only while it is on screen.
  var hero = document.querySelector('video[data-autoplay]');
  if (hero) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var saveData = navigator.connection && navigator.connection.saveData;
    // Skip autoplay on phones: the poster shows instantly and saves mobile data.
    var small = window.matchMedia && window.matchMedia('(max-width: 760px)').matches;
    if (!reduce && !saveData && !small && 'IntersectionObserver' in window) {
      var userPaused = false, autoPausing = false;
      hero.addEventListener('pause', function () {
        if (autoPausing) autoPausing = false; else userPaused = true;
      });
      hero.addEventListener('play', function () { userPaused = false; });
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && hero.paused && !userPaused) {
            var p = hero.play();
            if (p && p.catch) p.catch(function () {});
          } else if (!en.isIntersecting && !hero.paused) {
            autoPausing = true;
            hero.pause();
          }
        });
      }, { threshold: 0.4 }).observe(hero);
    }
  }

  // Book page: remember which package or offer the visitor came from.
  var note = document.getElementById('book-context');
  if (note) {
    var names = {
      'approval-flow': 'Approval Flow ($1,500)',
      'intake-to-tracker': 'Intake to Tracker ($2,000)',
      'document-hub': 'Document Hub ($2,500)',
      'process-check': 'the $250 Process Check',
      'website': 'a Small Business Website ($2,000)',
      'booking-payments': 'Booking and Payments ($1,200)',
      'client-portal': 'a Client Portal ($3,500)',
      'team-app': 'a Team App ($3,000)',
      'app-connection': 'an App Connection ($1,500)',
      'ai-assistant': 'an AI Assistant ($2,500)',
      'launch-bundle': 'the Launch bundle ($4,500)',
      'partner': 'partnering as an IT provider'
    };
    var key = new URLSearchParams(location.search).get('package');
    if (key && names[key]) {
      note.querySelector('[data-name]').textContent = names[key];
      note.hidden = false;
      var mail = document.getElementById('book-mail');
      if (mail) mail.href = 'mailto:hello@routewell.ca?subject=' + encodeURIComponent('Call about ' + names[key]);
    }
  }

  // Savings estimator on the home page.
  var calc = document.getElementById('calc');
  if (calc) {
    var num = function (id) { var v = parseFloat(document.getElementById(id).value); return isFinite(v) && v > 0 ? v : 0; };
    var fmt = function (n) { return Math.round(n).toLocaleString('en-CA'); };
    var update = function () {
      var hours = num('c-count') * 12 * num('c-mins') / 60;
      var cost = hours * num('c-rate');
      document.getElementById('c-hours').textContent = fmt(hours) + (Math.round(hours) === 1 ? ' hour' : ' hours') + ' a year';
      document.getElementById('c-cost').textContent = '$' + fmt(cost);
      var pay = document.getElementById('c-payback');
      if (cost > 0) {
        var months = 1500 / (cost / 12);
        pay.textContent = months <= 1 ? 'under a month' : months > 36 ? 'over 3 years' : 'about ' + Math.ceil(months) + ' months';
      } else {
        pay.textContent = '–';
      }
    };
    calc.addEventListener('input', update);
    update();
  }
})();
