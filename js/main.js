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
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(13, 13, 15, 0.95)';
            navbar.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.4)';
        } else {
            navbar.style.background = 'rgba(13, 13, 15, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Download button interaction
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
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

            setTimeout(() => {
                downloadBtn.innerHTML = originalContent;
                downloadBtn.style.pointerEvents = 'auto';
                window.location.href = fileUrl; 
            }, 1500);
        });
    }

    // --- FIXED Intersection Observer for fade-in animations ---
    const observerOptions = {
        threshold: 0.05, // Trigger slightly earlier for better reliability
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

    // Observe elements for animation - Included missing classes here
    const elementsToAnimate = document.querySelectorAll('.feature-card, .step, .pricing-card, .video-wrapper, .faq-item');
    
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // --- FIXED CSS Styles - Added Video and FAQ classes ---
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .feature-card.visible,
        .step.visible,
        .pricing-card.visible,
        .video-wrapper.visible,
        .faq-item.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }

        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .spin {
            animation: spin 1s linear infinite;
        }
    `;
    document.head.appendChild(animationStyle);

    // Update copyright year
    const footerText = document.querySelector('.footer-bottom p');
    if (footerText) {
        footerText.innerHTML = footerText.innerHTML.replace('2025', new Date().getFullYear());
    }

    // Stagger delays
    document.querySelectorAll('.features-grid .feature-card').forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });

    document.querySelectorAll('.step').forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.15}s`;
    });

    // Parallax orbs
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        document.querySelectorAll('.gradient-orb').forEach(orb => {
            const rate = scrolled * 0.2;
            orb.style.transform = `translateY(${rate}px)`;
        });
    });

    // Video Logic
    const video = document.querySelector('.video-player');
    const videoOverlay = document.querySelector('.video-overlay');
    const playBtn = document.querySelector('.play-btn');

    if (video && videoOverlay && playBtn) {
        playBtn.addEventListener('click', () => {
            video.play();
            videoOverlay.classList.add('hidden');
        });

        video.addEventListener('play', () => videoOverlay.classList.add('hidden'));
        
        video.addEventListener('pause', () => {
            if (video.currentTime < 0.5) videoOverlay.classList.remove('hidden');
        });

        video.addEventListener('ended', () => videoOverlay.classList.remove('hidden'));
    }

    // --- FIXED FAQ Accordion ---
    const allFaqItems = document.querySelectorAll('.faq-item');
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const parent = question.parentElement;
            const isActive = parent.classList.contains('active');

            // Close others
            allFaqItems.forEach(item => item.classList.remove('active'));

            // Toggle current
            if (!isActive) {
                parent.classList.add('active');
            }
        });
    });

    console.log('%c🚀 Study Guardian v1.0.0 Online', 'color: #7f5af0; font-weight: bold;');
});