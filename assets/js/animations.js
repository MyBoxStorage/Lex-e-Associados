/* ============================================
   LEX & ASSOCIADOS - ANIMATIONS
   AOS-style scroll reveal animations (vanilla JS)
   ============================================ */

(function() {
  'use strict';

  /* ============================================
     SCROLL REVEAL CLASS
     ============================================ */
  class ScrollReveal {
    constructor(options = {}) {
      this.options = {
        threshold: options.threshold || 0.2,
        rootMargin: options.rootMargin || '0px',
        once: options.once !== false, // Default true
        ...options
      };
      
      this.elements = [];
      this.observer = null;
      
      this.init();
    }

    /* ============================================
       INITIALIZE INTERSECTION OBSERVER
       ============================================ */
    init() {
      // Check for IntersectionObserver support
      if (!('IntersectionObserver' in window)) {
        // Fallback: reveal all elements immediately
        this.revealAll();
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => this.handleIntersect(entries),
        {
          threshold: this.options.threshold,
          rootMargin: this.options.rootMargin
        }
      );

      // Find all elements with data-reveal attribute
      this.elements = document.querySelectorAll('[data-reveal]');
      this.elements.forEach(el => {
        // Add initial hidden state
        el.style.opacity = '0';
        this.observer.observe(el);
      });
    }

    /* ============================================
       HANDLE INTERSECTION
       ============================================ */
    handleIntersect(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.reveal(entry.target);
          
          // Unobserve if once option is true
          if (this.options.once) {
            this.observer.unobserve(entry.target);
          }
        } else if (!this.options.once) {
          this.hide(entry.target);
        }
      });
    }

    /* ============================================
       REVEAL ELEMENT
       ============================================ */
    reveal(element) {
      // Get delay from data attribute
      const delay = element.getAttribute('data-reveal-delay') || 0;
      
      setTimeout(() => {
        element.classList.add('revealed');
        element.style.opacity = '';
      }, parseInt(delay));
    }

    /* ============================================
       HIDE ELEMENT
       ============================================ */
    hide(element) {
      element.classList.remove('revealed');
      element.style.opacity = '0';
    }

    /* ============================================
       REVEAL ALL (fallback)
       ============================================ */
    revealAll() {
      this.elements = document.querySelectorAll('[data-reveal]');
      this.elements.forEach(el => {
        el.classList.add('revealed');
        el.style.opacity = '';
      });
    }

    /* ============================================
       REFRESH (for dynamic content)
       ============================================ */
    refresh() {
      if (this.observer) {
        this.observer.disconnect();
      }
      this.init();
    }

    /* ============================================
       DESTROY
       ============================================ */
    destroy() {
      if (this.observer) {
        this.observer.disconnect();
        this.observer = null;
      }
      this.elements = [];
    }
  }

  /* ============================================
     PARALLAX EFFECT
     ============================================ */
  class ParallaxEffect {
    constructor() {
      this.elements = [];
      this.ticking = false;
      
      this.init();
    }

    init() {
      this.elements = document.querySelectorAll('[data-parallax]');
      
      if (this.elements.length === 0) return;
      
      window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    }

    onScroll() {
      if (!this.ticking) {
        requestAnimationFrame(() => {
          this.updatePositions();
          this.ticking = false;
        });
        this.ticking = true;
      }
    }

    updatePositions() {
      const scrollY = window.pageYOffset;
      
      this.elements.forEach(el => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.5;
        const yPos = scrollY * speed;
        el.style.transform = `translateY(${yPos}px)`;
      });
    }
  }

  /* ============================================
     STAGGER ANIMATION
     ============================================ */
  class StaggerAnimation {
    constructor(containerSelector, itemSelector, delay = 100) {
      this.containers = document.querySelectorAll(containerSelector);
      this.itemSelector = itemSelector;
      this.delay = delay;
      
      this.init();
    }

    init() {
      this.containers.forEach(container => {
        const items = container.querySelectorAll(this.itemSelector);
        
        items.forEach((item, index) => {
          item.style.transitionDelay = `${index * this.delay}ms`;
        });
      });
    }
  }

  /* ============================================
     TEXT REVEAL ANIMATION
     ============================================ */
  class TextReveal {
    constructor(elementSelector) {
      this.elements = document.querySelectorAll(elementSelector);
      
      this.init();
    }

    init() {
      this.elements.forEach(el => {
        const text = el.textContent;
        el.innerHTML = '';
        
        // Wrap each character in a span
        text.split('').forEach((char, index) => {
          const span = document.createElement('span');
          span.textContent = char === ' ' ? '\u00A0' : char;
          span.style.display = 'inline-block';
          span.style.opacity = '0';
          span.style.transform = 'translateY(20px)';
          span.style.transition = `opacity 0.5s ease ${index * 0.03}s, transform 0.5s ease ${index * 0.03}s`;
          el.appendChild(span);
        });
        
        // Trigger animation when in viewport
        this.observeElement(el);
      });
    }

    observeElement(element) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const spans = element.querySelectorAll('span');
            spans.forEach(span => {
              span.style.opacity = '1';
              span.style.transform = 'translateY(0)';
            });
            observer.unobserve(element);
          }
        });
      }, { threshold: 0.5 });
      
      observer.observe(element);
    }
  }

  /* ============================================
     INITIALIZE ALL ANIMATIONS
     ============================================ */
  function initAnimations() {
    // Initialize scroll reveal
    window.scrollReveal = new ScrollReveal({
      threshold: 0.05,
      rootMargin: '0px 0px 0px 0px',
      once: true
    });

    // Initialize parallax effect
    new ParallaxEffect();

    // Initialize stagger animations for grids
    new StaggerAnimation('.services-preview__grid', '.card--service', 100);
    new StaggerAnimation('.testimonials__grid', '.card--testimonial', 150);
    new StaggerAnimation('.blog-preview__grid', '.card--blog', 100);
    new StaggerAnimation('.team-section__grid', '.team-card', 100);
    new StaggerAnimation('.featured-cases__grid', '.case-card', 100);
    new StaggerAnimation('.mvv__grid', '.mvv__card', 150);
    new StaggerAnimation('.differentials__grid', '.differential', 100);

    // Add revealed class styles dynamically
    const style = document.createElement('style');
    style.textContent = `
      [data-reveal="fade-up"] {
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
      }
      [data-reveal="fade-down"] {
        transform: translateY(-30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
      }
      [data-reveal="fade-left"] {
        transform: translateX(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
      }
      [data-reveal="fade-right"] {
        transform: translateX(-30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
      }
      [data-reveal="zoom-in"] {
        transform: scale(0.9);
        transition: opacity 0.8s ease, transform 0.8s ease;
      }
      [data-reveal="zoom-out"] {
        transform: scale(1.1);
        transition: opacity 0.8s ease, transform 0.8s ease;
      }
      [data-reveal].revealed {
        opacity: 1;
        transform: none;
      }
    `;
    document.head.appendChild(style);
  }

  /* ============================================
     INITIALIZE ON DOM READY
     ============================================ */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
  } else {
    initAnimations();
  }

})();
