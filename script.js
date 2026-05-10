document.addEventListener('DOMContentLoaded', () => {
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const messageTexts = document.querySelectorAll('.message-text');
    const confession = document.querySelector('.confession');
    const particlesContainer = document.getElementById('particles-container');

    // Create background star particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = Math.random() * 4 + 3;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;

        particlesContainer.appendChild(particle);
    }

    let isOpen = false;

    envelopeWrapper.addEventListener('click', () => {
        if (isOpen) return;
        
        // Play the background music dynamically
        const playerDiv = document.getElementById('youtube-player');
        if (playerDiv) {
            playerDiv.innerHTML = '<iframe width="200" height="200" src="https://www.youtube.com/embed/R9o6n1Jt6J4?autoplay=1&controls=0" frameborder="0" allow="autoplay; encrypted-media"></iframe>';
        }

        isOpen = true;
        envelopeWrapper.classList.add('open');

        // Sequence text animations
        let currentDelay = 1600; // Wait for envelope to fully open

        messageTexts.forEach((text) => {
            setTimeout(() => {
                text.classList.add('visible');
            }, currentDelay);
            currentDelay += 2000; // Delay between each sentence
        });

        setTimeout(() => {
            confession.classList.add('visible');
            createHeartParticles();
        }, currentDelay + 500);
    });

    function createHeartParticles() {
        for (let i = 0; i < 30; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'absolute';
            heart.style.fontSize = `${Math.random() * 15 + 10}px`;
            // Position hearts relative to the center of the screen
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 60 + 20;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            heart.style.left = `calc(50% + ${x}px)`;
            heart.style.top = `calc(50% - 100px + ${y}px)`; // Offset slightly higher
            heart.style.opacity = '0';
            heart.style.transform = `translate(0, 0) scale(0.5)`;
            heart.style.transition = 'all 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            heart.style.zIndex = '100';
            heart.style.pointerEvents = 'none';
            
            document.body.appendChild(heart);

            // Animate outwards
            setTimeout(() => {
                heart.style.opacity = '0.8';
                const moveX = Math.cos(angle) * (distance + 100);
                const moveY = Math.sin(angle) * (distance + 150) - 100; // Float upwards
                heart.style.transform = `translate(${moveX}px, ${moveY}px) scale(${Math.random() + 0.8})`;
            }, 50);

            // Fade out
            setTimeout(() => {
                heart.style.opacity = '0';
                heart.style.transition = 'opacity 1s ease';
            }, 1500);

            // Remove
            setTimeout(() => {
                heart.remove();
            }, 2600);
        }
    }
});
