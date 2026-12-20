<?php
// CRUD · Eliminar alerta (Turno 6 · Virgilio)
$raiz = '../';
require __DIR__ . '/../includes/auth.php';
require __DIR__ . '/../config/conexion.php';

// Solo se elimina con el botón del formulario (POST), nunca con un enlace.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirigir('index.php');
}

verificarCsrf();

$id = (int) ($_POST['id'] ?? 0);

// Borra la alerta solo si pertenece al usuario que inició sesión.
$consulta = $pdo->prepare('DELETE FROM alertas WHERE id = ? AND usuario_id = ?');
$consulta->execute([$id, $usuarioId]);

if ($consulta->rowCount() === 1) {
    redirigir('index.php?msg=eliminada');
}

redirigir('index.php?msg=no_encontrada');
