// Typing animation texts
const typingTexts = [
    "Fresh Graduate",
    "Active Learner", 
    "System Administrator",
    "Oracle Cloud Enthusiast",
    "MySQL HeatWave Learner",
    "Industrial Engineer",
    "Data Analytics Enthusiast"
];

// Global variables
let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

// Theme management
let currentTheme = localStorage.getItem('theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize all components
    createParticles();
    initializeTheme();
    hideLoadingScreen();
    initializeNavigation();
    initializeTypingAnimation();
    initializeMobileMenu();
    initializeScrollAnimations();
    initializeContactForm();
    initializeBackToTop();
    
    // Start animations after page load
    setTimeout(() => {
        initializeProgressBars();
        initializePathwayBars();
    }, 1000);
}

// Particle background
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = window.innerWidth < 768 ? 30 : 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = (Math.random() * 4 + 2) + 'px';
        particle.style.animationDuration = (Math.random() * 20 + 20) + 's';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particlesContainer.appendChild(particle);
    }
}

// Theme management
function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    
    if (!themeToggle || !themeIcon) return;
    
    // Set initial theme
    document.documentElement.setAttribute('data-color-scheme', currentTheme);
    themeIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    
    // Theme toggle event
    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-color-scheme', currentTheme);
        themeIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
        localStorage.setItem('theme', currentTheme);
        
        // Add transition effect
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 300);
    });
}

// Loading screen
function hideLoadingScreen() {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (!loadingScreen) return;
        
        loadingScreen.classList.add('fade-out');
        
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }, 2000);
}

