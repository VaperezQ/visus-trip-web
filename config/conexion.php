<?php
// Conexion a MySQL mediante PDO (Turno 2 - Edinson).
$rutaConfig = __DIR__ . '/config.php';
if (!file_exists($rutaConfig)) {
    http_response_code(500);
    die('Falta config/config.php. Copia config/config.example.php y ponle ese nombre.');
}
$config = require $rutaConfig;

try {
    $pdo = new PDO(
        'mysql:host=' . $config['host'] . ';dbname=' . $config['base'] . ';charset=utf8mb4',
        $config['usuario'],
        $config['clave'],
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    die('No se pudo conectar a la base de datos. Revisa que MySQL esté encendido en XAMPP.');
}
