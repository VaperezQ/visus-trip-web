<?php
// Proteccion de paginas privadas (Turno 4 - Cristian).
// Basta con incluir este archivo: protege la pagina y deja listas $usuarioId y $usuarioNombre.
// Desde una subcarpeta (por ejemplo alertas/) se define antes $raiz = '../';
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

// Se ejecuta al incluir el archivo: las paginas del CRUD solo necesitan `require auth.php`.
requerirSesion($raiz ?? '');
$usuarioId = (int) $_SESSION['usuario_id'];
$usuarioNombre = $_SESSION['usuario_nombre'] ?? '';
