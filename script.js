// Animation for floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}vw;
        bottom: -20px;
        font-size: ${Math.random() * 20 + 10}px;
        animation: float ${Math.random() * 3 + 2}s linear;
    `;
    heart.innerHTML = '❤️';
    document.querySelector('.floating-hearts').appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => heart.remove(), 5000);
}

// Create hearts periodically
setInterval(createHeart, 300);

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Fade in elements on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Sample messages data (you can replace with real messages)
const messages = [
    {
        from: "Mom",
        message: "Happy birthday, sweetheart! May your day be filled with joy and laughter.",
        emoji: "💖"
    },
    {
        from: "Best Friend",
        message: "Here's to another year of amazing memories together!",
        emoji: "🎉"
    }
    // Add more messages here
];

// Function to add messages to the page
function displayMessages() {
    const container = document.querySelector('.messages-container');
    messages.forEach(msg => {
        const messageCard = document.createElement('div');
        messageCard.classList.add('message-card', 'fade-in');
        messageCard.innerHTML = `
            <div class="message-emoji">${msg.emoji}</div>
            <p class="message-text">${msg.message}</p>
            <p class="message-from">- ${msg.from}</p>
        `;
        container.appendChild(messageCard);
        observer.observe(messageCard);
    });
}

// Call function when DOM is loaded
document.addEventListener('DOMContentLoaded', displayMessages);

// Add CSS animation for the hearts
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);