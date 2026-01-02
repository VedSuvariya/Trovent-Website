/**
 * Trovent Life Sciences - Premium Interactive JavaScript
 * Scroll Animations, Sticky Nav, Mobile Menu
 */

(function() {
    'use strict';

    // ============================================
    // Sticky Navbar with Scroll Effect
    // ============================================
    function initStickyNavbar() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        let lastScroll = 0;
        const scrollThreshold = 100;

        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;

            if (currentScroll > scrollThreshold) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    }

    // ============================================
    // Mobile Menu Toggle (All Pages)
    // ============================================
    function initMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');

        if (!menuToggle || !navLinks) return;

        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = menuToggle.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking on a nav link
        const navLinksAll = document.querySelectorAll('.nav-link');
        navLinksAll.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    navLinks.classList.remove('active');
                    const spans = menuToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        });

        // Close menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navLinks.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // ============================================
    // IntersectionObserver for Scroll Animations
    // ============================================
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optional: Unobserve after animation to improve performance
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all elements with scroll-fade-in class
        const scrollElements = document.querySelectorAll('.scroll-fade-in');
        scrollElements.forEach((element, index) => {
            // Add staggered delay
            element.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(element);
        });

        // Also observe feature cards with staggered effect
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach((card, index) => {
            if (!card.classList.contains('scroll-fade-in')) {
                card.classList.add('scroll-fade-in');
                card.style.transitionDelay = `${index * 0.15}s`;
                observer.observe(card);
            }
        });
    }

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '') return;
                
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const navHeight = document.querySelector('.navbar').offsetHeight || 0;
                    const targetPosition = targetElement.offsetTop - navHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ============================================
    // Product Filtering (Products Page Only)
    // ============================================
    function initProductFiltering() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const productCards = document.querySelectorAll('.product-card');

        if (filterButtons.length === 0 || productCards.length === 0) {
            return; // Not on products page
        }

        function filterProducts(filterValue) {
            productCards.forEach((card, index) => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    setTimeout(() => {
                        card.classList.remove('hidden');
                        card.style.animation = `fadeIn 0.4s ease-out ${index * 0.05}s both`;
                    }, 0);
                } else {
                    if (cardCategory === filterValue) {
                        card.classList.remove('hidden');
                        card.style.animation = `fadeIn 0.4s ease-out ${index * 0.05}s both`;
                    } else {
                        card.classList.add('hidden');
                        card.style.animation = 'none';
                    }
                }
            });

            // Update active button state
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-filter') === filterValue) {
                    btn.classList.add('active');
                }
            });
        }

        // Add fadeIn keyframes if not already in CSS
        if (!document.getElementById('filterAnimations')) {
            const style = document.createElement('style');
            style.id = 'filterAnimations';
            style.textContent = `
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Add click event listeners to filter buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filterValue = this.getAttribute('data-filter');
                filterProducts(filterValue);
            });
        });

        // Initialize with 'all' filter
        filterProducts('all');
    }

    // ============================================
    // Set Active Nav Link Based on Current Page
    // ============================================
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.remove('active');
            
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    // ============================================
    // Contact Form Handler (Contact Page Only)
    // ============================================
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('name')?.value;
                const phone = document.getElementById('phone')?.value;
                
                if (!name || !phone) {
                    alert('Please fill in all required fields.');
                    return;
                }
                
                // Show success message
                alert(`Thank you, ${name}! Your sample request has been received. We will contact you soon at ${phone}.`);
                
                // Reset form
                contactForm.reset();
            });
        }
    }

    // ============================================
    // Parallax Effect for Hero Section
    // ============================================
    function initParallaxEffect() {
        const hero = document.querySelector('.hero');
        const floatingElements = document.querySelectorAll('.floating-element');
        
        if (!hero) return;

        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroHeight = hero.offsetHeight;
            
            if (scrolled < heroHeight) {
                const parallaxSpeed = 0.5;
                floatingElements.forEach((element, index) => {
                    const speed = (index + 1) * 0.1;
                    element.style.transform = `translateY(${scrolled * speed * parallaxSpeed}px)`;
                });
            }
        });
    }

    // ============================================
    // Initialize Everything
    // ============================================
    function init() {
        initStickyNavbar();
        initMobileMenu();
        initScrollAnimations();
        initSmoothScroll();
        initProductFiltering();
        setActiveNavLink();
        initContactForm();
        initParallaxEffect();
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
