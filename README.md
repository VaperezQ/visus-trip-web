# Visus Trip · Proyecto ISW-306 (Desarrollo de Aplicaciones Web)

Sitio de ofertas de viaje y alertas de vuelos desde República Dominicana.

- **Fase 1:** maquetación con HTML5 semántico y CSS.
- **Fase 2:** interactividad con JavaScript: formulario validado y buscador de destinos.

## Archivos

- `index.html`: página de inicio, con el buscador de destinos
- `registro.html`: formulario para recibir alertas, validado con JavaScript
- `css/estilos.css`: hoja de estilos externa compartida
- `js/app.js`: archivo JavaScript externo enlazado en las dos páginas
- `img/`: imágenes del sitio
- `evidencias/`: capturas de las pruebas de cada fase

## Fase 2 · JavaScript (`js/app.js`)

| Función | Qué hace |
| --- | --- |
| `normalizarTexto(texto)` | Quita acentos y pasa a minúsculas para comparar textos |
| `mostrarError(campo, mensaje)` | Muestra el mensaje de error debajo de un campo |
| `limpiarError(campo)` | Borra el mensaje de error de un campo |
| `validarNombre(texto)` | Revisa que el nombre esté escrito, tenga al menos 3 caracteres y lleve letras |
| `validarCorreo(texto)` | Revisa que el correo esté escrito y tenga formato válido |
| `validarCampo(campo, funcionValidar)` | Aplica una validación y muestra o quita el error |
| `mostrarConfirmacion(contenedor, nombre, correo)` | Muestra el mensaje de gracias al enviar sin errores |
| `filtrarDestinos(texto, elementos)` | Muestra solo los destinos que contienen el texto buscado |
| `actualizarContador(contador, visibles, total)` | Indica cuántos destinos se están mostrando |
| `iniciarFormulario()` / `iniciarBuscador()` | Conectan las funciones con cada página |

### Cómo probarlo

1. Abre `registro.html` y pulsa **Enviar preferencias** sin escribir nada: aparecen los errores debajo de Nombre y Correo.
2. Escribe un correo sin dominio, como `ana@correo`: aparece el error de formato.
3. Completa los datos correctamente: aparece la confirmación.
4. Abre `index.html` y escribe en **Buscar destino** (por ejemplo, `espana`): la lista se filtra y el contador cambia.

## Ramas

- `fase-1-maquetacion`: trabajo de la fase 1
- `fase-2-javascript`: trabajo de la fase 2
- `main`: versión final, se actualiza solo mediante Pull Request aprobado

## Equipo · Grupo 1

| Integrante | Fase 1 | Fase 2 |
| --- | --- | --- |
| Ricardo Argely Burgos Made | Líder · contenido de la página de inicio | Líder · aprobación del Pull Request final |
| Virgilio Alberto Pérez Quezada | GitHub, ClickUp, integración, estilos generales e informe | GitHub, ClickUp, guía, integración e informe |
| Juan Del Carmen Domínguez Jáquez | Encabezado, menú y pie de página | HTML para la validación y el buscador |
| Cristian De Los Santos De Los Santos | Formulario de registro | Validación del formulario |
| Lía Esther Fernández Díaz | Estilos del formulario | Estilos de errores, confirmación y buscador |
| Edinson Rodríguez Nolasco | Diseño adaptable y revisión | Buscador de destinos |
| Moisés De Jesús Vargas Moreaux | — | Archivo `js/app.js` y funciones de apoyo |
| Ronny Ramírez Montilla | — | Pruebas en celular, tableta y computadora, y uso con teclado |
