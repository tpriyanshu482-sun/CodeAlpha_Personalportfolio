/* ==========================================================================
   Priyanshu Thakur — Portfolio Interactive Script
   Vanilla JavaScript (ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Preloader Dismissal
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const hidePreloader = () => preloader.classList.add('hidden');
    if (prefersReducedMotion) {
      hidePreloader();
    } else {
      setTimeout(hidePreloader, 350);
    }
  }

  // 2. Dynamic Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 3. Dark / Light Theme Toggle
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  // 4. Mobile Navigation Menu
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMobileMenu = () => {
    if (!navToggle || !navMenu) return;
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMobileMenu();
        navToggle.focus();
      }
    });
  }

  // 5. Animated Typing Effect
  const typingEl = document.getElementById('typing-text');
  const titles = [
    'Aspiring Software Developer',
    'AI/ML Enthusiast',
    'Python Developer',
    'Automation Enthusiast'
  ];

  if (typingEl && !prefersReducedMotion) {
    let titleIndex = 0;
    let charIndex = titles[0].length;
    let isDeleting = true;

    const tickTyping = () => {
      const currentTitle = titles[titleIndex];

      if (isDeleting) {
        charIndex--;
        typingEl.textContent = currentTitle.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          titleIndex = (titleIndex + 1) % titles.length;
          setTimeout(tickTyping, 350);
          return;
        }
        setTimeout(tickTyping, 42);
      } else {
        charIndex++;
        typingEl.textContent = currentTitle.slice(0, charIndex);
        if (charIndex === currentTitle.length) {
          isDeleting = true;
          setTimeout(tickTyping, 1800);
          return;
        }
        setTimeout(tickTyping, 75);
      }
    };

    setTimeout(tickTyping, 1600);
  }

  // 6. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // 7. Active Navigation Highlighting, Header Shadow & Back-to-Top
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('back-to-top');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 20);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 450);
    }

    let currentSectionId = 'home';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (scrollY >= top) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSectionId}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // 8. Project Filtering by Technology
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // 9. Resume Preview Modal
  const resumeModal = document.getElementById('resume-modal');
  const viewResumeBtn = document.getElementById('view-resume-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalBackdrop = document.getElementById('modal-backdrop');

  const openModal = () => {
    if (!resumeModal) return;
    resumeModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeModalBtn) closeModalBtn.focus();
  };

  const closeModal = () => {
    if (!resumeModal) return;
    resumeModal.hidden = true;
    document.body.style.overflow = '';
    if (viewResumeBtn) viewResumeBtn.focus();
  };

  if (viewResumeBtn) viewResumeBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resumeModal && !resumeModal.hidden) {
      closeModal();
    }
  });

  // 10. Contact Form Validation (Honest Frontend Validation + Mailto Fallback)
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    const setFieldError = (input, errorId, message) => {
      const errorEl = document.getElementById(errorId);
      if (input) input.classList.toggle('invalid', Boolean(message));
      if (errorEl) errorEl.textContent = message;
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      let isValid = true;

      if (name.length < 2) {
        setFieldError(nameInput, 'error-name', 'Please enter your name (at least 2 characters).');
        isValid = false;
      } else {
        setFieldError(nameInput, 'error-name', '');
      }

      if (!emailRegex.test(email)) {
        setFieldError(emailInput, 'error-email', 'Please enter a valid email address.');
        isValid = false;
      } else {
        setFieldError(emailInput, 'error-email', '');
      }

      if (subject.length < 3) {
        setFieldError(subjectInput, 'error-subject', 'Please enter a subject (at least 3 characters).');
        isValid = false;
      } else {
        setFieldError(subjectInput, 'error-subject', '');
      }

      if (message.length < 10) {
        setFieldError(messageInput, 'error-message', 'Please enter a message of at least 10 characters.');
        isValid = false;
      } else {
        setFieldError(messageInput, 'error-message', '');
      }

      formStatus.className = 'form-status show';

      if (!isValid) {
        formStatus.classList.add('error');
        formStatus.textContent = 'Please fix the highlighted fields above before continuing.';
        return;
      }

      // Honest notice: Static site has no backend; provide a pre-filled mailto link
      // REPLACE: Update 'your.email@example.com' below with your real email address
      const recipientEmail = 'your.email@example.com';
      const mailtoBody = `Hi Priyanshu,\n\nName: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      formStatus.classList.add('success');
      formStatus.innerHTML = '';

      const infoText = document.createElement('span');
      infoText.textContent = 'Form validated! Because this static site has no backend server yet, messages are not sent automatically. ';
      formStatus.appendChild(infoText);

      const mailtoLink = document.createElement('a');
      mailtoLink.href = mailtoHref;
      mailtoLink.className = 'mailto-fallback';
      mailtoLink.textContent = 'Open in your Email App to send →';
      formStatus.appendChild(mailtoLink);
    });
  }

  // 11. Custom Cursor on Desktop (Fine Pointer + Reduced Motion Check)
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (cursorDot && cursorRing && isFinePointer && !prefersReducedMotion) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);

    const interactiveTargets = document.querySelectorAll('a, button, input, textarea, .project-card');
    interactiveTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
    });
  }
});
