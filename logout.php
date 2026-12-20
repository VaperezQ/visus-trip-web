<?php
// Cierre de sesion (Turno 4 - Cristian).
require __DIR__ . '/includes/funciones.php';
iniciarSesion();

// Proteccion del cierre de sesion - Turno 8.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    exit('Metodo no permitido.');
}

verificarCsrf();

// Borra los datos de la sesion en el servidor.
$_SESSION = [];

// Borra la cookie de sesion del navegador.
if (ini_get('session.use_cookies')) {
    $cookie = session_get_cookie_params();
    setcookie(session_name(), '', [
        'expires' => time() - 42000,
        'path' => $cookie['path'],
        'domain' => $cookie['domain'],
        'secure' => $cookie['secure'],
        'httponly' => $cookie['httponly'],
        'samesite' => $cookie['samesite'] ?: 'Lax',
    ]);
}

session_destroy();

// login.php muestra "Cerraste sesión correctamente." con este parametro.
redirigir('login.php?salida=1');
