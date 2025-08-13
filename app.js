// Application Data
const appData = {
  services: {
    it: [
      "Windows Installation & Troubleshooting",
      "MS Office & Essential Software Setup",
      "Driver, Printer & Internet Configuration",
      "Basic Computer Training (1-2 Month Courses)",
      "PC/Laptop Assembly & Lab Setup",
      "IT Support for Schools, Hospitals, and Small Offices",
      "System Troubleshooting & Maintenance",
      "Network Setup and Configuration (Wi-Fi, LAN, VPN)",
      "Hardware & Software Installation and Upgrades",
      "Printer, Scanner & Peripheral Support",
      "Internet Connectivity Issues & Router Configuration",
      "Technical Consultancy for Homes & Offices",
      "Remote Desktop Assistance & On-Site Support",
      "Regular IT Health Checkups",
      "Computer & Laptop Repair",
      "Data Backup & Recovery"
    ],
    design: [
      "Poster, Banner & Flyer Design",
      "Complete Brand Identity Kits",
      "Letterheads / Call Cards",
      "Brochures, Menus & Booklets",
      "Visiting Cards, ID Cards & Invitations",
      "Social Media Creative Design",
      "Freelance Custom Design Projects",
      "Cover Arts, etc.",
      "Banner Printing"
    ],
    marketing: [
      "Social Media Account Management (Facebook, Instagram)",
      "Business Promotions (Posters, Campaigns, Ads)",
      "Google Business Profile Setup",
      "WhatsApp & SMS Marketing Campaigns"
    ]
  },
  courses: [
    {
      title: "Professional Diploma in Computer & Digital Skills (PDC-DS)",
      duration: "4-6 Months",
      mode: "Offline | Practical + Theory",
      eligibility: "10th Pass or above",
      price: "Contact for Fees",
      category: "diploma",
      modules: [
        "Basic Computer Operations",
        "Office Automation",
        "Smart Technology & AI Tools",
        "Graphic Designing",
        "Web Designing & Frontend Development",
        "Basic Video Editing",
        "Computer Hardware & Networking",
        "Personality Development & Soft Skills"
      ]
    },
    {
      title: "Basic Computer Fundamentals Course",
      duration: "2 Months (40 hours)",
      mode: "Offline / Online",
      price: "Contact for Fees",
      category: "basic",
      modules: [
        "Computer Basics & Operating System",
        "Typing & Productivity Skills",
        "Internet & Online Tools Mastery",
        "Graphic Design Essentials",
        "Digital Awareness & Security",
        "Basic Coding & Website Introduction",
        "Freelancing & Career Skills"
      ]
    },
    {
      title: "Basic Frontend Coding Course",
      duration: "2 Months (8 Weeks)",
      mode: "Offline / Online / Hybrid",
      price: "₹5,999",
      category: "frontend",
      modules: [
        "Introduction to Web Development",
        "HTML Basics",
        "CSS Basics",
        "CSS Layout & Design",
        "JavaScript Basics",
        "JavaScript for Interactivity",
        "Mini Project",
        "Next Steps in Frontend"
      ]
    },
    {
      title: "Graphic Design & Video Editing Pro Course",
      duration: "6 Months",
      mode: "Classroom + Lab",
      price: "₹28,000 – ₹30,000",
      category: "pro",
      modules: [
        "Graphic Design Mastery",
        "Video Editing & Motion Graphics"
      ]
    },
    {
      title: "Frontend Developer Pro Course",
      duration: "4 Months",
      mode: "Offline / Hybrid / Online",
      price: "₹22,000 – ₹24,000",
      category: "frontend",
      modules: [
        "Web Development Basics & Core HTML/CSS",
        "JavaScript Essentials & DOM Manipulation",
        "Advanced Frontend + Framework (React.js)",
        "Real Projects & Job Preparation"
      ]
    },
    {
      title: "Professional Graphic Design Course",
      duration: "4 Months",
      mode: "Offline / Hybrid",
      price: "₹20,000 – ₹22,000",
      category: "graphic",
      modules: [
        "Graphic Design Foundations",
        "CorelDRAW Mastery",
        "Adobe Photoshop & Illustrator",
        "AI in Graphic Design + Portfolio Building"
      ]
    },
    {
      title: "Advanced Digital Skills & IT Essentials",
      duration: "3 Months (60 Hours)",
      mode: "Offline / Online",
      price: "Contact for Fees",
      category: "pro",
      modules: [
        "Advanced Office Productivity & Automation",
        "Graphic Design & Branding Mastery",
        "Web Development & No-Code Tools",
        "Digital Marketing & Online Growth",
        "Cybersecurity & Ethical Hacking Basics",
        "Cloud & Collaboration Tools",
        "AI Tools & Automation for Professionals",
        "Freelancing & Career Building"
      ]
    },
    {
      title: "Fast Track Computer Skills Re-Practice Course",
      duration: "1 Month",
      mode: "Offline + Lab Practice",
      price: "₹4,500 – ₹5,500",
      category: "basic",
      modules: [
        "MS Office Productivity Boost",
        "Internet & File Management Skills",
        "Design & Creative Tools Revision",
        "Real-Life Projects & Speed Practice"
      ]
    }
  ]
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing InfiTech Creatives application...');
  
  initNavigation();
  initScrollReveal();
  initCarousel();
  initCourses();
  initModal();
  initContactForm();
  initScrollEffects();
  
  console.log('Application initialized successfully!');
});

