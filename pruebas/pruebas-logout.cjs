if (!process.env.VISUS_DEMO_PASSWORD) {
    throw new Error('Define VISUS_DEMO_PASSWORD.');
}

const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const base = (process.env.VISUS_BASE_URL || 'http://localhost/visus-trip-web/').replace(/\/?$/, '/');
const output = path.resolve(__dirname, '../evidencias/fase-3-turno-8-ricardo');
const results = [];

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
        console.error('[ERROR] ' + name + ': ' + e.message);
    }
}

(async () => {
    const browser = await chromium.launch({
        channel: process.env.VISUS_BROWSER || 'chrome',
        headless: true
    });

    try {
        const context = await browser.newContext({
            viewport: { width: 1366, height: 900 },
            locale: 'es-DO'
        });

        const page = await context.newPage();

        await page.goto(base + 'login.php');
        await page.locator('#usuario').fill('demo');
        await page.locator('#clave').fill(process.env.VISUS_DEMO_PASSWORD);
        await page.getByRole('button', { name: 'Entrar' }).click();
        await page.waitForURL('**/panel.php');

        await test('26 - Logout mediante GET rechazado', async () => {
            const r = await context.request.get(
                base + 'logout.php',
                { maxRedirects: 0 }
            );

            assert.equal(r.status(), 405);

            await page.goto(base + 'panel.php');
            assert.ok(page.url().endsWith('panel.php'));
        });

        await test('27 - Logout sin CSRF rechazado', async () => {
            const r = await context.request.post(
                base + 'logout.php',
                {
                    form: {},
                    maxRedirects: 0
                }
            );

            assert.equal(r.status(), 403);

            await page.goto(base + 'panel.php');
            assert.ok(page.url().endsWith('panel.php'));
        });

        await test('28 - Logout seguro mediante POST', async () => {
            await page.goto(base + 'panel.php');

            const button = page.locator(
                'header form[action$="logout.php"] button'
            );

            await button.click();
            await page.waitForURL('**/login.php?salida=1');

            await page.screenshot({
                path: path.join(
                    output,
                    'seguridad',
                    '28-cierre-seguro.png'
                ),
                fullPage: true
            });

            await page.goto(base + 'panel.php');
            await page.waitForURL('**/login.php');

            assert.ok(page.url().endsWith('login.php'));
        });

    } finally {
        await browser.close();

        const passed = results.filter(
            r => r.estado === 'APROBADA'
        ).length;

        const report = {
            fecha: new Date().toISOString(),
            total: results.length,
            aprobadas: passed,
            fallidas: results.length - passed,
            resultados: results
        };

        fs.writeFileSync(
            path.join(output, 'resultados-logout.json'),
            JSON.stringify(report, null, 2),
            'utf8'
        );

        console.table(results);

        if (passed !== 3) process.exitCode = 1;
    }

})().catch(e => {
    console.error(e);
    process.exitCode = 1;
});
