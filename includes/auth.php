<?php
// Proteccion de paginas privadas (Turno 4 - Cristian).
// Uso: require __DIR__ . '/includes/auth.php'; requerirSesion();
// Desde una subcarpeta (por ejemplo alertas/): requerirSesion('../');
require_once __DIR__ . '/funciones.php';

function requerirSesion($raiz = '')
{
    iniciarSesion();

    // Evita que el boton "Atras" muestre una pagina privada despues de cerrar sesion.
    header('Cache-Control: no-store, no-cache, must-revalidate');

    if (empty($_SESSION['usuario_id'])) {
        redirigir($raiz . 'login.php');
    }
}
