// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navCta = document.querySelector('.nav-cta');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        navCta.classList.toggle('active');
    });
}

// Add navbar glass effect on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    observer.observe(card);
});

// Observe timeline items
document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// Add animation classes for observed elements
const style = document.createElement('style');
style.textContent = `
    .feature-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .feature-card.animate {
        opacity: 1;
        transform: translateY(0);
    }
    
    .timeline-item {
        opacity: 0;
        transition: opacity 0.8s ease;
    }
    
    .timeline-item.animate {
        opacity: 1;
    }
    
    /* Mobile menu styles */
    @media (max-width: 768px) {
        .navbar {
            top: 10px;
            width: calc(100% - 20px);
            padding: 1rem 1.5rem;
        }
        
        .nav-menu.active {
            display: flex;
            position: fixed;
            top: 90px;
            left: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            flex-direction: column;
            padding: 2rem;
            gap: 1rem;
            border-radius: 20px;
            border: 1px solid rgba(255, 255, 255, 0.15);
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        }
        
        .nav-cta.active {
            display: block;
            position: fixed;
            top: 400px;
            left: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            padding: 1rem;
            text-align: center;
            border-radius: 20px;
            border: 1px solid rgba(255, 255, 255, 0.15);
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;
document.head.appendChild(style);

// Button hover effects
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Text Animation Functions
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format numbers with appropriate suffixes
        let displayValue = Math.floor(current);
        if (target >= 1000000000) {
            displayValue = (current / 1000000000).toFixed(1) + 'B';
        } else if (target >= 1000000) {
            displayValue = (current / 1000000).toFixed(1) + 'M';
        } else if (target >= 1000) {
            displayValue = (current / 1000).toFixed(0) + 'K';
        }
        
        element.textContent = displayValue + (element.textContent.includes('%') ? '%' : '');
    }, 16);
}

// Typewriter effect
function typeWriter(element, text, speed = 100) {
    element.textContent = '';
    element.style.borderRight = '2px solid var(--primary-color)';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Blinking cursor effect
            setInterval(() => {
                element.style.borderRight = element.style.borderRight === 'none' ? 
                    '2px solid var(--primary-color)' : 'none';
            }, 750);
        }
    }
    type();
}

// Glitch text effect
function glitchText(element, duration = 2000) {
    const originalText = element.textContent;
    const chars = '!<>-_\\/[]{}—=+*^?#________';
    let iterations = 0;
    
    const interval = setInterval(() => {
        element.textContent = originalText
            .split('')
            .map((char, index) => {
                if (index < iterations) {
                    return originalText[index];
                }
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');
        
        if (iterations >= originalText.length) {
            clearInterval(interval);
            element.textContent = originalText;
        }
        
        iterations += 1 / 3;
    }, 30);
}

// Scroll-triggered animations
const textAnimationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            // Section titles get glow effect
            if (element.classList.contains('section-title')) {
                element.classList.add('animate-glow');
            }
            
            // Feature cards get staggered animation
            if (element.classList.contains('feature-card')) {
                const cards = document.querySelectorAll('.feature-card');
                const index = Array.from(cards).indexOf(element);
                setTimeout(() => {
                    element.classList.add('animate-fade-in-up');
                }, index * 200);
            }
            
            // Token values get count-up animation
            if (element.classList.contains('token-value')) {
                const text = element.textContent.replace(/[^0-9.]/g, '');
                const target = parseFloat(text);
                if (!isNaN(target)) {
                    animateCounter(element, target);
                }
            }
            
            // Stats get count-up animation
            if (element.classList.contains('stat')) {
                const h3 = element.querySelector('h3');
                if (h3) {
                    h3.classList.add('animate-count');
                    const text = h3.textContent;
                    let target = 0;
                    
                    if (text.includes('$') && text.includes('B')) {
                        target = parseFloat(text.replace(/[^0-9.]/g, '')) * 1000000000;
                    } else if (text.includes('K')) {
                        target = parseFloat(text.replace(/[^0-9.]/g, '')) * 1000;
                    } else if (text.includes('%')) {
                        target = parseFloat(text.replace(/[^0-9.]/g, ''));
                    }
                    
                    if (target > 0) {
                        setTimeout(() => animateCounter(h3, target), 500);
                    }
                }
            }
            
            // Timeline items get slide animation
            if (element.classList.contains('timeline-item')) {
                const isEven = Array.from(element.parentNode.children).indexOf(element) % 2 === 1;
                element.classList.add(isEven ? 'animate-slide-in-right' : 'animate-slide-in-left');
            }
            
            // About features get staggered animation
            if (element.classList.contains('about-feature')) {
                const features = element.parentNode.querySelectorAll('.about-feature');
                const index = Array.from(features).indexOf(element);
                setTimeout(() => {
                    element.classList.add('animate-fade-in-up');
                }, index * 150);
            }
            
            // About scroll animations
            if (element.classList.contains('animate-on-scroll')) {
                element.classList.add('animate');
                
                // Trigger typewriter effect for closing line
                if (element.classList.contains('closing-line')) {
                    const typewriterElement = element.querySelector('#typewriter');
                    if (typewriterElement && !typewriterElement.classList.contains('typed')) {
                        typewriterElement.classList.add('typed');
                        setTimeout(() => {
                            startTypewriterEffect(typewriterElement);
                        }, 800);
                    }
                }
            }
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
});

// Enhanced typewriter effect for about section
function startTypewriterEffect(element) {
    const originalText = element.textContent;
    element.textContent = '';
    element.style.opacity = '1';
    element.style.borderRight = '2px solid var(--primary-color)';
    let i = 0;
    
    function type() {
        if (i < originalText.length) {
            element.textContent += originalText.charAt(i);
            i++;
            setTimeout(type, 50); // Faster typing speed
        } else {
            // Stop blinking cursor after typing is complete
            setTimeout(() => {
                element.style.borderRight = 'none';
            }, 1000);
        }
    }
    type();
}

// Tokenomics animations and interactions
function initTokenomicsAnimations() {
    // Pie chart hover interactions
    const legendItems = document.querySelectorAll('.legend-item');
    const pieChart = document.querySelector('.pie-chart');
    
    if (legendItems.length && pieChart) {
        legendItems.forEach((item, index) => {
            item.addEventListener('mouseenter', () => {
                // Highlight the corresponding pie slice
                pieChart.style.filter = 'brightness(0.7)';
                const sliceNumber = item.getAttribute('data-slice');
                // Add highlighting effect (this would require more complex SVG implementation)
                item.style.transform = 'translateX(15px) scale(1.05)';
            });
            
            item.addEventListener('mouseleave', () => {
                pieChart.style.filter = 'brightness(1)';
                item.style.transform = 'translateX(0) scale(1)';
            });
        });
    }
    
    // Animate counters in utility cards
    const utilityCards = document.querySelectorAll('.utility-card');
    const incentiveCards = document.querySelectorAll('.incentive-card');
    
    // Add staggered animation to utility cards
    utilityCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('animate-slide-in-up');
    });
    
    // Add hover sound effect simulation (visual feedback)
    [...utilityCards, ...incentiveCards].forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Animate the DAO circle
    const daoCircle = document.querySelector('.dao-circle');
    if (daoCircle) {
        // Add pause on hover
        daoCircle.addEventListener('mouseenter', () => {
            daoCircle.style.animationPlayState = 'paused';
        });
        
        daoCircle.addEventListener('mouseleave', () => {
            daoCircle.style.animationPlayState = 'running';
        });
    }
    
    // Add scroll-triggered animations for pie chart
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const pieChart = entry.target.querySelector('.pie-chart');
                if (pieChart) {
                    pieChart.style.animation = 'pieChartReveal 2s ease-out forwards';
                }
            }
        });
    }, { threshold: 0.5 });
    
    const chartContainer = document.querySelector('.chart-container');
    if (chartContainer) {
        chartObserver.observe(chartContainer);
    }
}

// Add CSS animation for pie chart reveal
const pieChartStyle = document.createElement('style');
pieChartStyle.textContent = `
    @keyframes pieChartReveal {
        0% {
            transform: scale(0) rotate(-180deg);
            opacity: 0;
        }
        50% {
            transform: scale(1.1) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
        }
    }
    
    @keyframes animate-slide-in-up {
        0% {
            opacity: 0;
            transform: translateY(30px);
        }
        100% {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animate-slide-in-up {
        animation: animate-slide-in-up 0.6s ease-out forwards;
    }
`;
document.head.appendChild(pieChartStyle);

// Contact form functionality
function openContactForm() {
    alert('Contact form would open here. For now, please email us at:\n\n' +
          'General Info: info@finvoice.com\n' +
          'Technical Support: support@finvoice.com\n' +
          'Partnerships: partnerships@finvoice.com');
}

// Contact form submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Create mailto link
            const mailtoLink = `mailto:team@finvoice.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message
            alert('Thank you for your message! Your email client should open now. If it doesn\'t, please email us directly at team@finvoice.ai');
            
            // Reset form
            contactForm.reset();
        });
    }
});

