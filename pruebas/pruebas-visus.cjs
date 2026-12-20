if (!process.env.VISUS_DEMO_PASSWORD) {
    throw new Error('Define VISUS_DEMO_PASSWORD.');
}

const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const base = (process.env.VISUS_BASE_URL || 'http://localhost/visus-trip-web/').replace(/\/?$/, '/');
const output = path.resolve(__dirname, '../evidencias/fase-3-turno-8-ricardo');
const captures = path.join(output, 'capturas');
const results = [];
const errors = [];
const marker = 'QA-Ricardo-' + Date.now();

fs.mkdirSync(captures, { recursive: true });

async function test(name, fn) {
    try {
        await fn();
        results.push({ prueba: name, estado: 'APROBADA' });
        console.log('[OK] ' + name);
    } catch (error) {
        results.push({
            prueba: name,
            estado: 'FALLIDA',
            detalle: error.message
        });
        console.log('[ERROR] ' + name + ': ' + error.message);
    }
}

async function capture(page, name) {
    await page.screenshot({
        path: path.join(captures, name + '.png'),
        fullPage: true,
        animations: 'disabled'
    });
}

async function login(page, password = process.env.VISUS_DEMO_PASSWORD) {
    await page.goto(base + 'login.php');
    await page.locator('#usuario').fill('demo');
    await page.locator('#clave').fill(password);
    await page.getByRole('button', { name: 'Entrar' }).click();
    await page.waitForLoadState('domcontentloaded');
}

