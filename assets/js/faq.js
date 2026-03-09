/* ===============================================
// Rideshare Replacement - FAQ Accordion JavaScript
   =============================================== */

// ====== FAQ ACCORDION FUNCTIONALITY ======
document.addEventListener('DOMContentLoaded', () => {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const faqAnswer = faqItem.querySelector('.faq-answer');
      const icon = question.querySelector('.faq-icon');

      // Close all other open FAQ items
      document.querySelectorAll('.faq-item').forEach((item) => {
        if (item !== faqItem) {
          const otherQuestion = item.querySelector('.faq-question');
          const otherAnswer = item.querySelector('.faq-answer');
          
          otherQuestion.classList.remove('active');
          otherAnswer.classList.remove('active');
        }
      });

      // Toggle current FAQ item
      question.classList.toggle('active');
      faqAnswer.classList.toggle('active');
    });
  });

  // ====== SMOOTH SCROLL FOR ANCHOR LINKS ======
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Only prevent default if it's an internal anchor link
      if (href.startsWith('#')) {
        e.preventDefault();
        
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          // Close mobile menu if open
          const nav = document.querySelector('nav');
          if (nav && nav.classList.contains('active')) {
            nav.classList.remove('active');
          }
          
          // Scroll to element
          targetElement.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // ====== SCROLL PROGRESS INDICATOR ======
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
  });

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
});

// Add active link styling
const style = document.createElement('style');
style.textContent = `
  nav a.active {
    color: var(--secondary-color);
    font-weight: 700;
  }
  
  nav a.active::after {
    width: 100%;
  }
`;
document.head.appendChild(style);
