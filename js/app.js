// Narvenn Holding Corporate Interactive Script
document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar Scroll Effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Navigation Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });
  }

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
        }
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Modals (Contact & Charter)
  const contactModal = document.getElementById('contactModal');
  const charterModal = document.getElementById('charterModal');
  const openContactBtns = document.querySelectorAll('.open-contact-modal');
  const openCharterBtns = document.querySelectorAll('.open-charter-modal');
  const closeBtns = document.querySelectorAll('.modal-close');
  const corporateForm = document.getElementById('corporateForm');
  const toast = document.getElementById('toast');

  openContactBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (contactModal) contactModal.classList.add('active');
    });
  });

  openCharterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (charterModal) charterModal.classList.add('active');
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (contactModal) contactModal.classList.remove('active');
      if (charterModal) charterModal.classList.remove('active');
    });
  });

  window.addEventListener('click', (e) => {
    if (e.target === contactModal) contactModal.classList.remove('active');
    if (e.target === charterModal) charterModal.classList.remove('active');
  });

  // Handle Form Submission
  if (corporateForm) {
    corporateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (contactModal) contactModal.classList.remove('active');
      
      if (toast) {
        toast.style.display = 'block';
        toast.innerText = '✨ Mesajınız Narvenn Holding Kurumsal İletişim Departmanına ulaştı. En kısa sürede dönüş sağlanacaktır.';
        setTimeout(() => { toast.style.display = 'none'; }, 5000);
      }
      corporateForm.reset();
    });
  }
});
