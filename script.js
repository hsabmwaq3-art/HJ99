// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(30, 60, 114, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const emirate = formData.get('emirate');
    const service = formData.get('service');
    const message = formData.get('message');
    
    // Create WhatsApp message
    const whatsappMessage = `مرحباً، أحتاج خدمة السيارات
الاسم: ${name}
الهاتف: ${phone}
الإمارة: ${emirate}
نوع الخدمة: ${service}
التفاصيل: ${message}`;
    
    const whatsappURL = `https://wa.me/971506878833?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappURL, '_blank');
    
    // Reset form
    this.reset();
    
    // Show success message
    showNotification('تم إرسال طلبكم بنجاح! سيتم التواصل معكم قريباً.');
});

// Notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #25d366, #128c7e);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 9999;
        font-family: 'Cairo', Arial, sans-serif;
        font-weight: 600;
        direction: rtl;
        text-align: right;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
        }
    });
}, observerOptions);

// Add loading class to elements and observe them
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.service-card, .area-card, .feature, .contact-item');
    elementsToAnimate.forEach(el => {
        el.classList.add('loading');
        observer.observe(el);
    });
});

// Emergency call functionality
function callEmergency() {
    window.location.href = 'tel:0506878833';
}

// WhatsApp direct message
function openWhatsApp(message = 'مرحباً، أحتاج خدمة سيارات طارئة') {
    const whatsappURL = `https://wa.me/971506878833?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Add click tracking for analytics (if needed)
function trackClick(element, action) {
    // Add your analytics tracking code here
    console.log(`User clicked: ${element} - Action: ${action}`);
}

// Track important button clicks
document.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="tel:"]')) {
        trackClick('phone', 'call');
    }
    if (e.target.closest('a[href*="wa.me"]')) {
        trackClick('whatsapp', 'message');
    }
});

// Preload critical resources
function preloadResources() {
    const criticalLinks = [
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
        'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700&display=swap'
    ];
    
    criticalLinks.forEach(link => {
        const linkElement = document.createElement('link');
        linkElement.rel = 'preload';
        linkElement.as = 'style';
        linkElement.href = link;
        document.head.appendChild(linkElement);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    preloadResources();
    
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Add focus management for accessibility
    const focusableElements = document.querySelectorAll('a, button, input, select, textarea');
    focusableElements.forEach(el => {
        el.addEventListener('focus', function() {
            this.style.outline = '2px solid #ff6b35';
            this.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});

// Service worker registration (if needed for PWA)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Register service worker when needed
        // navigator.serviceWorker.register('/sw.js');
    });
}

// Add loading indicator for external links
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.addEventListener('click', function() {
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جارٍ الفتح...';
        
        setTimeout(() => {
            this.innerHTML = originalText;
        }, 2000);
    });
});

// Optimize images loading (lazy loading)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Add print stylesheet support
function addPrintStyles() {
    const printStyles = `
        @media print {
            .header, .fixed-buttons, .hero-buttons { display: none !important; }
            body { font-size: 12pt; color: black; }
            .hero { height: auto; background: white; color: black; }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = printStyles;
    document.head.appendChild(style);
}

// Initialize print styles
addPrintStyles();

// Add error handling for external resources
window.addEventListener('error', (e) => {
    console.warn('Resource failed to load:', e.target.src || e.target.href);
    // Implement fallback behavior if needed
});

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page loaded in ${Math.round(loadTime)}ms`);
    
    // Track Core Web Vitals if needed
    if ('web-vital' in window) {
        // Add web vitals tracking
    }
});