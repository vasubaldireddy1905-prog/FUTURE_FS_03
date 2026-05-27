/* =============================================
   VIHAN TECHLIFE MOBILE CARE — script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =====================
     THEME TOGGLE
  ===================== */
  function initTheme() {
    const saved = localStorage.getItem('vtl-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
  }

  function updateThemeIcon(theme) {
    const icons = document.querySelectorAll('#themeIcon, #adminThemeIcon');
    icons.forEach(icon => {
      if (!icon) return;
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('vtl-theme', next);
    updateThemeIcon(next);
  }

  initTheme();

  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('adminThemeToggle')?.addEventListener('click', toggleTheme);


  /* =====================
     NAVBAR
  ===================== */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
    updateBackToTop();
    updateActiveNavLink();
  });

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks?.classList.toggle('open');
  });

  // Close nav on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      navLinks?.classList.remove('open');
    });
  });

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }


  /* =====================
     BACK TO TOP
  ===================== */
  const backToTopBtn = document.getElementById('backToTop');

  function updateBackToTop() {
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', window.scrollY > 400);
    }
  }

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* =====================
     COUNTER ANIMATION
  ===================== */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString('en-IN');
    }, 16);
  }

  const observerOptions = { threshold: 0.3, rootMargin: '0px 0px -50px 0px' };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-count]').forEach(counter => {
          animateCounter(counter);
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.hero-stats, .dash-stats').forEach(el => counterObserver.observe(el));

  // Also animate counters directly
  const allCounters = document.querySelectorAll('.counter[data-count]');
  const directCounterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        directCounterObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  allCounters.forEach(c => directCounterObserver.observe(c));


  /* =====================
     SCROLL ANIMATIONS
  ===================== */
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.service-card, .pricing-card, .team-card, .review-card, .feature-item, .contact-info-card, .gallery-item, .faq-item, .about-img-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.5s ease ${i * 50}ms, transform 0.5s ease ${i * 50}ms`;
    animObserver.observe(el);
  });


  /* =====================
     REVIEWS SLIDER
  ===================== */
  const slider = document.getElementById('reviewsSlider');
  if (slider) {
    const cards = slider.querySelectorAll('.review-card');
    const dotsContainer = document.getElementById('sliderDots');
    let current = 0;
    let perPage = getPerPage();
    let totalPages = Math.ceil(cards.length / perPage);
    let autoSlide;

    function getPerPage() {
      if (window.innerWidth >= 900) return 3;
      if (window.innerWidth >= 600) return 2;
      return 1;
    }

    function createDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      totalPages = Math.ceil(cards.length / perPage);
      for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === current ? ' active' : '');
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      }
    }

    function goTo(index) {
      current = (index + totalPages) % totalPages;
      const offset = current * perPage;
      cards.forEach((card, i) => {
        card.style.display = (i >= offset && i < offset + perPage) ? 'block' : 'none';
        if (i >= offset && i < offset + perPage) {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        }
      });
      document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function showAll() {
      cards.forEach(card => {
        card.style.display = 'block';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
    }

    createDots();

    if (perPage >= cards.length) {
      showAll();
    } else {
      goTo(0);
    }

    document.getElementById('prevBtn')?.addEventListener('click', () => {
      goTo(current - 1);
      resetAutoSlide();
    });
    document.getElementById('nextBtn')?.addEventListener('click', () => {
      goTo(current + 1);
      resetAutoSlide();
    });

    function startAutoSlide() {
      autoSlide = setInterval(() => {
        if (perPage < cards.length) goTo(current + 1);
      }, 4000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlide);
      startAutoSlide();
    }

    startAutoSlide();

    window.addEventListener('resize', () => {
      const newPerPage = getPerPage();
      if (newPerPage !== perPage) {
        perPage = newPerPage;
        current = 0;
        createDots();
        if (perPage >= cards.length) showAll();
        else goTo(0);
      }
    });
  }


  /* =====================
     FAQ ACCORDION
  ===================== */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
      });
      if (!isOpen) item.classList.add('open');
    });
  });


  /* =====================
     CONTACT FORM
  ===================== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('cName');
      const email = document.getElementById('cEmail');
      const phone = document.getElementById('cPhone');
      const nameErr = document.getElementById('cNameErr');
      const emailErr = document.getElementById('cEmailErr');
      const phoneErr = document.getElementById('cPhoneErr');

      // Reset
      [nameErr, emailErr, phoneErr].forEach(el => { if (el) el.textContent = ''; });
      [name, email, phone].forEach(el => { if (el) el.style.borderColor = ''; });

      if (!name.value.trim()) {
        nameErr.textContent = 'Please enter your name.';
        name.style.borderColor = '#ef4444';
        valid = false;
      }

      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        emailErr.textContent = 'Please enter a valid email address.';
        email.style.borderColor = '#ef4444';
        valid = false;
      }

      if (!phone.value.trim() || phone.value.replace(/\D/g, '').length < 10) {
        phoneErr.textContent = 'Please enter a valid phone number.';
        phone.style.borderColor = '#ef4444';
        valid = false;
      }

      if (valid) {
        const btn = contactForm.querySelector('button[type="submit"]');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
          btn.disabled = false;
          contactForm.reset();
          const success = document.getElementById('formSuccess');
          if (success) {
            success.classList.add('show');
            setTimeout(() => success.classList.remove('show'), 5000);
          }
        }, 1500);
      }
    });
  }


  /* =====================
     LOGIN FORM
  ===================== */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    // Toggle password visibility
    document.getElementById('toggleLoginPass')?.addEventListener('click', function() {
      const pass = document.getElementById('loginPassword');
      const icon = this.querySelector('i');
      if (pass.type === 'password') {
        pass.type = 'text';
        icon.className = 'fas fa-eye-slash';
      } else {
        pass.type = 'password';
        icon.className = 'fas fa-eye';
      }
    });

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const email = document.getElementById('loginEmail');
      const pass = document.getElementById('loginPassword');
      const emailErr = document.getElementById('loginEmailErr');
      const passErr = document.getElementById('loginPassErr');

      emailErr.textContent = '';
      passErr.textContent = '';
      email.style.borderColor = '';
      pass.style.borderColor = '';

      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        emailErr.textContent = 'Please enter a valid email.';
        email.style.borderColor = '#ef4444';
        valid = false;
      }
      if (pass.value.length < 6) {
        passErr.textContent = 'Password must be at least 6 characters.';
        pass.style.borderColor = '#ef4444';
        valid = false;
      }

      if (valid) {
        const btn = loginForm.querySelector('button[type="submit"]');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        btn.disabled = true;

        // Demo: redirect to admin
        setTimeout(() => {
          window.location.href = 'admin.html';
        }, 1500);
      }
    });
  }


  /* =====================
     SIGNUP FORM
  ===================== */
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    // Toggle password
    document.getElementById('toggleSignupPass')?.addEventListener('click', function() {
      const pass = document.getElementById('signupPassword');
      const icon = this.querySelector('i');
      pass.type = pass.type === 'password' ? 'text' : 'password';
      icon.className = pass.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
    });

    document.getElementById('toggleConfirmPass')?.addEventListener('click', function() {
      const pass = document.getElementById('confirmPassword');
      const icon = this.querySelector('i');
      pass.type = pass.type === 'password' ? 'text' : 'password';
      icon.className = pass.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
    });

    // Password strength
    document.getElementById('signupPassword')?.addEventListener('input', function() {
      const val = this.value;
      const fill = document.getElementById('strengthFill');
      const label = document.getElementById('strengthLabel');
      if (!fill || !label) return;

      let strength = 0;
      if (val.length >= 8) strength++;
      if (/[A-Z]/.test(val)) strength++;
      if (/[0-9]/.test(val)) strength++;
      if (/[^A-Za-z0-9]/.test(val)) strength++;

      const levels = [
        { pct: 0, color: '', text: 'Enter a password' },
        { pct: 25, color: '#ef4444', text: 'Weak' },
        { pct: 50, color: '#f59e0b', text: 'Fair' },
        { pct: 75, color: '#3b82f6', text: 'Good' },
        { pct: 100, color: '#22c55e', text: 'Strong' },
      ];

      const level = val.length === 0 ? levels[0] : levels[Math.min(strength + (val.length > 0 ? 1 : 0), 4)];
      fill.style.width = level.pct + '%';
      fill.style.background = level.color;
      label.textContent = level.text;
      label.style.color = level.color || 'var(--text-muted)';
    });

    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('signupName');
      const phone = document.getElementById('signupPhone');
      const email = document.getElementById('signupEmail');
      const pass = document.getElementById('signupPassword');
      const confirm = document.getElementById('confirmPassword');
      const terms = document.getElementById('agreeTerms');

      const nameErr = document.getElementById('signupNameErr');
      const phoneErr = document.getElementById('signupPhoneErr');
      const emailErr = document.getElementById('signupEmailErr');
      const passErr = document.getElementById('signupPassErr');
      const confirmErr = document.getElementById('confirmPassErr');
      const termsErr = document.getElementById('termsErr');

      [nameErr, phoneErr, emailErr, passErr, confirmErr, termsErr].forEach(el => { if (el) el.textContent = ''; });

      if (!name.value.trim() || name.value.trim().length < 2) {
        nameErr.textContent = 'Please enter your full name.';
        name.style.borderColor = '#ef4444';
        valid = false;
      } else { name.style.borderColor = ''; }

      if (!phone.value.trim() || phone.value.replace(/\D/g, '').length < 10) {
        phoneErr.textContent = 'Enter a valid 10-digit phone number.';
        phone.style.borderColor = '#ef4444';
        valid = false;
      } else { phone.style.borderColor = ''; }

      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        emailErr.textContent = 'Please enter a valid email address.';
        email.style.borderColor = '#ef4444';
        valid = false;
      } else { email.style.borderColor = ''; }

      if (pass.value.length < 8) {
        passErr.textContent = 'Password must be at least 8 characters.';
        pass.style.borderColor = '#ef4444';
        valid = false;
      } else { pass.style.borderColor = ''; }

      if (confirm.value !== pass.value) {
        confirmErr.textContent = 'Passwords do not match.';
        confirm.style.borderColor = '#ef4444';
        valid = false;
      } else { confirm.style.borderColor = ''; }

      if (!terms.checked) {
        termsErr.textContent = 'You must agree to the terms and conditions.';
        valid = false;
      }

      if (valid) {
        const btn = signupForm.querySelector('button[type="submit"]');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating account...';
        btn.disabled = true;

        setTimeout(() => {
          window.location.href = 'login.html';
        }, 1800);
      }
    });
  }


  /* =====================
     ADMIN DASHBOARD
  ===================== */
  const adminSidebar = document.getElementById('adminSidebar');
  const adminMain = document.getElementById('adminMain');
  const sidebarToggle = document.getElementById('sidebarToggle');

  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        adminSidebar?.classList.toggle('open');
      } else {
        adminSidebar?.classList.toggle('collapsed');
        adminMain?.classList.toggle('expanded');
      }
    });

    // Close sidebar on outside click (mobile)
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 768 && adminSidebar?.classList.contains('open')) {
        if (!adminSidebar.contains(e.target) && e.target !== sidebarToggle) {
          adminSidebar.classList.remove('open');
        }
      }
    });
  }

  // Admin navigation
  document.querySelectorAll('.sidebar-link[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');

      document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      document.querySelectorAll('.admin-page').forEach(p => p.classList.remove('active'));
      const target = document.getElementById(`page-${page}`);
      if (target) target.classList.add('active');

      // Update header title
      const pageHeader = document.querySelector(`#page-${page} .admin-page-header h1`);
      if (pageHeader) {
        // Animate counters in the newly shown page
        target.querySelectorAll('[data-count]').forEach(counter => animateCounter(counter));
      }

      // Close sidebar on mobile
      if (window.innerWidth <= 768) {
        adminSidebar?.classList.remove('open');
      }
    });
  });

  // Admin service toggle
  document.querySelectorAll('.sac-actions .toggle-switch input').forEach(toggle => {
    toggle.addEventListener('change', function() {
      const card = this.closest('.service-admin-card');
      card.style.opacity = this.checked ? '1' : '0.5';
    });
  });

  // Admin action buttons (demo)
  document.querySelectorAll('.action-btn.delete').forEach(btn => {
    btn.addEventListener('click', function() {
      const row = this.closest('tr') || this.closest('.review-admin-card') || this.closest('.gallery-admin-item');
      if (row && confirm('Are you sure you want to delete this item?')) {
        row.style.opacity = '0';
        row.style.transform = 'scale(0.95)';
        row.style.transition = 'all 0.3s ease';
        setTimeout(() => row.remove(), 300);
      }
    });
  });


  /* =====================
     GALLERY — Open on click
  ===================== */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: fixed; inset: 0; z-index: 9999;
        background: rgba(0,0,0,0.9); display: flex;
        align-items: center; justify-content: center;
        cursor: pointer; animation: fadeSlideUp 0.3s ease;
        backdrop-filter: blur(10px);
      `;
      const imgEl = document.createElement('img');
      imgEl.src = img.src;
      imgEl.style.cssText = 'max-width: 90vw; max-height: 90vh; border-radius: 16px; object-fit: contain;';
      overlay.appendChild(imgEl);
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });


  /* =====================
     SMOOTH HOVER EFFECTS
  ===================== */
  document.querySelectorAll('.service-card, .pricing-card, .team-card, .contact-info-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      card.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  /* =====================
     INITIAL PAGE ANIMATIONS
  ===================== */
  // Stagger service cards on load
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach((card, i) => {
    card.style.animationDelay = `${i * 80}ms`;
  });


  /* =====================
     MINI BAR CHART ANIMATION (ADMIN)
  ===================== */
  const barChartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.bar').forEach((bar, i) => {
          setTimeout(() => {
            bar.style.transition = 'height 0.5s ease';
          }, i * 80);
        });
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.dash-card').forEach(card => barChartObserver.observe(card));


  /* =====================
     SERVICE BREAKDOWN ANIMATION (ADMIN)
  ===================== */
  const sbObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.sb-fill').forEach(bar => {
          const width = bar.style.width;
          bar.style.width = '0';
          setTimeout(() => { bar.style.width = width; }, 100);
        });
        sbObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.service-breakdown').forEach(el => sbObserver.observe(el));


  /* =====================
     RIPPLE EFFECT ON BUTTONS
  ===================== */
  document.querySelectorAll('.btn, .btn-primary, .btn-ghost, .btn-outline, .service-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size/2}px;
        top: ${e.clientY - rect.top - size/2}px;
        background: rgba(255,255,255,0.2);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.6s ease-out;
        pointer-events: none;
      `;
      if (!document.getElementById('rippleStyle')) {
        const style = document.createElement('style');
        style.id = 'rippleStyle';
        style.textContent = '@keyframes rippleAnim { to { transform: scale(4); opacity: 0; } }';
        document.head.appendChild(style);
      }
      const position = getComputedStyle(this).position;
      if (position === 'static') this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

}); // end DOMContentLoaded