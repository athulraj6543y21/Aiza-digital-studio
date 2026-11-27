/**
 * AIZA DIGITAL STUDIO — CORE INTERACTION SCRIPT
 * High-performance minimalist creative agency experience
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initScrollSpy();
  initPortfolioFilter();
  initProjectModal();
  initContactForm();
  initHeroParallax();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   2. Sticky Header with Scroll Detection
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   3. Fullscreen Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !overlay) return;

  function toggleMenu() {
    const isActive = toggleBtn.classList.toggle('is-active');
    overlay.classList.toggle('is-open', isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
    toggleBtn.setAttribute('aria-expanded', String(isActive));
  }

  toggleBtn.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu();
    });
  });
}

/* --------------------------------------------------------------------------
   4. ScrollSpy Navigation Highlighting
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.site-header .nav-link');

  if (!sections.length || !desktopLinks.length) return;

  function updateActiveLink() {
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        desktopLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
}

/* --------------------------------------------------------------------------
   5. Portfolio Filter Tabs
   -------------------------------------------------------------------------- */
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');

      // Update active button state
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Animate and filter cards
      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.classList.remove('is-hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // "View All Projects" reset link
  const viewAllBtn = document.querySelector('.view-all-link');
  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const allFilter = document.querySelector('.filter-btn[data-filter="all"]');
      if (allFilter) {
        allFilter.click();
      }
      const workSection = document.getElementById('work');
      if (workSection) {
        workSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}

/* --------------------------------------------------------------------------
   6. Project Case Study Modal (Lightbox)
   -------------------------------------------------------------------------- */
const projectDetails = {
  'newborn-first-light': {
    title: 'First Light — Newborn Study',
    category: 'Newborn Photography',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1400&q=85&sat=-100',
    fallback: 'assets/images/project-1.svg',
    description: 'A tender, serene fine-art newborn collection captured in our studio with gentle organic wraps, natural diffused lighting, and supreme care for the newborn\'s safety and comfort. Preserving the innocence of life\'s earliest moments.',
    year: '2026',
    deliverables: 'Studio Session, Swaddled Styling, Hand-Retouched Gallery',
    direction: 'Tender & Organic Monochrome'
  },
  'wedding-timeless': {
    title: 'Timeless Nuptials',
    category: 'Wedding Photography',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1400&q=85&sat=-100',
    fallback: 'assets/images/project-2.svg',
    description: 'Full-day documentary wedding photography documenting intimate vows, emotional candid exchanges, and editorial bridal portraits. Captured with dual high-resolution full-frame optics and ambient lighting.',
    year: '2026',
    deliverables: 'Full-Day Coverage, Archival Photo Album, Master Retouching',
    direction: 'Cinematic Elegance'
  },
  'studio-portrait-editorial': {
    title: 'Monochrome Studio Series',
    category: 'Studio Portraits',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85&sat=-100',
    fallback: 'assets/images/project-3.svg',
    description: 'Bespoke fine-art studio portraiture utilizing multi-point chiaroscuro strobe lighting to sculpt depth, texture, and character. Designed for personal branding, artists, and modern executive profiles.',
    year: '2026',
    deliverables: 'Studio Strobe Session, High-Res Retouched Masters',
    direction: 'Chiaroscuro & Editorial'
  },
  'family-kinship': {
    title: 'Heritage & Kinship',
    category: 'Family Occasions',
    image: 'https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?auto=format&fit=crop&w=1400&q=85&sat=-100',
    fallback: 'assets/images/project-4.svg',
    description: 'An emotional family milestone session capturing unscripted laughter, generational bonds, and authentic connection. Captured with prime lenses for natural depth of field and soft focal warmth.',
    year: '2025',
    deliverables: 'Location & Studio Family Session, Gallery Keepsakes',
    direction: 'Warmth & Candid Storytelling'
  },
  'commercial-photoshoot': {
    title: 'The Atelier Story',
    category: 'Professional Photoshoots',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=85&sat=-100',
    fallback: 'assets/images/project-5.svg',
    description: 'A commercial studio photoshoot for a luxury creative brand. Leveraging medium-format digital resolution, tethered live review, and precise color grading to produce iconic visual assets for print and digital campaigns.',
    year: '2025',
    deliverables: 'Commercial Licensing, Live Tethered Shoot, Retouched Campaign Assets',
    direction: 'High-Impact Editorial'
  },
  'wedding-cinematic': {
    title: 'Sacred Vows & Embrace',
    category: 'Wedding Photography',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=85&sat=-100',
    fallback: 'assets/images/project-6.svg',
    description: 'Intimate evening wedding session exploring candlelight, movement, and atmospheric romance. Masterfully graded in black-and-white to produce timeless heirloom imagery.',
    year: '2025',
    deliverables: 'Twilight Session, Fine Art Prints, Archival USB Box',
    direction: 'Romantic Monochromatic'
  }
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.querySelector('.modal-close-btn');
  const cards = document.querySelectorAll('.project-card');

  if (!modal || !cards.length) return;

  const modalImg = modal.querySelector('.modal-image');
  const modalCategory = modal.querySelector('.modal-category-tag');
  const modalTitle = modal.querySelector('.modal-title');
  const modalDesc = modal.querySelector('.modal-description');
  const modalYear = modal.querySelector('.modal-meta-year');
  const modalDeliverables = modal.querySelector('.modal-meta-deliverables');
  const modalDirection = modal.querySelector('.modal-meta-direction');
  const modalInquireBtn = modal.querySelector('.modal-inquire-btn');

  function openModal(projectId) {
    const data = projectDetails[projectId];
    if (!data) return;

    modalImg.src = data.image;
    modalImg.onerror = () => { modalImg.src = data.fallback; };
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;
    modalYear.textContent = data.year;
    modalDeliverables.textContent = data.deliverables;
    modalDirection.textContent = data.direction;

    if (modalInquireBtn) {
      modalInquireBtn.href = `#contact`;
      modalInquireBtn.onclick = () => {
        closeModal();
        const serviceSelect = document.getElementById('serviceSelect');
        if (serviceSelect) {
          serviceSelect.value = data.category.includes('Newborn') ? 'Newborn Photography' :
                                data.category.includes('Wedding') ? 'Wedding Photography & Cinematography' :
                                data.category.includes('Studio') ? 'Studio Portraits & Headshots' :
                                data.category.includes('Family') ? 'Family & Milestone Occasions' :
                                data.category.includes('Professional') ? 'Professional Photoshoots' :
                                'Complete Studio Session Package';
        }
      };
    }

    modal.classList.add('is-active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-active');
    document.body.style.overflow = '';
  }

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-project-id');
      openModal(id);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   7. Functional Contact Form with Validation & WhatsApp Integration
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const banner = document.getElementById('formSuccessBanner');
  const waQuickLink = document.getElementById('waQuickLink');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('userName');
    const emailInput = document.getElementById('userEmail');
    const serviceSelect = document.getElementById('serviceSelect');
    const messageInput = document.getElementById('userMessage');

    let isValid = true;

    // Reset error states
    document.querySelectorAll('.form-group').forEach(group => group.classList.remove('has-error'));

    // Validate Name
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Please provide your full name.');
      isValid = false;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, 'Please provide a valid business email address.');
      isValid = false;
    }

    // Validate Service
    if (!serviceSelect.value) {
      showError(serviceSelect, 'Please select a service interest.');
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      showError(messageInput, 'Please share at least a short sentence regarding your project vision.');
      isValid = false;
    }

    if (!isValid) return;

    // Build payload
    const submission = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      service: serviceSelect.value,
      message: messageInput.value.trim(),
      timestamp: new Date().toISOString()
    };

    // Store in localStorage for persistence
    try {
      const existing = JSON.parse(localStorage.getItem('aiza_inquiries') || '[]');
      existing.push(submission);
      localStorage.setItem('aiza_inquiries', JSON.stringify(existing));
    } catch (err) {
      console.warn('Storage quota or disabled:', err);
    }

    // Format WhatsApp pre-filled message
    const waText = encodeURIComponent(
      `Hello Aiza Digital Studio,\n\nMy name is ${submission.name} (${submission.email}).\nI am interested in: ${submission.service}.\n\nMessage: ${submission.message}`
    );
    const waUrl = `https://wa.me/15550192834?text=${waText}`;

    // Update quick WhatsApp link
    if (waQuickLink) {
      waQuickLink.href = waUrl;
      waQuickLink.style.display = 'inline-flex';
    }

    // Show Confirmation Banner
    if (banner) {
      banner.classList.add('is-visible');
      const bannerDesc = banner.querySelector('.form-success-desc');
      if (bannerDesc) {
        bannerDesc.innerHTML = `Thank you, <strong>${submission.name}</strong>. Your inquiry for <em>${submission.service}</em> has been received. Our creative team will get in touch via <em>${submission.email}</em> within 24 hours.`;
      }
      banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Reset Form
    form.reset();
  });

  function showError(element, msg) {
    const parent = element.closest('.form-group');
    if (parent) {
      parent.classList.add('has-error');
      const feedback = parent.querySelector('.form-feedback');
      if (feedback) feedback.textContent = msg;
    }
  }
}

/* --------------------------------------------------------------------------
   8. Subtle Parallax Tilt for Hero Frame
   -------------------------------------------------------------------------- */
function initHeroParallax() {
  const heroFrame = document.querySelector('.hero-visual-frame');
  const heroSection = document.querySelector('.hero-section');

  if (!heroFrame || !heroSection || window.innerWidth < 1024) return;

  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xPct = (x / rect.width - 0.5) * 2;
    const yPct = (y / rect.height - 0.5) * 2;

    const tiltX = -yPct * 6; // max 6 deg
    const tiltY = xPct * 6;

    heroFrame.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });

  heroSection.addEventListener('mouseleave', () => {
    heroFrame.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  });
}

/* --------------------------------------------------------------------------
   9. Scroll Reveal Animations (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.reveal-fade-up');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}
