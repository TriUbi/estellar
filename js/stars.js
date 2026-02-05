// Crear estrellas animadas
function createStars() {
    const starsContainer = document.getElementById('starsContainer');
    const numStars = 50; // Reducido de 150 a 50

    // Crear estrellas blancas
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Tamaño aleatorio
        const size = Math.random() * 2 + 1;
        if (size < 1.5) {
            star.classList.add('small');
        } else if (size < 2) {
            star.classList.add('medium');
        } else {
            star.classList.add('large');
        }
        
        // Posición aleatoria
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        
        // Animación aleatoria más lenta
        const delay = Math.random() * 4;
        const duration = Math.random() * 3 + 3;
        star.style.animationDelay = delay + 's';
        star.style.animationDuration = duration + 's';
        
        // Movimiento flotante más sutil
        const floatDuration = Math.random() * 40 + 30;
        star.style.animation = `twinkle ${duration}s infinite, float ${floatDuration}s infinite ease-in-out`;
        
        starsContainer.appendChild(star);
    }
}

// Función para actualizar posición de estrellas (efecto parallax más sutil)
function updateStarPositions() {
    const stars = document.querySelectorAll('.star');
    const mouseX = window.innerWidth / 2;
    const mouseY = window.innerHeight / 2;
    
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - mouseX) * 0.003; // Reducido de 0.01 a 0.003
        const moveY = (e.clientY - mouseY) * 0.003;
        
        stars.forEach((star, index) => {
            const speed = (index % 3 + 1) * 0.2; // Reducido de 0.5 a 0.2
            const x = parseFloat(star.style.left) + moveX * speed;
            const y = parseFloat(star.style.top) + moveY * speed;
            
            star.style.left = x + '%';
            star.style.top = y + '%';
        });
    });
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    createStars();
    updateStarPositions();
    
    // Añadir efecto de parallax al scroll (más sutil)
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const stars = document.querySelectorAll('.star');
        
        stars.forEach((star, index) => {
            const speed = (index % 5 + 1) * 0.03; // Reducido de 0.1 a 0.03
            const yPos = -(scrolled * speed);
            star.style.transform = `translateY(${yPos}px)`;
        });
    });
});

