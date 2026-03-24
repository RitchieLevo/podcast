// ============================================
// DOM ELEMENTS
// ============================================
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
const playBtn = document.getElementById('play-btn');
const progressFill = document.getElementById('progress-fill');
const currentTimeEl = document.getElementById('current-time');
const newsletterForm = document.getElementById('newsletter-form');

// ============================================
// HEADER SCROLL EFFECT
// ============================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
    });
});

// ============================================
// AUDIO PLAYER FUNCTIONALITY
// ============================================
let isPlaying = false;
let progress = 0;
let audioInterval;

playBtn.addEventListener('click', togglePlay);

function togglePlay() {
    isPlaying = !isPlaying;
    const icon = playBtn.querySelector('i');
    
    if (isPlaying) {
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
        startProgress();
    } else {
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
        stopProgress();
    }
}

function startProgress() {
    audioInterval = setInterval(() => {
        progress += 0.1;
        if (progress >= 100) {
            progress = 0;
            togglePlay();
        }
        updateProgress();
    }, 100);
}

function stopProgress() {
    clearInterval(audioInterval);
}

function updateProgress() {
    progressFill.style.width = `${progress}%`;
    currentTimeEl.textContent = formatTime(progress);
}

function formatTime(percentage) {
    const totalSeconds = 3154; // 52:34 in seconds
    const currentSeconds = Math.floor((percentage / 100) * totalSeconds);
    const minutes = Math.floor(currentSeconds / 60);
    const seconds = currentSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// ============================================
// PLAY BUTTONS FOR EPISODE CARDS
// ============================================
document.querySelectorAll('.btn-play-small').forEach(btn => {
    btn.addEventListener('click', function() {
        // Reset all other buttons
        document.querySelectorAll('.btn-play-small').forEach(b => {
            if (b !== this) {
                b.innerHTML = '<i class="fas fa-play"></i>';
            }
        });
        
        // Toggle current button
        if (this.innerHTML.includes('fa-play')) {
            this.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            this.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
});

// ============================================
// NEWSLETTER FORM SUBMISSION
// ============================================
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    // Show success message
    const formNote = newsletterForm.querySelector('.form-note');
    formNote.textContent = '¡Gracias por suscribirte! 🎉';
    formNote.style.color = '#1DB954';
    
    // Reset form
    newsletterForm.reset();
    
    // Reset message after 3 seconds
    setTimeout(() => {
        formNote.textContent = 'Sin spam, solo buen rollo. ✌️';
        formNote.style.color = 'var(--text-gray)';
    }, 3000);
});

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .episode-card, .host-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// PROGRESS BAR CLICK
// ============================================
const progressBar = document.getElementById('progress-bar');
if (progressBar) {
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        progress = (clickX / width) * 100;
        updateProgress();
    });
}

// ============================================
// LAZY LOADING FOR IMAGES
// ============================================
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c🎙️ Bienvenido a Buen Rollo Podcast!', 'font-size: 20px; font-weight: bold; color: #353ddb;');
console.log('%cConversaciones positivas para gente con buena vibra ✌️', 'font-size: 14px; color: #b8b8d0;');