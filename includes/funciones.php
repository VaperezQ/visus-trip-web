<?php
// Funciones de apoyo para las paginas PHP (Turno 2 - Edinson).
function e($texto)
{
    return htmlspecialchars((string) $texto, ENT_QUOTES, 'UTF-8');
}

function redirigir($ruta)
{
    header('Location: ' . $ruta);
    exit;
}

// Inicia la sesion con una cookie mas segura (Turno 4 - Cristian):
// httponly impide leerla desde JavaScript y samesite limita su envio desde otros sitios.
function iniciarSesion()
{
    if (session_status() === PHP_SESSION_NONE) {
        ini_set('session.use_strict_mode', '1');
        session_set_cookie_params([
            'lifetime' => 0,
            'path' => '/',
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
    }
}
