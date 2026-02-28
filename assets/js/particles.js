/* ============================================
   LEX & ASSOCIADOS - PARTICLES SYSTEM
   Gold floating particles for hero sections
   ============================================ */

(function() {
  'use strict';

  /* ============================================
     PARTICLES CLASS
     ============================================ */
  class ParticleSystem {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      
      // Default options
      this.options = {
        particleCount: options.particleCount || 60,
        particleColor: options.particleColor || '#C9A84C',
        minSize: options.minSize || 1,
        maxSize: options.maxSize || 3,
        minSpeed: options.minSpeed || 0.3,
        maxSpeed: options.maxSpeed || 0.8,
        minOpacity: options.minOpacity || 0.2,
        maxOpacity: options.maxOpacity || 0.6,
        ...options
      };
      
      this.particles = [];
      this.animationId = null;
      this.isActive = false;
      
      this.init();
    }

    /* ============================================
       INITIALIZE CANVAS AND PARTICLES
       ============================================ */
    init() {
      this.resize();
      this.createParticles();
      this.start();
      
      // Handle resize
      window.addEventListener('resize', () => this.resize(), { passive: true });
    }

    /* ============================================
       RESIZE CANVAS
       ============================================ */
    resize() {
      const parent = this.canvas.parentElement;
      if (!parent) return;
      
      this.canvas.width = parent.offsetWidth;
      this.canvas.height = parent.offsetHeight;
    }

    /* ============================================
       CREATE PARTICLES
       ============================================ */
    createParticles() {
      this.particles = [];
      
      for (let i = 0; i < this.options.particleCount; i++) {
        this.particles.push(this.createParticle());
      }
    }

    createParticle() {
      return {
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: this.randomRange(this.options.minSize, this.options.maxSize),
        speedY: this.randomRange(this.options.minSpeed, this.options.maxSpeed),
        speedX: this.randomRange(-0.2, 0.2),
        opacity: this.randomRange(this.options.minOpacity, this.options.maxOpacity),
        pulse: Math.random() * Math.PI * 2
      };
    }

    randomRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    /* ============================================
       UPDATE PARTICLES
       ============================================ */
    update() {
      this.particles.forEach(particle => {
        // Move particle upward
        particle.y -= particle.speedY;
        particle.x += particle.speedX;
        
        // Pulse opacity
        particle.pulse += 0.02;
        const pulseOpacity = particle.opacity + Math.sin(particle.pulse) * 0.1;
        
        // Reset particle if it goes off screen
        if (particle.y < -particle.size) {
          particle.y = this.canvas.height + particle.size;
          particle.x = Math.random() * this.canvas.width;
        }
        
        // Wrap horizontally
        if (particle.x < -particle.size) {
          particle.x = this.canvas.width + particle.size;
        } else if (particle.x > this.canvas.width + particle.size) {
          particle.x = -particle.size;
        }
        
        particle.currentOpacity = Math.max(0.1, Math.min(0.8, pulseOpacity));
      });
    }

    /* ============================================
       DRAW PARTICLES
       ============================================ */
    draw() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      this.particles.forEach(particle => {
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        this.ctx.fillStyle = this.hexToRgba(this.options.particleColor, particle.currentOpacity);
        this.ctx.fill();
        
        // Add subtle glow for larger particles
        if (particle.size > 2) {
          this.ctx.beginPath();
          this.ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
          this.ctx.fillStyle = this.hexToRgba(this.options.particleColor, particle.currentOpacity * 0.2);
          this.ctx.fill();
        }
      });
    }

    /* ============================================
       CONVERT HEX TO RGBA
       ============================================ */
    hexToRgba(hex, alpha) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    /* ============================================
       ANIMATION LOOP
       ============================================ */
    animate() {
      if (!this.isActive) return;
      
      this.update();
      this.draw();
      
      this.animationId = requestAnimationFrame(() => this.animate());
    }

    /* ============================================
       START/STOP ANIMATION
       ============================================ */
    start() {
      if (this.isActive) return;
      this.isActive = true;
      this.animate();
    }

    stop() {
      this.isActive = false;
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
        this.animationId = null;
      }
    }

    /* ============================================
       DESTROY
       ============================================ */
    destroy() {
      this.stop();
      this.particles = [];
    }
  }

  /* ============================================
     INITIALIZE PARTICLE SYSTEMS
     ============================================ */
  function initParticleSystems() {
    const particleContainers = document.querySelectorAll('[data-particles]');
    
    particleContainers.forEach(container => {
      // Create canvas element
      const canvas = document.createElement('canvas');
      canvas.className = 'particles-canvas';
      container.appendChild(canvas);
      
      // Parse options from data attribute
      let options = {};
      try {
        const dataOptions = container.getAttribute('data-particles');
        if (dataOptions) {
          options = JSON.parse(dataOptions);
        }
      } catch (e) {
        console.warn('Invalid particles options:', e);
      }
      
      // Create particle system
      new ParticleSystem(canvas, options);
    });
  }

  /* ============================================
     INITIALIZE ON DOM READY
     ============================================ */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initParticleSystems);
  } else {
    initParticleSystems();
  }

})();
