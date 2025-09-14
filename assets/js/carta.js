        // Crear pétalos que caen
        function createPetals() {
            const petalsContainer = document.getElementById('petals');
            const colors = ['#ffeb3b', '#ffd54f', '#ffc107', '#ffb300', '#ffa000'];
            
            for (let i = 0; i < 30; i++) {
                const petal = document.createElement('div');
                petal.classList.add('petal');
                
                // Tamaño aleatorio
                const size = Math.random() * 15 + 5;
                petal.style.width = `${size}px`;
                petal.style.height = `${size}px`;
                
                // Posición inicial aleatoria
                petal.style.left = `${Math.random() * 100}vw`;
                petal.style.top = `${-size}px`;
                
                // Color aleatorio
                petal.style.background = colors[Math.floor(Math.random() * colors.length)];
                
                // Duración de animación aleatoria
                const duration = Math.random() * 10 + 5;
                petal.style.animationDuration = `${duration}s, ${duration/5}s`;
                
                // Retraso aleatorio
                petal.style.animationDelay = `${Math.random() * 5}s`;
                
                petalsContainer.appendChild(petal);
                
                // Reiniciar la posición cuando el pétalo llega al final
                setTimeout(() => {
                    petal.style.top = `${-size}px`;
                    petal.style.left = `${Math.random() * 100}vw`;
                }, duration * 1000);
            }
        }
        
        // Crear corazones flotantes
        function createHearts() {
            const heartsContainer = document.getElementById('hearts');
            
            for (let i = 0; i < 20; i++) {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.innerHTML = '💖';
                
                // Posición aleatoria
                heart.style.left = `${Math.random() * 100}vw`;
                heart.style.top = `${Math.random() * 100}vh`;
                
                // Tamaño aleatorio
                heart.style.fontSize = `${Math.random() * 15 + 10}px`;
                
                // Duración de animación aleatoria
                const duration = Math.random() * 4 + 4;
                heart.style.animationDuration = `${duration}s`;
                
                // Retraso aleatorio
                heart.style.animationDelay = `${Math.random() * 2}s`;
                
                heartsContainer.appendChild(heart);
            }
        }
        
        // Inicializar cuando se carga la página
        window.onload = function() {
            createPetals();
            createHearts();
        };


        const music = document.getElementById("bg-music");
  const musicBtn = document.querySelector(".music-control");
  let isPlaying = false;

  function toggleMusic() {
    if (isPlaying) {
      music.pause();
      musicBtn.classList.remove("playing");
      musicBtn.innerHTML = "🎵";
    } else {
      music.play();
      musicBtn.classList.add("playing");
      musicBtn.innerHTML = "⏸️";
    }
    isPlaying = !isPlaying;
  }