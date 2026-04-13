/**
 * iPhone Marketplace - Interactive Scripts
 * Lightweight vanilla JS for modern interactions
 */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all modules
  initMobileMenu();
  initHeaderScroll();
  initSmoothScroll();
  initAnimations();
  initSearchFilter();
});

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMobile = document.querySelector('.nav-mobile');
  
  if (!menuToggle || !navMobile) return;
  
  menuToggle.addEventListener('click', function() {
    this.classList.toggle('active');
    navMobile.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = navMobile.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close menu when clicking a link
  const mobileLinks = navMobile.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMobile.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/**
 * Header scroll effect
 */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;
  
  let lastScroll = 0;
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    // Add/remove scrolled class
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  }, { passive: true });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Scroll animations using Intersection Observer
 */
function initAnimations() {
  const animatedElements = document.querySelectorAll('.product-card, .benefit-item, .trust-number');
  
  if (!animatedElements.length) return;
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add stagger delay based on index
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

/**
 * Simple search/filter for products
 */
function initSearchFilter() {
  const searchInput = document.querySelector('.search-input');
  const productCards = document.querySelectorAll('.product-card');
  
  if (!searchInput || !productCards.length) return;
  
  searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase().trim();
    
    productCards.forEach(card => {
      const productName = card.querySelector('.product-name')?.textContent.toLowerCase() || '';
      const productModel = card.querySelector('.product-model')?.textContent.toLowerCase() || '';
      
      if (productName.includes(searchTerm) || productModel.includes(searchTerm)) {
        card.style.display = '';
        card.style.opacity = '1';
      } else {
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
}

/**
 * Product image zoom on hover (for product detail pages)
 */
function initProductImageZoom() {
  const mainImage = document.querySelector('.product-main-image img');
  const gallery = document.querySelector('.product-main-image');
  
  if (!mainImage || !gallery) return;
  
  gallery.addEventListener('mousemove', function(e) {
    const rect = gallery.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    mainImage.style.transformOrigin = `${x * 100}% ${y * 100}%`;
    mainImage.style.transform = 'scale(1.2)';
  });
  
  gallery.addEventListener('mouseleave', function() {
    mainImage.style.transformOrigin = 'center center';
    mainImage.style.transform = 'scale(1)';
  });
}

// Initialize zoom if on product page
if (document.querySelector('.product-detail')) {
  document.addEventListener('DOMContentLoaded', initProductImageZoom);
}

/**
 * Add to cart simulation
 */
function addToCart(productName, price) {
  // Create notification
  const notification = document.createElement('div');
  notification.className = 'cart-notification';
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-icon">✓</span>
      <span class="notification-text">${productName} añadido al carrito</span>
    </div>
  `;
  
  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 24px;
    background: #34c759;
    color: white;
    padding: 16px 24px;
    border-radius: 12px;
    box-shadow: 0 4px 16px rgba(52, 199, 89, 0.3);
    z-index: 10000;
    transform: translateX(120%);
    transition: transform 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  requestAnimationFrame(() => {
    notification.style.transform = 'translateX(0)';
  });
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(120%)';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Expose function globally for onclick handlers
window.addToCart = addToCart;

/**
 * Contact advisor modal
 */
function contactAdvisor(productName) {
  const subject = encodeURIComponent(`Consulta sobre ${productName}`);
  const body = encodeURIComponent(`Hola,\n\nEstoy interesado en el ${productName}. ¿Podrían darme más información?\n\nGracias.`);
  window.location.href = `mailto:ventas@iphone-store.com?subject=${subject}&body=${body}`;
}

window.contactAdvisor = contactAdvisor;
