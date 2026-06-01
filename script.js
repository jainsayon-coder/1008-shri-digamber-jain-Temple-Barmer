// Spiritual Quotes in Hindi
const quotes = [
    '"जीव और अजीव का ज्ञान ही मोक्ष का मार्ग है।" — महावीर स्वामी',
    '"अहिंसा ही परम धर्म है।" — जैन दर्शन',
    '"सर्वे जीवाः सुखी होवु।" — जैन प्रार्थना',
    '"त्याग और तपस्या से ही आत्मा का उद्धार होता है।" — महावीर वाणी',
    '"प्रत्येक जीव में ईश्वर का अंश है।" — जैन दर्शन',
    '"करुणा और दया ही मानव का सर्वोच्च गुण है।" — अनुशासन',
    '"आत्मा ही अपना मुक्तिदाता है।" — महावीर स्वामी',
    '"जय जिनेन्द्र।" — जैन मंत्र'
];

let currentQuoteIndex = 0;

// Initialize Page
document.addEventListener('DOMContentLoaded', function () {
    // Scroll animations
    observeElements();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Start quote rotation
    rotateQuotes();
    
    // Add scroll event for navbar
    window.addEventListener('scroll', updateNavbar);
    
    // Gallery lightbox
    initializeLightbox();
    
    // Smooth scroll for nav links
    smoothScrollLinks();
});

// Observe Elements for Scroll Animation
function observeElements() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    const elements = document.querySelectorAll('.fade-in-on-scroll');
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Mobile Menu Toggle
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when link is clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Update Navbar on Scroll
function updateNavbar() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
}

// Rotate Quotes
function rotateQuotes() {
    const quoteText = document.getElementById('quoteText');
    if (quoteText) {
        setInterval(function() {
            currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
            quoteText.style.opacity = '0';
            setTimeout(function() {
                quoteText.textContent = quotes[currentQuoteIndex];
                quoteText.style.transition = 'opacity 0.8s ease-in-out';
                quoteText.style.opacity = '1';
            }, 400);
        }, 6000);
    }
}

// Initialize Lightbox
function initializeLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    let currentImageIndex = 0;

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentImageIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        const imageSrc = galleryItems[currentImageIndex].dataset.image;
        lightboxImage.src = imageSrc;
        lightbox.classList.add('active');
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
    }

    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
        openLightbox();
    }

    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
        openLightbox();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', nextImage);
    lightboxPrev.addEventListener('click', prevImage);

    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
            if (e.key === 'Escape') closeLightbox();
        }
    });
}

// Smooth Scroll for Navigation Links
function smoothScrollLinks() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Call Button Functionality (already works with tel: protocol)
// But we can add logging if needed
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function(e) {
        console.log('Call initiated to: ' + this.href);
    });
});

// Add animation to scroll indicator
function animateScrollIndicator() {
    const indicator = document.querySelector('.scroll-indicator');
    if (indicator) {
        setInterval(function() {
            indicator.style.animation = 'none';
            setTimeout(function() {
                indicator.style.animation = 'bounce 2s infinite';
            }, 10);
        }, 8000);
    }
}

// Parallax effect on hero section
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = '0 ' + (scrollPosition * 0.5) + 'px';
    }
});

// Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    images.forEach(img => imageObserver.observe(img));
}

// Add active state to navigation links based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// Intersection Observer for Animation Timing
function observeElementsWithTiming() {
    const elements = document.querySelectorAll('[data-delay]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay;
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, delay * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(element => observer.observe(element));
}

// Enhance form inputs with floating labels
function enhanceInputs() {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = 'var(--primary-color)';
        });
        input.addEventListener('blur', function() {
            this.style.borderColor = '#ddd';
        });
    });
}

// Add ripple effect to buttons
function addRippleEffect() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    lazyLoadImages();
    updateActiveNavLink();
    observeElementsWithTiming();
    enhanceInputs();
    addRippleEffect();
    animateScrollIndicator();
});

// Performance optimization: Debounce scroll events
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

// Add CSS for active nav link
const navStyle = document.createElement('style');
navStyle.textContent = `
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(navStyle);

// Log page load time for debugging
window.addEventListener('load', function() {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Page load time: ' + pageLoadTime + ' ms');
});

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker code for offline support can be added here
        // navigator.serviceWorker.register('sw.js');
        console.log('PWA ready: Service Worker support detected');
    });
}

// Add to home screen prompt handling
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    // You can show an install button here if desired
});

// Add touch event handling for mobile
let touchStartX = 0;
let touchEndX = 0;

function handleSwipe() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
        if (touchEndX < touchStartX - 50) {
            document.querySelector('.lightbox-next').click();
        }
        if (touchEndX > touchStartX + 50) {
            document.querySelector('.lightbox-prev').click();
        }
    }
}

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

// Accessibility improvements
document.querySelectorAll('a, button').forEach(element => {
    element.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            this.click();
        }
    });
});

// Add analytics event tracking (optional)
function trackEvent(eventName, eventData) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    console.log('Event tracked:', eventName, eventData);
}

// Track section views
document.querySelectorAll('section').forEach(section => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                trackEvent('section_viewed', { section: sectionId });
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(section);
});

console.log('Jain Temple Website - Initialized Successfully');
console.log('जय जिनेन्द्र 🙏');
