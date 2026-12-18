# Turno 3 - Juan Del Carmen Domínguez Jáquez

Fase 3 (Backend) - Visus Trip | ISW-306

## Aporte

- Página `login.php` con formulario de usuario y contraseña.
- Búsqueda del usuario con consulta preparada (PDO) sobre la tabla `usuarios`.
- Verificación de la contraseña cifrada con `password_verify()`.
- Al entrar: `session_regenerate_id()` y se guardan `usuario_id` y `nombre` en la sesión, que el encabezado usa para mostrar "Mis alertas" y "Cerrar sesión".
- Mensaje genérico si el usuario o la contraseña fallan, para no revelar cuál existe.
- Reutiliza la conexión, las funciones, el encabezado y el pie del Turno 2, y los estilos del formulario de la Fase 1.

## Pruebas locales

Probado en XAMPP (Apache + MySQL) con la base `visus_trip` importada y el usuario de prueba `demo`.

| Prueba | Resultado |
| --- | --- |
| Enviar el formulario vacío | Muestra "Escribe tu usuario y tu contraseña." |
| Usuario `demo` con contraseña incorrecta | Muestra "Usuario o contraseña incorrectos." y conserva el usuario escrito |
| Usuario que no existe | Muestra el mismo mensaje genérico |
| Escribir `<script>` en el usuario | Se muestra escapado, no se ejecuta |
| Usuario `demo` con `Demo2026!` | Redirige (302) a `alertas/index.php` y cambia el id de la sesión |
| Volver a `login.php` con la sesión abierta | Redirige a `alertas/index.php` |

`alertas/index.php` (Turno 6) y `logout.php` (Turno 4) todavía no existen, por eso después de entrar el navegador muestra "Not Found".

- [Formulario de inicio de sesión](01-formulario-login.png)
- [Error con contraseña incorrecta](02-error-credenciales.png)
