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


// Seguridad adicional - Turno 8 - Ricardo Burgos.
function tokenCsrf()
{
    iniciarSesion();

    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }

    return $_SESSION['csrf_token'];
}

function campoCsrf()
{
    return '<input type="hidden" name="csrf_token" value="' .
        e(tokenCsrf()) . '">';
}

function verificarCsrf()
{
    iniciarSesion();

    $token = $_POST['csrf_token'] ?? null;
    $esperado = $_SESSION['csrf_token'] ?? null;

    if (!is_string($token) ||
        !is_string($esperado) ||
        !hash_equals($esperado, $token)) {

        http_response_code(403);
        exit('Solicitud no autorizada. Recarga la pagina.');
    }
}

function fechaValida($fecha)
{
    if ($fecha === '') {
        return true;
    }

    $objeto = DateTime::createFromFormat('!Y-m-d', $fecha);

    return $objeto !== false &&
        $objeto->format('Y-m-d') === $fecha &&
        (int) $objeto->format('Y') >= 1000;
}

function textoPost($campo)
{
    $valor = $_POST[$campo] ?? '';

    return is_string($valor) ? trim($valor) : '';
}