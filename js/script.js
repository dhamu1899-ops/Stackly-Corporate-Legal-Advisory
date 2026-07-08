/* Stackly — site behaviour */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- LOADER (3s minimum, rotating clock/scale) ---------- */
  var loader = document.getElementById('loader');
  if (loader) {
    var start = Date.now();
    var MIN_TIME = 3000;
    window.addEventListener('load', finishLoader);
    // fallback in case 'load' already fired
    setTimeout(finishLoader, MIN_TIME + 400);
    function finishLoader () {
      var elapsed = Date.now() - start;
      var wait = Math.max(MIN_TIME - elapsed, 0);
      setTimeout(function () {
        loader.classList.add('hide');
        document.body.classList.add('loaded');
      }, wait);
    }
  }

  /* ---------- MOBILE NAV TOGGLE ---------- */
  var toggle = document.querySelector('.btn-menu-toggle');
  var mainnav = document.querySelector('.mainnav');
  if (toggle && mainnav) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      mainnav.classList.toggle('open');
    });
    document.querySelectorAll('.mainnav > li').forEach(function (li) {
      var link = li.querySelector('a');
      var sub = li.querySelector('.submenu');
      if (sub && link) {
        link.addEventListener('click', function (e) {
          if (window.innerWidth <= 1080) {
            e.preventDefault();
            li.classList.toggle('open');
          }
        });
      }
    });
  }

  /* ---------- SCROLL REVEAL ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- SKILL BARS ---------- */
  var bars = document.querySelectorAll('.skillbar-fill');
  if ('IntersectionObserver' in window && bars.length) {
    var barIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.value + '%';
          barIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    bars.forEach(function (el) { barIo.observe(el); });
  }

  /* ---------- COUNTERS ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    var cIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cIo.observe(el); });
  }
  function animateCount (el) {
    var target = parseInt(el.dataset.count, 10);
    var duration = 1400;
    var startTime = null;
    function step (ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      el.textContent = Math.floor(progress * target) + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + (el.dataset.suffix || '');
    }
    requestAnimationFrame(step);
  }

  /* ---------- BACK TO TOP ---------- */
  var backtotop = document.querySelector('.backtotop');
  if (backtotop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) backtotop.classList.add('show');
      else backtotop.classList.remove('show');
    });
    backtotop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- STICKY NAV SHRINK ---------- */
  var navwrap = document.querySelector('.navwrap');
  if (navwrap) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) navwrap.classList.add('scrolled');
      else navwrap.classList.remove('scrolled');
    });
  }

  /* ---------- TESTIMONIAL SLIDER ---------- */
  var testiTrack = document.querySelector('.testi-track');
  var testiPrev = document.querySelector('.testi-nav-btn.prev');
  var testiNext = document.querySelector('.testi-nav-btn.next');
  if (testiTrack && testiPrev && testiNext) {
    var scrollByCard = function (dir) {
      var card = testiTrack.querySelector('.testi-card');
      var gap = 30;
      var amount = card ? (card.getBoundingClientRect().width + gap) : 320;
      testiTrack.scrollBy({ left: dir * amount, behavior: 'smooth' });
    };
    testiPrev.addEventListener('click', function () { scrollByCard(-1); });
    testiNext.addEventListener('click', function () { scrollByCard(1); });
  }

  /* ---------- CASE FILTER (cases.html) ---------- */
  var filterBtns = document.querySelectorAll('.case-filters button');
  var caseItems = document.querySelectorAll('.case-item');
  if (filterBtns.length && caseItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.dataset.filter;
        caseItems.forEach(function (item) {
          if (f === 'all' || item.dataset.cat.indexOf(f) !== -1) item.classList.remove('hide');
          else item.classList.add('hide');
        });
      });
    });
  }

  /* ---------- CONTACT FORM (demo only, no backend) ---------- */
  var contactForm = document.querySelector('.js-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending...';
      setTimeout(function () {
        window.location.href = '404.html';
      }, 900);
    });
  }

  /* ---------- FOOTER NEWSLETTER FORM (demo only, no backend) ---------- */
  var newsletterForm = document.querySelector('.js-newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = newsletterForm.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        window.location.href = '404.html';
      } else if (input) {
        input.reportValidity();
      }
    });
  }

  /* ---------- 404 PAGE GO BACK BUTTON ---------- */
  var goBackBtn = document.querySelector('.js-go-back');
  if (goBackBtn) {
    goBackBtn.addEventListener('click', function () {
      if (window.history.length > 1) window.history.back();
      else window.location.href = 'index.html';
    });
  }

  /* ---------- PASSWORD SHOW/HIDE TOGGLE ---------- */
  document.querySelectorAll('.pw-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = btn.previousElementSibling;
      var eye = btn.querySelector('.icon-eye');
      var eyeOff = btn.querySelector('.icon-eye-off');
      if (!input) return;
      var isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      if (eye && eyeOff) {
        eye.style.display = isHidden ? 'none' : 'block';
        eyeOff.style.display = isHidden ? 'block' : 'none';
      }
      btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });
  });

  /* ---------- ROLE TABS (login / signup) ---------- */
  var roleTabs = document.querySelectorAll('.role-tabs button');
  var roleTitle = document.querySelector('[data-role-title]');
  var roleForm = document.querySelector('.js-auth-form');
  if (roleTabs.length) {
    roleTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        roleTabs.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        if (roleForm) roleForm.dataset.role = btn.dataset.role;
        if (roleTitle) roleTitle.textContent = btn.dataset.role === 'admin' ? 'Admin Access' : 'Client Access';
      });
    });
  }

  /* ---------- AUTH FORM DEMO SUBMIT (no backend) ---------- */
  if (roleForm) {
    roleForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var mode = roleForm.dataset.mode || 'login';
      var errorBox = roleForm.querySelector('.auth-error');
      var successBox = document.querySelector('.auth-success');
      var email = roleForm.querySelector('input[type="email"]');
      var password = roleForm.querySelector('input[type="password"]');
      var nameField = roleForm.querySelector('#su-name');
      var btn = roleForm.querySelector('button[type="submit"]');
      var allFilled = email && password && email.value.trim() && password.value.trim() && (!nameField || nameField.value.trim());

      if (errorBox) errorBox.classList.remove('show');

      if (!allFilled) {
        if (errorBox) {
          errorBox.classList.add('show');
          errorBox.textContent = 'Please fill in all required fields to continue.';
        }
        return;
      }

      var role = roleForm.dataset.role || 'user';

      if (mode === 'signup') {
        var original = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Creating Account...';
        setTimeout(function () {
          try {
            window.localStorage.setItem('stackly_user_email', email.value.trim());
            window.localStorage.setItem('stackly_user_role', role);
            if (nameField) window.localStorage.setItem('stackly_user_name', nameField.value.trim());
          } catch (err) {}
          if (successBox) {
            successBox.classList.add('show');
            successBox.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Account created successfully! Redirecting you home...';
          }
          btn.textContent = 'Account Created ✓';
          setTimeout(function () {
            window.location.href = 'index.html';
          }, 1400);
        }, 1100);
      } else {
        var originalLogin = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Authenticating...';
        setTimeout(function () {
          try {
            window.localStorage.setItem('stackly_user_email', email.value.trim());
            window.localStorage.setItem('stackly_user_role', role);
          } catch (err) {}
          window.location.href = role === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
        }, 1100);
      }
    });
  }

  /* ---------- REFLECT LOGGED-IN USER ON DASHBOARDS ---------- */
  var badge = document.querySelector('.dash-user-badge');
  var welcomeNameEl = document.querySelector('.js-welcome-name');
  if (badge || welcomeNameEl) {
    var storedEmail = null;
    try { storedEmail = window.localStorage.getItem('stackly_user_email'); } catch (err) {}
    if (storedEmail) {
      var storedName = null;
      try { storedName = window.localStorage.getItem('stackly_user_name'); } catch (err) {}
      var displayName = storedName && storedName.trim()
        ? storedName.trim()
        : storedEmail.split('@')[0].replace(/[._]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      if (badge) {
        var nameEl = badge.querySelector('strong');
        var mailEl = badge.querySelector('.mail');
        var avatarEl = badge.querySelector('.dash-user-avatar');
        if (nameEl) nameEl.textContent = displayName;
        if (mailEl) mailEl.textContent = storedEmail;
        if (avatarEl) avatarEl.textContent = displayName.charAt(0).toUpperCase();
      }
      if (welcomeNameEl) welcomeNameEl.textContent = displayName.split(' ')[0];
    }
  }

  /* ---------- DASHBOARD SKILLBAR-STYLE PROGRESS ---------- */
  var progressFills = document.querySelectorAll('.progress-fill[data-value]');
  progressFills.forEach(function (el) {
    el.style.width = el.dataset.value + '%';
  });

  /* ---------- DASHBOARD TAB NAVIGATION ---------- */
  var dashLinks = document.querySelectorAll('.dash-nav a[data-target]');
  var dashTriggers = document.querySelectorAll('[data-target]');
  var dashSections = document.querySelectorAll('.dash-section');
  if (dashTriggers.length && dashSections.length) {
    dashTriggers.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = link.dataset.target;
        dashLinks.forEach(function (l) {
          l.classList.toggle('active', l.dataset.target === targetId);
        });
        dashSections.forEach(function (s) { s.classList.remove('active'); });
        var target = document.getElementById(targetId);
        if (target) target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* ---------- CURRENT YEAR ---------- */
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

});
