/* ============================================
   LEX & ASSOCIADOS - BLOG CARDS
   Hover reveal interactions for blog cards
   ============================================ */

(function() {
  'use strict';

  /* ============================================
     BLOG CARD INTERACTIONS
     ============================================ */
  class BlogCards {
    constructor() {
      this.cards = [];
      
      this.init();
    }

    init() {
      // Find all blog cards
      const cardElements = document.querySelectorAll('.card--blog, .blog-card');
      
      cardElements.forEach(card => {
        this.setupCardInteractions(card);
      });
    }

    setupCardInteractions(card) {
      // Touch device detection
      const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
      
      if (isTouchDevice) {
        // For touch devices, show content by default
        this.showCardContent(card);
      } else {
        // For desktop, add hover interactions
        card.addEventListener('mouseenter', () => {
          this.showCardContent(card);
        });
        
        card.addEventListener('mouseleave', () => {
          this.hideCardContent(card);
        });
      }
    }

    showCardContent(card) {
      const content = card.querySelector('.card--blog__content, .blog-card__content');
      const excerpt = card.querySelector('.card--blog__excerpt, .blog-card__excerpt');
      const meta = card.querySelector('.card--blog__meta, .blog-card__meta');
      const link = card.querySelector('.card--blog__link, .blog-card__link');
      
      if (content) {
        content.style.transform = 'translateY(0)';
      }
      
      if (excerpt) {
        excerpt.style.opacity = '1';
      }
      
      if (meta) {
        meta.style.opacity = '1';
      }
      
      if (link) {
        link.style.opacity = '1';
      }
    }

    hideCardContent(card) {
      const content = card.querySelector('.card--blog__content, .blog-card__content');
      const excerpt = card.querySelector('.card--blog__excerpt, .blog-card__excerpt');
      const meta = card.querySelector('.card--blog__meta, .blog-card__meta');
      const link = card.querySelector('.card--blog__link, .blog-card__link');
      
      // Check if it's a touch device - don't hide on touch
      const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
      if (isTouchDevice) return;
      
      if (content) {
        content.style.transform = '';
      }
      
      if (excerpt) {
        excerpt.style.opacity = '';
      }
      
      if (meta) {
        meta.style.opacity = '';
      }
      
      if (link) {
        link.style.opacity = '';
      }
    }
  }

  /* ============================================
     INITIALIZE ON DOM READY
     ============================================ */
  function initBlogCards() {
    window.blogCards = new BlogCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBlogCards);
  } else {
    initBlogCards();
  }

})();
