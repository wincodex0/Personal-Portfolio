// WinCodex Portfolio Website - JavaScript

// ===================================
// Smooth Scroll Navigation
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Smooth scroll to target section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update URL hash without jumping
                history.pushState(null, null, targetId);
                
                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const navToggle = document.querySelector('.nav-toggle');
                    navToggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });
});


// ===================================
// Mobile Menu Toggle
// ===================================

(function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            // Toggle active class
            navMenu.classList.toggle('active');
            
            // Update ARIA attribute
            const isExpanded = navMenu.classList.contains('active');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.focus();
            }
        });
    }
})();


// ===================================
// Contact Form Validation
// ===================================

(function() {
    const contactForm = document.getElementById('contact-form');
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');
    const submitButton = contactForm.querySelector('.submit-button');
    const formFeedback = document.querySelector('.form-feedback');
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Validation functions
    function validateName(value) {
        if (!value || value.trim().length === 0) {
            return 'Name is required';
        }
        if (value.trim().length < 2) {
            return 'Name must be at least 2 characters';
        }
        if (value.trim().length > 50) {
            return 'Name must be less than 50 characters';
        }
        return '';
    }
    
    function validateEmail(value) {
        if (!value || value.trim().length === 0) {
            return 'Email is required';
        }
        if (!emailRegex.test(value.trim())) {
            return 'Please enter a valid email address';
        }
        return '';
    }
    
    function validateMessage(value) {
        if (!value || value.trim().length === 0) {
            return 'Message is required';
        }
        if (value.trim().length < 10) {
            return 'Message must be at least 10 characters';
        }
        if (value.trim().length > 500) {
            return 'Message must be less than 500 characters';
        }
        return '';
    }
    
    // Display error message
    function showError(field, message) {
        const errorElement = field.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = message;
            field.classList.add('error');
        }
    }
    
    // Clear error message
    function clearError(field) {
        const errorElement = field.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = '';
            field.classList.remove('error');
        }
    }
    
    // Validate field on blur
    nameField.addEventListener('blur', function() {
        const error = validateName(this.value);
        if (error) {
            showError(this, error);
        } else {
            clearError(this);
        }
    });
    
    emailField.addEventListener('blur', function() {
        const error = validateEmail(this.value);
        if (error) {
            showError(this, error);
        } else {
            clearError(this);
        }
    });
    
    messageField.addEventListener('blur', function() {
        const error = validateMessage(this.value);
        if (error) {
            showError(this, error);
        } else {
            clearError(this);
        }
    });
    
    // Clear errors on input
    [nameField, emailField, messageField].forEach(field => {
        field.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                clearError(this);
            }
        });
    });
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const nameError = validateName(nameField.value);
        const emailError = validateEmail(emailField.value);
        const messageError = validateMessage(messageField.value);
        
        // Show errors if any
        if (nameError) showError(nameField, nameError);
        if (emailError) showError(emailField, emailError);
        if (messageError) showError(messageField, messageError);
        
        // If no errors, submit to Formspree
        if (!nameError && !emailError && !messageError) {
            submitButton.disabled = true;
            submitButton.classList.add('loading');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';

            const formData = new FormData(contactForm);

            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            })
            .then(function(response) {
                submitButton.classList.remove('loading');
                submitButton.disabled = false;
                submitButton.textContent = originalText;

                if (response.ok) {
                    formFeedback.textContent = 'Message sent successfully! Thank you for reaching out.';
                    formFeedback.className = 'form-feedback success';
                    contactForm.reset();
                } else {
                    formFeedback.textContent = 'Oops! Something went wrong. Please try again.';
                    formFeedback.className = 'form-feedback error';
                }

                setTimeout(function() {
                    formFeedback.textContent = '';
                    formFeedback.className = 'form-feedback';
                }, 5000);
            })
            .catch(function() {
                submitButton.classList.remove('loading');
                submitButton.disabled = false;
                submitButton.textContent = originalText;
                formFeedback.textContent = 'Network error. Please check your connection and try again.';
                formFeedback.className = 'form-feedback error';
            });
        }
    });
})();


