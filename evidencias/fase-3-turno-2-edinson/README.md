# Turno 2 - Edinson Rodríguez Nolasco

Fase 3 (Backend) - Visus Trip | ISW-306

## Aporte

- Plantilla de configuración y conexión a MySQL mediante PDO.
- Funciones compartidas: `e()`, `redirigir()` e `iniciarSesion()`.
- Encabezado y pie de página reutilizables en PHP.
- Exclusión de `config/config.php` mediante `.gitignore`.

## Pruebas locales

En XAMPP se comprobó la conexión a la base `visus_trip`: la consulta devolvió un usuario. También se verificó el inicio de sesión PHP, el escape de HTML y la carga del encabezado y pie compartidos. La función de redirección está disponible; su comportamiento se verificará al integrar el login.

- [Conexión PDO](01-conexion-pdo.png)
- [Estructura y funciones compartidas](02-estructura-php.png)

Las imágenes se capturaron en el navegador contra el servidor local. Los archivos temporales de prueba y la configuración privada no forman parte de la entrega.
