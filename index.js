// --- Dark/Light Mode Engine ---
const themeToggleBtn = document.getElementById('theme-toggle');
const rootElement = document.documentElement;

// Read local storage settings or native browser defaults
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
rootElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = rootElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    rootElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggleBtn.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// --- Smooth Typing Animation Engine ---
const typingTarget = document.getElementById('typing-text');
const sentencesToType = [
    "C & Embedded Coding.",
    "Java Programming.",
    "Smart IoT Architectures.",
    "Full-Stack Web Design."
];

let sentenceIndex = 0;
let charIndex = 0;
let isDeleting = false;

function handleTyping() {
    const currentSentence = sentencesToType[sentenceIndex];
    
    if (isDeleting) {
        typingTarget.textContent = currentSentence.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTarget.textContent = currentSentence.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 100;

    if (!isDeleting && charIndex === currentSentence.length) {
        speed = 1500; // Delay when sentence fully completed
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        sentenceIndex = (sentenceIndex + 1) % sentencesToType.length;
        speed = 500; // Brief delay before switching words
    }

    setTimeout(handleTyping, speed);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(handleTyping, 1000);
});

// --- Scroll Reveal Animations ---
const revealElements = document.querySelectorAll('.scroll-reveal');

function triggerScrollReveal() {
    const triggerPoint = window.innerHeight * 0.85;
    
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < triggerPoint) {
            element.classList.add('reveal-active');
        }
    });
}

window.addEventListener('scroll', triggerScrollReveal);
window.addEventListener('load', triggerScrollReveal);

// --- Custom Physics/Circuit Canvas Particles Animation ---
// --- Custom Physics/Circuit Canvas Particles Animation (Optimized for Visibility) ---
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const maxParticles = 65;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class MicroParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 1.5; // Slightly larger for better visibility
        this.speedX = Math.random() * 1.2 - 0.6;
        this.speedY = Math.random() * 1.2 - 0.6;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        else if (this.x < 0) this.x = canvas.width;
        
        if (this.y > canvas.height) this.y = 0;
        else if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        const isDark = rootElement.getAttribute('data-theme') === 'dark';
        // Bold, crisp nodes for light mode; glowing semi-transparent nodes for dark mode
        ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.65)' : 'rgba(79, 70, 229, 0.75)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    for (let i = 0; i < maxParticles; i++) {
        particlesArray.push(new MicroParticle());
    }
}

function connectParticles() {
    const isDark = rootElement.getAttribute('data-theme') === 'dark';
    // Dark mode gets a subtle glow; Light mode gets crisp, visible dark indigo connect lines
    const connectionColor = isDark ? 'rgba(99, 102, 241, 0.12)' : 'rgba(79, 70, 229, 0.22)';
    
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) ** 2) + 
                           ((particlesArray[a].y - particlesArray[b].y) ** 2);
            
            if (distance < (canvas.width / 9) * (canvas.height / 9)) {
                ctx.strokeStyle = connectionColor;
                ctx.lineWidth = 1.2; // Slightly thicker lines to cut through the light background
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => {
        p.update();
        p.draw();
    });
    connectParticles();
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// --- Interactive Contact Form Handling ---
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Simulate safe API routing logic
    if (name && email && subject && message) {
        alert(`Thank you, ${name}! Your email has been registered safely. I will reach out to you within 24 hours.`);
        contactForm.reset();
    } else {
        alert("Please complete all required form fields.");
    }
});