// Navigation Functions
function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');

  // Hamburger Menu Toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Navigation Link Clicks
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetPage = this.getAttribute('data-page');
      if (targetPage) {
        navigateToPage(targetPage);
      }
    });
  });

  // Button Navigation
  document.addEventListener('click', function(e) {
    if (e.target.hasAttribute('data-page')) {
      e.preventDefault();
      const targetPage = e.target.getAttribute('data-page');
      navigateToPage(targetPage);
    }
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (hamburger && navMenu && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });
}

function navigateToPage(pageName) {
  console.log('Navigating to page:', pageName);
  
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('.nav-link');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  // Hide all pages
  pages.forEach(page => {
    page.classList.remove('active');
  });
  
  // Show target page
  const targetPage = document.getElementById(pageName);
  if (targetPage) {
    targetPage.classList.add('active');
    console.log('Page activated:', pageName);
  } else {
    console.error('Page not found:', pageName);
  }

  // Update nav links
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === pageName) {
      link.classList.add('active');
    }
  });

  // Close mobile menu
  if (hamburger && navMenu) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Trigger scroll reveal for new page
  setTimeout(() => {
    revealElements();
  }, 100);
}

// Scroll Reveal Animation
function initScrollReveal() {
  const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(element => {
    observer.observe(element);
  });
}

function revealElements() {
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach((element, index) => {
    setTimeout(() => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        element.classList.add('active');
      }
    }, index * 100);
  });
}

// Carousel Functions
function initCarousel() {
  const coursesCarousel = document.getElementById('coursesCarousel');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!coursesCarousel || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  const cards = coursesCarousel.querySelectorAll('.course-card');
  
  if (cards.length === 0) return;
  
  const cardWidth = cards[0].offsetWidth + 32; // card width + gap

  prevBtn.addEventListener('click', () => {
    currentIndex = Math.max(0, currentIndex - 1);
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    const maxIndex = Math.max(0, cards.length - getVisibleCards());
    currentIndex = Math.min(maxIndex, currentIndex + 1);
    updateCarousel();
  });

  function updateCarousel() {
    const translateX = -currentIndex * cardWidth;
    coursesCarousel.style.transform = `translateX(${translateX}px)`;
    
    prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
    nextBtn.style.opacity = currentIndex >= cards.length - getVisibleCards() ? '0.5' : '1';
  }

  function getVisibleCards() {
    const containerWidth = coursesCarousel.parentElement.offsetWidth;
    return Math.floor(containerWidth / cardWidth) || 1;
  }

  // Auto-scroll carousel
  setInterval(() => {
    const maxIndex = Math.max(0, cards.length - getVisibleCards());
    currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    updateCarousel();
  }, 5000);

  // Update on resize
  window.addEventListener('resize', updateCarousel);
  
  // Initial update
  updateCarousel();
}

// Course Functions
function initCourses() {
  renderCourses();
  initCourseFilters();
}

function renderCourses() {
  const coursesGrid = document.getElementById('coursesGrid');
  if (!coursesGrid) return;

  coursesGrid.innerHTML = '';
  
  appData.courses.forEach((course, index) => {
    const courseCard = createCourseCard(course, index);
    coursesGrid.appendChild(courseCard);
  });
}

function createCourseCard(course, index) {
  const card = document.createElement('div');
  card.className = `course-card reveal course-${course.category}`;
  card.setAttribute('data-category', course.category);
  
  card.innerHTML = `
    <h3>${course.title}</h3>
    <div class="course-meta">
      <span class="duration">${course.duration}</span>
      <span class="mode">${course.mode}</span>
    </div>
    <p>${getShortDescription(course)}</p>
    <div class="course-price">${course.price}</div>
    <button class="btn btn-primary" onclick="openCourseModal(${index})">View Curriculum</button>
  `;
  
  return card;
}

function getShortDescription(course) {
  const descriptions = {
    "Professional Diploma in Computer & Digital Skills (PDC-DS)": "Comprehensive course covering computer operations, office automation, graphic designing, web development, and AI tools.",
    "Basic Computer Fundamentals Course": "Essential computer skills including basics, typing, internet tools, and digital awareness for beginners.",
    "Basic Frontend Coding Course": "Get started with web development through HTML, CSS, JavaScript basics and mini projects.",
    "Graphic Design & Video Editing Pro Course": "Master graphic design and video editing with industry-standard tools and techniques.",
    "Frontend Developer Pro Course": "Complete frontend development training with HTML, CSS, JavaScript, React.js, and real-world projects.",
    "Professional Graphic Design Course": "Master graphic design with CorelDRAW, Adobe Photoshop, Illustrator, and AI tools for portfolio building.",
    "Advanced Digital Skills & IT Essentials": "Advanced training in productivity, design, development, marketing, cybersecurity, and freelancing.",
    "Fast Track Computer Skills Re-Practice Course": "Quick revision and practice of essential computer skills with hands-on projects."
  };
  
  return descriptions[course.title] || "Comprehensive training program designed to enhance your digital skills and career prospects.";
}

