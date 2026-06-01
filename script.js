// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    // Only apply custom cursor on non-touch devices
    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            
            // Add a slight delay to the outline
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Add hover effect to interactive elements
        const interactives = document.querySelectorAll('a, button, .project-card, .btn-primary, .btn-secondary');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.classList.remove('cursor-hover');
            });
        });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
            mobileMenuBtn.innerHTML = '<i data-lucide="x"></i>';
        } else {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = 'auto';
            mobileMenuBtn.innerHTML = '<i data-lucide="menu"></i>';
        }
        lucide.createIcons();
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) toggleMenu();
        });
    });

    // --- GSAP Animations ---
    gsap.registerPlugin(ScrollTrigger);

    // Initial Loader / Hero Reveal
    const tl = gsap.timeline();
    
    tl.fromTo(".hero-title", 
        { y: 100, opacity: 0, rotation: 5 }, 
        { y: 0, opacity: 1, rotation: 0, duration: 1.2, ease: "power4.out" }
    )
    .fromTo(".reveal-text", 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
        "-=0.8"
    )
    .fromTo(".hero-img",
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out" },
        "-=1"
    );

    // Navbar Background change on scroll
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {className: 'bg-black', targets: '#navbar'}
    });

    // About Section Animation
    gsap.fromTo(".about-title",
        { x: -100, opacity: 0 },
        { 
            x: 0, opacity: 1, duration: 1, 
            scrollTrigger: {
                trigger: "#about",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    gsap.fromTo(".about-line",
        { width: 0 },
        {
            width: "5rem", duration: 1, delay: 0.5,
            scrollTrigger: {
                trigger: "#about",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    gsap.fromTo(".about-text p, .about-text .badge-outline, .about-text .btn-solid-black",
        { y: 30, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 0.8, stagger: 0.1,
            scrollTrigger: {
                trigger: "#about",
                start: "top 70%",
                toggleActions: "play none none reverse"
            }
        }
    );

    gsap.fromTo(".about-contact",
        { y: 50, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1,
            scrollTrigger: {
                trigger: ".about-contact",
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Skills Section Animation
    gsap.fromTo(".skill-header",
        { y: 50, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1,
            scrollTrigger: {
                trigger: "#skills",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Animate Progress Bars
    const progressBars = document.querySelectorAll('.skill-progress');
    progressBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        gsap.to(bar, {
            width: width,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
                trigger: bar,
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // Animate Skill Columns
    gsap.fromTo(".skill-column",
        { y: 50, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1, stagger: 0.2,
            scrollTrigger: {
                trigger: "#skills .grid",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Projects Section Animation
    gsap.fromTo(".project-header",
        { y: 50, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1,
            scrollTrigger: {
                trigger: "#projects",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        gsap.fromTo(card,
            { y: 100, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1,
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Footer Animation
    gsap.fromTo(".footer-content",
        { y: 50, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1, stagger: 0.2,
            scrollTrigger: {
                trigger: "footer",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );
});
