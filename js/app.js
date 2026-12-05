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
// Revisa el nombre. Devuelve el mensaje de error, o "" si está bien.
function validarNombre(texto) {
  const nombre = texto.trim();
  if (nombre === "") {
    return "Escribe tu nombre completo.";
  }
  if (nombre.length < 3) {
    return "El nombre debe tener al menos 3 letras.";
  }
  if (!/[a-zA-ZÀ-ÿ]/.test(nombre)) {
    return "El nombre debe contener letras.";
  }
  return "";
}

// Revisa el correo. Devuelve el mensaje de error, o "" si está bien.
function validarCorreo(texto) {
  const correo = texto.trim();
  if (correo === "") {
    return "Escribe tu correo electrónico.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    return "Escribe un correo válido, por ejemplo ana@correo.com.";
  }
  return "";
}

// Aplica una validación a un campo: muestra o limpia el error.
// Devuelve true si el campo está bien.
function validarCampo(campo, funcionValidar) {
  const mensaje = funcionValidar(campo.value);
  if (mensaje === "") {
    limpiarError(campo);
    return true;
  }
  mostrarError(campo, mensaje);
  return false;
}

// Muestra el mensaje de confirmación después de enviar sin errores.
// No se guarda nada ni se envía ningún correo real.
function mostrarConfirmacion(contenedor, nombre, correo) {
  contenedor.textContent = "";

  const titulo = document.createElement("h2");
  titulo.textContent = "¡Preferencias registradas!";

  const mensaje = document.createElement("p");
  mensaje.textContent =
    "Gracias, " + nombre + ". Anotamos tu solicitud de alertas para " + correo + ".";

  const aviso = document.createElement("p");
  aviso.className = "nota";
  aviso.textContent =
    "Esto es solo una demostración: no se guarda información ni se envían correos reales.";

  contenedor.append(titulo, mensaje, aviso);
  contenedor.hidden = false;
}

// Conecta la validación con el formulario de registro.html
function iniciarFormulario() {
  const formulario = document.getElementById("formulario-alertas");
  const confirmacion = document.getElementById("confirmacion");

  if (!formulario || !confirmacion) {
    return; // estamos en otra página
  }

  const campoNombre = document.getElementById("nombre");
  const campoCorreo = document.getElementById("correo");

  // Mientras el usuario corrige, se revisa el campo al salir de él
  // y se quita el error en cuanto vuelve a escribir.
  campoNombre.addEventListener("blur", function () {
    validarCampo(campoNombre, validarNombre);
  });
  campoCorreo.addEventListener("blur", function () {
    validarCampo(campoCorreo, validarCorreo);
  });
  campoNombre.addEventListener("input", function () {
    if (campoNombre.classList.contains("campo-invalido")) {
      validarCampo(campoNombre, validarNombre);
    }
  });
  campoCorreo.addEventListener("input", function () {
    if (campoCorreo.classList.contains("campo-invalido")) {
      validarCampo(campoCorreo, validarCorreo);
    }
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // evita que la página se recargue

    const nombreValido = validarCampo(campoNombre, validarNombre);
    const correoValido = validarCampo(campoCorreo, validarCorreo);

    if (!nombreValido || !correoValido) {
      confirmacion.hidden = true;
      // Lleva el cursor al primer campo con error
      (nombreValido ? campoCorreo : campoNombre).focus();
      return;
    }

    mostrarConfirmacion(
      confirmacion,
      campoNombre.value.trim(),
      campoCorreo.value.trim()
    );
    formulario.reset();
    confirmacion.scrollIntoView({ behavior: "smooth", block: "center" });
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
