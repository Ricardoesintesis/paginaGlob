// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initCounters();
    initModal();
    initContactForm();
    initScrollAnimations();
    initSmoothScroll();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(var(--color-surface), 0.98)';
            navbar.style.boxShadow = 'var(--shadow-md)';
        } else {
            navbar.style.background = 'rgba(var(--color-surface), 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Counter animations
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observerOptions = {
        threshold: 0.7
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000; // 2 seconds
    const stepTime = duration / 100;

    const timer = setInterval(function() {
        current += increment;
        
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        // Format number for display
        let displayValue = Math.floor(current);
        
        // Handle decimal numbers (like 2.8)
        if (target < 10 && target % 1 !== 0) {
            displayValue = current.toFixed(1);
        } else if (target >= 1000000) {
            displayValue = (displayValue / 1000000).toFixed(1) + 'M';
        } else if (target >= 1000) {
            displayValue = (displayValue / 1000).toFixed(0) + 'K';
        }
        
        element.textContent = displayValue;
    }, stepTime);
}

// Modal functionality
function initModal() {
    const modal = document.getElementById('detailModal');
    const modalClose = document.querySelector('.modal-close');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    // Close modal events
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    // Service card click events
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = card.querySelector('h3').textContent;
            const description = card.querySelector('p').textContent;
            const benefits = Array.from(card.querySelectorAll('.benefits-list li')).map(li => li.textContent);
            
            showModal(title, description, benefits);
        });
    });

    function showModal(title, description, benefits) {
        modalTitle.textContent = title;
        
        let content = `<p>${description}</p><h4>Beneficios:</h4><ul>`;
        benefits.forEach(benefit => {
            content += `<li>${benefit}</li>`;
        });
        content += '</ul>';
        
        modalBody.innerHTML = content;
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

// Contact form handling
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            nombre: document.getElementById('nombre').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value,
            cargo: document.getElementById('cargo').value,
            mensaje: document.getElementById('mensaje').value
        };

        // Validate form
        if (!validateForm(formData)) {
            return;
        }

        // Simulate form submission
        const submitBtn = form.querySelector('.btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(function() {
            showSuccessMessage();
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

function validateForm(data) {
    const errors = [];
    
    if (!data.nombre.trim()) errors.push('Nombre es requerido');
    if (!data.email.trim()) errors.push('Email es requerido');
    if (!isValidEmail(data.email)) errors.push('Email no es válido');
    if (!data.telefono.trim()) errors.push('Teléfono es requerido');
    if (!data.cargo.trim()) errors.push('Cargo es requerido');
    
    if (errors.length > 0) {
        alert('Por favor corrige los siguientes errores:\n' + errors.join('\n'));
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSuccessMessage() {
    const message = document.createElement('div');
    message.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--color-success);
            color: white;
            padding: 20px 30px;
            border-radius: 10px;
            box-shadow: var(--shadow-lg);
            z-index: 3000;
            text-align: center;
            font-weight: 500;
        ">
            <i class="fas fa-check-circle" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
            ¡Mensaje enviado exitosamente!<br>
            <small style="opacity: 0.9;">Nos pondremos en contacto pronto</small>
        </div>
    `;
    
    document.body.appendChild(message);
    
    setTimeout(function() {
        document.body.removeChild(message);
    }, 3000);
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.analysis-card, .service-card, .benefit-card, .methodology-card, .timeline-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
        observer.observe(element);
    });
}

// Smooth scrolling
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    const ctaButton = document.querySelector('.hero-cta');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // CTA button scroll to contact
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            const contactSection = document.querySelector('#contacto');
            if (contactSection) {
                const offsetTop = contactSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
}

// Additional interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.analysis-card, .service-card, .benefit-card, .methodology-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.transition = 'all 0.3s ease-out';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            const yPos = -(scrolled * parallaxSpeed);
            hero.style.transform = `translateY(${yPos}px)`;
        });
    }

    // Dynamic progress indicators for timeline
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        timelineItems.forEach((item, index) => {
            const itemTop = item.offsetTop;
            const itemHeight = item.offsetHeight;
            
            if (scrollTop + windowHeight > itemTop + itemHeight / 2) {
                item.classList.add('active');
                
                // Add stagger animation delay
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    });

    // Initialize timeline item styles
    timelineItems.forEach((item, index) => {
        if (index % 2 === 0) {
            item.style.transform = 'translateX(-50px)';
        } else {
            item.style.transform = 'translateX(50px)';
        }
        item.style.opacity = '0';
        item.style.transition = 'all 0.6s ease-out';
    });

    // Button ripple effect
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .timeline-item.active .timeline-marker {
            animation: pulse 1s ease-out;
        }
        
        @keyframes pulse {
            0% { transform: translateX(-50%) scale(1); }
            50% { transform: translateX(-50%) scale(1.2); }
            100% { transform: translateX(-50%) scale(1); }
        }
    `;
    document.head.appendChild(style);
});

// Loading screen (if needed)
window.addEventListener('load', function() {
    // Remove any loading indicators
    const loading = document.querySelector('.loading');
    if (loading) {
        loading.style.opacity = '0';
        setTimeout(() => loading.remove(), 500);
    }
    
    // Initialize AOS (Animate On Scroll) alternative
    const elementsToAnimate = document.querySelectorAll('[data-aos]');
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
    });
});

