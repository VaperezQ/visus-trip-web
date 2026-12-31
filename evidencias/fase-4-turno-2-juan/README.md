# Turno 2 - Juan Del Carmen Domínguez Jáquez

Fase 4 (Framework Express) - Visus Trip | ISW-306

## Aporte

- `app-express/.env.example`: variables de conexión de ejemplo (puerto, MySQL y `USUARIO_ID`). El archivo `.env` local no se sube a GitHub.
- `app-express/config/db.js`: pool de conexiones a MySQL con `mysql2/promise` (`createPool`), con fechas como texto `AAAA-MM-DD`.
- `app-express/models/alerta.js`: todas las consultas a la tabla `alertas` en un solo lugar — `listar()`, `buscarPorId()`, `crear()`, `actualizar()` y `eliminar()` — con consultas preparadas (`?`) y filtradas por `usuario_id`.

## Pruebas locales

Probado con Node.js, `npm install` en `app-express/` y MySQL de XAMPP encendido, contra la base `visus_trip` de la Fase 3.

| Prueba | Resultado |
| --- | --- |
| `node probar-conexion.js` (script temporal, borrado antes del commit) | "Conexión correcta. Alertas encontradas: 2" y la tabla de alertas |
| `crear()` | Devuelve el id de la alerta nueva |
| `buscarPorId()` | Devuelve la alerta creada |
| `actualizar()` | Devuelve `true` y el destino queda corregido |
| `eliminar()` | Devuelve `true` y `buscarPorId()` regresa `null` |
| Servidor de Lía (`npm run dev`) | Responde en `http://localhost:3000` |

- [Conexión correcta y tabla de alertas](terminal-conexion.png)
- [Prueba completa del modelo (crear, buscar, actualizar y eliminar)](terminal-modelo.png)
