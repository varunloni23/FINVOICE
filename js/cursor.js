// Custom Cursor Implementation
class CustomCursor {
    constructor() {
        this.cursor = null;
        this.trails = [];
        this.maxTrails = 8;
        this.mouseX = 0;
        this.mouseY = 0;
        this.isHovering = false;
        this.isClicking = false;
        
        this.init();
    }
    
    init() {
        this.createCursor();
        this.createTrails();
        this.bindEvents();
        this.animate();
    }
    
    createCursor() {
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        document.body.appendChild(this.cursor);
    }
    
    createTrails() {
        for (let i = 0; i < this.maxTrails; i++) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.opacity = (1 - i / this.maxTrails) * 0.5;
            document.body.appendChild(trail);
            this.trails.push({
                element: trail,
                x: 0,
                y: 0,
                delay: i * 2
            });
        }
    }
    
    bindEvents() {
        // Mouse move
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        // Mouse enter/leave for hover effects
        document.addEventListener('mouseover', (e) => {
            if (this.isInteractiveElement(e.target)) {
                this.setHoverState(true);
            }
        });
        
        document.addEventListener('mouseout', (e) => {
            if (this.isInteractiveElement(e.target)) {
                this.setHoverState(false);
            }
        });
        
        // Mouse down/up for click effects
        document.addEventListener('mousedown', () => {
            this.setClickState(true);
        });
        
        document.addEventListener('mouseup', () => {
            this.setClickState(false);
        });
        
        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            this.cursor.style.opacity = '0';
            this.trails.forEach(trail => {
                trail.element.style.opacity = '0';
            });
        });
        
        document.addEventListener('mouseenter', () => {
            this.cursor.style.opacity = '1';
        });
    }
    
    isInteractiveElement(element) {
        const interactiveSelectors = [
            'a', 'button', '.btn', '.nav-link', 
            '[role="button"]', '.feature-card', 
            '.token-card', '.timeline-item',
            'input', 'textarea', 'select'
        ];
        
        return interactiveSelectors.some(selector => {
            return element.matches(selector) || element.closest(selector);
        });
    }
    
    setHoverState(isHovering) {
        this.isHovering = isHovering;
        if (isHovering) {
            this.cursor.classList.add('hover');
        } else {
            this.cursor.classList.remove('hover');
        }
    }
    
    setClickState(isClicking) {
        this.isClicking = isClicking;
        if (isClicking) {
            this.cursor.classList.add('click');
        } else {
            this.cursor.classList.remove('click');
        }
    }
    
    animate() {
        // Update cursor position
        this.cursor.style.left = this.mouseX - 10 + 'px';
        this.cursor.style.top = this.mouseY - 10 + 'px';
        
        // Update trail positions with delay
        this.trails.forEach((trail, index) => {
            const delay = (index + 1) * 0.1;
            trail.x += (this.mouseX - trail.x) * (0.3 - delay * 0.02);
            trail.y += (this.mouseY - trail.y) * (0.3 - delay * 0.02);
            
            trail.element.style.left = trail.x - 3 + 'px';
            trail.element.style.top = trail.y - 3 + 'px';
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Particle Cursor Effect
class ParticleCursor {
    constructor() {
        this.particles = [];
        this.maxParticles = 15;
        this.mouseX = 0;
        this.mouseY = 0;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.animate();
    }
    
    bindEvents() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            this.createParticle();
        });
        
        document.addEventListener('click', () => {
            // Create burst of particles on click
            for (let i = 0; i < 8; i++) {
                setTimeout(() => this.createParticle(true), i * 50);
            }
        });
    }
    
    createParticle(isBurst = false) {
        if (this.particles.length >= this.maxParticles && !isBurst) return;
        
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = Math.random() > 0.5 ? '#e39b00' : '#6432ff';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9997';
        particle.style.left = this.mouseX + 'px';
        particle.style.top = this.mouseY + 'px';
        particle.style.opacity = '0.8';
        
        document.body.appendChild(particle);
        
        const particleData = {
            element: particle,
            x: this.mouseX,
            y: this.mouseY,
            vx: (Math.random() - 0.5) * (isBurst ? 8 : 2),
            vy: (Math.random() - 0.5) * (isBurst ? 8 : 2),
            life: 1,
            decay: Math.random() * 0.02 + 0.01
        };
        
        this.particles.push(particleData);
    }
    
    animate() {
        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= particle.decay;
            particle.vy += 0.1; // gravity
            
            particle.element.style.left = particle.x + 'px';
            particle.element.style.top = particle.y + 'px';
            particle.element.style.opacity = particle.life;
            
            if (particle.life <= 0) {
                particle.element.remove();
                this.particles.splice(index, 1);
            }
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize cursors when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        new CustomCursor();
        new ParticleCursor();
    } else {
        // Fallback: just hide default cursor and show a simple custom one
        document.body.style.cursor = 'none';
        const simpleCursor = document.createElement('div');
        simpleCursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: #e39b00;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(simpleCursor);
        
        document.addEventListener('mousemove', (e) => {
            simpleCursor.style.left = e.clientX - 10 + 'px';
            simpleCursor.style.top = e.clientY - 10 + 'px';
        });
    }
});

// Add some special effects for specific elements
document.addEventListener('DOMContentLoaded', () => {
    // Magnetic effect for buttons
    const magneticElements = document.querySelectorAll('.btn, .feature-card');
    
    magneticElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease';
        });
        
        element.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    });
});