// Utility functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Performance optimization
const debouncedResize = debounce(() => {
    // Handle resize events
    console.log('Window resized');
}, 250);

const throttledScroll = throttle(() => {
    // Handle scroll events efficiently
}, 16); // ~60fps

window.addEventListener('resize', debouncedResize);
window.addEventListener('scroll', throttledScroll);

// Tech presentation enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Animate hero particles
    createParticles();
    
    // Enhanced tech card interactions
    enhanceTechCards();
    
    // Platform layer animations
    enhancePlatformLayers();
});

function createParticles() {
    const particlesContainer = document.querySelector('.hero-particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(33, 128, 141, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    // Add particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

function enhanceTechCards() {
    const techCards = document.querySelectorAll('.tech-card');
    
    techCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.tech-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                icon.style.transition = 'all 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.tech-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
        
        // Add click to show more info
        card.addEventListener('click', function() {
            const techName = this.querySelector('h4')?.textContent;
            const techDesc = this.querySelector('p')?.textContent;
            
            if (techName) {
                showTechModal(techName, techDesc);
            }
        });
    });
}

function showTechModal(name, description) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal) return;
    
    modalTitle.textContent = name;
    modalBody.innerHTML = `
        <p>${description}</p>
        <div style="margin-top: 20px;">
            <h4 style="margin-bottom: 12px;">Casos de Uso:</h4>
            <ul style="padding-left: 20px;">
                <li>Procesamiento de datos masivos en tiempo real</li>
                <li>Análisis predictivo y machine learning</li>
                <li>Automatización de procesos empresariales</li>
                <li>Integración con sistemas legacy</li>
            </ul>
        </div>
    `;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function enhancePlatformLayers() {
    const layers = document.querySelectorAll('.arch-layer');
    
    layers.forEach((layer, index) => {
        layer.style.opacity = '0';
        layer.style.transform = 'translateY(20px)';
        layer.style.transition = 'all 0.6s ease';
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 150);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(layer);
    });
}

// Enhanced service features scroll animation
document.addEventListener('DOMContentLoaded', function() {
    const serviceFeatures = document.querySelectorAll('.service-feature');
    
    serviceFeatures.forEach((feature, index) => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const visual = entry.target.querySelector('.service-visual');
                    const content = entry.target.querySelector('.service-content');
                    
                    if (visual && content) {
                        visual.style.opacity = '0';
                        visual.style.transform = 'translateX(-50px)';
                        content.style.opacity = '0';
                        content.style.transform = 'translateX(50px)';
                        
                        setTimeout(() => {
                            visual.style.transition = 'all 0.8s ease';
                            content.style.transition = 'all 0.8s ease';
                            visual.style.opacity = '1';
                            visual.style.transform = 'translateX(0)';
                            content.style.opacity = '1';
                            content.style.transform = 'translateX(0)';
                        }, 100);
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(feature);
    });
});