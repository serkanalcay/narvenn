/**
 * NARVENN HOLDING & GROUP - INTERACTIVE APPLICATION CONTROLLER
 */

document.addEventListener('DOMContentLoaded', () => {
  initMaintenanceOverlay();
  initNavbarScroll();
  initMobileDrawer();
  initTabSwitchers();
  initAccordions();
  initModalManager();
  initContactForm();
  initStatsCounter();
});

/* 0. Maintenance / Coming Soon Overlay Handler */
function initMaintenanceOverlay() {
  const overlay = document.getElementById('maintenanceOverlay');
  const previewBtn = document.getElementById('toggleSitePreview');
  const reopenBtn = document.getElementById('reopenMaintenanceBtn');
  const contactBtn = document.getElementById('openContactFromMaint');

  if (!overlay) return;

  if (previewBtn) {
    previewBtn.addEventListener('click', () => {
      overlay.classList.add('hidden');
      if (reopenBtn) reopenBtn.style.display = 'flex';
    });
  }

  if (reopenBtn) {
    reopenBtn.addEventListener('click', () => {
      overlay.classList.remove('hidden');
      reopenBtn.style.display = 'none';
    });
  }

  if (contactBtn) {
    contactBtn.addEventListener('click', () => {
      overlay.classList.add('hidden');
      if (reopenBtn) reopenBtn.style.display = 'flex';
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}

/* 1. Navbar Scroll Effect */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* 2. Mobile Drawer Navigation */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const closeBtn = document.querySelector('.drawer-close');
  const drawerLinks = document.querySelectorAll('.mobile-menu a');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.add('active');
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.remove('active');
    });
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('active');
    });
  });
}

/* 3. Interactive Tab Switchers */
function initTabSwitchers() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');

      // Remove active from buttons & contents
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));

      // Add active to selected
      button.classList.add('active');
      const targetContent = document.getElementById(tabId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

/* 4. Accordion Toggle (Şirket Tüzüğü & Yönetim İlkeleri) */
function initAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      // Close all other accordions
      document.querySelectorAll('.accordion-item').forEach(accItem => {
        accItem.classList.remove('active');
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* 5. Brand Details Modal System */
const BRAND_DETAILS = {
  ats: {
    title: "ATS - Araç Transfer Sistemi",
    badge: "Lojistik & Akıllı Ulaşım",
    img: "assets/images/ats_brand.jpg",
    desc: "ATS (Araç Transfer Sistemi), Narvenn Group çatısı altında geliştirilen, araç filo yönetimi, canlı araç takip ve transfer lojistiğini tek bir akıllı platformda toplayan otonom destekli bir ekosistemdir.",
    features: [
      "7/24 Canlı Telemetri & GPS Takip",
      "Otonom Rota & Yakıt İyileştirmesi",
      "Sürücü & Filo Güvenlik Modülleri",
      "Kurumsal Şeffaf Raporlama ve Entegrasyon"
    ]
  },
  tech: {
    title: "Narvenn Tech & Artificial Intelligence",
    badge: "Yazılım & Yapay Zeka",
    img: "assets/images/hero.jpg",
    desc: "Narvenn Tech, yüksek ölçekli kurumsal yazılım mimarileri, veri analitiği, derin öğrenme ve bulut altyapı çözümleri geliştiren yüksek teknoloji üssümüzdür.",
    features: [
      "Özel Yapay Zeka & Makine Öğrenimi Modelleri",
      "Mikro-servis Mimarisinde Web ve Mobil Sistemler",
      "Büyük Veri Analitiği & İş Zekası (BI)",
      "Siber Güvenlik & Penetrasyon Hizmetleri"
    ]
  },
  energy: {
    title: "Narvenn Energy & Sustainability",
    badge: "Yenilenebilir Enerji",
    img: "assets/images/hero_corp.jpg",
    desc: "Sürdürülebilir bir gelecek için güneş, rüzgar ve temiz enerji altyapı yatırımlarını yöneten Narvenn Energy, karbon nötr vizyonumuzun öncüsüdür.",
    features: [
      "Güneş Enerjisi Santralleri (GES) Kurulum & İşletme",
      "Endüstriyel Enerji Depolama Çözümleri",
      "Yeşil Enerji Sertifikasyonu & Karbon Ayak İzi Danışmanlığı"
    ]
  },
  realestate: {
    title: "Narvenn Real Estate & Architecture",
    badge: "Gayrimenkul & Mimarlık",
    img: "assets/images/suite.jpg",
    desc: "Geleceğin akıllı şehirlerine uyumlu, ekolojik ve yüksek estetiğe sahip konut, plaza ve karma yaşam projeleri geliştiren prestijli mimari yatırım kolumuzdur.",
    features: [
      "Akıllı Bina & IoT Otomasyon Entegrasyonları",
      "Sürdürülebilir Ekolojik Mimari Tasarım",
      "Uluslararası Portföy & Yatırım Yönetimi"
    ]
  }
};

function initModalManager() {
  const modalOverlay = document.getElementById('brandModal');
  const closeBtn = document.querySelector('.modal-close');
  const modalTriggers = document.querySelectorAll('.open-brand-modal');

  if (!modalOverlay) return;

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const brandKey = trigger.getAttribute('data-brand');
      const data = BRAND_DETAILS[brandKey];

      if (data) {
        document.getElementById('modalTitle').textContent = data.title;
        document.getElementById('modalBadge').textContent = data.badge;
        document.getElementById('modalImg').src = data.img;
        document.getElementById('modalDesc').textContent = data.desc;

        const listContainer = document.getElementById('modalFeatures');
        listContainer.innerHTML = data.features.map(f => `
          <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem; color: #cbd5e1;">
            <i class="fa-solid fa-circle-check" style="color: var(--accent-cyan);"></i> ${f}
          </li>
        `).join('');

        modalOverlay.classList.add('active');
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });
}

/* 6. Form Submission & Toast Notifications */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Mesajınız başarıyla iletildi! Kurumsal temsilcimiz en kısa sürede dönüş yapacaktır.', 'success');
    form.reset();
  });
}

function showToast(message, type = 'info') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="fa-solid fa-circle-check" style="color: var(--accent-cyan); font-size: 1.2rem;"></i>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* 7. Numbers Counter Animation */
function initStatsCounter() {
  const statItems = document.querySelectorAll('.stat-number');
  let animated = false;

  function runCounter() {
    statItems.forEach(item => {
      const target = parseInt(item.getAttribute('data-count'));
      let current = 0;
      const step = Math.ceil(target / 40);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          item.textContent = target + (item.getAttribute('data-suffix') || '');
          clearInterval(timer);
        } else {
          item.textContent = current + (item.getAttribute('data-suffix') || '');
        }
      }, 30);
    });
  }

  window.addEventListener('scroll', () => {
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats && !animated) {
      const rect = heroStats.getBoundingClientRect();
      if (rect.top <= window.innerHeight) {
        animated = true;
        runCounter();
      }
    }
  });
}
