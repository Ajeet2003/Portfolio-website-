// ===== DOM Elements =====
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const projectsContainer = document.getElementById('projects-container');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navbar = document.querySelector('.navbar');
const themeToggle = document.getElementById('themeToggle');
const skillsGrid = document.getElementById('skillsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

// ===== Skills Data =====
const skills = [
  'Python', 'SQL', 'HTML5', 'CSS3', 'JavaScript',
  'Power BI', 'Tableau', 'Pandas', 'NumPy', 'MySQL',
  'Matplotlib', 'Excel', 'Git', 'Data Visualization'
];

// ===== Projects Data =====
const projects = [
  {
    id: 1,
    title: 'E-Commerce website',
    description: 'Interactive E-Commerce website Name is Ajeet online store',
    image: 'https://via.placeholder.com/300x200?text=E-Commerce+Analytics',
    link: 'https://ajeet2003.github.io/E-Comm-web-Ajeet-online-store.github.io/',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'data'
  },
  {
    id: 2,
    title: 'Task Management Application',
    description: 'Responsive web application for collaborative task management with real-time updates and filtering.',
    image: 'https://via.placeholder.com/300x200?text=Task+Manager',
    link: '#',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    category: 'web'
  },
  {
    id: 3,
    title: 'Financial Data Analysis Tool',
    description: 'Comprehensive tool for analyzing financial metrics, creating visualizations, and generating reports.',
    image: 'https://via.placeholder.com/300x200?text=Financial+Analysis',
    link: '#',
    technologies: ['Python', 'NumPy', 'Matplotlib', 'Excel'],
    category: 'data'
  },
  {
    id: 4,
    title: 'My first Client project GYM Website',
    description: 'Modern, responsive portfolio website showcasing projects and skills with smooth animations.',
    image: 'https://via.placeholder.com/300x200?text=My_first_clint_website',
    link: 'https://ajeet2003.github.io/Cardio_crush_gym/',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'web'
  },
  {
    id: 5,
    title: 'Customer Segmentation Analysis',
    description: 'Machine learning project for customer segmentation and behavior analysis using Python.',
    image: 'https://via.placeholder.com/300x200?text=Customer+Analysis',
    link: '#',
    technologies: ['Python', 'Pandas', 'SQL', 'Data Visualization'],
    category: 'data'
  },
  {
    id: 6,
    title: 'Weather Dashboard App',
    description: 'Interactive weather application fetching real-time data and displaying forecasts.',
    image: 'https://via.placeholder.com/300x200?text=Weather+App',
    link: '#',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'API'],
    category: 'web'
  }
];

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  initializeTheme();
  populateSkills();
  renderProjects('all');
  setupEventListeners();
  startStatAnimation();
});

// ===== Theme Toggle =====
function initializeTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    updateThemeIcon();
  }
}

themeToggle.addEventListener('click', (e) => {
  e.preventDefault();
  const isDarkMode = document.body.classList.toggle('dark-mode');
  const theme = isDarkMode ? 'dark' : 'light';
  localStorage.setItem('theme', theme);
  updateThemeIcon();
});

function updateThemeIcon() {
  const icon = themeToggle.querySelector('i');
  if (document.body.classList.contains('dark-mode')) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
}

// ===== Event Listeners Setup =====
function setupEventListeners() {
  // Hamburger Menu
  hamburger.addEventListener('click', toggleMenu);
  
  // Close menu when clicking nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (!link.classList.contains('theme-toggle')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      }
    });
  });

  // Navbar scroll effect
  window.addEventListener('scroll', updateNavbarScroll);

  // Contact Form
  contactForm.addEventListener('submit', handleContactForm);

  // Project Filters
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const filter = e.target.getAttribute('data-filter');
      renderProjects(filter);
    });
  });

  // Smooth scroll for navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '#contact') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Intersection Observer for scroll animations
  observeElements();
}

// ===== Menu Toggle =====
function toggleMenu() {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
}

// ===== Navbar Scroll Effect =====
function updateNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// ===== Populate Skills =====
function populateSkills() {
  skillsGrid.innerHTML = skills.map((skill, index) => `
    <span class="skill-tag" style="animation-delay: ${index * 0.05}s;" title="${skill}">
      ${skill}
    </span>
  `).join('');

  // Add hover effect
  document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
      this.style.animation = 'none';
      setTimeout(() => {
        this.style.animation = '';
      }, 10);
    });
  });
}

// ===== Render Projects =====
function renderProjects(filter = 'all') {
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  if (filteredProjects.length === 0) {
    projectsContainer.innerHTML = '<p class="loading">No projects found</p>';
    return;
  }

  projectsContainer.innerHTML = filteredProjects.map((project, index) => `
    <div class="project-card" style="animation-delay: ${index * 0.1}s;">
      <img src="${project.image}" alt="${project.title}" class="project-image">
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tech">
          ${project.technologies.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
        </div>
        <a href="${project.link}" class="project-link" target="_blank">
          View Project <i class="fas fa-arrow-right"></i>
        </a>
      </div>
    </div>
  `).join('');
}

// ===== Contact Form Handler =====
async function handleContactForm(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validate
  if (!name || !email || !message) {
    showFormMessage('Please fill in all fields', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    showFormMessage('Please enter a valid email', 'error');
    return;
  }

  // Show success message (local validation only)
  showFormMessage('✓ Message received! Thank you for reaching out. I\'ll get back to you soon!', 'success');
  contactForm.reset();

  // Optional: Send to server/API
  try {
    // Uncomment to send to backend
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ name, email, message })
    // });
  } catch (error) {
    console.error('Error:', error);
  }
}

function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
  
  if (type === 'success') {
    setTimeout(() => {
      formMessage.className = 'form-message';
    }, 5000);
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== Start Statistics Animation =====
function startStatAnimation() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        animateNumber(entry.target);
      }
    });
  }, observerOptions);

  statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element) {
  const target = parseInt(element.getAttribute('data-value'));
  const duration = 2000;
  const start = Date.now();
  
  function update() {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(progress * target);
    element.textContent = value;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  update();
}

// ===== Intersection Observer for Scroll Animations =====
function observeElements() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all elements with data-scroll attribute
  document.querySelectorAll('[data-scroll]').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  }
});

// ===== Active Section Highlighting =====
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ===== Performance: Lazy Load Images =====
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// ===== Console Message =====
console.log('%cWelcome to Ajeet Yadav\'s Portfolio!', 'color: #007bff; font-size: 18px; font-weight: bold;');
console.log('%cBuilt with HTML5, CSS3, and Vanilla JavaScript', 'color: #6c757d; font-size: 14px;');
