# Turno 3 - Cristian De Los Santos De Los Santos

## Validación del formulario

Implementación en `js/app.js`, sección del Turno 3. `registro.html` y `css/estilos.css` no se modificaron.

- `validarNombre(texto)` y `validarCorreo(texto)`: devuelven el mensaje de error, o una cadena vacía si el valor es correcto.
- `validarCampo(campo, funcionValidar)`: aplica una validación y usa `mostrarError` y `limpiarError` del Turno 1.
- `mostrarConfirmacion(contenedor, nombre, correo)`: escribe el mensaje en `#confirmacion` con `textContent` (no se interpreta HTML).
- `iniciarFormulario()`: conecta el formulario. Usa `preventDefault()` para que la página no se recargue. Ya estaba prevista en el arranque de `app.js`.

Reglas: el nombre es obligatorio, con al menos 3 caracteres y con letras. El correo es obligatorio y debe tener formato válido. Cada campo se revisa al salir de él, y el error se quita al corregirlo. Si hay errores, el cursor va al primer campo inválido. Si todo está bien, se muestra la confirmación y se reinicia el formulario. No se guarda información ni se envían correos reales.

## Pruebas

Pruebas automáticas (jsdom) sobre `registro.html` y `index.html`, y revisión visual en Chromium a 1366 px.

| Prueba | Resultado |
| --- | --- |
| Enviar con todo vacío | Errores en nombre y correo, sin confirmación, cursor en el nombre |
| Nombre de 2 caracteres, solo números o solo espacios | Error en el nombre |
| Correo `cristian@correo` (sin dominio) | Error en el correo |
| Corregir un campo con error | El error desaparece al escribir |
| Nombre "Cristian De Los Santos" y correo `cristian@correo.com` | Confirmación con nombre y correo, formulario reiniciado |
| Enviar de nuevo con errores | La confirmación anterior se oculta |
| Nombre con etiquetas HTML | Se muestra como texto, no se interpreta |
| `index.html` | Sin errores; el buscador de Edinson sigue dando "Mostrando 2 de 9 destinos" con `espana` |

Nota: los mensajes de error y la confirmación se ven como texto simple porque las clases `campo-invalido`, `mensaje-error` y `confirmacion` todavía no tienen estilos. Les corresponde al Turno 5 (Lía).
