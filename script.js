document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            burger.classList.toggle('toggle');
        });
    }

    // Scroll Reveal Animation using IntersectionObserver
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length > 0) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    obs.unobserve(entry.target);
                }
            });
        }, observerOptions);

        reveals.forEach(el => observer.observe(el));
    }

    // Hide Header on Scroll Down, Show on Scroll Up
    const headerNav = document.querySelector('nav');
    if (headerNav) {
        let lastScrollY = window.scrollY;
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            const isMobileMenuOpen = nav && nav.classList.contains('nav-active');

            if (isMobileMenuOpen || currentScrollY <= 80) {
                headerNav.classList.remove('nav-hidden');
            } else if (currentScrollY > lastScrollY) {
                headerNav.classList.add('nav-hidden');
            } else {
                headerNav.classList.remove('nav-hidden');
            }
            lastScrollY = currentScrollY;
        }, { passive: true });
    }
});
