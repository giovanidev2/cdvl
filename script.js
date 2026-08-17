/**
 * CDVL SOLUÇÕES FINANCEIRAS — CORE JAVASCRIPT
 * Interatividade, FAQ Accordion, Menu Mobile & Atendimento WhatsApp
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initHeroQuickForm();
  initContactForm();
  initFaqAccordion();
  initPhoneMasks();
  initSmoothScroll();
});

/* ==========================================================================
   1. HEADER SCROLL ELEVATION
   ========================================================================== */
function initHeader() {
  const header = document.querySelector('.header-style-navbar');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.querySelector('.navbar-toggler');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const closeBtn = document.querySelector('.mobile-drawer-close');
  const navLinks = document.querySelectorAll('.mobile-menu-link');

  if (!toggleBtn || !overlay) return;

  function openDrawer() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeDrawer();
  });

  navLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   3. HERO QUICK PROPOSAL FORM (WHATSAPP)
   ========================================================================== */
function initHeroQuickForm() {
  const heroForm = document.getElementById('heroQuickForm');
  if (!heroForm) return;

  heroForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('heroName')?.value.trim();
    const phone = document.getElementById('heroPhone')?.value.trim();

    if (!name) {
      showToast('Por favor, informe seu nome.', 'warning');
      return;
    }

    if (!phone || phone.length < 10) {
      showToast('Por favor, informe um WhatsApp válido com DDD.', 'warning');
      return;
    }

    const waText = `Olá! Meu nome é *${name}* e gostaria de receber uma proposta de Crédito Consignado na CDVL Soluções Financeiras.\n\n` +
      `📱 *Meu WhatsApp:* ${phone}\n\n` +
      `Gostaria de verificar as melhores condições disponíveis para o meu perfil!`;

    const waUrl = `https://wa.me/5508006721119?text=${encodeURIComponent(waText)}`;

    showToast('Redirecionando para seu consultor CDVL no WhatsApp...', 'success');

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 500);
  });
}

/* ==========================================================================
   4. FORMULÁRIO DE CONTATO PRINCIPAL
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cName')?.value.trim();
    const phone = document.getElementById('cPhone')?.value.trim();
    const profile = document.getElementById('cProfile')?.value;
    const message = document.getElementById('cMessage')?.value.trim();

    if (!name || !phone) {
      showToast('Por favor, preencha nome e telefone.', 'warning');
      return;
    }

    let waText = `Olá! Meu nome é *${name}* e entrei em contato pelo site da CDVL Soluções Financeiras.\n\n` +
      `📌 *Perfil:* ${profile}\n` +
      `📱 *WhatsApp:* ${phone}\n`;

    if (message) {
      waText += `💬 *Mensagem:* ${message}\n`;
    }

    waText += `\nGostaria de falar com um consultor da CDVL.`;

    const waUrl = `https://wa.me/5508006721119?text=${encodeURIComponent(waText)}`;

    showToast('Abrindo WhatsApp oficial...', 'success');

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 500);
  });
}

/* ==========================================================================
   5. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-accordion-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question-btn');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Fecha outros itens
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });

      // Alterna o item clicado
      item.classList.toggle('active', !isOpen);
    });
  });
}

/* ==========================================================================
   6. MÁSCARAS DE TELEFONE
   ========================================================================== */
function initPhoneMasks() {
  const phoneInputs = document.querySelectorAll('input[type="tel"]');

  phoneInputs.forEach(input => {
    input.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 11) value = value.slice(0, 11);

      if (value.length > 10) {
        // (99) 99999-9999
        value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
      } else if (value.length > 6) {
        // (99) 9999-9999
        value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
      } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
      } else if (value.length > 0) {
        value = value.replace(/^(\d*)$/, '($1');
      }

      e.target.value = value;
    });
  });
}

/* ==========================================================================
   7. SMOOTH SCROLL PARA ÂNCORAS
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ==========================================================================
   8. TOAST NOTIFICATION UTILITY
   ========================================================================== */
function showToast(message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `custom-toast toast-${type}`;

  const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
  toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
