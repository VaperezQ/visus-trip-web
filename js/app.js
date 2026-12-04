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
// Muestra solo los destinos que contienen el texto buscado.
// Devuelve cuántos destinos quedaron visibles.
function filtrarDestinos(texto, elementos) {
  const busqueda = normalizarTexto(texto);
  let visibles = 0;

  elementos.forEach(function (elemento) {
    const coincide = normalizarTexto(elemento.textContent).includes(busqueda);
    elemento.hidden = !coincide;
    if (coincide) {
      visibles++;
    }
  });

  return visibles;
}

// Escribe cuántos destinos se están mostrando.
function actualizarContador(contador, visibles, total) {
  contador.textContent = "Mostrando " + visibles + " de " + total + " destinos";
}

// Conecta el buscador con la lista de index.html
function iniciarBuscador() {
  const buscador = document.getElementById("buscar-destino");
  const lista = document.getElementById("lista-destinos");
  const contador = document.getElementById("contador-destinos");
  const sinResultados = document.getElementById("sin-resultados");

  if (!buscador || !lista || !contador || !sinResultados) {
    return; // estamos en otra página
  }

  const destinos = lista.querySelectorAll("li");

  actualizarContador(contador, destinos.length, destinos.length);

  buscador.addEventListener("input", function () {
    const visibles = filtrarDestinos(buscador.value, destinos);
    actualizarContador(contador, visibles, destinos.length);
    sinResultados.hidden = visibles > 0;
  });
}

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