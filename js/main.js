document.addEventListener('DOMContentLoaded', () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Hero Animations
    const heroTl = gsap.timeline();
    
    heroTl.from(".navbar", {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    })
    

    // Scroll Animations for sections
    const sections = ['#certifications', '#short-programs'];
    
    sections.forEach(section => {
        gsap.from(`${section} .section-title, ${section} h2, ${section} h5`, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });

       
    });

    // Navbar scroll effect
    ScrollTrigger.create({
        start: 'top -80',
        onUpdate: (self) => {
            if (self.direction === 1) {
                gsap.to('.navbar', { y: -120, duration: 0.3 });
            } else {
                gsap.to('.navbar', { y: 0, duration: 0.3 });
            }
        }
    });

    // Filter bar animation
    gsap.from(".filter-section .glass-card", {
        scrollTrigger: {
            trigger: ".filter-section",
            start: "top 95%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});
