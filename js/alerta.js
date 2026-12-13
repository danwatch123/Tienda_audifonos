/* PLUGIN: SweetAlert2
   Muestra ventanas de aviso bonitas y animadas en lugar del alert()
   del navegador. Se activa con Swal.fire({ ...opciones... }).
   $(document).ready() → espera a que la página termine de cargar. */
$(document).ready(function () {

    /* Escuchamos el evento 'formularioValido' que lanza js/validacion.js
       cuando el formulario está completo y correcto. */
    $('.needs-validation').on('formularioValido', function () {
        Swal.fire({
            icon: 'success',                          // ícono de check verde animado
            title: '¡Consulta enviada!',              // título de la ventana
            text: 'Gracias por escribirnos. Te responderemos en menos de 24 horas.',
            confirmButtonText: 'Aceptar',             // texto del botón
            confirmButtonColor: '#7C3AED'             // botón violeta (color primario)
        });
    });

    /* Escuchamos el evento 'formularioConErrores': faltan datos o están mal. */
    $('.needs-validation').on('formularioConErrores', function () {
        Swal.fire({
            icon: 'error',                            // ícono de X roja animado
            title: 'Faltan datos',
            text: 'Revisa los campos marcados en rojo.',
            confirmButtonText: 'Revisar',
            confirmButtonColor: '#EC4899'             // botón rosado (color de acento)
        });
    });

    /* Botón "Limpiar": antes de borrar todo, pedimos confirmación. */
    $('.needs-validation button[type="reset"]').on('click', function (evento) {
        evento.preventDefault();                      // no borra todavía
        var formulario = $(this).closest('form')[0];  // el formulario de este botón

        Swal.fire({
            icon: 'question',
            title: '¿Borrar todo lo escrito?',
            showCancelButton: true,                   // muestra también "Cancelar"
            confirmButtonText: 'Sí, borrar',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#7C3AED',
            cancelButtonColor: '#1E1B4B'
        }).then(function (resultado) {
            /* Solo si el usuario eligió "Sí, borrar" se limpia el formulario */
            if (resultado.isConfirmed) {
                formulario.reset();
            }
        });
    });

});
