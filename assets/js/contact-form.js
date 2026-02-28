/* ============================================
   LEX & ASSOCIADOS - CONTACT FORM
   Form handling with demo success message
   ============================================ */

(function() {
  'use strict';

  /* ============================================
     CONTACT FORM CLASS
     ============================================ */
  class ContactForm {
    constructor(form) {
      this.form = form;
      this.submitButton = form.querySelector('button[type="submit"]');
      this.successMessage = document.querySelector('.contact-success');
      
      this.init();
    }

    init() {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
      
      // Real-time validation
      const inputs = this.form.querySelectorAll('input, textarea, select');
      inputs.forEach(input => {
        input.addEventListener('blur', () => this.validateField(input));
        input.addEventListener('input', () => this.clearFieldError(input));
      });
    }

    /* ============================================
       VALIDATE SINGLE FIELD
       ============================================ */
    validateField(field) {
      const value = field.value.trim();
      let isValid = true;
      let errorMessage = '';

      // Remove existing error
      this.clearFieldError(field);

      // Required validation
      if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Este campo é obrigatório.';
      }

      // Email validation
      if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          isValid = false;
          errorMessage = 'Por favor, insira um e-mail válido.';
        }
      }

      // Phone validation
      if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-\(\)\+]+$/;
        if (!phoneRegex.test(value)) {
          isValid = false;
          errorMessage = 'Por favor, insira um telefone válido.';
        }
      }

      if (!isValid) {
        this.showFieldError(field, errorMessage);
      }

      return isValid;
    }

    /* ============================================
       SHOW FIELD ERROR
       ============================================ */
    showFieldError(field, message) {
      field.classList.add('contact-form__input--error');
      field.style.setProperty('border-color', 'var(--color-error)');
      
      // Check if error message already exists
      let errorEl = field.parentElement.querySelector('.contact-form__error');
      
      if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'contact-form__error';
        errorEl.style.cssText = `
          display: block;
          font-size: 0.75rem;
          margin-top: 0.25rem;
        `;
        errorEl.style.setProperty('color', 'var(--color-error)');
        field.parentElement.appendChild(errorEl);
      }
      
      errorEl.textContent = message;
    }

    /* ============================================
       CLEAR FIELD ERROR
       ============================================ */
    clearFieldError(field) {
      field.classList.remove('contact-form__input--error');
      field.style.borderColor = '';
      
      const errorEl = field.parentElement.querySelector('.contact-form__error');
      if (errorEl) {
        errorEl.remove();
      }
    }

    /* ============================================
       VALIDATE ALL FIELDS
       ============================================ */
    validateAll() {
      const inputs = this.form.querySelectorAll('input[required], textarea[required], select[required]');
      let isValid = true;

      inputs.forEach(input => {
        if (!this.validateField(input)) {
          isValid = false;
        }
      });

      return isValid;
    }

    /* ============================================
       SHOW LOADING STATE
       ============================================ */
    showLoading() {
      if (!this.submitButton) return;
      
      this.originalButtonText = this.submitButton.innerHTML;
      this.submitButton.disabled = true;
      this.submitButton.innerHTML = `
        <span class="contact-form__spinner"></span>
        Enviando...
      `;
    }

    /* ============================================
       HIDE LOADING STATE
       ============================================ */
    hideLoading() {
      if (!this.submitButton) return;
      
      this.submitButton.disabled = false;
      this.submitButton.innerHTML = this.originalButtonText;
    }

    /* ============================================
       SHOW SUCCESS MESSAGE
       ============================================ */
    showSuccess() {
      // Hide form
      this.form.style.display = 'none';
      
      // Show success message
      if (this.successMessage) {
        this.successMessage.classList.add('contact-success--visible');
        
        // Trigger confetti animation
        this.triggerConfetti();
      }
    }

    /* ============================================
       TRIGGER CONFETTI ANIMATION
       ============================================ */
    triggerConfetti() {
      const colors = ['#C9A84C', '#E8C97A', '#A8892A', '#F8F6F0'];
      const confettiCount = 50;
      
      for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
          this.createConfettiPiece(colors);
        }, i * 30);
      }
    }

    createConfettiPiece(colors) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.cssText = `
        position: fixed;
        width: ${Math.random() * 10 + 5}px;
        height: ${Math.random() * 10 + 5}px;
        background-color: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}vw;
        top: -20px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        z-index: 9999;
        pointer-events: none;
        animation: confetti-fall ${Math.random() * 2 + 2}s linear forwards;
      `;
      
      document.body.appendChild(confetti);
      
      // Remove after animation
      setTimeout(() => {
        confetti.remove();
      }, 4000);
    }

    /* ============================================
       HANDLE FORM SUBMIT
       ============================================ */
    handleSubmit(event) {
      event.preventDefault();

      // Validate all fields
      if (!this.validateAll()) {
        // Focus first invalid field
        const firstInvalid = this.form.querySelector('.contact-form__input--error');
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      // Show loading state
      this.showLoading();

      // Simulate form submission (demo)
      setTimeout(() => {
        this.hideLoading();
        this.showSuccess();
      }, 1500);
    }
  }

  /* ============================================
     ADD CONFETTI KEYFRAMES
     ============================================ */
  function addConfettiStyles() {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes confetti-fall {
        0% {
          transform: translateY(0) rotate(0deg);
          opacity: 1;
        }
        100% {
          transform: translateY(100vh) rotate(720deg);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ============================================
     INITIALIZE ON DOM READY
     ============================================ */
  function initContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
      addConfettiStyles();
      window.contactForm = new ContactForm(form);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
  } else {
    initContactForm();
  }

})();
