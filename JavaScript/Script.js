// Se crea una nueva instancia de Swiper y se le pasa el selector del contenedor
var swiper = new Swiper(".mySwiper-1", {
    slidesPerView:1, 
	// Espacio (en píxeles) entre cada slide
    spaceBetween: 30,
	// Hace que el carrusel se reinicie automáticamente al llegar al final (loop infinito)
    loop: true,
    loop: true, 
	// Configuración de la paginación (los puntitos debajo del carrusel)
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
	// Configuración de las flechas de navegación
    navigation: {
        nextEl:".swiper-button-next", 
        prevEl:".swiper-button-prev",
    }

})

