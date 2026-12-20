<?php
// CRUD · Editar alerta (Turno 7 · Lía)
$raiz = '../';
require __DIR__ . '/../includes/auth.php';
require __DIR__ . '/../config/conexion.php';

$tipos = ['vuelo' => 'Solo vuelo', 'vuelo_hotel' => 'Vuelo + hotel'];
$id    = (int) ($_GET['id'] ?? $_POST['id'] ?? 0);

// Busca la alerta, solo si es del usuario que inició sesión.
$consulta = $pdo->prepare(
    'SELECT id, origen, destino, fecha, tipo, comentarios
     FROM alertas WHERE id = ? AND usuario_id = ?'
);
$consulta->execute([$id, $usuarioId]);
$datos = $consulta->fetch();

if (!$datos) {
    redirigir('index.php');   // no existe o no es suya
}

$errores = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verificarCsrf();
    foreach (['origen', 'destino', 'fecha', 'tipo', 'comentarios'] as $campo) {
        $datos[$campo] = textoPost($campo);
    }

    // Validaciones (las mismas de crear.php)
    if ($datos['origen'] === '')  { $errores['origen']  = 'Escribe la ciudad de salida.'; }
    if ($datos['destino'] === '') { $errores['destino'] = 'Escribe el destino.'; }
    if (!array_key_exists($datos['tipo'], $tipos)) { $errores['tipo'] = 'Elige un tipo de oferta.'; }
    if (!fechaValida($datos['fecha'])) {
        $errores['fecha'] = 'La fecha no es válida.';
    }

    // Si todo está bien, guarda los cambios (UPDATE con consulta preparada).

    if (mb_strlen($datos['origen'], 'UTF-8') > 60) {
        $errores['origen'] = 'Maximo 60 caracteres.';
    }

    if (mb_strlen($datos['destino'], 'UTF-8') > 100) {
        $errores['destino'] = 'Maximo 100 caracteres.';
    }

    if (strlen($datos['comentarios']) > 65535) {
        $errores['comentarios'] = 'Los comentarios son demasiado extensos.';
    }

    if (!$errores) {
        $actualizar = $pdo->prepare(
            'UPDATE alertas
             SET origen = ?, destino = ?, fecha = ?, tipo = ?, comentarios = ?
             WHERE id = ? AND usuario_id = ?'
        );
        $actualizar->execute([
            $datos['origen'],
            $datos['destino'],
            $datos['fecha'] !== '' ? $datos['fecha'] : null,
            $datos['tipo'],
            $datos['comentarios'],
            $id,
            $usuarioId,
        ]);
        redirigir('index.php?msg=editada');
    }
}

$titulo = 'Editar alerta';
require __DIR__ . '/../includes/encabezado.php';
?>
<section class="tarjeta">
    <h1>Editar alerta</h1>
    <form method="post" action="editar.php" class="formulario-backend" novalidate>
        <?= campoCsrf() ?>
        <input type="hidden" name="id" value="<?= (int) $id ?>">

        <label for="origen">Ciudad de salida</label>
        <input type="text" id="origen" name="origen" maxlength="60" value="<?= e($datos['origen']) ?>">
        <?php if (isset($errores['origen'])): ?><p class="mensaje-error" role="alert"><?= e($errores['origen']) ?></p><?php endif; ?>

        <label for="destino">Destino</label>
        <input type="text" id="destino" name="destino" maxlength="100" value="<?= e($datos['destino']) ?>">
        <?php if (isset($errores['destino'])): ?><p class="mensaje-error" role="alert"><?= e($errores['destino']) ?></p><?php endif; ?>

        <label for="fecha">Fecha aproximada</label>
        <input type="date" id="fecha" name="fecha" value="<?= e($datos['fecha']) ?>">
        <?php if (isset($errores['fecha'])): ?><p class="mensaje-error" role="alert"><?= e($errores['fecha']) ?></p><?php endif; ?>

        <label for="tipo">Tipo de oferta</label>
        <select id="tipo" name="tipo">
            <?php foreach ($tipos as $valor => $texto): ?>
                <option value="<?= e($valor) ?>" <?= $datos['tipo'] === $valor ? 'selected' : '' ?>><?= e($texto) ?></option>
            <?php endforeach; ?>
        </select>
        <?php if (isset($errores['tipo'])): ?>
            <p class="mensaje-error" role="alert"><?= e($errores['tipo']) ?></p>
        <?php endif; ?>

        <label for="comentarios">Comentarios</label>
        <textarea id="comentarios" name="comentarios" rows="3" maxlength="16000"><?= e($datos['comentarios']) ?></textarea>
        <?php if (isset($errores['comentarios'])): ?>
            <p class="mensaje-error" role="alert"><?= e($errores['comentarios']) ?></p>
        <?php endif; ?>

        <div class="acciones-formulario">
            <button type="submit" class="boton">Guardar cambios</button>
            <a href="index.php" class="boton boton-secundario">Cancelar</a>
        </div>
    </form>
</section>
<?php require __DIR__ . '/../includes/pie.php'; ?>