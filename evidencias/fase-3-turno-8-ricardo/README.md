# Visus Trip - Fase 3 - Turno 8

## Informacion academica

- Universidad Abierta para Adultos (UAPA).
- Asignatura: Desarrollo de Aplicaciones Web.
- Codigo: ISW-306.
- Grupo: 1.
- Responsable: Ricardo Burgos.
- Rama: ricardo-backend.

## Objetivo

Completar los estilos del backend, validar su funcionamiento,
documentar el modelo de datos y reforzar la seguridad.

## Contribuciones realizadas

- Estilos CSS del backend.
- Identidad visual consistente.
- Diseno responsivo para 360, 768 y 1366 pixeles.
- Formularios y tablas organizados.
- Mensajes de exito y error.
- Navegacion mediante teclado.
- Proteccion CSRF.
- Cierre de sesion seguro mediante POST.
- Validacion centralizada de fechas.
- Validacion de longitud de campos.
- Verificacion de propiedad de las alertas.
- Pruebas automatizadas con Playwright.
- Diagrama entidad-relacion.

## Resultados definitivos

| Categoria | Aprobadas | Total |
|---|---:|---:|
| Funcionales | 13 | 13 |
| Seguridad | 12 | 12 |
| Cierre seguro | 3 | 3 |
| Total | 28 | 28 |

Tasa de exito: 100 %.

## Evidencias

- capturas/: 22 capturas funcionales y responsivas.
- seguridad/: 7 capturas de seguridad.
- resultados.json: informe funcional.
- resultados-seguridad.json: informe de seguridad.
- resultados-logout.json: informe de cierre seguro.
- diagrama-er.svg: modelo de datos vectorial.
- diagrama-er.png: modelo de datos en imagen.

## Modelo de datos

![Diagrama entidad-relacion](diagrama-er.png)

Relacion de uno a muchos entre usuarios y alertas,
con integridad referencial mediante clave foranea.

## Integridad de datos

Las pruebas utilizaron registros temporales.
Se conservaron el usuario y las dos alertas originales.

## Reproduccion de pruebas

Consultar [las instrucciones](../../pruebas/README.md).

## Alcance y limitaciones

Las pruebas fueron ejecutadas localmente con Apache,
PHP, MariaDB, Node.js, Playwright y Google Chrome.

El listado utiliza desplazamiento horizontal en celulares.

Los resultados no constituyen una auditoria integral
ni una certificacion formal de seguridad.

## Integracion

Rama de origen: ricardo-backend.
Rama de destino: fase-3-backend.

Pendiente de revision e integracion por el equipo.