// Navigation functionality - FIXED VERSION
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navbar || navLinks.length === 0) return;
    
    // Smooth scrolling for navigation links - COMPLETELY REWRITTEN
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const href = this.getAttribute('href');
            console.log('Nav link clicked:', href); // Debug log
            
            if (!href || !href.startsWith('#')) {
                console.log('Invalid href:', href);
                return;
            }
            
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            
            console.log('Target section:', targetSection); // Debug log
            
            if (targetSection) {
                const navbarHeight = navbar.offsetHeight || 80;
                const offsetTop = targetSection.offsetTop - navbarHeight;
                
                console.log('Scrolling to:', offsetTop); // Debug log
                
                // Close mobile menu if open
                const navMenu = document.getElementById('nav-menu');
                const navToggle = document.getElementById('nav-toggle');
                if (navMenu && navToggle) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
                
                // Update active state immediately
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Scroll to section with multiple fallbacks
                if ('scrollBehavior' in document.documentElement.style) {
                    // Modern browsers
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                } else {
                    // Fallback for older browsers
                    smoothScrollTo(offsetTop, 800);
                }
            } else {
                console.log('Section not found:', targetId);
            }
        });
    });
    
    // Navbar scroll effect and active link highlighting
    let ticking = false;
    
    function updateNavbar() {
        const scrollY = window.scrollY;
        
        // Navbar background
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active link highlighting based on scroll position
        const sections = document.querySelectorAll('section[id]');
        let activeSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                activeSection = sectionId;
            }
        });
        
        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${activeSection}`) {
                link.classList.add('active');
            }
        });
        
        ticking = false;
    }
    
    // Throttled scroll handler
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });
    
    // Initial call to set active link
    setTimeout(updateNavbar, 100);
}

// Smooth scroll fallback for older browsers
function smoothScrollTo(targetPosition, duration) {
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    let startTime = null;
    
    function animateScroll(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animateScroll);
    }
    
    function easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }
    
    requestAnimationFrame(animateScroll);
}

// Mobile menu
function initializeMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (!navToggle || !navMenu) return;
    
    navToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Close mobile menu on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Typing animation
function initializeTypingAnimation() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;
    
    function typeText() {
        const currentText = typingTexts[currentTextIndex];
        
        if (!isDeleting && currentCharIndex <= currentText.length) {
            typingElement.textContent = currentText.substring(0, currentCharIndex);
            currentCharIndex++;
            typingSpeed = 120 - Math.random() * 50;
        } else if (isDeleting && currentCharIndex >= 0) {
            typingElement.textContent = currentText.substring(0, currentCharIndex);
            currentCharIndex--;
            typingSpeed = 60;
        } else if (!isDeleting && currentCharIndex > currentText.length) {
            setTimeout(() => {
                isDeleting = true;
            }, 2000);
        } else if (isDeleting && currentCharIndex < 0) {
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
            currentCharIndex = 0;
            setTimeout(() => {}, 500);
        }
        
        setTimeout(typeText, typingSpeed);
    }
    
    typeText();
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add staggered animation for grid items
                if (entry.target.classList.contains('skill-card') || 
                    entry.target.classList.contains('project-card') ||
                    entry.target.classList.contains('cert-card') ||
                    entry.target.classList.contains('pathway-card')) {
                    const cards = entry.target.parentElement?.children;
                    if (cards) {
                        const index = Array.from(cards).indexOf(entry.target);
                        entry.target.style.transitionDelay = `${index * 100}ms`;
                    }
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animateElements = document.querySelectorAll(`
        .text-card,
        .trait-item,
        .timeline-item,
        .skill-card,
        .project-card,
        .cert-card,
        .pathway-card,
        .achievement-card,
        .contact-card,
        .oracle-banner,
        .layer-item
    `);
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
    });
}

// Progress bars animation
function initializeProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.getAttribute('data-progress');
                
                if (progress) {
                    setTimeout(() => {
                        progressBar.style.width = progress + '%';
                    }, 500);
                }
                
                progressObserver.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// Pathway progress bars animation
function initializePathwayBars() {
    const pathwayBars = document.querySelectorAll('.pathway-bar');
    
    const pathwayObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const pathwayBar = entry.target;
                const progress = pathwayBar.getAttribute('data-progress');
                
                if (progress) {
                    setTimeout(() => {
                        // Create the progress fill element
                        const progressFill = document.createElement('div');
                        progressFill.style.cssText = `
                            position: absolute;
                            top: 0;
                            left: 0;
                            height: 100%;
                            background: linear-gradient(90deg, var(--color-primary), var(--color-teal-300));
                            border-radius: var(--radius-full);
                            width: 0%;
                            transition: width 1.5s ease-out;
                        `;
                        pathwayBar.appendChild(progressFill);
                        
                        // Animate the progress
                        setTimeout(() => {
                            progressFill.style.width = progress + '%';
                        }, 100);
                    }, 500);
                }
                
                pathwayObserver.unobserve(pathwayBar);
            }
        });
    }, { threshold: 0.5 });
    
    pathwayBars.forEach(bar => {
        pathwayObserver.observe(bar);
    });
}

// Contact form
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name')?.trim() || '';
        const email = formData.get('email')?.trim() || '';
        const subject = formData.get('subject')?.trim() || '';
        const message = formData.get('message')?.trim() || '';
        
        // Validation
        const errors = [];
        
        if (!name) errors.push('Name is required');
        if (!email) errors.push('Email is required');
        if (!subject) errors.push('Subject is required');
        if (!message) errors.push('Message is required');
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email)) {
            errors.push('Please enter a valid email address');
        }
        
        // Show validation errors
        if (errors.length > 0) {
            showNotification('Please fix the following errors:\n' + errors.join('\n'), 'error');
            return;
        }
        
        // Submit animation
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn?.textContent || 'Send Message';
        
        if (submitBtn) {
            submitBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" style="animation: spin 1s linear infinite; margin-right: 8px;">
                    <circle cx="12" cy="12" r="3" fill="currentColor"/>
                </svg>
                Sending...
            `;
            submitBtn.disabled = true;
        }
        
        // Simulate form submission
        try {
            await simulateFormSubmission({ name, email, subject, message });
            
            showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            
        } catch (error) {
            showNotification('Sorry, there was an error sending your message. Please try again.', 'error');
        } finally {
            if (submitBtn) {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        }
    });
}

// Simulate form submission
function simulateFormSubmission(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // 90% success rate for demo
            if (Math.random() > 0.1) {
                console.log('Form submitted:', data);
                resolve();
            } else {
                reject(new Error('Network error'));
            }
        }, 2000);
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        max-width: 400px;
        padding: 16px 24px;
        background: ${type === 'success' ? 'var(--color-success)' : 
                    type === 'error' ? 'var(--color-error)' : 'var(--color-info)'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-size: 14px;
        line-height: 1.4;
        white-space: pre-line;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
}

