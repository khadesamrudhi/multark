// ===== CUSTOM CURSOR =====
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

function animateFollower() {
    const distX = mouseX - followerX;
    const distY = mouseY - followerY;
    
    followerX += distX / 10;
    followerY += distY / 10;
    
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateFollower);
}

animateFollower();

// Cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .card, .product-item, .ai-card, .vertical-card, .talent-card');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursorFollower.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Hide navbar on scroll down, show on scroll up
    if (currentScroll > lastScroll && currentScroll > 500) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (hamburger.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close menu when clicking a link
const navLinksItems = document.querySelectorAll('.nav-link');
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ===== SMOOTH SCROLL =====
navLinksItems.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== PARTICLES ANIMATION =====
const particlesContainer = document.getElementById('particles');

function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 3 + 1 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = 'rgba(90, 107, 197, 0.4)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.pointerEvents = 'none';
    
    const duration = Math.random() * 10 + 5;
    particle.style.animation = `float ${duration}s ease-in-out infinite`;
    
    particlesContainer.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        particle.remove();
    }, duration * 1000);
}

// Create initial particles
for (let i = 0; i < 50; i++) {
    setTimeout(() => {
        createParticle();
    }, i * 100);
}

// Continuously create particles
setInterval(() => {
    if (particlesContainer.children.length < 50) {
        createParticle();
    }
}, 500);

// Add CSS animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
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

// ===== COUNTER ANIMATION =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Intersection Observer for counter
const counterElement = document.querySelector('.counter');
if (counterElement) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });
    
    counterObserver.observe(counterElement);
}

// ===== TYPING EFFECT =====
const typingElement = document.querySelector('.typing-effect');
if (typingElement) {
    const originalText = typingElement.innerHTML;
    typingElement.innerHTML = '';
    let charIndex = 0;
    
    function type() {
        if (charIndex < originalText.length) {
            if (originalText.charAt(charIndex) === '<') {
                // Handle HTML tags
                const closeIndex = originalText.indexOf('>', charIndex);
                typingElement.innerHTML += originalText.substring(charIndex, closeIndex + 1);
                charIndex = closeIndex + 1;
            } else {
                typingElement.innerHTML += originalText.charAt(charIndex);
                charIndex++;
            }
            setTimeout(type, 50);
        }
    }
    
    setTimeout(type, 1000);
}

// ===== SCROLL REVEAL ANIMATION =====
function revealOnScroll() {
    const reveals = document.querySelectorAll('[data-aos]');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Initial check

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.bg, .particles');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== LAYER ANIMATION =====
const layers = document.querySelectorAll('.layer');
layers.forEach((layer, index) => {
    layer.addEventListener('mouseenter', () => {
        layer.style.transform = `translateX(15px) scale(1.05)`;
        layer.style.borderLeftWidth = '6px';
    });
    
    layer.addEventListener('mouseleave', () => {
        layer.style.transform = 'translateX(0) scale(1)';
        layer.style.borderLeftWidth = '4px';
    });
    
    // Stagger animation on load
    setTimeout(() => {
        layer.style.opacity = '1';
        layer.style.transform = 'translateX(0)';
    }, index * 200);
    
    layer.style.opacity = '0';
    layer.style.transform = 'translateX(-50px)';
    layer.style.transition = 'all 0.5s ease';
});

// ===== OPEX CIRCLE INTERACTION =====
const opexCircle = document.querySelector('.opex-circle');
if (opexCircle) {
    opexCircle.addEventListener('mouseenter', () => {
        opexCircle.style.animationPlayState = 'paused';
    });
    
    opexCircle.addEventListener('mouseleave', () => {
        opexCircle.style.animationPlayState = 'running';
    });
}

// ===== CARD TILT EFFECT =====
const cards = document.querySelectorAll('.card, .ai-card, .vertical-card, .talent-card, .security-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===== PROGRESS BAR ANIMATION =====
const progressBars = document.querySelectorAll('.progress');
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target.dataset.progress;
            entry.target.style.width = progress + '%';
        }
    });
}, { threshold: 0.5 });

progressBars.forEach(bar => {
    progressObserver.observe(bar);
});

// ===== METER FILL ANIMATION =====
const meters = document.querySelectorAll('.meter-fill, .emission-bar');
const meterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fillMeter 2s ease-out forwards';
        }
    });
}, { threshold: 0.5 });

meters.forEach(meter => {
    meterObserver.observe(meter);
});

