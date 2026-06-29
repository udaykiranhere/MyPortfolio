import { PERSONAL_INFO, ACADEMICS, HONORS, PROJECTS, PROFICIENCIES, CERTIFICATIONS } from './data.js';
import { triggerCVDownload } from './utils/downloadCV.js';

// Setup and Interactivity
document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
// 1. Setup profile image in Hero dynamically
// ==========================================
  // Uses the user's real Base64 image defined in data.js to maintain offline compatibility
  const heroImage = document.getElementById('hero-profile-image');
  if (heroImage) {
    heroImage.src = PERSONAL_INFO.profileImage;
  }

// ==========================================
// 2. Scroll Spy & Dynamic Navbar active states
// ==========================================
  // Maps navigation items to their target section IDs
  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Academics', id: 'academics' },
    { name: 'Projects', id: 'projects' },
    { name: 'Skills', id: 'skills' },
    { name: 'Contact', id: 'contact' },
  ];

  const mainNavbar = document.getElementById('main-navbar');
  window.addEventListener('scroll', () => {
    // Dynamic Navbar styling based on scroll depth
    if (window.scrollY > 20) {
      mainNavbar.classList.remove('bg-[#f9f9f9]/90', 'backdrop-blur-sm', 'py-4');
      mainNavbar.classList.add('bg-white/85', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-gray-100', 'py-3');
    } else {
      mainNavbar.classList.add('bg-[#f9f9f9]/90', 'backdrop-blur-sm', 'py-4');
      mainNavbar.classList.remove('bg-white/85', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-gray-100', 'py-3');
    }

    // Determine currently active section using a scroll offset
    const scrollPosition = window.scrollY + 120;
    let activeId = 'home';

    for (let i = navLinks.length - 1; i >= 0; i--) {
      const section = document.getElementById(navLinks[i].id);
      if (section && scrollPosition >= section.offsetTop) {
        activeId = navLinks[i].id;
        break;
      }
    }

    // Update Desktop Navigation Indicator line & active text color
    navLinks.forEach(link => {
      const desktopBtn = document.getElementById(`nav-link-${link.id}`);
      const activeLine = document.getElementById(`nav-line-active-${link.id}`);
      if (desktopBtn) {
        if (link.id === activeId) {
          desktopBtn.classList.remove('text-gray-600');
          desktopBtn.classList.add('text-[#005bbf]');
          if (activeLine) activeLine.classList.remove('hidden');
        } else {
          desktopBtn.classList.remove('text-[#005bbf]');
          desktopBtn.classList.add('text-gray-600');
          if (activeLine) activeLine.classList.add('hidden');
        }
      }

      // Update Mobile Drawer navigation indicators
      const mobileBtn = document.getElementById(`mobile-nav-link-${link.id}`);
      if (mobileBtn) {
        if (link.id === activeId) {
          mobileBtn.classList.add('text-[#005bbf]', 'border-l-2', 'border-[#005bbf]', 'pl-2');
          mobileBtn.classList.remove('text-gray-600');
        } else {
          mobileBtn.classList.remove('text-[#005bbf]', 'border-l-2', 'border-[#005bbf]', 'pl-2');
          mobileBtn.classList.add('text-gray-600');
        }
      }
    });
  });

  // Smooth scroll handler with mobile menu auto-dismissal
  window.scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

// ==========================================
// 3. Mobile Navigation Menu Toggle Drawer
// ==========================================
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  let isMobileMenuOpen = false;
  function setIsMobileMenuOpen(open) {
    isMobileMenuOpen = open;
    if (isMobileMenuOpen) {
      mobileMenuDrawer.classList.remove('hidden');
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
    } else {
      mobileMenuDrawer.classList.add('hidden');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
    }
  }

  mobileMenuToggle.addEventListener('click', () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  });

// ==========================================
// 4. Projects Gallery & Category Filter Engine
// ==========================================
  // Organizes project cards, hackathon summaries, and internship milestones dynamically
  const filterButtons = ['all', 'academic', 'hackathon', 'internship'];
  filterButtons.forEach(category => {
    const btn = document.getElementById(`filter-btn-${category}`);
    if (btn) {
      btn.addEventListener('click', () => {
        // Toggle the visual active button styling dynamically
        filterButtons.forEach(c => {
          const b = document.getElementById(`filter-btn-${c}`);
          if (b) {
            b.className = c === category
              ? "px-5 py-2.5 rounded-lg text-sm font-bold shadow-md tracking-tight transition-all bg-[#005bbf] text-white"
              : "px-5 py-2.5 rounded-lg text-sm font-bold tracking-tight transition-all text-gray-600 hover:bg-gray-100 hover:text-gray-950";
          }
        });

        const projectsGrid = document.getElementById('projects-grid');
        const hackathonsContainer = document.getElementById('hackathons-container');
        const internshipsContainer = document.getElementById('internships-container');

        // Show/Hide corresponding category lists depending on selected tab
        if (category === 'hackathon') {
          if (projectsGrid) projectsGrid.classList.add('hidden');
          if (internshipsContainer) {
            internshipsContainer.classList.add('hidden');
            internshipsContainer.classList.remove('grid', 'animate-fade-in');
          }
          if (hackathonsContainer) {
            hackathonsContainer.classList.remove('hidden');
            hackathonsContainer.classList.add('grid', 'animate-fade-in');
          }
        } else if (category === 'internship') {
          if (projectsGrid) projectsGrid.classList.add('hidden');
          if (hackathonsContainer) {
            hackathonsContainer.classList.add('hidden');
            hackathonsContainer.classList.remove('grid', 'animate-fade-in');
          }
          if (internshipsContainer) {
            internshipsContainer.classList.remove('hidden');
            internshipsContainer.classList.add('grid', 'animate-fade-in');
          }
        } else {
          if (hackathonsContainer) {
            hackathonsContainer.classList.add('hidden');
            hackathonsContainer.classList.remove('grid', 'animate-fade-in');
          }
          if (internshipsContainer) {
            internshipsContainer.classList.add('hidden');
            internshipsContainer.classList.remove('grid', 'animate-fade-in');
          }
          if (projectsGrid) projectsGrid.classList.remove('hidden');

          // Dynamically toggle individual project card items
          PROJECTS.forEach(proj => {
            const card = document.getElementById(`project-card-${proj.id}`);
            if (card) {
              const isMatch = category === 'all' || proj.category === category || (category === 'academic' && proj.category === 'all');
              if (isMatch) {
                card.classList.remove('hidden');
                card.classList.add('animate-fade-in');
              } else {
                card.classList.add('hidden');
                card.classList.remove('animate-fade-in');
              }
            }
          });
        }
      });
    }
  });

// ==========================================
// 5. Case Study Modal Engine
// ==========================================
  // Controls the custom modal used to show deep-dive information for specific projects.
  const caseStudyModal = document.getElementById('case-study-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  // Open Case Study Modal and populate with dynamic JSON data from data.js
  window.openCaseStudy = (projectId) => {
    const project = PROJECTS.find(p => p.id === projectId);
    if (!project) return;

    // Fill Modal Text Contents
    document.getElementById('modal-project-title').innerText = project.title;
    document.getElementById('modal-project-timeline').innerText = project.timeline;
    document.getElementById('modal-project-institution').innerText = project.institution;
    document.getElementById('modal-project-overview').innerText = project.caseStudy.overview;
    document.getElementById('modal-project-role').innerText = project.caseStudy.role;
    document.getElementById('modal-project-results').innerText = project.caseStudy.results;
    document.getElementById('modal-project-impact').innerText = project.caseStudy.impact;

    // Build contributions bullet points list dynamically
    const contributionsList = document.getElementById('modal-project-contributions');
    contributionsList.innerHTML = '';
    project.caseStudy.contributions.forEach(item => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed';
      li.innerHTML = `
        <span class="w-1.5 h-1.5 bg-[#005bbf] rounded-full shrink-0 mt-1.5"></span>
        <span>${item}</span>
      `;
      contributionsList.appendChild(li);
    });

    // Build tech stack list dynamically with custom styling badges
    const techStackList = document.getElementById('modal-project-tech-stack');
    techStackList.innerHTML = '';
    project.techStack.forEach(tech => {
      const span = document.createElement('span');
      span.className = 'px-3 py-1 bg-gray-100 hover:bg-gray-100 border border-gray-200/50 text-gray-700 rounded-md text-[11px] font-bold font-mono tracking-wide';
      span.innerText = tech;
      techStackList.appendChild(span);
    });

    // Display modal with backdrop blur & disable background body scrolling
    caseStudyModal.classList.remove('hidden');
    caseStudyModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  // Close Case Study Modal and restore normal page scrolling
  window.closeCaseStudy = () => {
    caseStudyModal.classList.add('hidden');
    caseStudyModal.classList.remove('flex');
    document.body.style.overflow = 'auto';
  };

  modalCloseBtn.addEventListener('click', window.closeCaseStudy);
  caseStudyModal.addEventListener('click', (e) => {
    if (e.target === caseStudyModal) window.closeCaseStudy();
  });

// ==========================================
// 6. Interactive CV Modal System
// ==========================================
  // Renders a high-fidelity print-preview-ready CV inside the application
  const cvModalBackdrop = document.getElementById('cv-modal-backdrop');
  const cvCloseBtn = document.getElementById('cv-close-btn');

  // Trigger CV overlay drawer open
  window.openCVModal = (autoPrint = false) => {
    cvModalBackdrop.classList.remove('hidden');
    cvModalBackdrop.classList.add('flex');
    document.body.style.overflow = 'hidden';

    // Optional fast-path trigger directly to physical printing workflow
    if (autoPrint) {
      setTimeout(() => {
        window.focus();
        window.print();
      }, 400);
    }
  };

  window.closeCVModal = () => {
    cvModalBackdrop.classList.add('hidden');
    cvModalBackdrop.classList.remove('flex');
    document.body.style.overflow = 'auto';
  };

  cvCloseBtn.addEventListener('click', window.closeCVModal);
  cvModalBackdrop.addEventListener('click', (e) => {
    if (e.target === cvModalBackdrop) window.closeCVModal();
  });

  // Native PDF browser print triggers
  window.handlePrint = () => {
    window.focus();
    window.print();
  };

  // Triggers offline-first HTML file fallback download
  window.handleDownload = () => {
    triggerCVDownload();
  };

// ==========================================
// 7. Certificate Zoom Modals System
// ==========================================
  const awsCertModal = document.getElementById('aws-cert-modal');
  const infosysCertModal = document.getElementById('infosys-cert-modal');

  window.openAwsCertModal = () => {
    awsCertModal.classList.remove('hidden');
    awsCertModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  window.closeAwsCertModal = () => {
    awsCertModal.classList.add('hidden');
    awsCertModal.classList.remove('flex');
    document.body.style.overflow = 'auto';
  };

  window.openInfosysCertModal = () => {
    infosysCertModal.classList.remove('hidden');
    infosysCertModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  window.closeInfosysCertModal = () => {
    infosysCertModal.classList.add('hidden');
    infosysCertModal.classList.remove('flex');
    document.body.style.overflow = 'auto';
  };

  awsCertModal.addEventListener('click', (e) => {
    if (e.target === awsCertModal) window.closeAwsCertModal();
  });

  infosysCertModal.addEventListener('click', (e) => {
    if (e.target === infosysCertModal) window.closeInfosysCertModal();
  });

// ==========================================
// 8. Contact Form AJAX Submission (Formsubmit.co)
// ==========================================
  const contactForm = document.getElementById('contact-form');
  const contactSuccessToast = document.getElementById('contact-success-toast');
  const toastCloseBtn = document.getElementById('toast-close-btn');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('contact-submit-btn');

    // Show loading spinner during submission
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Sending...
    `;

    // AJAX post request to Formsubmit endpoints for serverless email handling
    fetch('https://formsubmit.co/ajax/udaykiran10201@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: nameInput.value,
        email: emailInput.value,
        message: messageInput.value
      })
    })
    .then(response => response.json())
    .then(data => {
      // Clear all inputs upon successful delivery
      contactForm.reset();

      // Show the beautifully styled Tailwind visual success toast notification
      contactSuccessToast.classList.remove('hidden');
      contactSuccessToast.classList.add('flex');

      // Autohide the success notification toast after 5 seconds
      setTimeout(() => {
        contactSuccessToast.classList.add('hidden');
        contactSuccessToast.classList.remove('flex');
      }, 5000);
    })
    .catch(error => {
      console.error('Error submitting form:', error);
      alert('There was an error sending your message. Please try again or email directly.');
    })
    .finally(() => {
      // Restore submit button interactivity
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    });
  });

  toastCloseBtn.addEventListener('click', () => {
    contactSuccessToast.classList.add('hidden');
    contactSuccessToast.classList.remove('flex');
  });

  // Escape Key Global Event for Modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeCaseStudy();
      window.closeCVModal();
      window.closeAwsCertModal();
      window.closeInfosysCertModal();
    }
  });
});
