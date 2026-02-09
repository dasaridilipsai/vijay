/* ===================================
   ANNIVERSARY WEBSITE JAVASCRIPT
   Auto-play Music & Animations
   =================================== */

// ===================================
// INITIALIZE ON PAGE LOAD
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    initAutoPlayMusic();
    initFloatingHearts();
    initScrollAnimations();
});

// ===================================
// AUTO-PLAY BACKGROUND MUSIC
// ===================================
function initAutoPlayMusic() {
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    
    // Attempt to auto-play music when page loads
    // Modern browsers require user interaction for autoplay
    // We'll try immediately and also on first user interaction
    
    let musicStarted = false;
    
    // Function to start music
    function startMusic() {
        if (!musicStarted) {
            bgMusic.play().then(() => {
                musicToggle.classList.add('playing');
                musicStarted = true;
                console.log('Music started successfully');
            }).catch(error => {
                console.log('Autoplay prevented, waiting for user interaction:', error);
                // Music will start on first click anywhere
            });
        }
    }
    
    // Try to start music immediately
    startMusic();
    
    // Start music on first user interaction (click, touch, or keypress)
    function enableMusicOnInteraction() {
        startMusic();
        // Remove listeners after first interaction
        document.removeEventListener('click', enableMusicOnInteraction);
        document.removeEventListener('touchstart', enableMusicOnInteraction);
        document.removeEventListener('keydown', enableMusicOnInteraction);
    }
    
    document.addEventListener('click', enableMusicOnInteraction);
    document.addEventListener('touchstart', enableMusicOnInteraction);
    document.addEventListener('keydown', enableMusicOnInteraction);
    
    // Toggle button functionality
    musicToggle.addEventListener('click', function(e) {
        e.stopPropagation(); // Prevent triggering enableMusicOnInteraction
        
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                musicToggle.classList.add('playing');
                musicStarted = true;
            }).catch(error => {
                console.error('Error playing music:', error);
            });
        } else {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
        }
    });
    
    // Ensure music loops (backup to loop attribute)
    bgMusic.addEventListener('ended', function() {
        bgMusic.currentTime = 0;
        bgMusic.play();
    });
    
    // Handle visibility change (pause when tab is hidden, play when visible)
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            if (!bgMusic.paused) {
                bgMusic.pause();
            }
        } else {
            if (musicStarted && bgMusic.paused) {
                bgMusic.play().catch(error => {
                    console.log('Could not resume music:', error);
                });
            }
        }
    });
}

// ===================================
// FLOATING HEARTS ANIMATION
// ===================================
function initFloatingHearts() {
    const heartsContainer = document.getElementById('floatingHearts');
    const heartSymbols = ['❤️', '💕', '💖', '💗'];
    
    // Create a floating heart
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        // Random position
        heart.style.left = Math.random() * 100 + '%';
        
        // Random animation duration
        const duration = 10 + Math.random() * 5;
        heart.style.animationDuration = duration + 's';
        
        // Random delay
        heart.style.animationDelay = Math.random() * 3 + 's';
        
        heartsContainer.appendChild(heart);
        
        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, (duration + 3) * 1000);
    }
    
    // Create initial hearts
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createHeart();
        }, i * 500);
    }
    
    // Continuously create new hearts
    setInterval(createHeart, 3000);
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
function initScrollAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all elements with fade-in-scroll class
    const animatedElements = document.querySelectorAll('.fade-in-scroll');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ===================================
// SMOOTH SCROLL BEHAVIOR
// ===================================
// Smooth scroll is already enabled via CSS
// This is a backup for older browsers
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ===================================
// PARALLAX EFFECT ON HERO
// ===================================
let ticking = false;

window.addEventListener('scroll', function() {
    if (!ticking) {
        window.requestAnimationFrame(function() {
            const scrolled = window.pageYOffset;
            const heroContent = document.querySelector('.hero-content');
            
            if (heroContent && scrolled < window.innerHeight) {
                const opacity = 1 - (scrolled / window.innerHeight);
                const translateY = scrolled * 0.4;
                
                heroContent.style.transform = `translateY(${translateY}px)`;
                heroContent.style.opacity = opacity;
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});

// ===================================
// PAGE LOAD ANIMATION
// ===================================
window.addEventListener('load', function() {
    // Add loaded class to body
    document.body.classList.add('page-loaded');
    
    // Log to console for debugging
    console.log('%c💕 Happy Anniversary Vijay & Geetha 💕', 
        'color: #D4AF37; font-size: 18px; font-weight: bold; font-family: "Great Vibes", cursive;');
    console.log('%cWith love from Preetham, Shanmukh, Dilip & Yashwant', 
        'color: #B76E79; font-size: 12px;');
});

// ===================================
// MOBILE OPTIMIZATION
// ===================================
// Prevent zoom on double-tap for buttons
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('touchend', function(e) {
        e.preventDefault();
        this.click();
    }, { passive: false });
});

// ===================================
// ERROR HANDLING
// ===================================
window.addEventListener('error', function(e) {
    console.error('An error occurred:', e.error);
});

// Handle audio loading errors
document.getElementById('bgMusic').addEventListener('error', function(e) {
    console.error('Error loading audio file:', e);
});

// ===================================
// BROWSER COMPATIBILITY
// ===================================
// Fallback for browsers without IntersectionObserver
if (!('IntersectionObserver' in window)) {
    const elements = document.querySelectorAll('.fade-in-scroll');
    elements.forEach(element => {
        element.classList.add('visible');
    });
}

// ===================================
// PERFORMANCE MONITORING (Optional)
// ===================================
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log('Page load time:', pageLoadTime + 'ms');
        }, 0);
    });
}
