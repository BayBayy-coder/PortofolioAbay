// Scroll Animations
document.addEventListener('DOMContentLoaded', () => {
    const homeSection = document.getElementById('home');
    const aboutSection = document.getElementById('about');
    const projectsSection = document.getElementById('projects');
    const contactSection = document.getElementById('contact');
  
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY;
  
      if (scrollPos >= homeSection.offsetTop - 100) {
        homeSection.classList.add('animate');
      }
      if (scrollPos >= aboutSection.offsetTop - 100) {
        aboutSection.classList.add('animate');
      }
      if (scrollPos >= projectsSection.offsetTop - 100) {
        projectsSection.classList.add('animate');
      }
      if (scrollPos >= contactSection.offsetTop - 100) {
        contactSection.classList.add('animate');
      }
    });
  
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Pesan berhasil dikirim!');
      contactForm.reset();
    });
  });
  