// cat.js - Roaming Cat Extension (Grounded Corners Edition, Enhanced)
document.addEventListener('DOMContentLoaded', () => {

    function createCat(idSuffix, corner, colorConfig, name) {
        const catContainer = document.createElement('div');
        catContainer.className = 'roaming-cat';
        catContainer.id = `roaming-cat-${idSuffix}`;
        
        // Define Custom Color Variables for This Cat
        catContainer.style.setProperty('--cat-color', colorConfig.body);
        catContainer.style.setProperty('--cat-leg-color', colorConfig.leg);
        catContainer.style.setProperty('--cat-eye-color', colorConfig.eye);
        catContainer.style.setProperty('--cat-inner-ear', colorConfig.ear || '#ff99c2');
        
        catContainer.innerHTML = `
            <div class="cat-body">
                <div class="cat-head">
                    <div class="cat-ear left"><div class="cat-inner-ear"></div></div>
                    <div class="cat-ear right"><div class="cat-inner-ear"></div></div>
                    <div class="cat-eye left"></div>
                    <div class="cat-eye right"></div>
                    <div class="cat-nose"></div>
                    <div class="cat-whisker left one"></div>
                    <div class="cat-whisker left two"></div>
                    <div class="cat-whisker right one"></div>
                    <div class="cat-whisker right two"></div>
                </div>
                <div class="cat-tail"></div>
                <div class="cat-leg front"></div>
                <div class="cat-leg back"></div>
            </div>
            <div class="cat-shadow"></div>
            <div class="cat-speech-bubble" style="display: none;">${name}</div>
            <div class="cat-zzz" style="display: none;">Zzz...</div>
        `;
        
        document.body.appendChild(catContainer);
        
        let x = 0;
        let y = 0;
        let targetX = 0;
        let isMoving = false;
        let isPlaying = false;
        let isSleeping = false;
        let direction = corner === 'left' ? 1 : -1; 
        
        const speed = 1.0 + Math.random() * 0.8;
        const padding = 20;
        const widthLimit = Math.min(400, window.innerWidth * 0.3);

        function getGroundY() {
            return window.innerHeight - 60; // 60px from the bottom
        }
        
        // Set Initial Location
        if (corner === 'left') {
            x = padding + Math.random() * 50;
        } else {
            x = window.innerWidth - padding - 60 - Math.random() * 50;
        }
        y = getGroundY();
        targetX = x;

        catContainer.style.transform = `translate(${x}px, ${y}px) scaleX(${direction})`;

        function updateCat() {
            if (!isPlaying) {
                // Ensure they always sit on the fresh ground (in case of browser resize)
                y = getGroundY();
                
                const dx = targetX - x;
                const distance = Math.abs(dx);
                
                if (distance > 5 && !isSleeping) {
                    isMoving = true;
                    catContainer.classList.add('walking');
                    catContainer.classList.remove('sitting');
                    catContainer.classList.remove('sleeping');
                    const zzzBubble = catContainer.querySelector('.cat-zzz');
                    if (zzzBubble) zzzBubble.style.display = 'none';
                    
                    x += (dx / distance) * speed;
                    
                    // Keep them out of the middle, securely in their corners
                    if (corner === 'left') {
                        x = Math.max(padding, Math.min(widthLimit, x));
                    } else {
                        x = Math.max(window.innerWidth - widthLimit, Math.min(window.innerWidth - padding - 60, x));
                    }

                    if (dx > 0 && direction === -1) {
                        direction = 1;
                    } else if (dx < 0 && direction === 1) {
                        direction = -1;
                    }
                } else {
                    if (isMoving) {
                        isMoving = false;
                        catContainer.classList.remove('walking');
                        
                        // Sit when idle
                        if (Math.random() > 0.3) {
                            catContainer.classList.add('sitting');
                            
                            // Random chance to fall asleep after sitting
                            setTimeout(() => {
                                if (catContainer.classList.contains('sitting') && !isMoving && !isPlaying) {
                                    isSleeping = true;
                                    catContainer.classList.remove('sitting');
                                    catContainer.classList.add('sleeping');
                                    const zzzBubble = catContainer.querySelector('.cat-zzz');
                                    if (zzzBubble) zzzBubble.style.display = 'block';
                                }
                            }, 3000 + Math.random() * 2000);
                        }
                    }
                }
            }
            
            const scaleX = direction === 1 ? 1 : -1;
            catContainer.style.transform = `translate(${x}px, ${getGroundY()}px) scaleX(${scaleX})`;
            
            const bubble = catContainer.querySelector('.cat-speech-bubble');
            const zzzBubble = catContainer.querySelector('.cat-zzz');
            
            if (scaleX === -1) {
                if(bubble) bubble.style.transform = `scaleX(-1) translateY(-10px)`;
                if(zzzBubble) zzzBubble.style.transform = `scaleX(-1) translateY(-10px)`;
            } else {
                if(bubble) bubble.style.transform = `scaleX(1) translateY(-10px)`;
                if(zzzBubble) zzzBubble.style.transform = `scaleX(1) translateY(-10px)`;
            }
            
            requestAnimationFrame(updateCat);
        }

        // Logic for roaming strictly in their floor corner
        setInterval(() => {
            if (!isPlaying && !isMoving) {
                // If they are sleeping, they have a smaller chance to wake up
                let walkChance = isSleeping ? 0.1 : 0.4;
                
                if (Math.random() < walkChance) {
                    isSleeping = false;
                    const zzzBubble = catContainer.querySelector('.cat-zzz');
                    if (zzzBubble) zzzBubble.style.display = 'none';
                    catContainer.classList.remove('sitting');
                    catContainer.classList.remove('sleeping');
                    
                    if (corner === 'left') {
                        targetX = padding + Math.random() * widthLimit;
                    } else {
                        targetX = window.innerWidth - padding - 60 - Math.random() * widthLimit;
                    }
                }
            }
        }, 4000 + Math.random() * 2000);

        // Clicking a cat plays with them!
        catContainer.addEventListener('click', () => {
            if (isPlaying) return;
            
            isPlaying = true;
            isSleeping = false;
            catContainer.classList.add('playing');
            catContainer.classList.remove('sitting');
            catContainer.classList.remove('sleeping');
            catContainer.classList.remove('walking');
            
            // Randomly turn around or flip
            if (Math.random() > 0.5) {
                direction = direction * -1;
            }
            
            const bubble = catContainer.querySelector('.cat-speech-bubble');
            if (bubble) bubble.style.display = 'block';
            
            const zzzBubble = catContainer.querySelector('.cat-zzz');
            if (zzzBubble) zzzBubble.style.display = 'none';
            
            setTimeout(() => {
                isPlaying = false;
                catContainer.classList.remove('playing');
                if (bubble) bubble.style.display = 'none';
            }, 2000);
        });

        // Start animation loop
        updateCat();
    }
    
    // 1. Classic White Cat (Left)
    createCat(1, 'left', { body: '#f8f9fa', leg: '#e9ecef', eye: '#0a0a0a', ear: '#ff99c2' }, 'Asteroid Destroyer');
    
    // 2. Midnight Black Cat (Right)
    createCat(2, 'right', { body: '#212529', leg: '#343a40', eye: '#ffca28', ear: '#495057' }, 'Planet Eater');
    
    // 3. Orange Tabby (Right)
    createCat(3, 'right', { body: '#ff9800', leg: '#f57c00', eye: '#0a0a0a', ear: '#ffcc80' }, 'World Ender');
});