function initCourseFilters() {
  const filterInputs = document.querySelectorAll('input[name="filter"]');
  
  filterInputs.forEach(input => {
    input.addEventListener('change', function() {
      filterCourses(this.value);
    });
  });
}

function filterCourses(category) {
  const courseCards = document.querySelectorAll('.course-card');
  
  courseCards.forEach(card => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.classList.remove('hidden');
      card.style.display = 'block';
    } else {
      card.classList.add('hidden');
      setTimeout(() => {
        if (card.classList.contains('hidden')) {
          card.style.display = 'none';
        }
      }, 300);
    }
  });
}

// Modal Functions
function initModal() {
  const courseModal = document.getElementById('courseModal');
  const closeModal = document.getElementById('closeModal');

  if (!courseModal || !closeModal) return;

  closeModal.addEventListener('click', closeCourseModal);
  
  courseModal.addEventListener('click', function(e) {
    if (e.target === courseModal) {
      closeCourseModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && courseModal.open) {
      closeCourseModal();
    }
  });
}

function openCourseModal(courseIndex) {
  console.log('Opening course modal for index:', courseIndex);
  
  const course = appData.courses[courseIndex];
  const courseModal = document.getElementById('courseModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  
  if (!course || !courseModal || !modalTitle || !modalBody) {
    console.error('Modal elements not found or course not found');
    return;
  }

  modalTitle.textContent = course.title;
  
  modalBody.innerHTML = `
    <div class="course-details">
      <div class="course-info">
        <div class="info-item">
          <strong>Duration:</strong> ${course.duration}
        </div>
        <div class="info-item">
          <strong>Mode:</strong> ${course.mode}
        </div>
        ${course.eligibility ? `<div class="info-item"><strong>Eligibility:</strong> ${course.eligibility}</div>` : ''}
        <div class="info-item">
          <strong>Price:</strong> ${course.price}
        </div>
      </div>
      
      <h3>Course Curriculum</h3>
      <div class="modules-list">
        ${course.modules.map(module => `
          <div class="module-item">
            <i class="fas fa-check-circle" style="color: var(--primary-red); margin-right: 0.5rem;"></i>
            ${module}
          </div>
        `).join('')}
      </div>
      
      <div class="modal-actions" style="margin-top: 2rem; text-align: center;">
        <button class="btn btn-primary" onclick="enrollCourse('${course.title}')">
          <i class="fab fa-whatsapp"></i> Enroll via WhatsApp
        </button>
        <button class="btn btn-outline" onclick="closeCourseModal()">Close</button>
      </div>
    </div>
  `;

  courseModal.showModal();
}

function closeCourseModal() {
  const courseModal = document.getElementById('courseModal');
  if (courseModal) {
    courseModal.close();
  }
}

function enrollCourse(courseTitle) {
  const message = `Hi! I'm interested in enrolling for the "${courseTitle}" course. Could you please provide more details about the enrollment process and schedule?`;
  const whatsappUrl = `https://wa.me/917900942486?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
  closeCourseModal();
}

// Contact Form
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message')
    };

    // Validate form data
    if (!data.name || !data.email || !data.subject || !data.message) {
      showNotification('Please fill in all required fields.', 'error');
      return;
    }

    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Create WhatsApp message
      const whatsappMessage = `
New Contact Form Submission:

Name: ${data.name}
Email: ${data.email}
Subject: ${data.subject}

Message:
${data.message}
      `.trim();

      const whatsappUrl = `https://wa.me/917900942486?text=${encodeURIComponent(whatsappMessage)}`;
      
      // Show success message
      showNotification('Message sent successfully! Redirecting to WhatsApp...', 'success');
      
      // Reset form
      this.reset();
      
      // Open WhatsApp
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);

      // Reset button
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
}

// Scroll Effects
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    // Navbar background on scroll
    if (currentScroll > 100) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });
}

// Utility Functions
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  
  const bgColor = type === 'success' ? 'var(--primary-red)' : 
                   type === 'error' ? '#dc3545' : 'var(--light-blue)';
  
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${bgColor};
    color: white;
    padding: 1rem 2rem;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    z-index: 9999;
    animation: slideIn 0.3s ease-out;
    max-width: 300px;
  `;
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-in forwards';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Global functions for inline event handlers
window.openCourseModal = openCourseModal;
window.closeCourseModal = closeCourseModal;
window.enrollCourse = enrollCourse;

// Performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Debounced scroll handler
const debouncedScrollHandler = debounce(() => {
  revealElements();
}, 100);

window.addEventListener('scroll', debouncedScrollHandler);

// Error handling
window.addEventListener('error', function(e) {
  console.error('Application error:', e.error);
});

// Initial page load
window.addEventListener('load', function() {
  document.body.classList.add('loaded');
  
  // Trigger initial reveal
  setTimeout(() => {
    revealElements();
  }, 500);
});

console.log('InfiTech Creatives application script loaded!');