// Observe elements for text animations
document.addEventListener('DOMContentLoaded', () => {
    // Observe section titles
    document.querySelectorAll('.section-title').forEach(title => {
        textAnimationObserver.observe(title);
    });
    
    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        textAnimationObserver.observe(card);
    });
    
    // Observe token values
    document.querySelectorAll('.token-value').forEach(value => {
        textAnimationObserver.observe(value);
    });
    
    // Observe stats
    document.querySelectorAll('.stat').forEach(stat => {
        textAnimationObserver.observe(stat);
    });
    
    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        textAnimationObserver.observe(item);
    });
    
    // Observe about features
    document.querySelectorAll('.about-feature').forEach(feature => {
        textAnimationObserver.observe(feature);
    });
    
    // Observe about section scroll animations
    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        textAnimationObserver.observe(element);
    });
    
    // Initialize tokenomics animations
    initTokenomicsAnimations();
    
    // Special effects for hero section
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title .gradient-text');
        if (heroTitle) {
            // Add glitch effect to hero title after initial animation
            setTimeout(() => {
                glitchText(heroTitle, 1000);
            }, 3000);
        }
    }, 1000);
    
    // Typewriter effect for CTA section
    const ctaObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const h2 = entry.target.querySelector('h2');
                if (h2 && !h2.classList.contains('typed')) {
                    h2.classList.add('typed');
                    const originalText = h2.textContent;
                    typeWriter(h2, originalText, 80);
                }
            }
        });
    }, { threshold: 0.5 });
    
    const ctaSection = document.querySelector('.cta-content');
    if (ctaSection) {
        ctaObserver.observe(ctaSection);
    }
});

