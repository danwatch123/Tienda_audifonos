/* VALIDACIÓN DEL FORMULARIO DE CONTACTO (Bootstrap + jQuery)
   $(document).ready() → espera a que la página termine de cargar. */
$(document).ready(function () {

    /* Cuando se intenta ENVIAR el formulario que tiene la clase needs-validation */
    $('.needs-validation').on('submit', function (evento) {

        /* El sitio no tiene servidor: evitamos que la página se recargue */
        evento.preventDefault();

        /* checkValidity() revisa las reglas del HTML (required, pattern,
           minlength, min, max...) y devuelve true si TODO está bien. */
        if (this.checkValidity()) {
            /* Todo correcto: mostramos el mensaje de éxito (quitamos d-none),
               limpiamos el formulario y quitamos los colores de validación. */
            $('#mensajeEnviado').removeClass('d-none');
            this.reset();
            $(this).removeClass('was-validated');
        } else {
            /* Hay errores: escondemos el mensaje de éxito */
            $('#mensajeEnviado').addClass('d-none');
            /* was-validated → Bootstrap pinta de rojo los campos con error
               (y muestra su invalid-feedback) y de verde los correctos. */
            $(this).addClass('was-validated');
        }
    });

    /* Al presionar "Limpiar" también se quitan los colores y el mensaje */
    $('.needs-validation').on('reset', function () {
        $(this).removeClass('was-validated');
    });

});
