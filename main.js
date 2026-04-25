/* ============================================================
   main.js — Fachriditya Tbk
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------
     1. HAMBURGER MENU
  -------------------------------------------------- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  let menuOpen = false;

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      menuOpen = !menuOpen;
      if (menuOpen) {
        mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
        hamburger.classList.add('hamburger-open');
      } else {
        mobileMenu.style.maxHeight = '0';
        hamburger.classList.remove('hamburger-open');
      }
    });

    document.querySelectorAll('#mobile-menu a').forEach(link => {
      link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.style.maxHeight = '0';
        hamburger.classList.remove('hamburger-open');
      });
    });
  }

  window.addEventListener('resize', () => {
    if (!mobileMenu || !hamburger) return;
    if (menuOpen) mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
    if (window.innerWidth >= 768 && menuOpen) {
      menuOpen = false;
      mobileMenu.style.maxHeight = '0';
      hamburger.classList.remove('hamburger-open');
    }
  });


  /* --------------------------------------------------
     2. NAVBAR SCROLL SHADOW
  -------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('navbar-scrolled', window.scrollY > 10);
    }, { passive: true });
  }


  /* --------------------------------------------------
     3. SCROLL REVEAL
  -------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal, .reveal-right')];
      const delay = siblings.indexOf(entry.target) * 110;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));


  /* --------------------------------------------------
     4. ACTIVE NAV HIGHLIGHT on scroll
  -------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    });
  }, { threshold: 0.35 });

  sections.forEach(s => sectionObserver.observe(s));


  /* --------------------------------------------------
     5. SECTOR CARDS — click ripple
  -------------------------------------------------- */
  document.querySelectorAll('.sector-card').forEach(card => {
    card.addEventListener('click', () => {
      card.style.transform = 'scale(0.97)';
      setTimeout(() => { card.style.transform = ''; }, 160);
    });
  });


  /* --------------------------------------------------
     6. INPUT FOCUS STYLING
  -------------------------------------------------- */
  document.querySelectorAll('.input-wrap input').forEach(input => {
    const wrap = input.closest('.input-wrap');
    input.addEventListener('focus',  () => { if (wrap) wrap.classList.add('focused'); });
    input.addEventListener('blur',   () => { if (wrap) wrap.classList.remove('focused'); });
  });


  /* --------------------------------------------------
     7. FORM SUBMIT
  -------------------------------------------------- */
  const submitBtn = document.getElementById('submit-btn');
  const btnText   = document.getElementById('btn-text');
  const btnCheck  = document.getElementById('btn-check');
  const emailInp  = document.getElementById('email-input');
  const passInp   = document.getElementById('pass-input');

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const email = emailInp ? emailInp.value.trim() : '';
      const pass  = passInp  ? passInp.value.trim()  : '';

      if (!email || !isValidEmail(email)) {
        if (emailInp) shakeWrap(emailInp);
        return;
      }
      if (!pass || pass.length < 6) {
        if (passInp) shakeWrap(passInp);
        return;
      }

      // Loading
      submitBtn.classList.add('loading');
      btnText.textContent = 'Memproses…';

      setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.style.background = '#15803d';
        btnText.textContent = 'Berhasil Bergabung!';
        if (btnCheck) btnCheck.style.display = 'inline';
        if (emailInp) emailInp.value = '';
        if (passInp)  passInp.value  = '';

        setTimeout(() => {
          submitBtn.style.background = '';
          btnText.textContent = 'Mulai Bergabung';
          if (btnCheck) btnCheck.style.display = 'none';
        }, 4000);
      }, 1200);
    });
  }

  function isValidEmail(e) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  function shakeWrap(input) {
    const wrap = input.closest('.input-wrap');
    if (!wrap) return;
    const orig = wrap.style.borderColor;
    wrap.style.borderColor = '#ef4444';
    let n = 0;
    const iv = setInterval(() => {
      wrap.style.transform = n % 2 === 0 ? 'translateX(6px)' : 'translateX(-6px)';
      if (++n > 5) {
        clearInterval(iv);
        wrap.style.transform = '';
        setTimeout(() => { wrap.style.borderColor = orig; }, 900);
      }
    }, 60);
    input.focus();
  }

});