// ===================================
// Intersection Observer for Scroll Animations
// ===================================

(function() {
    // Check if Intersection Observer is supported
    if ('IntersectionObserver' in window) {
        // Create observer for animated elements
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    
                    // Add staggered animation for children if they exist
                    const children = entry.target.querySelectorAll('.skill-card, .project-card');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('animate');
                        }, index * 100);
                    });
                }
            });
        }, observerOptions);
        
        // Observe About section elements
        const aboutTitle = document.querySelector('.about-section .section-title');
        const bioText = document.querySelector('.bio-text');
        const skillCards = document.querySelectorAll('.skill-card');
        
        if (aboutTitle) observer.observe(aboutTitle);
        if (bioText) observer.observe(bioText);
        skillCards.forEach(card => observer.observe(card));
        
        // Observe Projects section elements
        const projectsTitle = document.querySelector('.projects-section .section-title');
        const projectCards = document.querySelectorAll('.project-card');
        
        if (projectsTitle) observer.observe(projectsTitle);
        projectCards.forEach(card => observer.observe(card));
        
        // Observe Contact section
        const contactTitle = document.querySelector('.contact-section .section-title');
        const contactForm = document.querySelector('.contact-form');
        
        if (contactTitle) observer.observe(contactTitle);
        if (contactForm) observer.observe(contactForm);
        
    } else {
        // Fallback: Add animate class to all elements immediately
        const animatedElements = document.querySelectorAll('.section-title, .bio-text, .skill-card, .project-card, .contact-form');
        animatedElements.forEach(el => el.classList.add('animate'));
    }
})();


// ===================================
// Particle Background Animation
// ===================================

