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
// Revisa que el correo tenga la forma nombre@dominio.ext
function esCorreoValido(correo) {
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return patron.test(correo.trim());
}

// Revisa que un campo obligatorio no esté vacío.
function validarObligatorio(campo, nombreCampo) {
  if (campo.value.trim() === "") {
    mostrarError(campo, "El campo " + nombreCampo + " es obligatorio.");
    return false;
  }
  limpiarError(campo);
  return true;
}

// Revisa el campo de correo: que no esté vacío y que tenga buen formato.
function validarCorreo(campo) {
  if (!validarObligatorio(campo, "correo electrónico")) {
    return false;
  }
  if (!esCorreoValido(campo.value)) {
    mostrarError(campo, "Escribe un correo válido, por ejemplo ana@correo.com.");
    return false;
  }
  limpiarError(campo);
  return true;
}

// Muestra el resumen de la alerta en lugar del formulario.
// Usa textContent (no innerHTML) para que nadie pueda meter código en la página.
function mostrarConfirmacion(contenedor, nombre, destino) {
  const textoDestino = destino.trim() === "" ? "cualquier destino" : destino.trim();

  const titulo = document.createElement("h2");
  titulo.textContent = "¡Gracias, " + nombre.trim() + "!";

  const mensaje = document.createElement("p");
  mensaje.textContent = "Registramos tu interés en ofertas para " + textoDestino + ".";

  const nota = document.createElement("p");
  nota.className = "nota";
  nota.textContent = "Es una demostración: no se guardan datos ni se envían correos.";

  contenedor.replaceChildren(titulo, mensaje, nota);
  contenedor.hidden = false;
}

// Conecta la validación con el formulario de registro.html
function iniciarFormulario() {
  const formulario = document.getElementById("formulario-alertas");
  if (!formulario) {
    return; // estamos en otra página
  }

  const campoNombre = document.getElementById("nombre");
  const campoCorreo = document.getElementById("correo");
  const confirmacion = document.getElementById("confirmacion");

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // evita que la página se recargue

    const nombreOk = validarObligatorio(campoNombre, "nombre");
    const correoOk = validarCorreo(campoCorreo);

    if (nombreOk && correoOk) {
      formulario.hidden = true;
      mostrarConfirmacion(confirmacion, campoNombre.value,
        document.getElementById("destino").value);
    } else {
      // Lleva el cursor al primer campo con error (ayuda con el teclado).
      const primerError = formulario.querySelector(".campo-invalido");
      if (primerError) {
        primerError.focus();
      }
    }
  });

  // Quita el error en cuanto el usuario corrige el campo.
  campoNombre.addEventListener("input", function () {
    limpiarError(campoNombre);
  });
  campoCorreo.addEventListener("input", function () {
    limpiarError(campoCorreo);
  });
}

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