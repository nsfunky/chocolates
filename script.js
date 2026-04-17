document.addEventListener('DOMContentLoaded', () => {
    // 1. Header scroll effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal Animations
    // Create an intersection observer
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Check if user prefers reduced motion
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            
            if (prefersReducedMotion) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
                return;
            }

            if (!entry.isIntersecting) return;
            
            // Add visibility class
            entry.target.classList.add('is-visible');
            
            // Stop observing once revealed
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    // Select all elements that need to be revealed
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(element => {
        observer.observe(element);
    });

    // 3. Parallax effect for hero image
    const heroImg = document.getElementById('hero-img');
    
    // Check for reduced motion to disable parallax
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion && heroImg) {
        window.addEventListener('scroll', () => {
            // we use requestAnimationFrame for smoother performance
            window.requestAnimationFrame(() => {
                const scrollValue = window.scrollY;
                // Move the image down slightly slower than the user scrolls
                heroImg.style.transform = `translateY(${scrollValue * 0.4}px) scale(1.05)`;
            });
        });
    }
    
    // Fallback static scale to prevent edges showing on parallax when scrolled back
    if(heroImg && !prefersReducedMotion) {
        heroImg.style.transform = 'scale(1.05)';
    }

    // 4. Smooth scroll for anchor links
    document.querySelectorAll('.nav a[href^="#"], .hero-content a[href^="#"], .footer-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
            }
        });
    });
});
