// Supplemental JavaScript for Terminal Portfolio
// This file contains additional functionality and animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize scroll progress
    initScrollProgress();
    
    // Initialize animations for elements not handled by inline script
    initAdditionalAnimations();
    
    // Console easter egg
    console.log(`
    ╔══════════════════════════════════════════════════════════════╗
    ║                    Taban's Terminal Portfolio                ║
    ║                                                              ║
    ║  Welcome to my digital space! Here's a secret message:       ║
    ║  "Data is the new oil, but insights are the refined fuel"   ║
    ║                                                              ║
    ║  Available commands: help, about, projects, skills,         ║
    ║  experience, contact, clear, ls, pwd, whoami,              ║
    ║  date, echo, cowsay, neofetch                              ║
    ╚══════════════════════════════════════════════════════════════╝
    `);
});

// Initialize scroll progress
function initScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    if (!scrollProgress) return;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        scrollProgress.style.width = scrollPercent + '%';
    });
}

// Initialize additional animations
function initAdditionalAnimations() {
    // Animate skill cards on scroll
    const skillCards = document.querySelectorAll('.skill-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    translateY: [50, 0],
                    opacity: [0, 1],
                    duration: 800,
                    easing: 'easeOutQuart',
                    delay: anime.stagger(100)
                });
            }
        });
    }, observerOptions);
    
    skillCards.forEach(card => observer.observe(card));
    
    // Animate project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => observer.observe(card));
    
    // Floating particles animation
    const particles = document.querySelectorAll('.data-particle');
    particles.forEach((particle, index) => {
        anime({
            targets: particle,
            translateY: [0, -20, 0],
            rotate: [0, 180, 360],
            duration: 6000,
            loop: true,
            easing: 'easeInOutSine',
            delay: index * 1000
        });
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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