// ===== CLOUD PROVIDER ANIMATION =====
const cloudProviders = document.querySelectorAll('.cloud-provider');
cloudProviders.forEach((provider, index) => {
    setTimeout(() => {
        provider.style.opacity = '1';
        provider.style.transform = 'scale(1)';
    }, index * 300);
    
    provider.style.opacity = '0';
    provider.style.transform = 'scale(0.8)';
    provider.style.transition = 'all 0.5s ease';
    
    // Add pulsing animation on hover
    provider.addEventListener('mouseenter', () => {
        provider.style.animation = 'pulse 1s ease-in-out infinite';
    });
    
    provider.addEventListener('mouseleave', () => {
        provider.style.animation = 'none';
    });
});

// ===== BUTTON RIPPLE EFFECT =====
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ===== GLITCH EFFECT =====
const glitchElements = document.querySelectorAll('.glitch');
glitchElements.forEach(element => {
    const text = element.getAttribute('data-text');
    
    setInterval(() => {
        if (Math.random() > 0.95) {
            element.style.textShadow = `
                ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 rgba(255, 0, 51, 0.7),
                ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 rgba(0, 255, 136, 0.7)
            `;
            
            setTimeout(() => {
                element.style.textShadow = 'none';
            }, 50);
        }
    }, 100);
});

// ===== TECH TAGS ANIMATION =====
const techTags = document.querySelectorAll('.tag');
techTags.forEach((tag, index) => {
    tag.style.opacity = '0';
    tag.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        tag.style.opacity = '1';
        tag.style.transform = 'translateY(0)';
    }, index * 100);
    
    tag.style.transition = 'all 0.3s ease';
    
    tag.addEventListener('mouseenter', () => {
        tag.style.transform = 'translateY(-5px) scale(1.1)';
        tag.style.boxShadow = '0 5px 15px rgba(90, 107, 197, 0.4)';
    });
    
    tag.addEventListener('mouseleave', () => {
        tag.style.transform = 'translateY(0) scale(1)';
        tag.style.boxShadow = 'none';
    });
});

// ===== BLOCKCHAIN BLOCKS ANIMATION =====
const blocks = document.querySelectorAll('.block');
blocks.forEach((block, index) => {
    setTimeout(() => {
        block.style.opacity = '1';
        block.style.transform = 'translateX(0)';
    }, index * 200);
    
    block.style.opacity = '0';
    block.style.transform = 'translateX(-50px)';
    block.style.transition = 'all 0.5s ease';
    
    block.addEventListener('mouseenter', () => {
        block.style.transform = 'translateY(-10px) scale(1.05)';
        block.style.boxShadow = '0 10px 30px rgba(90, 107, 197, 0.4)';
    });
    
    block.addEventListener('mouseleave', () => {
        block.style.transform = 'translateX(0) scale(1)';
        block.style.boxShadow = 'none';
    });
});

// ===== CHANNEL GRID ANIMATION =====
const channels = document.querySelectorAll('.channel');
channels.forEach((channel, index) => {
    setTimeout(() => {
        channel.style.opacity = '1';
        channel.style.transform = 'scale(1)';
    }, index * 150);
    
    channel.style.opacity = '0';
    channel.style.transform = 'scale(0.8)';
    channel.style.transition = 'all 0.4s ease';
    
    channel.addEventListener('mouseenter', () => {
        channel.style.transform = 'scale(1.1) rotate(2deg)';
        channel.style.background = 'rgba(90, 107, 197, 0.2)';
    });
    
    channel.addEventListener('mouseleave', () => {
        channel.style.transform = 'scale(1) rotate(0deg)';
        channel.style.background = 'rgba(90, 107, 197, 0.08)';
    });
});

// ===== STAT COUNTER ANIMATION =====
const stats = document.querySelectorAll('.stat-number, .stat-num, .metric-value');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const text = entry.target.textContent;
            const hasNumber = /\d+/.test(text);
            
            if (hasNumber) {
                const number = parseInt(text.match(/\d+/)[0]);
                const suffix = text.replace(/\d+/, '');
                
                let start = 0;
                const duration = 2000;
                const increment = number / (duration / 16);
                
                const timer = setInterval(() => {
                    start += increment;
                    if (start >= number) {
                        entry.target.textContent = number + suffix;
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(start) + suffix;
                    }
                }, 16);
            }
            
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

stats.forEach(stat => {
    statsObserver.observe(stat);
});