// Back to top button
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (!backToTopBtn) return;
    
    let isVisible = false;
    
    function toggleBackToTop() {
        const shouldShow = window.scrollY > 500;
        
        if (shouldShow && !isVisible) {
            backToTopBtn.classList.remove('hidden');
            isVisible = true;
        } else if (!shouldShow && isVisible) {
            backToTopBtn.classList.add('hidden');
            isVisible = false;
        }
    }
    
    // Throttled scroll handler
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                toggleBackToTop();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if ('scrollBehavior' in document.documentElement.style) {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        } else {
            smoothScrollTo(0, 800);
        }
    });
}

// Skill cards interaction
function initializeSkillCards() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const progressBar = card.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.animationPlayState = 'paused';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const progressBar = card.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.animationPlayState = 'running';
            }
        });
    });
}

// Oracle pathway cards special animations
function initializePathwayCards() {
    const pathwayCards = document.querySelectorAll('.pathway-card');
    
    pathwayCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (card.classList.contains('featured-pathway')) {
                card.style.transform = 'translateY(-8px) scale(1.02)';
                card.style.boxShadow = '0 16px 48px rgba(var(--color-primary-rgb, 33, 128, 141), 0.3)';
            } else {
                card.style.transform = 'translateY(-5px)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            if (card.classList.contains('featured-pathway')) {
                card.style.boxShadow = '0 8px 32px rgba(var(--color-primary-rgb, 33, 128, 141), 0.2)';
            }
        });
    });
}

// Floating skills animation
function initializeFloatingSkills() {
    const floatingSkills = document.querySelector('.floating-skills');
    if (!floatingSkills) return;
    
    const skillBubbles = floatingSkills.querySelectorAll('.skill-bubble');
    
    skillBubbles.forEach((bubble, index) => {
        // Random initial position
        const randomX = Math.random() * 80 + 10; // 10% to 90%
        const randomY = Math.random() * 60 + 20; // 20% to 80%
        
        bubble.style.left = randomX + '%';
        bubble.style.top = randomY + '%';
        
        // Add subtle hover effect
        bubble.addEventListener('mouseenter', () => {
            bubble.style.transform = 'scale(1.1)';
            bubble.style.zIndex = '10';
        });
        
        bubble.addEventListener('mouseleave', () => {
            bubble.style.transform = 'scale(1)';
            bubble.style.zIndex = '1';
        });
    });
}

// Intersection Observer for counters
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = counter.textContent.replace('+', '');
                const isNumber = !isNaN(target);
                
                if (isNumber) {
                    animateCounter(counter, parseInt(target));
                }
                
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.7 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60; // 60 frames for smooth animation
    const suffix = element.textContent.includes('+') ? '+' : '';
    
    function updateCounter() {
        if (current < target) {
            current += increment;
            element.textContent = Math.floor(current) + suffix;
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + suffix;
        }
    }
    
    updateCounter();
}

// MySQL HeatWave feature highlight
function initializeHeatWaveHighlight() {
    const heatWaveCard = document.querySelector('.skill-card.featured');
    if (!heatWaveCard) return;
    
    // Add special pulsing animation
    setInterval(() => {
        if (heatWaveCard.matches(':hover')) return;
        
        heatWaveCard.style.animation = 'none';
        setTimeout(() => {
            heatWaveCard.style.animation = 'heatwavePulse 2s ease-in-out';
        }, 10);
    }, 8000);
    
    // Add click handler for more information
    heatWaveCard.addEventListener('click', () => {
        showHeatWaveInfo();
    });
}

function showHeatWaveInfo() {
    const info = `
MySQL HeatWave - Key Features:

🔥 Real-time Analytics: Process OLTP and OLAP workloads simultaneously
⚡ No ETL Required: Query transactional data directly for analytics
🤖 Built-in ML: Machine learning capabilities integrated into the database
☁️ Cloud Native: Designed specifically for Oracle Cloud Infrastructure
💰 Cost Effective: Up to 50% lower cost compared to traditional solutions
🚀 High Performance: In-memory processing with columnar storage

Currently learning implementation and management as part of my Oracle Cloud journey!
    `;
    
    showNotification(info, 'info');
}

