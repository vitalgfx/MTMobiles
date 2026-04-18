document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero Image Sequence Animation
    const canvas = document.getElementById('hero-canvas');
    if (canvas && typeof gsap !== 'undefined') {
        const context = canvas.getContext('2d');
        const frameCount = 80;
        const currentFrame = index => (
            `hero/Mobile_scene_transforms_202604190100_${index.toString().padStart(3, '0')}.jpg`
        );

        const images = [];
        const airpods = { frame: 0 };

        // Preload images
        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            images.push(img);
        }

        // GSAP Animation for Frame Sequence
        gsap.to(airpods, {
            frame: frameCount - 1,
            snap: "frame",
            ease: "none",
            repeat: -1, // Seamless loop
            duration: 3, // 3 seconds for full sequence
            onUpdate: render
        });

        images[0].onload = render;

        function render() {
            if (!images[airpods.frame]) return;
            
            // Handle Responsive Canvas
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            const img = images[airpods.frame];
            const canvasAspect = canvas.width / canvas.height;
            const imgAspect = img.width / img.height;
            
            let drawWidth, drawHeight, offsetX, offsetY;
            
            if (canvasAspect > imgAspect) {
                drawWidth = canvas.width;
                drawHeight = canvas.width / imgAspect;
                offsetX = 0;
                offsetY = (canvas.height - drawHeight) / 2;
            } else {
                drawWidth = canvas.height * imgAspect;
                drawHeight = canvas.height;
                offsetX = (canvas.width - drawWidth) / 2;
                offsetY = 0;
            }
            
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }

        window.addEventListener('resize', render);

        // Hero Content Animation
        gsap.from('.hero-content > *', {
            y: 50,
            opacity: 1, 
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // 2. Scroll Reveal Animations
        gsap.registerPlugin(ScrollTrigger);
        
        gsap.utils.toArray('section').forEach(section => {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                y: 30,
                duration: 0.8,
                ease: 'power2.out'
            });
        });

        gsap.from('.feature-card', {
            scrollTrigger: {
                trigger: '.features-grid',
                start: 'top 80%'
            },
            y: 50,
            duration: 0.8,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        });
    }

    // 3. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 4. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--bg-dark)';
                navLinks.style.padding = '20px';
                navLinks.style.borderBottom = '1px solid var(--glass-border)';
            }
        });
    }

    // 5. Sticky Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = 'var(--space-2) 0';
            navbar.style.background = 'rgba(5, 5, 5, 0.95)';
        } else {
            navbar.style.padding = 'var(--space-3) 0';
            navbar.style.background = 'rgba(5, 5, 5, 0.8)';
        }
    });

    // 6. Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
