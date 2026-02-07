document.addEventListener('DOMContentLoaded', () => {
    // Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Scroll Progress Bar
    const scrollBar = document.querySelector('.scroll-bar');
    const updateScrollProgress = () => {
        const h = document.documentElement,
            b = document.body,
            st = 'scrollTop',
            sh = 'scrollHeight';
        const percent = (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight) * 100;
        if (scrollBar) scrollBar.style.height = percent + '%';
        document.documentElement.style.setProperty('--scroll-progress', percent / 100);
    };

    // Parallax and Scroll Effects
    const parallaxElements = document.querySelectorAll('[data-speed]');
    const handleScroll = () => {
        const scrolled = window.pageYOffset;

        // Navbar effect
        const nav = document.querySelector('nav');
        if (scrolled > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Custom Parallax
        parallaxElements.forEach(el => {
            const speed = el.getAttribute('data-speed');
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });

        // Hero Image Scale and Color effect
        const heroImg = document.querySelector('.parallax-img');
        const colorOverlay = document.querySelector('.color-overlay');
        if (heroImg) {
            const scale = 1 + scrolled * 0.0005;
            const opacity = 1 - scrolled * 0.0015;
            heroImg.style.transform = `scale(${scale}) translateY(${scrolled * 0.1}px)`;
            heroImg.style.opacity = Math.max(0.5, opacity); // Don't fade too much

            if (colorOverlay) {
                // Change color from white to red over 500px scroll
                const colorProgress = Math.min(1, scrolled / 500);
                colorOverlay.style.opacity = colorProgress;
            }
        }

        updateScrollProgress();
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // Intersection Observer for Reveal
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, revealOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.startsWith('http')) return; // Allow external links (Services)

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active Link Highlighting
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current) && current !== "") {
                link.classList.add('active');
            }
        });
    });
});
