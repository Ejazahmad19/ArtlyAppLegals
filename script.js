// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Add intersection observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
  observer.observe(card);
});

// Add dynamic particle generation
function createRandomParticle() {
  const particle = document.createElement('div');
  particle.className = 'particle';
  particle.style.position = 'fixed';
  particle.style.left = Math.random() * 100 + 'vw';
  particle.style.top = '100vh';
  particle.style.width = (Math.random() * 4 + 2) + 'px';
  particle.style.height = particle.style.width;
  particle.style.background = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.1)`;
  particle.style.borderRadius = '50%';
  particle.style.pointerEvents = 'none';
  particle.style.animation = `floatUp ${Math.random() * 3 + 4}s linear forwards`;
  
  document.body.appendChild(particle);
  
  setTimeout(() => {
    particle.remove();
  }, 7000);
}

// Add CSS for floating up animation
const style = document.createElement('style');
style.textContent = `
  @keyframes floatUp {
    to {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Create particles periodically
setInterval(createRandomParticle, 2000);

// Add mouse move effect for header (fixed to work with Material 3)
const header = document.querySelector('header');
if (header) {
  header.addEventListener('mousemove', (e) => {
    const rect = header.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Create a subtle overlay effect instead of replacing background
    header.style.setProperty('--hover-x', `${x}px`);
    header.style.setProperty('--hover-y', `${y}px`);
    header.style.background = `
      radial-gradient(circle at var(--hover-x, 50%) var(--hover-y, 50%), 
        rgba(103, 80, 164, 0.05) 0%, 
        transparent 50%), 
      var(--md-sys-color-surface-container)
    `;
  });

  header.addEventListener('mouseleave', () => {
    header.style.background = 'var(--md-sys-color-surface-container)';
  });
}

// Back to top button functionality
const backToTopButton = document.querySelector('.back-to-top');

if (backToTopButton) {
  // Show/hide button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add('visible');
    } else {
      backToTopButton.classList.remove('visible');
    }
  });
}

// FAQ Accordion functionality
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    const isOpen = faqItem.classList.contains('open');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('open');
    });
    
    // Toggle current item
    if (!isOpen) {
      faqItem.classList.add('open');
    }
  });
});