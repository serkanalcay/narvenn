/**
 * NARVENN HOLDING & GROUP - MINIMAL CORPORATE COMING SOON CONTROLLER
 */

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('contactModal');
  const openBtn = document.getElementById('openContactModal');
  const closeBtn = document.getElementById('closeContactModal');
  const form = document.getElementById('directContactForm');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('active');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Talebiniz başarıyla iletilmiştir. Temsilcimiz en kısa sürede dönüş yapacaktır.');
      form.reset();
      if (modal) modal.classList.remove('active');
    });
  }
});
