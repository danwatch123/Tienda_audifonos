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
            /* Todo correcto: limpiamos el formulario, quitamos los colores
               de validación y AVISAMOS que el formulario es válido.
               trigger('formularioValido') → lanza un evento propio que
               escucha js/alerta.js para mostrar la alerta de SweetAlert2. */
            this.reset();
            $(this).removeClass('was-validated');
            $(this).trigger('formularioValido');
        } else {
            /* Hay errores: was-validated → Bootstrap pinta de rojo los campos
               con error (y muestra su invalid-feedback) y de verde los correctos.
               Luego avisamos que hay errores con otro evento propio. */
            $(this).addClass('was-validated');
            $(this).trigger('formularioConErrores');
        }
    });

    /* Al presionar "Limpiar" también se quitan los colores */
    $('.needs-validation').on('reset', function () {
        $(this).removeClass('was-validated');
    });

});
