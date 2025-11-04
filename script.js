// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize floating hearts
    initFloatingHearts();
    
    // Initialize timeline
    createTimeline();
    
    // Initialize button interaction
    initMagicButton();
    
    // Initialize bubbles
    initBubbles();
    
    // Initialize teddy interactions
    initTeddyInteractions();
    
    // Add animation delays to cards
    initCardAnimations();
});

// Function to create and animate floating hearts
function initFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    
    // Create initial hearts
    for (let i = 0; i < 15; i++) {
        createHeart(heartsContainer);
    }
    
    // Continuously create new hearts
    setInterval(() => {
        createHeart(heartsContainer);
    }, 3000);
}

// Function to create a single floating heart
function createHeart(container) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '100%';
    heart.style.opacity = '0';
    heart.style.transform = 'translateY(0)';
    heart.style.animation = `
        float ${Math.random() * 5 + 5}s linear forwards,
        fade ${Math.random() * 3 + 2}s ease-out forwards
    `;
    
    container.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Function to create timeline entries
function createTimeline() {
    const timeline = document.querySelector('.timeline');
    const journeyPoints = [
        "Day 1: Beginning Our New Journey",
        "Day 3: Small Gestures, Big Love",
        "Day 5: Building Trust Again",
        "Day 7: Halfway There",
        "Day 10: Growing Stronger",
        "Day 13: Almost There",
        "Day 15: A New Chapter Begins"
    ];
    
    journeyPoints.forEach((point, index) => {
        const entry = document.createElement('div');
        entry.className = 'timeline-entry fade-in-delayed';
        entry.style.animationDelay = `${index * 0.2}s`;
        entry.innerHTML = `
            <div class="timeline-point"></div>
            <div class="timeline-content">
                <h3>${point}</h3>
            </div>
        `;
        timeline.appendChild(entry);
    });
}

// Function to handle magic button interaction
function initMagicButton() {
    const button = document.querySelector('.magic-button');
    const hiddenMessage = document.querySelector('.hidden-message');
    let isMessageVisible = false;
    
    button.addEventListener('click', () => {
        if (!isMessageVisible) {
            hiddenMessage.classList.add('show');
            createHeartBurst(button);
            isMessageVisible = true;
            button.style.transform = 'scale(1.1)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 200);
        }
    });
}

// Function to create heart burst animation
function createHeartBurst(button) {
    const numHearts = 12;
    const container = document.getElementById('particles-container');
    
    for (let i = 0; i < numHearts; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'absolute';
        heart.style.fontSize = '20px';
        
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        
        const angle = (i / numHearts) * Math.PI * 2;
        const velocity = 8;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        container.appendChild(heart);
        
        let x = 0;
        let y = 0;
        let opacity = 1;
        
        function animate() {
            x += vx;
            y += vy;
            opacity -= 0.02;
            
            heart.style.transform = `translate(${x}px, ${y}px) scale(${opacity})`;
            heart.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                heart.remove();
            }
        }
        
        requestAnimationFrame(animate);
    }
}

// Initialize bubble animations
function initBubbles() {
    const bubblesContainer = document.querySelector('.bubbles-container');
    
    setInterval(() => {
        createBubble(bubblesContainer);
    }, 2000);
}

// Create a single bubble
function createBubble(container) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    
    const size = Math.random() * 30 + 10;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    
    bubble.style.left = `${Math.random() * 100}%`;
    bubble.style.setProperty('--float-duration', `${Math.random() * 4 + 4}s`);
    
    container.appendChild(bubble);
    
    // Remove bubble after animation
    setTimeout(() => {
        bubble.remove();
    }, 8000);
}

// Initialize teddy bear interactions
function initTeddyInteractions() {
    const teddies = document.querySelectorAll('.teddy');
    
    teddies.forEach(teddy => {
        // Add hover effect
        teddy.addEventListener('mouseover', () => {
            teddy.style.transform = 'scale(1.1)';
            teddy.querySelector('.teddy-arm.right').style.animation = 'wave 0.5s ease-in-out';
        });
        
        teddy.addEventListener('mouseout', () => {
            teddy.style.transform = 'scale(1)';
            teddy.querySelector('.teddy-arm.right').style.animation = '';
        });
    });
}

// Initialize card animations with delays
function initCardAnimations() {
    const cards = document.querySelectorAll('.message-card, .note-card');
    cards.forEach((card, index) => {
        card.style.setProperty('--card-delay', `${index * 0.5}s`);
    });
}

// Add scroll reveal effect
document.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.fade-in-delayed');
    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top <= window.innerHeight - 100;
        
        if (isVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});