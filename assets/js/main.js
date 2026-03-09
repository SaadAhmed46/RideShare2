/* ===============================================
// Rideshare Replacement - Main JavaScript
   =============================================== */

// ====== HEADER SCROLL EFFECT ======
const header = document.querySelector('header');
let lastScrollPos = 0;

window.addEventListener('scroll', () => {
  const scrollPos = window.pageYOffset;
  
  if (scrollPos > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScrollPos = scrollPos;
});

// ====== SMOOTH SCROLL FOR NAVIGATION (Skip if faq.js handles it) ======
if (!window.faqScriptLoaded) {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          // Close mobile menu if open
          const nav = document.querySelector('nav');
          if (nav && nav.classList.contains('active')) {
            nav.classList.remove('active');
          }
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

// ====== FADE-IN ANIMATION ON SCROLL ======
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply fade-in animation to sections and cards
document.querySelectorAll('section, .card, .process-card').forEach((element) => {
  element.style.opacity = '0';
  element.style.transform = 'translateY(30px)';
  element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
  observer.observe(element);
});

// ====== MOBILE MENU TOGGLE ======
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

if (menuToggle) {
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    nav.classList.toggle('active');
  });
}

// Close menu when a link is clicked
document.querySelectorAll('nav a').forEach((link) => {
  link.addEventListener('click', () => {
    if (nav) {
      nav.classList.remove('active');
    }
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (nav && nav.classList.contains('active') && !e.target.closest('header')) {
    nav.classList.remove('active');
  }
});

// ====== MOBILE VIEWPORT HEIGHT FIX ======
function setMobileViewportHeight() {
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', vh + 'px');
}

setMobileViewportHeight();
window.addEventListener('resize', setMobileViewportHeight);
window.addEventListener('orientationchange', setMobileViewportHeight);

// ====== PREVENT ZOOM ON INPUT FOCUS (MOBILE) ======
document.addEventListener('touchstart', function(e) {
  if (e.target.tagName.toLowerCase() === 'a') {
    e.target.style.opacity = '0.8';
  }
}, { passive: true });

document.addEventListener('touchend', function(e) {
  if (e.target.tagName.toLowerCase() === 'a') {
    e.target.style.opacity = '1';
  }
}, { passive: true });

// ====== FORM SUBMISSION ======
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    // Allow default mailto behavior
    // Or implement custom handling here
  });
}

// ====== ANIMATION STAGGER FOR CARDS ======
const cards = document.querySelectorAll('.card');
cards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
});

const processCards = document.querySelectorAll('.process-card');
processCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
});

// ====== SCROLL TO TOP BUTTON ======
const scrollButton = document.getElementById('scrollTop');

if (scrollButton) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollButton.style.display = 'block';
    } else {
      scrollButton.style.display = 'none';
    }
  });

  scrollButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ====== ACTIVE NAV LINK ======
const navLinks = document.querySelectorAll('nav a');
const currentPage = window.location.pathname.split('/').pop();


navLinks.forEach((link) => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.style.color = '#FFC107';
  }
});

// ====== BUTTON RIPPLE EFFECT ======
const buttons = document.querySelectorAll('.btn');

buttons.forEach((button) => {
  button.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// ====== LAZY LOAD IMAGES ======
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach((img) => {
    imageObserver.observe(img);
  });
}

// ====== HEADER SHADOW ON SCROLL ======
const header = document.querySelector('header');

if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
      header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    } else {
      header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    }
  });
}

// ====== FLOATING APPLY NOW BUTTON HANDLER ======
window.handleApplyButtonClick = function() {
  console.log('Apply button clicked via handler');
  const contactSection = document.querySelector('#contact');
  
  if (contactSection) {
    console.log('Contact section found, scrolling...');
    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    console.log('Contact section not found, redirecting to contact.html');
    if (!window.location.href.includes('contact.html')) {
      window.location.href = 'contact.html';
    }
  }
};

// ====== READY DOCUMENT ======
document.addEventListener('DOMContentLoaded', () => {
  // Dynamically populate fleet images based on card titles

  // ====== FLOATING APPLY NOW BUTTON ======
  setTimeout(() => {
    const floatingApplyBtn = document.getElementById('floatingApplyBtn');
    let hasScrolled = false;

    if (floatingApplyBtn) {
      console.log('✓ Floating Apply Button found and initializing...');
      
      // Expand button on scroll
      window.addEventListener('scroll', () => {
        const scrollPos = window.pageYOffset;
        
        // Expand button after user scrolls down 300px
        if (scrollPos > 300 && !hasScrolled) {
          floatingApplyBtn.classList.add('expanded');
          hasScrolled = true;
        } else if (scrollPos <= 300 && hasScrolled) {
          floatingApplyBtn.classList.remove('expanded');
          hasScrolled = false;
        }
      });

      // Scroll to contact section on click
      floatingApplyBtn.addEventListener('click', function(e) {
        console.log('✓ Apply button clicked via addEventListener');
        e.preventDefault();
        e.stopPropagation();
        handleApplyButtonClick();
      });
      
      console.log('✓ Button is ready and clickable');
    } else {
      console.error('✗ Floating Apply Button NOT found!');
    }
  }, 100);
});
  function populateFleetImages(){
    const cards = document.querySelectorAll('.card');
    cards.forEach((card) => {
      const titleEl = card.querySelector('.card-title');
      const img = card.querySelector('.card-image img');
      if(!titleEl || !img) return;
      let base = titleEl.textContent.trim();
      if(!base) base = img.alt || '';
      const exts = ['.jpg', '.jpeg', '.png'];
      // Build candidate filename variants — include a trailing-space variant because some files have an extra space before the extension
      const encoded = encodeURIComponent(base);
      const candidates = [];
      exts.forEach(ext => {
        candidates.push(`assets/images/cars/${encoded}${ext}`);           // normal
        candidates.push(`assets/images/cars/${encoded}%20${ext}`);       // trailing space before extension
      });

      let attempt = 0;

      (function tryNext(){
        if(attempt >= candidates.length){
          card.classList.add('no-image');
          return;
        }
        const candidate = candidates[attempt];
        img.dataset.src = candidate;
        img.src = candidate;
        img.onerror = function(){ attempt++; tryNext(); };
        img.onload = function(){
          try{ titleEl.textContent = decodeURIComponent(base); }catch(e){}
          img.classList.add('loaded');
          img.onerror = null;
        };
      })();
    });
  }

  populateFleetImages();

  console.log('Rideshare Replacement - Site loaded successfully');
});