// Carrusel optimizado para móviles
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del carrusel
    const carousel = document.querySelector('.carousel');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const indicators = document.querySelectorAll('.indicator');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;
    let isTransitioning = false;
    
    // Actualizar carrusel
    function updateCarousel(direction = 'next') {
        if (isTransitioning) return;
        
        isTransitioning = true;
        
        // Remover clase active del slide actual
        slides[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        
        // Calcular nuevo slide
        if (direction === 'next') {
            currentSlide = (currentSlide + 1) % totalSlides;
        } else {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        }
        
        // Aplicar transformación
        carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Agregar clase active al nuevo slide
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
        
        // Resetear intervalo
        resetInterval();
        
        // Permitir nueva transición después de 500ms
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    }
    
    // Botón siguiente
    nextBtn.addEventListener('click', () => {
        updateCarousel('next');
    });
    
    // Botón anterior
    prevBtn.addEventListener('click', () => {
        updateCarousel('prev');
    });
    
    // Indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            if (index !== currentSlide && !isTransitioning) {
                isTransitioning = true;
                
                slides[currentSlide].classList.remove('active');
                indicators[currentSlide].classList.remove('active');
                
                currentSlide = index;
                carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
                
                slides[currentSlide].classList.add('active');
                indicators[currentSlide].classList.add('active');
                
                resetInterval();
                
                setTimeout(() => {
                    isTransitioning = false;
                }, 500);
            }
        });
    });
    
    // Reiniciar intervalo
    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }
    
    // Iniciar intervalo
    function startInterval() {
        slideInterval = setInterval(() => {
            updateCarousel('next');
        }, 5000);
    }
    
    // Iniciar carrusel
    updateCarousel();
    startInterval();
    
    // Contador para el año nuevo
    function updateCountdown() {
        const now = new Date();
        let targetYear = 2026;
        
        if (now.getFullYear() >= 2026) {
            targetYear = 2027;
        }
        
        const newYear = new Date(targetYear, 0, 1, 0, 0, 0);
        const timeDiff = newYear - now;
        
        if (timeDiff > 0) {
            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
            
            document.getElementById('days').textContent = days.toString().padStart(2, '0');
            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        } else {
            document.querySelector('.countdown h3').innerHTML = '<i class="fas fa-champagne-glasses"></i> ¡Feliz Año Nuevo 2026!';
            document.querySelector('.countdown-container').innerHTML = 
                '<div class="countdown-item" style="background: linear-gradient(135deg, #FF6B6B, #4ECDC4);">' +
                '<span style="color: white; font-size: 3rem;">🎉</span>' +
                '<p style="color: white;">¡Feliz 2026!</p>' +
                '</div>';
        }
    }
    
    // Actualizar contador
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Verificar imágenes
    function checkImages() {
        const images = document.querySelectorAll('.slide-image');
        const backupImages = [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Familia
            'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Pareja
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Padre-hija
            'https://images.unsplash.com/photo-1494790108755-2616c113a1c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'  // Madre-hija
        ];
        
        images.forEach((img, index) => {
            const originalSrc = img.src;
            const testImg = new Image();
            
            testImg.onload = function() {
                console.log(`✅ Imagen ${index + 1} cargada correctamente`);
            };
            
            testImg.onerror = function() {
                console.warn(`❌ Imagen ${index + 1} no encontrada: ${originalSrc}`);
                img.src = backupImages[index];
                img.classList.add('error');
                img.alt = 'Imagen de respaldo';
            };
            
            testImg.src = originalSrc;
        });
    }
    
    // Verificar imágenes después de cargar la página
    setTimeout(checkImages, 1000);
    
    // Soporte para touch en móviles
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    carousel.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const difference = touchStartX - touchEndX;
        
        if (Math.abs(difference) > swipeThreshold) {
            if (difference > 0) {
                // Deslizó hacia la izquierda (siguiente)
                updateCarousel('next');
            } else {
                // Deslizó hacia la derecha (anterior)
                updateCarousel('prev');
            }
        }
    }
    
    // Efecto de confeti en interacción
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('icon') || e.target.closest('.icon')) {
            createConfetti();
        }
    });
    
    function createConfetti() {
        const colors = ['#FF6B6B', '#4ECDC4', '#FFEAA7', '#45B7D1', '#96CEB4'];
        
        for (let i = 0; i < 15; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.animationDuration = Math.random() * 2 + 1 + 's';
            confetti.style.opacity = '0.9';
            confetti.style.zIndex = '1000';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.remove();
                }
            }, 3000);
        }
    }
});