if (!process.env.VISUS_DEMO_PASSWORD) {
    throw new Error('Define VISUS_DEMO_PASSWORD.');
}

const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const base = (process.env.VISUS_BASE_URL || 'http://localhost/visus-trip-web/').replace(/\/?$/, '/');
const output = path.resolve(__dirname, '../evidencias/fase-3-turno-8-ricardo');
const captures = path.join(output, 'seguridad');
const results = [];

const marker = 'QA-Seguridad-' + Date.now();
const username = 'qa_' + Date.now();
const password = require('node:crypto').randomBytes(24).toString('hex');
const mysql = (process.env.VISUS_MYSQL || 'mysql');
const php = (process.env.VISUS_PHP || 'php');

fs.mkdirSync(captures, { recursive: true });

function sql(query) {
    return execFileSync(mysql, [
        '-u', 'root',
        '-D', 'visus_trip',
        '-N', '-B',
        '-e', query
    ], { encoding: 'utf8' }).trim();
}

async function test(name, fn) {
    try {
        await fn();
        results.push({ prueba: name, estado: 'APROBADA' });
        console.log('[OK] ' + name);
    } catch (e) {
        results.push({
            prueba: name,
            estado: 'FALLIDA',
            detalle: e.message
        });
        console.log('[ERROR] ' + name + ': ' + e.message);
    }
}

async function login(page, user, pass) {
    await page.goto(base + 'login.php');
    await page.locator('#usuario').fill(user);
    await page.locator('#clave').fill(pass);
    await page.getByRole('button', { name: 'Entrar' }).click();
    await page.waitForURL('**/panel.php');
}

async function token(page, route) {
    await page.goto(base + route);
    return page.locator('input[name=csrf_token]').first().inputValue();
}

async function capture(page, name) {
    await page.screenshot({
        path: path.join(captures, name + '.png'),
        fullPage: true
    });
}

async function post(context, route, form) {
    return context.request.post(base + route, {
        form,
        maxRedirects: 0
    });
}

