document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('surprise-button');
    const message = document.getElementById('message');
    const confettiContainer = document.querySelector('.confetti-container');

    const confettiColors = [
        '#ffeb3b', '#4caf50', '#2196f3', '#e91e63', '#ff9800', '#9c27b0', '#f44336', '#9e9e9e'
    ];

    // --- Confetti Burst Functions (Unchanged) ---
    function createConfettiPiece(startX, startY) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];

        confetti.style.setProperty('--start-x', `${startX}px`);
        confetti.style.setProperty('--start-y', `${startY}px`);

        const angle = Math.random() * Math.PI * 2; 
        const distance = Math.random() * 400 + 100; 
        
        const endX = startX + Math.cos(angle) * distance;
        const endY = startY + Math.sin(angle) * distance; 

        confetti.style.setProperty('--end-x', `${endX}px`);
        confetti.style.setProperty('--end-y', `${endY}px`);

        confetti.style.animation = `confetti-burst ${Math.random() * 2 + 1}s ease-out forwards`; 

        confettiContainer.appendChild(confetti);

        confetti.addEventListener('animationend', () => {
            confetti.remove();
        });
    }

    function triggerConfettiBurst(x, y, count = 70) {
        for (let i = 0; i < count; i++) {
            createConfettiPiece(x, y);
        }
    }


    // =======================================
    // 🎂 NEW: MULTIPLE FALLING CAKES FUNCTIONS
    // =======================================
    function createFallingCake() {
        const cake = document.createElement('div');
        cake.classList.add('falling-cake');
        cake.textContent = '🎂'; // The cake emoji

        // Random starting horizontal position
        const startX = Math.random() * window.innerWidth;
        cake.style.left = `${startX}px`;

        // Random animation duration for variety
        const duration = Math.random() * 8 + 7; // 7 to 15 seconds
        cake.style.setProperty('--cake-duration', `${duration}s`);

        confettiContainer.appendChild(cake); // Add to confetti container for positioning

        // Remove the cake after it falls to clean up the DOM
        cake.addEventListener('animationend', () => {
            cake.remove();
        });
    }

    // Continuously create falling cakes
    // Adjust the interval (e.g., every 2000ms = 2 seconds) for desired frequency
    setInterval(createFallingCake, 2000); 


    // --- Button Click Listener (Unchanged, but now triggers burst and continuous cakes) ---
    button.addEventListener('click', () => {
        message.textContent = "🥳 Happy Birthday! Here's to an amazing year ahead! 🎉";

        const buttonRect = button.getBoundingClientRect();
        const buttonCenterX = buttonRect.left + buttonRect.width / 2;
        const buttonCenterY = buttonRect.top + buttonRect.height / 2;

        triggerConfettiBurst(buttonCenterX, buttonCenterY);

        button.disabled = true;
        button.textContent = "Surprise Delivered!";

        setTimeout(() => {
            document.body.style.transition = 'background-color 2s ease-in-out';
            document.body.style.backgroundColor = '#ffcc80'; 
        }, 500); 
    });
});