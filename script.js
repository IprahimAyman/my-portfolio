// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Basic toggle styles for demonstration; ideally handled in CSS
        if (navLinks.classList.contains('active')) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(10, 10, 15, 0.95)';
            navLinks.style.padding = '20px 0';
            navLinks.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
        } else {
            navLinks.style.display = 'none';
        }
    });
}

// Reset mobile menu on resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navLinks) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'row';
        navLinks.style.position = 'static';
        navLinks.style.background = 'transparent';
        navLinks.style.padding = '0';
        navLinks.style.borderBottom = 'none';
        navLinks.classList.remove('active');
    } else if (window.innerWidth <= 768 && navLinks && !navLinks.classList.contains('active')) {
        navLinks.style.display = 'none';
    }
});


// Typing Effect for Role
const roleElement = document.querySelector('.typing-effect');
if (roleElement) {
    const textToType = roleElement.textContent;
    roleElement.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < textToType.length) {
            roleElement.textContent += textToType.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            // Optional: Add a blinking cursor effect after typing finishes
            const cursor = document.createElement('span');
            cursor.textContent = '|';
            cursor.style.animation = 'blink 1s infinite';
            roleElement.appendChild(cursor);
        }
    }
    
    // Add blink keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Start typing effect with a slight delay
    setTimeout(typeWriter, 1000);
}

// Scroll Reveal Animation using Intersection Observer
const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');

const revealCallback = function(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing once revealed
        }
    });
};

const revealOptions = {
    threshold: 0.15, // Trigger when 15% of element is visible
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the bottom
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Update Navigation Background on Scroll
const nav = document.querySelector('.glass-nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(10, 10, 15, 0.95)';
        nav.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
    } else {
        nav.style.background = 'rgba(10, 10, 15, 0.8)';
        nav.style.boxShadow = 'none';
    }
});

// Simple Form Submission Prevent Default
const form = document.querySelector('.contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin ms-2"></i>';
        btn.style.opacity = '0.8';
        btn.disabled = true;
        
        // Simulate network request
        setTimeout(() => {
            btn.innerHTML = 'Sent Successfully! <i class="fas fa-check ms-2"></i>';
            btn.style.background = '#00ff88';
            btn.style.color = '#000';
            form.reset();
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.color = '';
                btn.style.opacity = '1';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}
