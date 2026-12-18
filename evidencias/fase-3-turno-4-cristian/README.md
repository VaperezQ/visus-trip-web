# Turno 4 - Cristian De Los Santos De Los Santos

Fase 3 (Backend) - Visus Trip | ISW-306

## Aporte

- `includes/auth.php`: función `requerirSesion()` que protege las páginas privadas. Se ejecuta al incluir el archivo y deja listas las variables `$usuarioId` y `$usuarioNombre`. Si no hay sesión, redirige a `login.php`; también evita que el botón "Atrás" muestre una página privada después de cerrar sesión (`Cache-Control: no-store`). Desde una subcarpeta se usa `requerirSesion('../')`.
- `panel.php`: panel del usuario. Muestra su nombre (`usuario_nombre`), cuántas alertas tiene y las tres alertas con fecha más cercana, con consultas preparadas (PDO) y datos escapados con `e()`.
- `logout.php`: vacía `$_SESSION`, borra la cookie de sesión, destruye la sesión y redirige a `login.php?salida=1`, que muestra "Cerraste sesión correctamente."
- `includes/funciones.php`: `iniciarSesion()` ahora usa una cookie `HttpOnly` y `SameSite=Lax`, y `session.use_strict_mode`.

## Cómo usarlo en las páginas del CRUD (turnos 5 a 7)

```php
$raiz = '../';
require __DIR__ . '/../includes/auth.php';
// Desde aquí ya hay sesión y están definidos $usuarioId y $usuarioNombre.
```

## Pruebas

Ejecutadas con PHP 8.3 (`php -S`) y una base SQLite equivalente (mismas tablas y datos de `database/visus_trip.sql`), no con MySQL.

| Prueba | Resultado |
| --- | --- |
| Abrir `panel.php` sin sesión | 302 a `login.php` |
| Login con contraseña incorrecta | Mensaje "Usuario o contraseña incorrectos." |
| Login `demo` / `Demo2026!` | 302 a `panel.php`; cookie `HttpOnly; SameSite=Lax` |
| `panel.php` con sesión | 200; muestra "Hola, ..." y "Tienes 3 alertas registradas" |
| Nombre con HTML (`<b>`) | Se muestra escapado, no se interpreta |
| Alerta sin fecha | Se muestra "Sin fecha" y va al final de la lista |
| `logout.php` | 302 a `login.php?salida=1`; cookie borrada |
| `panel.php` después de cerrar sesión | 302 a `login.php` |
| `login.php?salida=1` | Muestra "Cerraste sesión correctamente." |

## Pendiente

- Repetir la prueba en XAMPP (Apache + MySQL) con la base `visus_trip` importada y agregar las capturas del panel y del cierre de sesión en esta carpeta.
- El enlace "Ir a mis alertas" apunta a `alertas/index.php`, que se crea en los turnos 5 a 7.
- `logout.php` cierra la sesión con una petición GET porque el menú del encabezado es un enlace. Una mejora posible es usar un formulario POST.