// Add hover effects for interactive text
document.addEventListener('DOMContentLoaded', () => {
    // Add hover glow to navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.textShadow = '0 0 10px var(--primary-color)';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.textShadow = 'none';
        });
    });
    
    // Add pulse effect to buttons on hover
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.classList.add('animate-pulse');
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.classList.remove('animate-pulse');
        });
    });
});

// Console message
console.log('%c Welcome to CryptoVerse! 🚀', 'color: #e39b00; font-size: 20px; font-weight: bold;');
console.log('%c The future of decentralized finance', 'color: #6432ff; font-size: 14px;');

// Get Started button functionality
document.addEventListener('DOMContentLoaded', () => {
    // Main Get Started button in hero section
    const getStartedBtn = document.getElementById('get-started-btn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            window.open('http://localhost:3000', '_blank');
        });
    }
    
    // CTA Get Started button
    const ctaGetStartedBtn = document.getElementById('cta-get-started-btn');
    if (ctaGetStartedBtn) {
        ctaGetStartedBtn.addEventListener('click', () => {
            window.open('http://localhost:3000', '_blank');
        });
    }
});

// Simple Features Scroll - No lag, just smooth CSS animations
document.addEventListener('DOMContentLoaded', () => {
    // Pause scroll animations on hover for better UX
    const scrollContainers = document.querySelectorAll('.features-scroll-container');
    
    scrollContainers.forEach(container => {
        const scrollElement = container.querySelector('.features-scroll');
        
        container.addEventListener('mouseenter', () => {
            if (scrollElement) {
                scrollElement.style.animationPlayState = 'paused';
            }
        });
        
        container.addEventListener('mouseleave', () => {
            if (scrollElement) {
                scrollElement.style.animationPlayState = 'running';
            }
        });
    });
    
    // Optional: Reduce motion for users who prefer it
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const scrollElements = document.querySelectorAll('.features-scroll');
        scrollElements.forEach(element => {
            element.style.animation = 'none';
        });
    }
});
//varun//