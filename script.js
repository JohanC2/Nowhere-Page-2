document.addEventListener('DOMContentLoaded', function() {
    // Funcionalidad para menús desplegables con mouseover/mouseout y soporte táctil
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        let isOpen = false;
        
        // Prevenir que el enlace principal navegue
        toggle.addEventListener('click', function(e) {
            // En móvil, permitir navegación directa
            if (window.innerWidth <= 600) {
                // No prevenir navegación en móvil, dejar que funcione como enlace normal
                return;
            }
            
            e.preventDefault();
            
            // Alternar el estado del menú en dispositivos desktop
            isOpen = !isOpen;
            if (isOpen) {
                // Cerrar otros menús primero
                dropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        const otherMenu = otherDropdown.querySelector('.dropdown-menu');
                        otherMenu.style.opacity = '0';
                        otherMenu.style.visibility = 'hidden';
                        otherMenu.style.transform = 'translateY(-10px)';
                    }
                });
                menu.style.opacity = '1';
                menu.style.visibility = 'visible';
                menu.style.transform = 'translateY(0)';
            } else {
                menu.style.opacity = '0';
                menu.style.visibility = 'hidden';
                menu.style.transform = 'translateY(-10px)';
            }
        });
        
        // Mostrar menú al pasar el mouse (para desktop)
        dropdown.addEventListener('mouseover', function() {
            if (window.innerWidth > 600) {
                menu.style.opacity = '1';
                menu.style.visibility = 'visible';
                menu.style.transform = 'translateY(0)';
            }
        });
        
        // Ocultar menú al quitar el mouse (para desktop)
        dropdown.addEventListener('mouseout', function() {
            if (window.innerWidth > 600) {
                menu.style.opacity = '0';
                menu.style.visibility = 'hidden';
                menu.style.transform = 'translateY(-10px)';
            }
        });
        
        // Soporte para teclado
        toggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                // En móvil, permitir navegación directa
                if (window.innerWidth <= 600) {
                    return;
                }
                
                e.preventDefault();
                
                const isVisible = menu.style.visibility === 'visible';
                if (isVisible) {
                    menu.style.opacity = '0';
                    menu.style.visibility = 'hidden';
                    menu.style.transform = 'translateY(-10px)';
                    isOpen = false;
                } else {
                    // Cerrar otros menús primero
                    dropdowns.forEach(otherDropdown => {
                        if (otherDropdown !== dropdown) {
                            const otherMenu = otherDropdown.querySelector('.dropdown-menu');
                            otherMenu.style.opacity = '0';
                            otherMenu.style.visibility = 'hidden';
                            otherMenu.style.transform = 'translateY(-10px)';
                        }
                    });
                    menu.style.opacity = '1';
                    menu.style.visibility = 'visible';
                    menu.style.transform = 'translateY(0)';
                    isOpen = true;
                }
            }
        });
    });
    
    // Funcionalidad para mensaje personalizado basado en la hora del día
    function updatePersonalizedMessage() {
        const messageContainer = document.getElementById('time-based-message');
        const messageHeading = document.getElementById('message-heading');
        if (!messageContainer || !messageHeading) return;
        
        const hour = new Date().getHours();
        const dayOfWeek = new Date().getDay();
        
        // Lista de bandas disponibles
        const bands = [
            'The Beatles', 'The Rolling Stones', 'Led Zeppelin', 'Queen',
            'The Clash', 'Sex Pistols', 'The Damned', 'Buzzcocks',
            'Oasis', 'Blur', 'Suede', 'Pulp', 'The Smiths',
            'Franz Ferdinand', 'The Killers', 'The Libertines'
        ];
        
        // Seleccionar banda aleatoria
        const randomBand = bands[Math.floor(Math.random() * bands.length)];
        
        // Actualizar el título con referencia a la banda
        messageHeading.textContent = `Recomendación del Día: ${randomBand}`;
        
        let message = '';
        let greeting = '';
        
        // Determinar saludo según la hora
        if (hour >= 5 && hour < 12) {
            greeting = 'Buenos días';
        } else if (hour >= 12 && hour < 18) {
            greeting = 'Buenas tardes';
        } else {
            greeting = 'Buenas noches';
        }
        
        // Mensaje especial para fines de semana
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            message = `${greeting}! El fin de semana es perfecto para disfrutar de <span class="band-name">${randomBand}</span>. ¡Que la música te acompañe este fin de semana!`;
        } else {
            message = `${greeting}! Es hora de escuchar <span class="band-name">${randomBand}</span> y recargar energías para el día.`;
        }
        
        messageContainer.innerHTML = message;
    }
    
    // Actualizar mensaje al cargar la página
    updatePersonalizedMessage();
    
    // Actualizar mensaje cada minuto
    setInterval(updatePersonalizedMessage, 60000);
    
    // Funcionalidad para slider de imágenes
    const sliderWrapper = document.querySelector('.slider-wrapper');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    
    if (sliderWrapper && slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;
        
        // Función para ir a una diapositiva específica
        function goToSlide(slideIndex) {
            if (slideIndex < 0) {
                slideIndex = slides.length - 1;
            } else if (slideIndex >= slides.length) {
                slideIndex = 0;
            }
            
            currentSlide = slideIndex;
            sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Actualizar puntos indicadores
            dots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        // Función para siguiente diapositiva
        function nextSlide() {
            goToSlide(currentSlide + 1);
        }
        
        // Función para diapositiva anterior
        function prevSlide() {
            goToSlide(currentSlide - 1);
        }
        
        // Iniciar intervalo automático
        function startSlideInterval() {
            slideInterval = setInterval(nextSlide, 5000); // Cambiar cada 5 segundos
        }
        
        // Detener intervalo automático
        function stopSlideInterval() {
            clearInterval(slideInterval);
        }
        
        // Event listeners para botones
        prevBtn.addEventListener('click', function() {
            stopSlideInterval();
            prevSlide();
            startSlideInterval();
        });
        
        nextBtn.addEventListener('click', function() {
            stopSlideInterval();
            nextSlide();
            startSlideInterval();
        });
        
        // Event listeners para puntos indicadores
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                stopSlideInterval();
                goToSlide(index);
                startSlideInterval();
            });
        });
        
        // Soporte para teclado
        prevBtn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        nextBtn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        dots.forEach(dot => {
            dot.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });
        
        // Pausar slider cuando el mouse está sobre él
        const sliderContainer = document.querySelector('.slider-container');
        sliderContainer.addEventListener('mouseenter', stopSlideInterval);
        sliderContainer.addEventListener('mouseleave', startSlideInterval);
        
        // Iniciar slider automático
        startSlideInterval();
    }
    
    // Funcionalidad para el carrusel de artistas
    const artistContainer = document.querySelector('.artist-circles-container');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');
    
    if (artistContainer && leftArrow && rightArrow) {
        // Calcular el desplazamiento basado en el ancho de los elementos
        const scrollAmount = function() {
            const firstCircle = artistContainer.querySelector('.artist-circle');
            if (firstCircle) {
                const circleWidth = firstCircle.offsetWidth;
                const gap = 20; // El gap definido en CSS
                return circleWidth + gap;
            }
            return 90; // Valor por defecto si no se puede calcular
        };
        
        // Función para desplazar a la izquierda con loop infinito
        leftArrow.addEventListener('click', function() {
            const currentScroll = artistContainer.scrollLeft;
            const maxScroll = artistContainer.scrollWidth - artistContainer.clientWidth;
            
            if (currentScroll <= 0) {
                // Si estamos al inicio, saltar al final
                artistContainer.scrollTo({
                    left: maxScroll,
                    behavior: 'smooth'
                });
            } else {
                // Desplazamiento normal a la izquierda
                artistContainer.scrollBy({
                    left: -scrollAmount(),
                    behavior: 'smooth'
                });
            }
        });
        
        // Función para desplazar a la derecha con loop infinito
        rightArrow.addEventListener('click', function() {
            const currentScroll = artistContainer.scrollLeft;
            const maxScroll = artistContainer.scrollWidth - artistContainer.clientWidth;
            
            if (currentScroll >= maxScroll) {
                // Si estamos al final, saltar al inicio
                artistContainer.scrollTo({
                    left: 0,
                    behavior: 'smooth'
                });
            } else {
                // Desplazamiento normal a la derecha
                artistContainer.scrollBy({
                    left: scrollAmount(),
                    behavior: 'smooth'
                });
            }
        });
        
        // Soporte para navegación por teclado
        leftArrow.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        rightArrow.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // Actualizar estado de los botones para scroll infinito
        function updateArrowStates() {
            // Con scroll infinito, las flechas nunca se deshabilitan
            leftArrow.disabled = false;
            rightArrow.disabled = false;
            
            // Mantener opacidad completa ya que siempre están activas
            leftArrow.style.opacity = '1';
            rightArrow.style.opacity = '1';
        }
        
        // Verificar estado inicial y actualizar en cada scroll
        updateArrowStates();
        artistContainer.addEventListener('scroll', updateArrowStates);
        
        // Manejar redimensionamiento de ventana
        window.addEventListener('resize', function() {
            updateArrowStates();
        });
    }
    
    // Funcionalidad para los iconos de estilos
    const iconBoxes = document.querySelectorAll('.icon-box');
    iconBoxes.forEach(box => {
        box.addEventListener('click', function() {
            const styleName = this.parentElement.querySelector('p').textContent;
            // Aquí podrías agregar navegación a una página de estilo específico
            console.log(`Navegando a estilo: ${styleName}`);
            // Por ahora, solo mostraremos una alerta como ejemplo
            alert(`Explorando el estilo ${styleName}`);
        });
        
        // Soporte para teclado
        box.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Funcionalidad para los círculos de artistas
    const artistCircles = document.querySelectorAll('.artist-circle');
    artistCircles.forEach(circle => {
        circle.addEventListener('click', function() {
            const artistName = this.querySelector('img').alt;
            // Aquí podrías agregar navegación a una página de artista específico
            console.log(`Navegando a artista: ${artistName}`);
        });
        
        // Hacer los círculos enfocables con tab
        circle.setAttribute('tabindex', '0');
        
        // Soporte para teclado
        circle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
});