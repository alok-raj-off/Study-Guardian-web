// Study Guardian Website - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(13, 13, 15, 0.95)';
            navbar.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.4)';
        } else {
            navbar.style.background = 'rgba(13, 13, 15, 0.8)';
            navbar.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // Download button interaction
    // Download button interaction
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            // We prevent the default ONLY to show the animation first
            e.preventDefault();

            const fileUrl = downloadBtn.getAttribute('href');
            const originalContent = downloadBtn.innerHTML;

            // Show loading state
            downloadBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin">
                    <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="30" stroke="white" fill="none"/>
                </svg>
                Preparing Download...
            `;
            downloadBtn.style.pointerEvents = 'none';

            // After 1.5 seconds, trigger the actual download
            setTimeout(() => {
                downloadBtn.innerHTML = originalContent;
                downloadBtn.style.pointerEvents = 'auto';
                
                // This line actually triggers the download!
                window.location.href = fileUrl; 
            }, 1500);
        });
    }

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.feature-card, .step, .pricing-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add visible class styles
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .feature-card.visible,
        .step.visible,
        .pricing-card.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(animationStyle);

    // Update copyright year
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const year = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2025', year);
    }

    // Add stagger animations to grid items
    const gridItems = document.querySelectorAll('.features-grid .feature-card');
    gridItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });

    const stepItems = document.querySelectorAll('.step');
    stepItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.15}s`;
    });

    // Parallax effect for hero background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const orbs = document.querySelectorAll('.gradient-orb');
        orbs.forEach(orb => {
            const rate = scrolled * 0.3;
            orb.style.transform = `translateY(${rate}px)`;
        });
    });

    // Console Easter egg
    console.log('%c👋 Hi there!', 'font-size: 2rem; color: #7f5af0;');
    console.log('%cLooking for the source? This site was built with 💜', 'color: #7f5af0;');
    console.log('%cStudy Guardian v1.0.0', 'color: #2cb67d; font-weight: bold;');
});
