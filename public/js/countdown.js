document.addEventListener('DOMContentLoaded', () => {

    // Set birthday date (November 2nd, 2025)
    const birthday = new Date('2025-11-02T00:00:00').getTime();

    // Update countdown every second
    const countdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = birthday - now;

        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Update countdown display with leading zeros
        document.querySelector('.days').textContent = days.toString().padStart(2, '0');
        document.querySelector('.hours').textContent = hours.toString().padStart(2, '0');
        document.querySelector('.minutes').textContent = minutes.toString().padStart(2, '0');
        document.querySelector('.seconds').textContent = seconds.toString().padStart(2, '0');

        // If countdown is finished
        if (distance < 0) {
            clearInterval(countdown);
            document.querySelector('.countdown-timer').innerHTML = '<h2>Happy Birthday! 🎉</h2>';
            createConfetti();
        }
    }, 1000);

    // Confetti animation function
    function createConfetti() {
        const colors = ['#c41e3a', '#4a0404', '#ff69b4', '#8b0000', '#ffffff'];
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDelay = Math.random() * 5 + 's';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => confetti.remove(), 10000);
        }
    }
});