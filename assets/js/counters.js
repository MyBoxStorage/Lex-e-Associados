/* ============================================
   LEX & ASSOCIADOS - COUNTERS
   Animated number counters with easing
   ============================================ */

(function() {
  'use strict';

  /* ============================================
     COUNTER CLASS
     ============================================ */
  class Counter {
    constructor(element, options = {}) {
      this.element = element;
      this.options = {
        duration: options.duration || 2000,
        easing: options.easing || 'easeOutQuad',
        separator: options.separator || '.',
        prefix: options.prefix || '',
        suffix: options.suffix || '',
        ...options
      };
      
      this.targetValue = this.parseValue(element.textContent);
      this.currentValue = 0;
      this.isAnimating = false;
      this.animationId = null;
      
      this.init();
    }

    /* ============================================
       PARSE VALUE FROM TEXT
       ============================================ */
    parseValue(text) {
      // Extract number from text (e.g., "+500" -> 500, "98%" -> 98)
      const match = text.match(/[\d.,]+/);
      if (!match) return 0;
      
      const numStr = match[0].replace(/\./g, '').replace(',', '.');
      return parseFloat(numStr);
    }

    /* ============================================
       GET PREFIX AND SUFFIX FROM ELEMENT
       ============================================ */
    getAffixes() {
      const text = this.element.textContent;
      const match = text.match(/([+]?)([\d.,]+)([%]?)/);
      
      if (match) {
        return {
          prefix: match[1] || this.options.prefix,
          suffix: match[3] || this.options.suffix
        };
      }
      
      return {
        prefix: this.options.prefix,
        suffix: this.options.suffix
      };
    }

    /* ============================================
       EASING FUNCTIONS
       ============================================ */
    easeOutQuad(t) {
      return t * (2 - t);
    }

    easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    easeInOutQuad(t) {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    getEasingFunction(name) {
      const easings = {
        'easeOutQuad': this.easeOutQuad,
        'easeOutCubic': this.easeOutCubic,
        'easeOutQuart': this.easeOutQuart,
        'easeInOutQuad': this.easeInOutQuad
      };
      
      return easings[name] || this.easeOutQuad;
    }

    /* ============================================
       FORMAT NUMBER
       ============================================ */
    formatNumber(num) {
      // Round to integer if no decimals needed
      const rounded = Math.round(num);
      
      // Add thousand separators
      return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, this.options.separator);
    }

    /* ============================================
       UPDATE DISPLAY
       ============================================ */
    updateDisplay(value) {
      const affixes = this.getAffixes();
      const formatted = this.formatNumber(value);
      this.element.textContent = `${affixes.prefix}${formatted}${affixes.suffix}`;
    }

    /* ============================================
       ANIMATE
       ============================================ */
    animate() {
      if (this.isAnimating) return;
      
      this.isAnimating = true;
      this.currentValue = 0;
      
      const startTime = performance.now();
      const easingFn = this.getEasingFunction(this.options.easing);
      
      const step = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / this.options.duration, 1);
        
        // Apply easing
        const easedProgress = easingFn(progress);
        
        // Calculate current value
        this.currentValue = this.targetValue * easedProgress;
        
        // Update display
        this.updateDisplay(this.currentValue);
        
        // Continue animation or finish
        if (progress < 1) {
          this.animationId = requestAnimationFrame(step);
        } else {
          this.isAnimating = false;
          this.updateDisplay(this.targetValue);
        }
      };
      
      this.animationId = requestAnimationFrame(step);
    }

    /* ============================================
       RESET
       ============================================ */
    reset() {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
      }
      this.isAnimating = false;
      this.currentValue = 0;
      this.updateDisplay(0);
    }

    /* ============================================
       INITIALIZE
       ============================================ */
    init() {
      // Set initial value to 0
      this.updateDisplay(0);
    }
  }

  /* ============================================
     COUNTER OBSERVER
     ============================================ */
  class CounterObserver {
    constructor() {
      this.counters = [];
      this.observer = null;
      
      this.init();
    }

    init() {
      // Find all counter elements
      const counterElements = document.querySelectorAll('.counter__number, .stats__number, .cases-stats__number');
      
      if (counterElements.length === 0) return;
      
      // Create counter instances
      counterElements.forEach(el => {
        const counter = new Counter(el, {
          duration: 2000,
          easing: 'easeOutQuad'
        });
        this.counters.push(counter);
      });

      // Create intersection observer
      if ('IntersectionObserver' in window) {
        this.observer = new IntersectionObserver(
          (entries) => this.handleIntersect(entries),
          {
            threshold: 0.5,
            rootMargin: '0px'
          }
        );

        counterElements.forEach(el => {
          this.observer.observe(el);
        });
      } else {
        // Fallback: animate all counters immediately
        this.counters.forEach(counter => counter.animate());
      }
    }

    handleIntersect(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Find the counter for this element and animate
          const counter = this.counters.find(c => c.element === entry.target);
          if (counter) {
            counter.animate();
          }
          // Unobserve after animation starts
          this.observer.unobserve(entry.target);
        }
      });
    }

    destroy() {
      if (this.observer) {
        this.observer.disconnect();
      }
      this.counters = [];
    }
  }

  /* ============================================
     INITIALIZE ON DOM READY
     ============================================ */
  function initCounters() {
    window.counterObserver = new CounterObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCounters);
  } else {
    initCounters();
  }

})();