(function() {
    const particleContainer = document.querySelector('.particle-background');
    
    if (!particleContainer) return;
    
    // Check if canvas is supported
    const canvas = document.createElement('canvas');
    if (!canvas.getContext) {
        // Fallback: Use CSS gradient background
        particleContainer.style.background = 'radial-gradient(circle at 50% 50%, rgba(152, 66, 222, 0.1) 0%, rgba(10, 10, 10, 0) 50%)';
        return;
    }
    
    const ctx = canvas.getContext('2d');
    particleContainer.appendChild(canvas);
    
    // Set canvas size
    function resizeCanvas() {
        // Use window dimensions to handle zoom properly
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.width = '100%';
        canvas.style.height = '100%';
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Also resize on zoom
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resizeCanvas, 250);
    });
    
    // Particle settings
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 45 : 90;
    const particles = [];
    
    // Particle class
    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -10;
            this.size = Math.random() * 1 + 2;
            this.speedY = Math.random() * 0.5 + 0.2;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Reset particle if it goes off screen
            if (this.y > canvas.height) {
                this.reset();
            }
            
            if (this.x < 0 || this.x > canvas.width) {
                this.x = Math.random() * canvas.width;
            }
        }
        
        draw() {
            ctx.fillStyle = `rgba(157, 78, 221, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Add glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = 'rgba(199, 125, 255, 0.5)';
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    let animationId;
    let isVisible = true;
    
    function animate() {
        if (!isVisible) return;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Intersection Observer to pause animation when not visible
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    animate();
                } else {
                    cancelAnimationFrame(animationId);
                }
            });
        });
        
        observer.observe(particleContainer);
    } else {
        animate();
    }
})();


// ===================================
// Back to Top Button
// ===================================

(function() {
    const backToTopButton = document.querySelector('.back-to-top');
    
    if (!backToTopButton) return;
    
    // Show/hide button based on scroll position
    function toggleBackToTop() {
        if (window.pageYOffset > window.innerHeight) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    }
    
    // Check on scroll
    window.addEventListener('scroll', toggleBackToTop);
    
    // Initial check
    toggleBackToTop();
    
    // Scroll to top on click
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
})();


// ===================================
// Accessibility Enhancements
// ===================================

(function() {
    // Ensure all images have alt text
    document.addEventListener('DOMContentLoaded', function() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (!img.hasAttribute('alt')) {
                console.warn('Image missing alt text:', img.src);
                img.setAttribute('alt', 'Decorative image');
            }
        });
    });
    
    // Keyboard navigation for interactive elements
    document.addEventListener('keydown', function(e) {
        // Allow Enter key to activate buttons and links
        if (e.key === 'Enter') {
            const activeElement = document.activeElement;
            if (activeElement.tagName === 'BUTTON' || activeElement.tagName === 'A') {
                activeElement.click();
            }
        }
    });
    
    // Announce page changes to screen readers
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
    
    // Announce section changes when navigating
    const sections = document.querySelectorAll('.section');
    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    const sectionName = sectionId.charAt(0).toUpperCase() + sectionId.slice(1);
                    announceToScreenReader(`${sectionName} section`);
                }
            });
        }, { threshold: 0.5 });
        
        sections.forEach(section => sectionObserver.observe(section));
    }
})();


// ===================================
// Text Appearing Animation (Typewriter Effect)
// ===================================

(function() {
    // Wait for page to load
    window.addEventListener('load', function() {
        // Typewriter effect for the name
        const nameElement = document.querySelector('.name-text');
        if (nameElement) {
            const nameText = nameElement.textContent;
            nameElement.textContent = '';
            nameElement.style.opacity = '1';
            
            let charIndex = 0;
            function typeWriter() {
                if (charIndex < nameText.length) {
                    nameElement.textContent += nameText.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeWriter, 150); // 150ms per character
                } else {
                    // Remove cursor after typing completes
                    setTimeout(function() {
                        nameElement.classList.add('typing-complete');
                    }, 500);
                }
            }
            
            // Start typing after greeting appears (1.5s delay)
            setTimeout(typeWriter, 1500);
        }
        
        // Fade in effect for tagline
        const taglineElement = document.querySelector('.tagline');
        if (taglineElement) {
            setTimeout(function() {
                taglineElement.style.opacity = '1';
                taglineElement.style.transform = 'translateY(0)';
            }, 3000); // After name finishes typing
        }
    });
})();




// ===================================
// Binary Matrix Decode Effect
// ===================================
const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*";
(function() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const quoteElement = document.querySelector('.quote-text');
    const authorElement = document.querySelector('.quote-author');
    
    if (!quoteElement) return;

    const originalQuote = quoteElement.dataset.quote || quoteElement.innerText;
    
    // Set initial state to binary
    let initialBinary = "";
    for(let i=0; i<originalQuote.length; i++) {
        if(originalQuote[i] === " ") {
            initialBinary += " ";
        } else {
            initialBinary += Math.random() > 0.5 ? "1" : "0";
        }
    }
    quoteElement.innerText = initialBinary;

    let hasAnimated = false;

    function runDecodeAnimation() {
        if(hasAnimated) return;
        hasAnimated = true;
        
        let iteration = 0;
        let interval = setInterval(() => {
            quoteElement.innerText = originalQuote
                .split("")
                .map((letter, index) => {
                    if(index < iteration) {
                        return originalQuote[index];
                    }
                    if(originalQuote[index] === " ") return " ";
                    // Glitchy binary numbers
                    return Math.random() > 0.5 ? "1" : "0";
                })
                .join("");
                
            if(iteration >= originalQuote.length) {
                clearInterval(interval);
                if(authorElement) {
                    authorElement.classList.add('visible');
                }
            }
            
            iteration += 1/2; // Controls speed of decode
        }, 30);
    }
    
    // Use intersection observer to trigger when scrolled into view
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runDecodeAnimation();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        const quoteSection = document.querySelector('.quote-section');
        if (quoteSection) {
            observer.observe(quoteSection);
        }
    } else {
        // Fallback
        setTimeout(runDecodeAnimation, 1000);
    }
})();

// ===================================
// Smooth Scrolling (Lenis)
// ===================================

(function() {
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
    }
})();

// ===================================
// Water Flow Effect on Profile
// ===================================

(function() {
    const container = document.getElementById('profile-container');
    if (!container) return;

    let ripple = 0;
    let targetRipple = 0;
    let animFrame;
    let isHovered = false;

    // Smooth ripple animation
    function animateRipple() {
        // Lerp ripple toward target
        ripple += (targetRipple - ripple) * 0.08;
        container.style.setProperty('--ripple', `${ripple}px`);

        // Add subtle wave oscillation when hovered
        if (isHovered) {
            const wave = Math.sin(Date.now() / 300) * 12;
            container.style.setProperty('--ripple', `${ripple + wave}px`);
        }

        animFrame = requestAnimationFrame(animateRipple);
    }
    animateRipple();

    container.addEventListener('mouseenter', () => {
        isHovered = true;
        targetRipple = 160;
    });

    container.addEventListener('mouseleave', () => {
        isHovered = false;
        targetRipple = 0;
        container.style.setProperty('--x', '50%');
        container.style.setProperty('--y', '50%');
    });

    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        container.style.setProperty('--x', `${x}px`);
        container.style.setProperty('--y', `${y}px`);

        // Ripple grows toward center, shrinks at edges
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
        const maxDist = Math.sqrt(cx ** 2 + cy ** 2);
        targetRipple = 120 + (1 - dist / maxDist) * 80;
    });
})();


// ===================================
// Scroll Reveal (data-reveal)
// ===================================

(function () {
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('revealed'));
        return;
    }

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.dataset.delay || 0, 10);
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Stagger delays for grid children
    document.querySelectorAll('.skills-grid, .projects-grid').forEach(grid => {
        Array.from(grid.children).forEach((child, i) => {
            child.dataset.delay = i * 90;
        });
    });

    // Stagger delays for stats
    document.querySelectorAll('.stats-bar .stat-item').forEach((item, i) => {
        item.setAttribute('data-reveal', 'zoom');
        item.dataset.delay = i * 120;
    });

    // Stagger delays for footer social links
    document.querySelectorAll('.social-links a').forEach((link, i) => {
        link.setAttribute('data-reveal', 'fade-up');
        link.dataset.delay = i * 100;
    });

    document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
})();


// ===================================
// Project Card 3D Tilt
// ===================================

(function () {
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-8px) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();


// ===================================
// Active Nav Link on Scroll
// ===================================

(function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(s => observer.observe(s));
})();


// ===================================
// Scroll Progress Bar
// ===================================

(function () {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const total = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (scrolled / total * 100) + '%';
    }, { passive: true });
})();


// ===================================
// Parallax — Home Section Background
// ===================================

(function () {
    const homeSection = document.querySelector('.home-section');
    const particleBg = document.querySelector('.particle-background');
    if (!homeSection || !particleBg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const rate = scrollY * 0.25;
        particleBg.style.transform = `translateY(${rate}px)`;
    }, { passive: true });
})();


// ===================================
// Cursor Glow Trail
// ===================================

(function () {
    const glow = document.getElementById('cursor-glow');
    if (!glow || window.matchMedia('(pointer: coarse)').matches) {
        if (glow) glow.style.display = 'none';
        return;
    }
    let mx = -500, my = -500;
    let cx = -500, cy = -500;

    document.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
    });

    function animateGlow() {
        cx += (mx - cx) * 0.1;
        cy += (my - cy) * 0.1;
        glow.style.left = cx + 'px';
        glow.style.top = cy + 'px';
        requestAnimationFrame(animateGlow);
    }
    animateGlow();
})();


// ===================================
// Animated Stat Counters
// ===================================

(function () {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.count, 10);
            const duration = 1200;
            const start = performance.now();

            function tick(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(eased * target) + '+';
                if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            observer.unobserve(el);
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
})();
