# Turno 3 - Juan Del Carmen Domínguez Jáquez

Fase 3 (Backend) - Visus Trip | ISW-306

## Aporte

- Página `login.php` con formulario de usuario y contraseña.
- Búsqueda del usuario con consulta preparada (PDO) sobre la tabla `usuarios`.
- Verificación de la contraseña cifrada con `password_verify()`.
- Al entrar: `session_regenerate_id()`, se guardan `usuario_id` y `usuario_nombre` en la sesión (los lee `auth.php`) y se redirige a `panel.php`.
- Mensaje genérico si el usuario o la contraseña fallan, para no revelar cuál existe.
- Mensaje "Cerraste sesión correctamente." cuando la página se abre con `?salida=1`.
- Reutiliza la conexión, las funciones, el encabezado y el pie del Turno 2, y los estilos del formulario de la Fase 1.

## Pruebas locales

Probado en XAMPP (Apache + MySQL) con la base `visus_trip` importada y el usuario de prueba `demo`.

| Prueba | Resultado |
| --- | --- |
| Enviar el formulario vacío | Muestra "Escribe tu usuario y tu contraseña." |
| Usuario `demo` con contraseña incorrecta | Muestra "Usuario o contraseña incorrectos." y conserva el usuario escrito |
| Usuario que no existe | Muestra el mismo mensaje genérico |
| Escribir `<script>` en el usuario | Se muestra escapado, no se ejecuta |
| Usuario `demo` con `Demo2026!` | Redirige (302) a `panel.php` y cambia el id de la sesión |
| Volver a `login.php` con la sesión abierta | Redirige a `panel.php` |
| Abrir `login.php?salida=1` | Muestra "Cerraste sesión correctamente." |

`panel.php` y `logout.php` todavía no existen, por eso después de entrar el navegador muestra "Not Found".

- [Formulario de inicio de sesión](01-formulario-login.png)
- [Error con contraseña incorrecta](02-error-credenciales.png)