(async () => {
    let browser;
    let userId;
    let alertId;
    let cleanupOk = false;

    try {
        const hash = execFileSync(php, [
            '-r',
            'echo password_hash($argv[1], PASSWORD_DEFAULT);',
            password
        ], { encoding: 'utf8' }).trim();

        sql(`INSERT INTO usuarios (nombre, usuario, clave)
             VALUES ('Usuario QA', '${username}', '${hash}')`);

        userId = Number(sql(
            `SELECT id FROM usuarios WHERE usuario='${username}'`
        ));

        assert.ok(userId > 0);

        sql(`INSERT INTO alertas
             (usuario_id, origen, destino, tipo, comentarios)
             VALUES (${userId}, 'Origen QA', 'Destino QA',
             'vuelo', '${marker}')`);

        alertId = Number(sql(
            `SELECT id FROM alertas
             WHERE usuario_id=${userId}
             AND comentarios='${marker}'`
        ));

        assert.ok(alertId > 0);

        browser = await chromium.launch({
            channel: process.env.VISUS_BROWSER || 'chrome',
            headless: true
        });

        const anonymous = await browser.newContext();
        const owner = await browser.newContext();
        const other = await browser.newContext();

        const ownerPage = await owner.newPage();
        const otherPage = await other.newPage();

        await login(ownerPage, username, password);
        await login(otherPage, 'demo', process.env.VISUS_DEMO_PASSWORD);

        const validData = {
            origen: 'Origen QA',
            destino: 'Destino QA',
            fecha: '2027-07-25',
            tipo: 'vuelo',
            comentarios: marker
        };

        await test('14 - Login sin CSRF', async () => {
            const r = await post(anonymous, 'login.php', {
                usuario: username,
                clave: password
            });
            assert.equal(r.status(), 403);
        });

        await test('15 - Creacion sin CSRF', async () => {
            const r = await post(owner, 'alertas/crear.php', validData);
            assert.equal(r.status(), 403);
        });

        await test('16 - Edicion sin CSRF', async () => {
            const r = await post(owner, 'alertas/editar.php', {
                ...validData,
                id: String(alertId)
            });
            assert.equal(r.status(), 403);
        });

        await test('17 - Eliminacion sin CSRF', async () => {
            const r = await post(owner, 'alertas/eliminar.php', {
                id: String(alertId)
            });
            assert.equal(r.status(), 403);
        });

        await test('18 - Token CSRF incorrecto', async () => {
            const r = await post(owner, 'alertas/crear.php', {
                ...validData,
                csrf_token: 'token-invalido'
            });
            assert.equal(r.status(), 403);
        });

        await test('19 - Fecha inexistente', async () => {
            for (const route of [
                'alertas/crear.php',
                'alertas/editar.php?id=' + alertId
            ]) {
                const csrf = await token(ownerPage, route);

                const r = await post(owner, route, {
                    ...validData,
                    id: String(alertId),
                    fecha: '2027-02-30',
                    csrf_token: csrf
                });

                assert.equal(r.status(), 200);
                assert.ok((await r.text()).includes('La fecha no es'));
            }

            assert.equal(sql(
                `SELECT COUNT(*) FROM alertas
                 WHERE usuario_id=${userId}`
            ), '1');
        });

        await test('20 - Longitud excesiva', async () => {
            for (const route of [
                'alertas/crear.php',
                'alertas/editar.php?id=' + alertId
            ]) {
                const csrf = await token(ownerPage, route);

                const r = await post(owner, route, {
                    ...validData,
                    id: String(alertId),
                    origen: 'A'.repeat(61),
                    destino: 'B'.repeat(101),
                    csrf_token: csrf
                });

                assert.equal(r.status(), 200);

                const body = await r.text();
                assert.ok(body.includes('Maximo 60'));
                assert.ok(body.includes('Maximo 100'));
            }

            assert.equal(sql(
                `SELECT destino FROM alertas WHERE id=${alertId}`
            ), 'Destino QA');
        });

        await test('21 - Aislamiento del listado', async () => {
            await ownerPage.goto(base + 'alertas/index.php');
            await otherPage.goto(base + 'alertas/index.php');

            assert.equal(await ownerPage.locator('tbody tr')
                .filter({ hasText: marker }).count(), 1);

            assert.equal(await otherPage.locator('tbody tr')
                .filter({ hasText: marker }).count(), 0);

            await capture(ownerPage, '21-listado-propietario');
            await capture(otherPage, '21-listado-otro-usuario');
        });

        await test('22 - Edicion de alerta ajena', async () => {
            await otherPage.goto(
                base + 'alertas/editar.php?id=' + alertId
            );

            assert.ok(otherPage.url().endsWith('alertas/index.php'));

            const csrf = await token(otherPage, 'alertas/crear.php');

            const r = await post(other, 'alertas/editar.php', {
                ...validData,
                id: String(alertId),
                destino: 'Cambio no autorizado',
                csrf_token: csrf
            });

            assert.equal(r.status(), 302);

            assert.equal(sql(
                `SELECT destino FROM alertas WHERE id=${alertId}`
            ), 'Destino QA');

            await otherPage.goto(
    base + 'alertas/editar.php?id=' + alertId
);
assert.ok(otherPage.url().endsWith('alertas/index.php'));
await capture(otherPage, '22-edicion-restringida');
        });

        await test('23 - Eliminacion de alerta ajena', async () => {
            const csrf = await token(otherPage, 'alertas/crear.php');

            const r = await post(other, 'alertas/eliminar.php', {
                id: String(alertId),
                csrf_token: csrf
            });

            assert.equal(r.status(), 302);
            assert.ok(r.headers().location.includes('no_encontrada'));

            assert.equal(sql(
                `SELECT COUNT(*) FROM alertas WHERE id=${alertId}`
            ), '1');

            await otherPage.goto(
                base + 'alertas/index.php?msg=no_encontrada'
            );

            await capture(otherPage, '23-eliminacion-restringida');
        });

        await test('24 - Inyeccion SQL en login', async () => {
            const page = await anonymous.newPage();

            await page.goto(base + 'login.php');
            await page.locator('#usuario').fill("' OR '1'='1");
            await page.locator('#clave').fill('incorrecta');
            await page.getByRole('button', { name: 'Entrar' }).click();

            assert.ok(page.url().includes('login.php'));
            assert.ok(await page.locator('.mensaje-error').isVisible());

            await capture(page, '24-inyeccion-sql-rechazada');
        });

        await test('25 - Neutralizacion de HTML y JavaScript', async () => {
            await ownerPage.goto(
                base + 'alertas/editar.php?id=' + alertId
            );

            const payload = '<script>window.qaXss=true</script>';

            await ownerPage.locator('#comentarios').fill(payload);

            await ownerPage.getByRole('button', {
                name: 'Guardar cambios'
            }).click();

            await ownerPage.waitForURL('**/index.php?msg=editada');

            assert.equal(
                await ownerPage.evaluate(() => window.qaXss),
                undefined
            );

            assert.ok((await ownerPage.locator('tbody').innerText())
                .includes(payload));

            await capture(ownerPage, '25-html-neutralizado');
        });

    } finally {
        if (browser) await browser.close();

        if (userId) {
            sql(`DELETE FROM usuarios
                 WHERE id=${userId}
                 AND usuario='${username}'`);

            cleanupOk = sql(
                `SELECT COUNT(*) FROM usuarios WHERE id=${userId}`
            ) === '0' && sql(
                `SELECT COUNT(*) FROM alertas WHERE usuario_id=${userId}`
            ) === '0';
        }

        const passed = results.filter(
            r => r.estado === 'APROBADA'
        ).length;

        const report = {
            fecha: new Date().toISOString(),
            responsable: 'Ricardo Burgos',
            fase: 3,
            turno: 8,
            total: results.length,
            aprobadas: passed,
            fallidas: results.length - passed,
            limpiezaVerificada: cleanupOk,
            resultados: results
        };

        fs.writeFileSync(
            path.join(output, 'resultados-seguridad.json'),
            JSON.stringify(report, null, 2),
            'utf8'
        );

        console.table(results);
        console.log('Aprobadas: ' + passed);
        console.log('Fallidas: ' + (results.length - passed));
        console.log('Limpieza verificada: ' + cleanupOk);

        if (passed !== 12 || !cleanupOk) process.exitCode = 1;
    }

})().catch(e => {
    console.error(e);
    process.exitCode = 1;
});
