<?php
// Cada pagina define $titulo y $raiz antes de incluir el encabezado.
$raiz = $raiz ?? '';
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($titulo ?? 'Visus Trip') ?> | Visus Trip</title>
    <link rel="stylesheet" href="<?= $raiz ?>css/estilos.css">
    <link rel="stylesheet" href="<?= $raiz ?>css/backend.css">
</head>
<body>
    <header class="encabezado">
        <a href="<?= $raiz ?>index.html" class="logo">VISUS TRIP</a>
        <nav class="menu">
            <ul>
                <li><a href="<?= $raiz ?>index.html">Inicio</a></li>
                <?php if (!empty($_SESSION['usuario_id'])): ?>
                    <li><a href="<?= $raiz ?>alertas/index.php">Mis alertas</a></li>
                    <li>
                        <form method="post" action="<?= $raiz ?>logout.php" class="formulario-logout">
                            <?= campoCsrf() ?>
                            <button type="submit" class="boton-logout-menu">Cerrar sesión</button>
                        </form>
                    </li>
                <?php else: ?>
                    <li><a href="<?= $raiz ?>login.php">Iniciar sesión</a></li>
                <?php endif; ?>
            </ul>
        </nav>
    </header>
    <main class="contenido-backend">
