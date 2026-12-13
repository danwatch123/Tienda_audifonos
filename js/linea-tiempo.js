/* PLUGIN: jQuery Timelinr
   Convierte dos listas (#dates y #issues) en una línea de tiempo:
   al elegir un año, la historia de ese año se desliza a la vista.
   $(document).ready() → espera a que la página termine de cargar. */
$(document).ready(function () {

    /* El plugin necesita saber el ancho de cada historia en píxeles.
       Medimos el ancho del contenedor (#timeline) y se lo damos a cada
       historia (#issues li). Así funciona igual en celular y en computadora. */
    var ancho = $('#timeline').width();
    $('#issues li').width(ancho);

    /* Activamos el plugin con sus opciones */
    $().timelinr({
        orientation: 'horizontal',   // línea de tiempo horizontal
        containerDiv: '#timeline',   // contenedor
        datesDiv: '#dates',          // lista de años
        issuesDiv: '#issues',        // lista de historias
        prevButton: '#prev',         // flecha "anterior"
        nextButton: '#next',         // flecha "siguiente"
        issuesSpeed: 300,            // la historia se desliza en 0.3 segundos
        issuesTransparency: 0.2,     // las historias que no se ven quedan transparentes
        issuesTransparencySpeed: 700, // la historia elegida aparece en 0.7 segundos
                                      // (debe ser MAYOR que issuesSpeed para que quede visible)
        arrowKeys: 'true',           // también se maneja con las flechas del teclado
        autoPlay: 'true',            // avanza sola...
        autoPlayPause: 4000          // ...cada 4 segundos
    });

});
