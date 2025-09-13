// Espera a que todo el contenido del DOM esté cargado
window.addEventListener("DOMContentLoaded", () => {
    const mensaje = document.getElementById("mensaje-exito");
    const params = new URLSearchParams(window.location.search);

    // Inicializa el mensaje en oculto
    mensaje.style.display = "none";

    // Verifica el parámetro "success"
    if (params.get("success") === "true") {
        mensaje.style.display = "block";
        mensaje.style.color = "green";
        mensaje.textContent = "¡Inscripción registrada con éxito!";
    }

    // Verifica el parámetro "yaInscrito" (en caso de que quieras mostrar este mensaje)
    if (params.get("error") === "bailarinYaInscrito") {
        mensaje.style.display = "block";
        mensaje.style.color = "orange";
        mensaje.textContent = "Ya estás inscrito en este curso.";
    }

    // Verifica el parámetro "error" para el curso no encontrado
    if (params.get("error") === "cursoNoEncontrado") {
        mensaje.style.display = "block";
        mensaje.style.color = "red";
        mensaje.textContent = "Error: el curso seleccionado no existe.";
    }

    
});