// ===== TWIN CONNECTOR ANIMATION =====
const twinConnector = document.querySelector('.twin-connector');
if (twinConnector) {
    setInterval(() => {
        twinConnector.style.transform = 'scale(1.2)';
        twinConnector.style.color = '#00c896';
        
        setTimeout(() => {
            twinConnector.style.transform = 'scale(1)';
            twinConnector.style.color = '#7c8ee0';
        }, 200);
    }, 2000);
    
    twinConnector.style.transition = 'all 0.2s ease';
}

// ===== NET ZERO RING ANIMATION =====
const netZeroRing = document.querySelector('.net-zero-ring');
if (netZeroRing) {
    const ringObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'rotate 10s linear infinite, pulse 2s ease-in-out infinite';
            }
        });
    }, { threshold: 0.5 });
    
    ringObserver.observe(netZeroRing);
}

// ===== FOOTER ANIMATION =====
const footerCols = document.querySelectorAll('.footer-col');
const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.5 });

footerCols.forEach(col => {
    col.style.opacity = '0';
    col.style.transform = 'translateY(30px)';
    col.style.transition = 'all 0.5s ease';
    footerObserver.observe(col);
});

// ===== STATUS DOT PULSE =====
const statusDot = document.querySelector('.status-dot');
if (statusDot) {
    setInterval(() => {
        statusDot.style.boxShadow = '0 0 20px rgba(0, 200, 150, 0.8)';
        
        setTimeout(() => {
            statusDot.style.boxShadow = 'none';
        }, 500);
    }, 2000);
    
    statusDot.style.transition = 'box-shadow 0.3s ease';
}

// ===== PERFORMANCE OPTIMIZATION =====
// Lazy load images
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

// ===== SCROLL PROGRESS INDICATOR =====
const scrollProgress = document.createElement('div');
scrollProgress.style.position = 'fixed';
scrollProgress.style.top = '0';
scrollProgress.style.left = '0';
scrollProgress.style.width = '0%';
scrollProgress.style.height = '3px';
scrollProgress.style.background = 'linear-gradient(90deg, #2d3b8f, #5a6bc5, #7c8ee0)';
scrollProgress.style.zIndex = '10001';
scrollProgress.style.transition = 'width 0.1s ease';
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// ===== PRELOADER =====
window.addEventListener('load', () => {
    document.body.style.overflow = 'auto';
    
    // Add entrance animations
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 100);
        
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 0.8s ease';
    });
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    // Arrow keys for section navigation
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const sections = Array.from(document.querySelectorAll('section'));
        const currentSection = sections.find(section => {
            const rect = section.getBoundingClientRect();
            return rect.top >= -100 && rect.top <= 100;
        });
        
        if (currentSection) {
            const currentIndex = sections.indexOf(currentSection);
            const nextIndex = e.key === 'ArrowDown' ? 
                Math.min(currentIndex + 1, sections.length - 1) : 
                Math.max(currentIndex - 1, 0);
            
            const nextSection = sections[nextIndex];
            const offsetTop = nextSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }
});

// ===== EASTER EGG =====
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        // Activate special mode
        document.body.style.filter = 'hue-rotate(180deg)';
        
        // Create notification
        const notification = document.createElement('div');
        notification.textContent = '🎮 SYSTEM OVERRIDE ACTIVATED 🎮';
        notification.style.position = 'fixed';
        notification.style.top = '50%';
        notification.style.left = '50%';
        notification.style.transform = 'translate(-50%, -50%)';
        notification.style.padding = '30px 60px';
        notification.style.background = 'rgba(45, 59, 143, 0.95)';
        notification.style.color = '#fff';
        notification.style.fontSize = '24px';
        notification.style.fontWeight = '700';
        notification.style.borderRadius = '20px';
        notification.style.zIndex = '10002';
        notification.style.animation = 'zoomIn 0.5s ease';
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
            document.body.style.filter = 'none';
        }, 3000);
        
        konamiCode = [];
    }
});

console.log('%c🔷 MULTARK GLOBAL SYSTEMS 🔷', 'color: #7c8ee0; font-size: 20px; font-weight: bold;');
console.log('%cSYSTEM STATUS: OPERATIONAL', 'color: #00c896; font-size: 14px;');
console.log('%cENCRYPTION: QUANTUM-RESISTANT', 'color: #7c8ee0; font-size: 14px;');
console.log('%c© 2026 MULTARK. ALL RIGHTS RESERVED.', 'color: #6a6a8a; font-size: 12px;');