// Keyboard navigation
function initializeKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Escape key to close mobile menu
        if (e.key === 'Escape') {
            const navMenu = document.getElementById('nav-menu');
            const navToggle = document.getElementById('nav-toggle');
            
            if (navMenu?.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle?.classList.remove('active');
            }
        }
        
        // Arrow keys for navigation (when focused on nav links)
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            const activeElement = document.activeElement;
            if (activeElement && activeElement.classList.contains('nav-link')) {
                e.preventDefault();
                const navLinks = Array.from(document.querySelectorAll('.nav-link'));
                const currentIndex = navLinks.indexOf(activeElement);
                let nextIndex;
                
                if (e.key === 'ArrowDown') {
                    nextIndex = (currentIndex + 1) % navLinks.length;
                } else {
                    nextIndex = currentIndex === 0 ? navLinks.length - 1 : currentIndex - 1;
                }
                
                navLinks[nextIndex]?.focus();
            }
        }
        
        // 'H' key to highlight MySQL HeatWave (Easter egg)
        if (e.key.toLowerCase() === 'h' && e.ctrlKey) {
            e.preventDefault();
            const heatwaveCard = document.querySelector('.skill-card.featured');
            if (heatwaveCard) {
                heatwaveCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                heatwaveCard.style.animation = 'heatwavePulse 2s ease-in-out';
                setTimeout(() => showHeatWaveInfo(), 1000);
            }
        }
    });
}

// Performance optimizations
function initializePerformanceOptimizations() {
    // Lazy load images if any were added
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Preload critical resources
    const criticalResources = [
        // Add any critical resources here
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource.href;
        link.as = resource.as;
        document.head.appendChild(link);
    });
}

// Error handling
function initializeErrorHandling() {
    window.addEventListener('error', (e) => {
        console.error('Global error:', e.error);
        // Could implement error reporting here
    });
    
    window.addEventListener('unhandledrejection', (e) => {
        console.error('Unhandled promise rejection:', e.reason);
        // Could implement error reporting here
    });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initializeFloatingSkills();
    initializeSkillCards();
    initializePathwayCards();
    initializeCounters();
    initializeHeatWaveHighlight();
    initializeKeyboardNavigation();
    initializePerformanceOptimizations();
    initializeErrorHandling();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations when page becomes visible
        document.body.style.animationPlayState = 'running';
    }
});

// Console message for developers
console.log(`
🚀 M. Harsha vardhan's Portfolio

Thanks for checking out the code! This portfolio showcases:
- Modern web technologies and best practices
- Responsive design and accessibility
- Smooth animations and interactions
- Clean, maintainable code structure
- Oracle Cloud Platform learning journey
- MySQL HeatWave implementation focus

Built with vanilla HTML, CSS, and JavaScript.
Feel free to reach out if you'd like to discuss the implementation!

Email: harsha.vardhan@example.com
LinkedIn: linkedin.com/in/harsha-vardhan

🔥 Easter Egg: Press Ctrl+H to highlight MySQL HeatWave!
`);

// Add some CSS for notifications and animations via JavaScript
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    @keyframes heatwavePulse {
        0%, 100% { 
            transform: scale(1);
            box-shadow: 0 8px 32px rgba(var(--color-primary-rgb, 33, 128, 141), 0.2);
        }
        50% { 
            transform: scale(1.02);
            box-shadow: 0 12px 40px rgba(var(--color-primary-rgb, 33, 128, 141), 0.3);
        }
    }
    
    @keyframes progressFill {
        from { 
            width: 0%; 
        }
        to { 
            width: var(--final-width, 0%); 
        }
    }
    
    .notification {
        cursor: pointer;
        user-select: none;
    }
    
    .notification:hover {
        opacity: 0.9;
    }
    
    .skill-card.featured {
        position: relative;
        overflow: hidden;
    }
    
    .skill-card.featured::after {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(45deg, transparent, rgba(var(--color-primary-rgb, 33, 128, 141), 0.1), transparent);
        animation: shimmer 3s infinite;
        pointer-events: none;
    }
    
    @keyframes shimmer {
        0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
        100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
    }
    
    /* Debug styles for navigation testing */
    .nav-link {
        cursor: pointer !important;
    }
    
    .nav-link:active {
        background-color: rgba(var(--color-primary-rgb, 33, 128, 141), 0.3) !important;
    }
`;
document.head.appendChild(dynamicStyles);