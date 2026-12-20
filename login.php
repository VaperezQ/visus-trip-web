<?php
// Inicio de sesion con usuario y contraseña (Turno 3 - Juan).
require __DIR__ . '/includes/funciones.php';
iniciarSesion();

if (!empty($_SESSION['usuario_id'])) {
    redirigir('panel.php');
}

$usuario = '';
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verificarCsrf();
    $usuario = textoPost('usuario');
    $clave = is_string($_POST['clave'] ?? null) ? $_POST['clave'] : '';

    if ($usuario === '' || $clave === '') {
        $error = 'Escribe tu usuario y tu contraseña.';
    } else {
        require __DIR__ . '/config/conexion.php';

        $consulta = $pdo->prepare('SELECT id, nombre, clave FROM usuarios WHERE usuario = ?');
        $consulta->execute([$usuario]);
        $encontrado = $consulta->fetch();

        if ($encontrado && password_verify($clave, $encontrado['clave'])) {
            // Nuevo id de sesion para evitar la fijacion de sesion.
            session_regenerate_id(true);
            unset($_SESSION['csrf_token']);
            $_SESSION['usuario_id'] = (int) $encontrado['id'];
            $_SESSION['usuario_nombre'] = $encontrado['nombre'];
            redirigir('panel.php');
        }

        // Mismo mensaje si falla el usuario o la clave, para no revelar cuál existe.
        $error = 'Usuario o contraseña incorrectos.';
    }
}

$titulo = 'Iniciar sesión';
require __DIR__ . '/includes/encabezado.php';
?>
<section class="registro">
    <p class="etiqueta">Acceso de usuarios</p>
    <h1>Iniciar sesión</h1>
    <p>Entra con tu usuario para ver y administrar tus alertas de viaje.</p>

    <?php if (($_GET['salida'] ?? '') === '1'): ?>
        <p class="confirmacion tarjeta" role="status">Cerraste sesión correctamente.</p>
    <?php endif; ?>

    <form action="login.php" method="post" class="formulario tarjeta">
        <?= campoCsrf() ?>
        <fieldset class="grupo">
            <legend>Tus datos de acceso</legend>

            <div class="campo">
                <label for="usuario">Usuario</label>
                <input
                    type="text"
                    id="usuario"
                    name="usuario"
                    value="<?= e($usuario) ?>"
                    autocomplete="username"
                    required
                >
            </div>

            <div class="campo">
                <label for="clave">Contraseña</label>
                <input
                    type="password"
                    id="clave"
                    name="clave"
                    autocomplete="current-password"
                    required
                >
            </div>

            <?php if ($error !== ''): ?>
                <p class="mensaje-error" role="alert"><?= e($error) ?></p>
            <?php endif; ?>
        </fieldset>

        <button type="submit" class="boton">Entrar</button>
    </form>
</section>
<?php require __DIR__ . '/includes/pie.php'; ?>
