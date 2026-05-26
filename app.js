/**
 * JavaScript Interactions - Mido Studio Website
 * Author: Antigravity Code Assistant
 * Controls navigation scroll, responsive toggling, portfolio filters, custom Lightbox and form submissions.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Sticky Navigation on Scroll
    // ==========================================
    const header = document.querySelector('.main-header');
    const scrollThreshold = 50;

    const toggleHeaderSticky = () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', toggleHeaderSticky);
    toggleHeaderSticky(); // Run once in case of page refresh


    // ==========================================
    // 2. Mobile Responsive Menu Toggling
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    const closeMenu = () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);

    // Close menu when clicking on nav links (for single page scrolling)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });


    // ==========================================
    // 3. Active Link Highlighter on Scroll
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    const highlightActiveSection = () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
            
            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    correspondingLink.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', highlightActiveSection);


    // ==========================================
    // 4. Portfolio Filter System
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                }
            });
            
            // Re-run animation checks for visible items
            triggerScrollReveal();
        });
    });


    // ==========================================
    // 5. Custom Navigable Lightbox Modal
    // ==========================================
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCat = document.getElementById('lightboxCat');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentImagesList = [];
    let currentImageIndex = 0;

    // Open Lightbox
    const openLightbox = (card, list) => {
        currentImagesList = list;
        currentImageIndex = list.indexOf(card);
        updateLightboxContent();
        lightboxModal.classList.add('active');
        document.body.classList.add('no-scroll');
    };

    // Update Lightbox image/captions
    const updateLightboxContent = () => {
        if (currentImagesList.length === 0) return;
        const currentItem = currentImagesList[currentImageIndex];
        const imgElement = currentItem.querySelector('.portfolio-img');
        const catElement = currentItem.querySelector('.portfolio-category');
        const titleElement = currentItem.querySelector('.portfolio-item-title');

        lightboxImg.src = imgElement.src;
        lightboxImg.alt = imgElement.alt;
        lightboxCat.textContent = catElement.textContent;
        lightboxTitle.textContent = titleElement.textContent;
    };

    // Close Lightbox
    const closeLightbox = () => {
        lightboxModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    // Lightbox navigation
    const showNextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % currentImagesList.length;
        updateLightboxContent();
    };

    const showPrevImage = () => {
        currentImageIndex = (currentImageIndex - 1 + currentImagesList.length) % currentImagesList.length;
        updateLightboxContent();
    };

    // Setup click handlers for all active items
    const setupLightboxTriggers = () => {
        document.querySelectorAll('.portfolio-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Get all visible (filtered) items
                const visibleItems = Array.from(document.querySelectorAll('.portfolio-item.show'));
                const parentItem = card.closest('.portfolio-item');
                
                if (parentItem && visibleItems.includes(parentItem)) {
                    openLightbox(parentItem, visibleItems);
                }
            });
        });
    };

    setupLightboxTriggers();

    // Event Listeners for Lightbox Controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    // Keyboard events for Lightbox & Menu
    document.addEventListener('keydown', (e) => {
        if (lightboxModal.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showPrevImage(); // Since it is RTL, right goes to previous image visually
            if (e.key === 'ArrowLeft') showNextImage();  // Left goes to next image
        }
    });

    // Close lightbox when clicking outside the content image
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });


    // ==========================================
    // 6. Contact Form Submission Simulation
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const formAlert = document.getElementById('formAlert');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Fetch form field values
            const name = document.getElementById('userName').value.trim();
            const phone = document.getElementById('userPhone').value.trim();
            const sessionSelect = document.getElementById('sessionType');
            const sessionText = sessionSelect.options[sessionSelect.selectedIndex].text;
            
            // Show sending simulation status
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'جاري إرسال الطلب... <i class="fa-solid fa-spinner fa-spin"></i>';

            setTimeout(() => {
                // Success feedback state
                formAlert.className = 'form-alert success';
                formAlert.innerHTML = `
                    <i class="fa-solid fa-circle-check"></i>
                    <strong>شكراً لك يا ${name}!</strong> تم استلام طلبك لحجز <strong>(${sessionText})</strong> بنجاح.
                    <br>سيتواصل معك طاقم <strong>استوديو ميدو</strong> عبر رقم الهاتف ${phone} (واتساب) خلال دقائق لتأكيد الموعد والتفاصيل.
                `;
                
                // Reset form fields
                contactForm.reset();
                
                // Restore button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;

                // Smooth scroll to alert
                formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 1500);
        });
    }


    // ==========================================
    // 7. Premium Scroll Reveal Animations
    // ==========================================
    // Create classes for reveal animations
    const revealElements = [
        { selector: '.section-header', animationClass: 'reveal-fade-up' },
        { selector: '.about-img-box', animationClass: 'reveal-fade-right' },
        { selector: '.about-info', animationClass: 'reveal-fade-left' },
        { selector: '.portfolio-filters', animationClass: 'reveal-fade-up' },
        { selector: '.portfolio-item', animationClass: 'reveal-fade-up' },
        { selector: '.service-card', animationClass: 'reveal-fade-up' },
        { selector: '.testimonial-card', animationClass: 'reveal-fade-up' },
        { selector: '.fast-card', animationClass: 'reveal-fade-up' },
        { selector: '.contact-info-col', animationClass: 'reveal-fade-right' },
        { selector: '.contact-form-col', animationClass: 'reveal-fade-left' }
    ];

    // Inject base animation classes CSS dynamically into style.css
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        .reveal-element {
            opacity: 0;
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: transform, opacity;
        }
        .reveal-fade-up { transform: translateY(30px); }
        .reveal-fade-down { transform: translateY(-30px); }
        .reveal-fade-left { transform: translateX(-30px); }
        .reveal-fade-right { transform: translateX(30px); }
        
        .reveal-active {
            opacity: 1 !important;
            transform: translate(0) scale(1) !important;
        }
    `;
    document.head.appendChild(animationStyles);

    // Initial setup of elements with classes
    revealElements.forEach(item => {
        document.querySelectorAll(item.selector).forEach((el, index) => {
            el.classList.add('reveal-element', item.animationClass);
            // Stagger animation delays for grid items to look sleek
            if (item.selector.includes('card') || item.selector.includes('item')) {
                el.style.transitionDelay = `${(index % 4) * 0.1}s`;
            }
        });
    });

    const triggerScrollReveal = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100; // Trigger when element is 100px above bottom viewport

        document.querySelectorAll('.reveal-element').forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('reveal-active');
            }
        });
    };

    window.addEventListener('scroll', triggerScrollReveal);
    // Run once at load
    setTimeout(triggerScrollReveal, 300);

});
