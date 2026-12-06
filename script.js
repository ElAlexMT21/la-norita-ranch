// Aviso automático del chofer de los domingos

const fechaReferencia = new Date(2026, 11, 6);

// Obtener la fecha actual
const hoy = new Date();

// Calcular el próximo domingo
const diasRestantes = (7 - hoy.getDay()) % 7;

const domingo = new Date(hoy);
domingo.setDate(hoy.getDate() + diasRestantes);

// Calcular las semanas transcurridas
const diferencia = Math.floor(
    (Date.UTC(domingo.getFullYear(), domingo.getMonth(), domingo.getDate()) -
    Date.UTC(fechaReferencia.getFullYear(), fechaReferencia.getMonth(), fechaReferencia.getDate()))
    / (1000 * 60 * 60 * 24 * 7)
);

// Determinar qué ruta trabaja
let chofer;

if (diferencia % 2 === 0) {
    chofer = "Ruta 1";
} else {
    chofer = "Ruta 2";
}

// Mostrar el aviso en la página
const avisoDomingo = document.getElementById("chofer-domingo");

if (avisoDomingo) {
    avisoDomingo.textContent =
        "Este domingo estará trabajando: " + chofer;
}


// Confirmación del formulario de contacto

const parametros = new URLSearchParams(window.location.search);

const resultado = parametros.get("mensaje");

if (resultado === "ok") {

    alert("¡Gracias por contactarnos! Tu mensaje se guardó correctamente.");

} else if (resultado === "error") {

    alert("No se pudo guardar tu mensaje. Revisa los datos e inténtalo nuevamente.");

}

// Limpiar el resultado de la dirección
if (resultado) {

    history.replaceState(
        null,
        "",
        window.location.pathname + window.location.hash
    );

}