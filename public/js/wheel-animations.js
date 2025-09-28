// Helper function to create confetti
function createConfetti() {
    const colors = ['#ff69b4', '#ff1493', '#8a2be2', '#ffd700'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.transform = `scale(${Math.random() * 0.5 + 0.5})`;
            document.body.appendChild(confetti);
            
            // Remove confetti after animation
            confetti.addEventListener('animationend', () => confetti.remove());
        }, i * 100);
    }
}

// Helper function to create sparkles
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    document.body.appendChild(sparkle);
    
    // Remove sparkle after animation
    sparkle.addEventListener('animationend', () => sparkle.remove());
}

// Function to create a burst of sparkles
function createSparkleBurst(x, y) {
    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            const angle = (i / 12) * Math.PI * 2;
            const distance = Math.random() * 50 + 50;
            const sparkleX = x + Math.cos(angle) * distance;
            const sparkleY = y + Math.sin(angle) * distance;
            createSparkle(sparkleX, sparkleY);
        }, i * 50);
    }
}

// Function to animate text reveal
function animateTextReveal(element, text) {
    element.innerHTML = '';
    const chars = text.split('');
    chars.forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.opacity = '0';
        span.style.transform = 'translateY(20px)';
        span.style.transition = `all 0.3s ease ${index * 0.05}s`;
        element.appendChild(span);
        
        // Trigger animation
        setTimeout(() => {
            span.style.opacity = '1';
            span.style.transform = 'translateY(0)';
        }, 10);
    });
}

// Function to create emoji celebration
function createEmojiCelebration(prize) {
    const emojis = ['🎉', '✨', '💫', '💝', '🎈'];
    const container = document.querySelector('.modal-content');
    
    emojis.forEach((emoji, index) => {
        setTimeout(() => {
            const emojiElement = document.createElement('div');
            emojiElement.className = 'prize-emoji';
            emojiElement.textContent = emoji;
            emojiElement.style.position = 'absolute';
            emojiElement.style.left = Math.random() * 80 + 10 + '%';
            emojiElement.style.top = Math.random() * 80 + 10 + '%';
            container.appendChild(emojiElement);
            
            // Remove emoji after animation
            setTimeout(() => emojiElement.remove(), 2000);
        }, index * 200);
    });
}