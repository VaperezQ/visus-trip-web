<?php
// Panel del usuario (Turno 4 - Cristian). Solo se puede ver con la sesion iniciada.
require __DIR__ . '/includes/auth.php';
require __DIR__ . '/config/conexion.php';


// Cantidad de alertas del usuario.
$consulta = $pdo->prepare('SELECT COUNT(*) FROM alertas WHERE usuario_id = ?');
$consulta->execute([$usuarioId]);
$totalAlertas = (int) $consulta->fetchColumn();

// Las tres alertas con la fecha mas cercana (las que no tienen fecha van al final).
$consulta = $pdo->prepare(
    'SELECT origen, destino, fecha, tipo FROM alertas
     WHERE usuario_id = ?
     ORDER BY fecha IS NULL, fecha ASC, id ASC
     LIMIT 3'
);
$consulta->execute([$usuarioId]);
$proximas = $consulta->fetchAll();

function nombreTipo($tipo)
{
    $nombres = ['vuelo' => 'Vuelo', 'vuelo_hotel' => 'Vuelo + hotel', 'hotel' => 'Hotel'];
    return $nombres[$tipo] ?? ucfirst(str_replace('_', ' ', (string) $tipo));
}

function formatoFecha($fecha)
{
    if (!$fecha) {
        return 'Sin fecha';
    }
    $objeto = DateTime::createFromFormat('Y-m-d', $fecha);
    return $objeto ? $objeto->format('d/m/Y') : $fecha;
}

$titulo = 'Mi panel';
require __DIR__ . '/includes/encabezado.php';
?>
<section class="registro">
    <p class="etiqueta">Panel de usuario</p>
    <h1>Hola, <?= e($usuarioNombre !== '' ? $usuarioNombre : 'viajero') ?></h1>
    <p>Desde aquí puedes ver el resumen de tus alertas de viaje y administrarlas.</p>

    <div class="tarjeta">
        <h2>Resumen</h2>
        <p>
            Tienes <strong><?= $totalAlertas ?></strong>
            <?= $totalAlertas === 1 ? 'alerta registrada' : 'alertas registradas' ?>.
        </p>

        <?php if ($proximas): ?>
            <h3>Próximas alertas</h3>
            <ul>
                <?php foreach ($proximas as $alerta): ?>
                    <li>
                        <?= e($alerta['origen']) ?> → <?= e($alerta['destino']) ?>
                        · <?= e(formatoFecha($alerta['fecha'])) ?>
                        · <?= e(nombreTipo($alerta['tipo'])) ?>
                    </li>
                <?php endforeach; ?>
            </ul>
        <?php else: ?>
            <p>Todavía no tienes alertas. Crea la primera desde "Mis alertas".</p>
        <?php endif; ?>

        <p>
            <a href="alertas/index.php" class="boton">Ir a mis alertas</a>
            <form method="post" action="logout.php" class="formulario-logout">
                <?= campoCsrf() ?>
                <button type="submit" class="boton">Cerrar sesión</button>
            </form>
        </p>
    </div>
</section>
<?php require __DIR__ . '/includes/pie.php'; ?>
