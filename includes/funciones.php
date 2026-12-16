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

function iniciarSesion()
{
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
}
