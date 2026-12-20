# Pruebas automatizadas - Visus Trip

Fase 3 | Turno 8 | Grupo 1 | ISW-306 | UAPA

Responsable: Ricardo Burgos.

## Requisitos

- Node.js y npm.
- Google Chrome.
- Apache, PHP y MySQL/MariaDB.
- Aplicacion funcionando localmente.
- Base de datos de pruebas visus_trip.
- Usuario demo configurado.
- PHP y MySQL disponibles en PATH.

## Instalacion

Desde la carpeta pruebas, ejecutar:

    npm.cmd ci

## Configuracion

Definir la variable VISUS_DEMO_PASSWORD con la clave
del usuario de demostracion.

Variables opcionales:

- VISUS_BASE_URL: URL de la aplicacion.
- VISUS_MYSQL: ejecutable de MySQL.
- VISUS_PHP: ejecutable de PHP.
- VISUS_BROWSER: canal del navegador.

La suite de seguridad utiliza MySQL local con el usuario
root, sin clave y la base de datos visus_trip.

Utilizar exclusivamente un entorno de pruebas aislado.
No ejecutar sobre bases de datos de produccion.

## Ejecucion completa

    npm.cmd test

## Ejecucion individual

    npm.cmd run test:functional
    npm.cmd run test:security
    npm.cmd run test:logout

## Resultados

Los informes y las capturas se generan en:

../evidencias/fase-3-turno-8-ricardo/

## Seguridad

No almacenar credenciales privadas en el repositorio.
Eliminar las variables de entorno sensibles al finalizar.

Las pruebas crean registros temporales identificables
y verifican su limpieza.