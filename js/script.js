document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Preloader and Initial Animation
    const preloader = document.getElementById('preloader');
    const heroContent = document.querySelector('.fade-in-up');

    // Wait a brief moment to ensure typography rendering before resolving preloader
    window.addEventListener('load', () => {
        setTimeout(() => {
            if(preloader) {
                preloader.classList.add('is-hidden');
            }
            
            // Trigger hero text entrance and header after preloader fades out
            setTimeout(() => {
                if(heroContent) {
                    heroContent.classList.add('is-ready');
                }
            }, 600);
            
        }, 1200); // Intro drama delay
    });

    // 2. Header Scroll Effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    });

    // Trigger scroll event on load in case page is refreshed midway
    window.dispatchEvent(new Event('scroll'));

    // 3. Hamburger Menu Toggle
    const menuTrigger = document.getElementById('menu-trigger');
    const globalNav = document.querySelector('.global-nav');
    const navLinks = document.querySelectorAll('.global-nav a');

    if (menuTrigger && globalNav) {
        menuTrigger.addEventListener('click', () => {
            menuTrigger.classList.toggle('is-active');
            globalNav.classList.toggle('is-open');
        });

        // Close menu when link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuTrigger.classList.remove('is-active');
                globalNav.classList.remove('is-open');
            });
        });
    }

    // 4. Scroll Fade-in Intersection Observer
    const fadeEls = document.querySelectorAll('.js-fade');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Trigger slightly before it hits bottom of viewport
        threshold: 0
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-active');
                // Unobserve if we only want it to animate once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeEls.forEach(el => {
        fadeObserver.observe(el);
    });
});