(async () => {
    const browser = await chromium.launch({
        channel: process.env.VISUS_BROWSER || 'chrome',
        headless: true
    });

    const context = await browser.newContext({
        viewport: { width: 1366, height: 900 },
        locale: 'es-DO'
    });

    const page = await context.newPage();
    page.setDefaultTimeout(10000);

    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => {
        if (m.type() === 'error') errors.push(m.text());
    });

    let testId = null;

    try {

        await test('01 - Acceso sin sesion', async () => {
            await page.goto(base + 'panel.php');
            assert.ok(page.url().includes('login.php'));
            await page.goto(base + 'alertas/index.php');
            assert.ok(page.url().includes('login.php'));
            await capture(page, '01-acceso-protegido');
        });

        await test('02 - Credenciales incorrectas', async () => {
            await login(page, 'Incorrecta123');
            assert.ok(await page.locator('.mensaje-error').isVisible());
            await capture(page, '02-login-incorrecto');
        });

        await test('03 - Inicio de sesion correcto', async () => {
            await login(page);
            await page.waitForURL('**/panel.php');
            assert.ok(await page.getByRole('heading', {
                name: 'Hola, Usuario Demo'
            }).isVisible());
            await capture(page, '03-panel-usuario');
        });

        await test('04 - Listado de alertas', async () => {
            await page.goto(base + 'alertas/index.php');
            assert.ok(await page.locator('.tabla-alertas').isVisible());
            await capture(page, '04-listado-alertas');
        });

        await test('05 - Validacion de campos obligatorios', async () => {
            await page.goto(base + 'alertas/crear.php');
            await page.getByRole('button', {
                name: 'Guardar alerta'
            }).click();
            await page.locator('.mensaje-error').first().waitFor();
            assert.ok(await page.locator('.mensaje-error').count() >= 2);
            await capture(page, '05-validacion-formulario');
        });

        await test('06 - Creacion de alerta', async () => {
            await page.goto(base + 'alertas/crear.php');
            await page.locator('#origen').fill('Santo Domingo (SDQ)');
            await page.locator('#destino').fill('Paris, Francia');
            await page.locator('#fecha').fill('2027-07-25');
            await page.locator('#tipo').selectOption('vuelo_hotel');
            await page.locator('#comentarios').fill(marker);

            await capture(page, '06-formulario-nueva-alerta');

            await page.getByRole('button', {
                name: 'Guardar alerta'
            }).click();

            await page.waitForURL('**/index.php?msg=creada');

            const row = page.locator('tbody tr').filter({
                hasText: marker
            });

            assert.equal(await row.count(), 1);
            testId = await row.locator('input[name=id]').inputValue();

            assert.ok(await page.locator('.mensaje-exito').isVisible());
            await capture(page, '07-alerta-creada');
        });

        await test('07 - Edicion de alerta', async () => {
            assert.ok(testId, 'No existe alerta de prueba');

            await page.goto(base + 'alertas/editar.php?id=' + testId);

            await page.locator('#destino').fill('Roma, Italia');
            await page.locator('#fecha').fill('2027-07-30');

            await capture(page, '08-formulario-edicion');

            await page.getByRole('button', {
                name: 'Guardar cambios'
            }).click();

            await page.waitForURL('**/index.php?msg=editada');

            const row = page.locator('tbody tr').filter({
                hasText: marker
            });

            assert.ok((await row.innerText()).includes('Roma, Italia'));
            await capture(page, '09-alerta-editada');
        });

        await test('08 - Cancelacion de eliminacion', async () => {
            assert.ok(testId);

            await page.goto(base + 'alertas/index.php');

            const row = page.locator('tbody tr').filter({
                hasText: marker
            });

            page.once('dialog', d => d.dismiss());

            await row.getByRole('button', {
                name: 'Eliminar'
            }).click();

            assert.equal(await row.count(), 1);
            await capture(page, '10-eliminacion-cancelada');
        });

        await test('09 - Eliminacion mediante POST', async () => {
            assert.ok(testId);

            const row = page.locator('tbody tr').filter({
                hasText: marker
            });

            page.once('dialog', d => d.accept());

            await row.getByRole('button', {
                name: 'Eliminar'
            }).click();

            await page.waitForURL('**/index.php?msg=eliminada');
            assert.equal(await row.count(), 0);

            await capture(page, '11-alerta-eliminada');
            testId = null;
        });

        await test('10 - Diseno responsivo', async () => {
            const failures = [];

            for (const width of [360, 768, 1366]) {
                await page.setViewportSize({
                    width,
                    height: 900
                });

                for (const route of [
                    'panel.php',
                    'alertas/index.php',
                    'alertas/crear.php'
                ]) {
                    await page.goto(base + route);

                    const dimensions = await page.evaluate(() => ({
                        document: document.documentElement.scrollWidth,
                        viewport: window.innerWidth
                    }));

                    const name = route.replace(/[/.]/g, '-');

                    await capture(page, width + '-' + name);

                    if (dimensions.document > dimensions.viewport + 1) {
                        failures.push(width + 'px: ' + route);
                    }
                }
            }

            assert.equal(failures.length, 0, failures.join('; '));
        });

        await test('11 - Navegacion por teclado', async () => {
            await page.setViewportSize({
                width: 1366,
                height: 900
            });

            await page.goto(base + 'alertas/crear.php');
            await page.locator('#origen').focus();

            const visited = [];

            for (let i = 0; i < 10; i++) {
                visited.push(await page.evaluate(() =>
                    document.activeElement.id ||
                    document.activeElement.textContent.trim()
                ));

                await page.keyboard.press('Tab');
            }

            assert.ok(visited.includes('destino'));
            assert.ok(visited.includes('fecha'));
            assert.ok(visited.includes('tipo'));
            assert.ok(visited.includes('comentarios'));
            assert.ok(visited.includes('Guardar alerta'));

            await page.locator('#origen').focus();
            await page.keyboard.press('Tab');
            await capture(page, '12-navegacion-teclado');
        });

        await test('12 - Cierre de sesion', async () => {
            await page.locator(
                'header form[action$="logout.php"] button'
            ).click();
            await page.waitForURL('**/login.php?salida=1');

            assert.ok(await page.getByRole('status').isVisible());
            await capture(page, '13-sesion-cerrada');

            await page.goto(base + 'panel.php');
            assert.ok(page.url().includes('login.php'));
        });

        await test('13 - Consola sin errores', async () => {
            assert.equal(errors.length, 0, errors.join('; '));
        });

    } finally {

        // Limpieza exclusiva de la alerta temporal de esta ejecucion.
        try {
            await page.goto(base + 'panel.php');

            if (page.url().includes('login.php')) {
                await login(page);
                await page.waitForURL('**/panel.php');
            }
            await page.goto(base + 'alertas/index.php');

            const row = page.locator('tbody tr').filter({
                hasText: marker
            });

            assert.ok(await row.count() <= 1,
                'Existen registros temporales duplicados');

            if (await row.count() === 1) {
                page.once('dialog', d => d.accept());
                await row.getByRole('button', {
                    name: 'Eliminar'
                }).click();
                await page.waitForURL('**/index.php?msg=eliminada');
                assert.equal(await row.count(), 0);
                console.log('Alerta temporal eliminada.');
            }
        } catch (e) {
            console.log('REVISAR LIMPIEZA: ' + e.message);
            process.exitCode = 1;
        }

        const passed = results.filter(
            r => r.estado === 'APROBADA'
        ).length;

        const report = {
            fecha: new Date().toISOString(),
            responsable: 'Ricardo Burgos',
            fase: 3,
            turno: 8,
            navegador: 'Google Chrome',
            total: results.length,
            aprobadas: passed,
            fallidas: results.length - passed,
            marcadorPrueba: marker,
            resultados: results,
            erroresConsola: errors
        };

        fs.writeFileSync(
            path.join(output, 'resultados.json'),
            JSON.stringify(report, null, 2),
            'utf8'
        );

        console.table(results);

        console.log('\n===== RESULTADO FINAL =====');
        console.log('Aprobadas: ' + passed);
        console.log('Fallidas: ' + (results.length - passed));
        console.log('Evidencias: ' + output);

        await browser.close();

        if (passed !== 13 || results.length !== 13) process.exitCode = 1;
    }

})().catch(e => {
    console.error(e);
    process.exitCode = 1;
});
