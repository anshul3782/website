// Menu Toggle - Super Smooth
const menuBtn = document.getElementById('menuBtn');
const menuClose = document.getElementById('menuClose');
const menu = document.getElementById('menu');

const closeMenu = () => {
  menu.classList.remove('active');
  menuBtn.classList.remove('active');
  document.body.style.overflow = '';
  const menuLinks = menu.querySelectorAll('.menu__links li');
  menuLinks.forEach((link) => {
    link.style.opacity = '0';
    link.style.transform = 'translateX(30px)';
  });
};

menuBtn.addEventListener('click', () => {
  menu.classList.add('active');
  menuBtn.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Stagger menu items
  const menuLinks = menu.querySelectorAll('.menu__links li');
  menuLinks.forEach((link, index) => {
    link.style.opacity = '0';
    link.style.transform = 'translateX(30px)';
    
    setTimeout(() => {
      link.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      link.style.opacity = '1';
      link.style.transform = 'translateX(0)';
    }, 300 + (index * 100));
  });
});

menuClose.addEventListener('click', closeMenu);

// Close menu when clicking backdrop
menu.querySelector('.menu__backdrop').addEventListener('click', closeMenu);

// Close menu when clicking links
menu.querySelectorAll('.menu__links a').forEach(link => {
  link.addEventListener('click', () => {
    setTimeout(closeMenu, 200);
  });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('active')) {
    closeMenu();
  }
});

// Card Click Animation Only - No Parallax
const cards = document.querySelectorAll('.card');

if (cards.length > 0) {
  // Smooth entrance animation only
  window.addEventListener('load', () => {
    cards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        card.style.opacity = '1';
        card.style.transform = '';
      }, index * 150);
    });
  });
}

// Contact Form Handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Here you would normally send to a server
    // For now, we'll just show an alert
    alert('Thank you for your message! We\'ll get back to you soon.');
    contactForm.reset();
  });
}

