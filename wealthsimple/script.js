// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for all anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active navigation highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    highlightNavigation(); // Initial call

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.experiment-card, .feature-card, .timeline-item, .metric, .experiment-section');
    animateElements.forEach(el => observer.observe(el));
});

// Function for experiment card clicks (used in HTML)
function scrollToSection(sectionId) {
    const element = document.querySelector(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add some subtle parallax effect to the hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroRight = document.querySelector('.hero-right');
    
    if (heroRight && scrolled < window.innerHeight) {
        heroRight.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// Add active state to navigation
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .nav-link.active {
            color: var(--text-primary);
            position: relative;
        }

        .nav-link.active::after {
            content: '';
            position: absolute;
            bottom: -4px;
            left: 0;
            right: 0;
            height: 1px;
            background: var(--sage);
        }

        /* Subtle animation classes */
        .experiment-card,
        .feature-card,
        .timeline-item,
        .metric,
        .experiment-section {
            opacity: 0;
            transform: translateY(12px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .experiment-card.animate-in,
        .feature-card.animate-in,
        .timeline-item.animate-in,
        .metric.animate-in,
        .experiment-section.animate-in {
            opacity: 1;
            transform: translateY(0);
        }

        /* Stagger animation delays */
        .experiment-card:nth-child(2) {
            transition-delay: 0.08s;
        }

        .experiment-card:nth-child(3) {
            transition-delay: 0.16s;
        }

        .experiment-card:nth-child(4) {
            transition-delay: 0.24s;
        }

        .feature-card:nth-child(2) {
            transition-delay: 0.12s;
        }

        .feature-card:nth-child(3) {
            transition-delay: 0.24s;
        }

        .feature-card:nth-child(4) {
            transition-delay: 0.36s;
        }

        .metric:nth-child(2) {
            transition-delay: 0.08s;
        }

        .metric:nth-child(3) {
            transition-delay: 0.16s;
        }

        .metric:nth-child(4) {
            transition-delay: 0.24s;
        }
    `;
    document.head.appendChild(style);
});