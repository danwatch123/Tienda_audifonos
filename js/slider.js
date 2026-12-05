/* PLUGIN DE JQUERY: bxSlider
   $(document).ready() → espera a que la página (el HTML) termine
   de cargar y recién ahí activa el plugin. */
$(document).ready(function () {

    /* $('.slider') → selecciona la lista con clase "slider".
       .bxSlider({...}) → convierte la lista en un carrusel de fotos. */
    $('.slider').bxSlider({
        auto: true,           // las fotos pasan solas
        pause: 3000,          // cada foto se queda 3 segundos (3000 ms)
        speed: 600,           // la transición dura 0.6 segundos
        mode: 'fade',         // efecto: una foto se desvanece y aparece la otra
        captions: true,       // muestra el texto del atributo title de cada foto
        pager: true,          // puntitos de abajo para elegir una foto
        controls: true,       // flechas de anterior / siguiente
        autoHover: true,      // se detiene cuando el mouse está encima
        adaptiveHeight: true  // el alto se adapta a cada foto
    });

});