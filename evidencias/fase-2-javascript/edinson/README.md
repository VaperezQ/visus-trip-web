# Turno 4 - Edinson Rodríguez Nolasco

## Buscador de destinos

Implementación del filtro en tiempo real en `js/app.js`. Se reutiliza la función `normalizarTexto` y la estructura HTML del equipo. El buscador compara el nombre y país de cada destino, actualiza el contador y muestra un mensaje cuando no hay coincidencias.

## Pruebas

Pruebas en Chromium con los archivos de la versión de referencia `85e5cbc` y el filtro incorporado. Se utilizó una copia de prueba con CSS y JavaScript incrustados; las capturas corresponden a la sección de destinos a 1366 px.

| Búsqueda | Resultados |
| --- | ---: |
| Campo vacío | 9 |
| Madrid | 1 |
| espana | 2 |
| MEXICO | 1 |
| Estados Unidos | 2 |
| Tokio | 0 |
| Borrar búsqueda | 9 |

Se obtuvieron los mismos resultados a 360 px. No se modificaron los estilos CSS ni el formulario. Queda la comprobación de la versión integrada en el navegador local.

## Capturas

- [Todos los destinos](Todos.png)
- [Filtro por país sin acento](Espana.png)
- [Sin coincidencias](Sin_resultados.png)
