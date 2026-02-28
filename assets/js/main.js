/* ============================================
   LEX & ASSOCIADOS - MAIN JAVASCRIPT
   Global functionality: navbar, loader, scroll-to-top, accessibility
   ============================================ */

(function() {
  'use strict';

  /* ============================================
     DOM ELEMENTS
     ============================================ */
  const navbar = document.querySelector('.navbar');
  const navbarToggle = document.querySelector('.navbar__toggle');
  const mobileMenu = document.querySelector('.navbar__mobile-menu');
  const scrollToTopBtn = document.querySelector('.scroll-to-top');
  const accessibilityToggle = document.querySelector('.accessibility__toggle');
  const accessibilityPanel = document.querySelector('.accessibility__panel');

  /* ============================================
     NAVBAR SCROLL BEHAVIOR
     ============================================ */
  function handleNavbarScroll() {
    if (!navbar) return;
    
    if (window.scrollY > 80) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  }

  /* ============================================
     MOBILE MENU TOGGLE
     ============================================ */
  function toggleMobileMenu() {
    if (!navbarToggle || !mobileMenu) return;
    
    navbarToggle.classList.toggle('navbar__toggle--active');
    mobileMenu.classList.toggle('navbar__mobile-menu--open');
    document.body.classList.toggle('menu-open');

    const isOpen = mobileMenu.classList.contains('navbar__mobile-menu--open');
    navbarToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navbarToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  }

  /* ============================================
     SCROLL TO TOP BUTTON
     ============================================ */
  function handleScrollToTop() {
    if (!scrollToTopBtn) return;
    
    if (window.scrollY > 400) {
      scrollToTopBtn.classList.add('scroll-to-top--visible');
    } else {
      scrollToTopBtn.classList.remove('scroll-to-top--visible');
    }
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // ── Loader ──────────────────────────────────────────────────────────────────
  (function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    const progress = loader.querySelector('.loader__progress');

    // Animate progress bar from 0% to 100% over exactly 1.6s
    if (progress) {
      progress.style.transition = 'width 1.6s cubic-bezier(0.4, 0, 0.2, 1)';
      // Force reflow before starting animation
      progress.getBoundingClientRect();
      progress.style.width = '100%';
    }

    // Hide loader at exactly 1.8s
    setTimeout(function () {
      loader.style.transition = 'opacity 0.4s ease';
      loader.style.opacity = '0';
      loader.style.pointerEvents = 'none';

      setTimeout(function () {
        loader.style.display = 'none';
        document.body.classList.add('loaded');
      }, 400); // matches the 0.4s fade-out transition
    }, 1800);
  })();

  /* ============================================
     ACCESSIBILITY WIDGET
     ============================================ */
  function toggleAccessibilityPanel() {
    if (!accessibilityPanel) return;
    accessibilityPanel.classList.toggle('accessibility__panel--open');
  }

  function closeAccessibilityPanelOnClickOutside(event) {
    if (!accessibilityPanel || !accessibilityToggle) return;
    
    if (!accessibilityPanel.contains(event.target) && 
        !accessibilityToggle.contains(event.target)) {
      accessibilityPanel.classList.remove('accessibility__panel--open');
    }
  }

  /* ============================================
     FONT SIZE CONTROLS
     ============================================ */
  function setFontSize(size) {
    const html = document.documentElement;
    
    // Remove all font size classes
    html.classList.remove('font-size-small', 'font-size-large', 'font-size-xlarge');
    
    // Add appropriate class
    switch(size) {
      case 'small':
        html.classList.add('font-size-small');
        break;
      case 'large':
        html.classList.add('font-size-large');
        break;
      case 'xlarge':
        html.classList.add('font-size-xlarge');
        break;
      default:
        // Default size - no class needed
        break;
    }
    
    // Save preference
    localStorage.setItem('lex-font-size', size);
    
    // Update active button state
    updateFontSizeButtonStates(size);
  }

  function updateFontSizeButtonStates(activeSize) {
    const buttons = document.querySelectorAll('.accessibility__button[data-font-size]');
    buttons.forEach(button => {
      const size = button.getAttribute('data-font-size');
      if (size === activeSize) {
        button.classList.add('accessibility__button--active');
      } else {
        button.classList.remove('accessibility__button--active');
      }
    });
  }

  function loadFontSizePreference() {
    const savedSize = localStorage.getItem('lex-font-size');
    if (savedSize) {
      setFontSize(savedSize);
    }
  }

  /* ============================================
     ACTIVE NAV LINK DETECTION
     ============================================ */
  function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const filename = currentPath.split('/').pop() || 'index.html';
    
    // Desktop nav links
    const navLinks = document.querySelectorAll('.navbar__link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === filename || (filename === '' && href === 'index.html')) {
        link.classList.add('navbar__link--active');
      } else {
        link.classList.remove('navbar__link--active');
      }
    });

    // Mobile nav links
    const mobileLinks = document.querySelectorAll('.navbar__mobile-link');
    mobileLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === filename || (filename === '' && href === 'index.html')) {
        link.classList.add('navbar__mobile-link--active');
      } else {
        link.classList.remove('navbar__mobile-link--active');
      }
    });
  }

  /* ============================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     ============================================ */
  function handleSmoothScroll(event) {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;
    
    event.preventDefault();
    
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }

  /* ============================================
     EVENT LISTENERS
     ============================================ */
  function initEventListeners() {
    // Scroll events
    window.addEventListener('scroll', () => {
      handleNavbarScroll();
      handleScrollToTop();
    }, { passive: true });

    // Mobile menu toggle
    if (navbarToggle) {
      navbarToggle.addEventListener('click', toggleMobileMenu);
    }

    // Scroll to top button
    if (scrollToTopBtn) {
      scrollToTopBtn.addEventListener('click', scrollToTop);
    }

    // Accessibility panel toggle
    if (accessibilityToggle) {
      accessibilityToggle.addEventListener('click', toggleAccessibilityPanel);
    }

    // Close accessibility panel on outside click
    document.addEventListener('click', closeAccessibilityPanelOnClickOutside);

    // Font size buttons
    const fontSizeButtons = document.querySelectorAll('.accessibility__button[data-font-size]');
    fontSizeButtons.forEach(button => {
      button.addEventListener('click', () => {
        const size = button.getAttribute('data-font-size');
        setFontSize(size);
      });
    });

    // Smooth scroll for anchor links
    document.addEventListener('click', handleSmoothScroll);

    // Close mobile menu when clicking a link
    const mobileLinks = document.querySelectorAll('.navbar__mobile-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileMenu && mobileMenu.classList.contains('navbar__mobile-menu--open')) {
          toggleMobileMenu();
        }
      });
    });
  }

  /* ============================================
     INITIALIZATION
     ============================================ */
  function init() {
    // Set active nav link
    setActiveNavLink();
    
    // Load font size preference
    loadFontSizePreference();
    
    // Initialize event listeners
    initEventListeners();
    
    // Initial navbar state
    handleNavbarScroll();
  }

  // Run initialization
  init();

})();
