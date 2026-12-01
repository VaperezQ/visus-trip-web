/* ---------------------------------------------------------
   Turno 1 - Moisés: Funciones de apoyo
   --------------------------------------------------------- */
// Quita acentos y pasa a minúsculas para comparar textos.
// Ej.: normalizarTexto("España") devuelve "espana".
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

// Muestra un mensaje de error debajo de un campo del formulario.
function mostrarError(campo, mensaje) {
  const contenedorError = document.getElementById("error-" + campo.id);
  campo.classList.add("campo-invalido");
  campo.setAttribute("aria-invalid", "true");
  if (contenedorError) {
    contenedorError.textContent = mensaje;
    campo.setAttribute("aria-describedby", contenedorError.id);
  }
}

// Borra el mensaje de error de un campo.
function limpiarError(campo) {
  const contenedorError = document.getElementById("error-" + campo.id);
  campo.classList.remove("campo-invalido");
  campo.removeAttribute("aria-invalid");
  if (contenedorError) {
    contenedorError.textContent = "";
  }
}

/* ---------------------------------------------------------
   Turno 3 - Cristian: Validación del formulario
   --------------------------------------------------------- */
// (Cristian pega aquí su código)

/* ---------------------------------------------------------
   Turno 4 - Edinson: Filtro de búsqueda de destinos
   --------------------------------------------------------- */
// (Edinson pega aquí su código)

/* ---------------------------------------------------------
   Arranque
   --------------------------------------------------------- */

// Cada parte solo arranca si ya existe (así nadie rompe la página de otro).
document.addEventListener("DOMContentLoaded", function () {
  if (typeof iniciarFormulario === "function") {
    iniciarFormulario();
  }
  if (typeof iniciarBuscador === "function") {
    iniciarBuscador();
  }
});