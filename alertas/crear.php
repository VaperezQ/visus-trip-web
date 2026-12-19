<?php
// CRUD - Agregar alerta (Turno 5 Moisés)
$raiz = '../';
require __DIR__ . '/../includes/auth.php';
require __DIR__ . '/../config/conexion.php';

$tipos = [
    'vuelo' => 'Solo vuelo',
    'vuelo_hotel' => 'Vuelo + hotel',
];

$errores = [];
$datos = [
    'origen' => '',
    'destino' => '',
    'fecha' => '',
    'tipo' => 'vuelo',
    'comentarios' => '',
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($datos as $campo => $valor) {
        $datos[$campo] = trim($_POST[$campo] ?? '');
    }

    if ($datos['origen'] === '') {
        $errores['origen'] = 'Escribe la ciudad de salida.';
    }
    if ($datos['destino'] === '') {
        $errores['destino'] = 'Escribe el destino.';
    }
    if (!array_key_exists($datos['tipo'], $tipos)) {
        $errores['tipo'] = 'Elige un tipo de oferta.';
    }
    if ($datos['fecha'] !== '') {
        $fechaObj = DateTime::createFromFormat('Y-m-d', $datos['fecha']);
        if (!$fechaObj || $fechaObj->format('Y-m-d') !== $datos['fecha']) {
            $errores['fecha'] = 'La fecha no es válida.';
        }
    }

    if (!$errores) {
        $consulta = $pdo->prepare(
            'INSERT INTO alertas (usuario_id, origen, destino, fecha, tipo, comentarios) VALUES (?, ?, ?, ?, ?, ?)'
        );
        $consulta->execute([
            $usuarioId,
            $datos['origen'],
            $datos['destino'],
            $datos['fecha'] !== '' ? $datos['fecha'] : null,
            $datos['tipo'],
            $datos['comentarios'],
        ]);

        redirigir('index.php?msg=creada');
    }
}

$titulo = 'Nueva alerta';
require __DIR__ . '/../includes/encabezado.php';
?>
<section class="tarjeta">
    <h1>Nueva alerta</h1>
    <form method="post" action="crear.php" class="formulario-backend" novalidate>
        <label for="origen">Ciudad de salida</label>
        <input type="text" id="origen" name="origen" value="<?= e($datos['origen']) ?>" placeholder="Ej.: Santo Domingo (SDQ)">
        <?php if (isset($errores['origen'])): ?>
            <p class="mensaje-error"><?= e($errores['origen']) ?></p>
        <?php endif; ?>

        <label for="destino">Destino</label>
        <input type="text" id="destino" name="destino" value="<?= e($datos['destino']) ?>" placeholder="Ej.: Madrid">
        <?php if (isset($errores['destino'])): ?>
            <p class="mensaje-error"><?= e($errores['destino']) ?></p>
        <?php endif; ?>

        <label for="fecha">Fecha aproximada</label>
        <input type="date" id="fecha" name="fecha" value="<?= e($datos['fecha']) ?>">
        <?php if (isset($errores['fecha'])): ?>
            <p class="mensaje-error"><?= e($errores['fecha']) ?></p>
        <?php endif; ?>

        <label for="tipo">Tipo de oferta</label>
        <select id="tipo" name="tipo">
            <?php foreach ($tipos as $valor => $texto): ?>
                <option value="<?= e($valor) ?>" <?= $datos['tipo'] === $valor ? 'selected' : '' ?>><?= e($texto) ?></option>
            <?php endforeach; ?>
        </select>

        <label for="comentarios">Comentarios</label>
        <textarea id="comentarios" name="comentarios" rows="3"><?= e($datos['comentarios']) ?></textarea>

        <div class="acciones-formulario">
            <button type="submit" class="boton">Guardar alerta</button>
            <a href="index.php" class="boton boton-secundario">Cancelar</a>
        </div>
    </form>
</section>
<?php require __DIR__ . '/../includes/pie.php'; ?>