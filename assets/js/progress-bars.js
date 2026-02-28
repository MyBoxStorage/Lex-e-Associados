/* ============================================
   LEX & ASSOCIADOS - PROGRESS BARS
   Animated progress bars for cases page
   ============================================ */

(function() {
  'use strict';

  /* ============================================
     PROGRESS BAR CLASS
     ============================================ */
  class ProgressBar {
    constructor(element, options = {}) {
      this.element = element;
      this.fillElement = element.querySelector('.progress-bar__fill');
      this.valueElement = element.querySelector('.progress-bar__value');
      
      this.options = {
        duration: options.duration || 1500,
        easing: options.easing || 'easeOutCubic',
        ...options
      };
      
      this.targetValue = parseInt(element.getAttribute('data-progress')) || 0;
      this.isAnimating = false;
      this.animationId = null;
      
      this.init();
    }

    /* ============================================
       EASING FUNCTIONS
       ============================================ */
    easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    easeOutQuad(t) {
      return t * (2 - t);
    }

    getEasingFunction(name) {
      const easings = {
        'easeOutCubic': this.easeOutCubic,
        'easeOutQuad': this.easeOutQuad
      };
      
      return easings[name] || this.easeOutCubic;
    }

    /* ============================================
       UPDATE DISPLAY
       ============================================ */
    updateDisplay(value) {
      if (this.fillElement) {
        this.fillElement.style.width = value + '%';
      }
      
      if (this.valueElement) {
        this.valueElement.textContent = Math.round(value) + '%';
      }
    }

    /* ============================================
       ANIMATE
       ============================================ */
    animate() {
      if (this.isAnimating) return;
      
      this.isAnimating = true;
      
      const startTime = performance.now();
      const easingFn = this.getEasingFunction(this.options.easing);
      
      const step = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / this.options.duration, 1);
        
        // Apply easing
        const easedProgress = easingFn(progress);
        
        // Calculate current value
        const currentValue = this.targetValue * easedProgress;
        
        // Update display
        this.updateDisplay(currentValue);
        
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
     PROGRESS BAR OBSERVER
     ============================================ */
  class ProgressBarObserver {
    constructor() {
      this.progressBars = [];
      this.observer = null;
      
      this.init();
    }

    init() {
      // Find all progress bar elements
      const progressBarElements = document.querySelectorAll('.progress-bar[data-progress]');
      
      if (progressBarElements.length === 0) return;
      
      // Create progress bar instances
      progressBarElements.forEach(el => {
        const progressBar = new ProgressBar(el, {
          duration: 1500,
          easing: 'easeOutCubic'
        });
        this.progressBars.push(progressBar);
      });

      // Create intersection observer
      if ('IntersectionObserver' in window) {
        this.observer = new IntersectionObserver(
          (entries) => this.handleIntersect(entries),
          {
            threshold: 0.3,
            rootMargin: '0px'
          }
        );

        progressBarElements.forEach(el => {
          this.observer.observe(el);
        });
      } else {
        // Fallback: animate all progress bars immediately
        this.progressBars.forEach(bar => bar.animate());
      }
    }

    handleIntersect(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Find the progress bar for this element and animate
          const progressBar = this.progressBars.find(pb => pb.element === entry.target);
          if (progressBar) {
            // Add small delay for stagger effect
            const delay = this.progressBars.indexOf(progressBar) * 100;
            setTimeout(() => {
              progressBar.animate();
            }, delay);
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
      this.progressBars = [];
    }
  }

  /* ============================================
     INITIALIZE ON DOM READY
     ============================================ */
  function initProgressBars() {
    window.progressBarObserver = new ProgressBarObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProgressBars);
  } else {
    initProgressBars();
  }

})();
