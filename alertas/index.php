<?php
// CRUD · Listar alertas (Turno 6 · Virgilio)
$raiz = '../';
require __DIR__ . '/../includes/auth.php';
require __DIR__ . '/../config/conexion.php';

// Solo las alertas del usuario que inició sesión.
$consulta = $pdo->prepare(
    'SELECT id, origen, destino, fecha, tipo, comentarios
     FROM alertas WHERE usuario_id = ? ORDER BY id DESC'
);
$consulta->execute([$usuarioId]);
$alertas = $consulta->fetchAll();

$tipos = ['vuelo' => 'Solo vuelo', 'vuelo_hotel' => 'Vuelo + hotel'];
$mensajes = [
    'creada'    => 'La alerta se agregó correctamente.',
    'editada'   => 'La alerta se actualizó correctamente.',
    'eliminada' => 'La alerta se eliminó correctamente.',
];
$codigoMensaje = $_GET['msg'] ?? '';
$mensaje = is_string($codigoMensaje) ?
    ($mensajes[$codigoMensaje] ?? '') : '';
$errorOperacion = $codigoMensaje === 'no_encontrada';

$titulo = 'Mis alertas';
require __DIR__ . '/../includes/encabezado.php';
?>
<section class="tarjeta">
    <div class="cabecera-lista">
        <h1>Mis alertas de viaje</h1>
        <a href="crear.php" class="boton">+ Nueva alerta</a>
    </div>
    <p>Sesión iniciada como <strong><?= e($usuarioNombre) ?></strong>.</p>

    <?php if ($mensaje !== ''): ?>
        <p class="mensaje-exito" role="status"><?= e($mensaje) ?></p>
    <?php endif; ?>

    <?php if ($errorOperacion): ?>
        <p class="mensaje-error" role="alert">No se pudo eliminar la alerta.</p>
    <?php endif; ?>

    <?php if (!$alertas): ?>
        <p class="sin-resultados">Todavía no tienes alertas. Agrega la primera.</p>
    <?php else: ?>
        <div class="tabla-contenedor">
            <table class="tabla-alertas">
                <thead>
                    <tr>
                        <th>Salida</th>
                        <th>Destino</th>
                        <th>Fecha</th>
                        <th>Tipo</th>
                        <th>Comentarios</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($alertas as $alerta): ?>
                        <tr>
                            <td><?= e($alerta['origen']) ?></td>
                            <td><?= e($alerta['destino']) ?></td>
                            <td><?= $alerta['fecha'] ? e(date('d/m/Y', strtotime($alerta['fecha']))) : '—' ?></td>
                            <td><?= e($tipos[$alerta['tipo']] ?? $alerta['tipo']) ?></td>
                            <td><?= e($alerta['comentarios']) ?></td>
                            <td class="acciones">
                                <a href="editar.php?id=<?= (int) $alerta['id'] ?>" class="enlace-editar">Editar</a>
                                <form method="post" action="eliminar.php"
                                      onsubmit="return confirm('¿Seguro que quieres eliminar esta alerta?');">
                                    <?= campoCsrf() ?>
                                    <input type="hidden" name="id" value="<?= (int) $alerta['id'] ?>">
                                    <button type="submit" class="boton-eliminar">Eliminar</button>
                                </form>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    <?php endif; ?>
</section>
<?php require __DIR__ . '/../includes/pie.php'; ?>
