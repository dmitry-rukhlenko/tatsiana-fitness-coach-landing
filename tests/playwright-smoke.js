const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

function templateUrl(file) {
    return pathToFileURL(path.join(projectRoot, file)).href;
}

function expect(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

async function heading(page) {
    return (await page.locator('h1').textContent()).trim();
}

async function runSmokeTest() {
    /*
     * This is a small visual smoke test, not a full test suite.
     * It builds the site, serves dist/ the way Cloudflare Pages does, opens the
     * raw template from the project root, and checks the language versions, the
     * switcher, the 404 pages, narrow screens, the mobile booking bar and the
     * browser console. It uses the installed Google Chrome.
     */
    const build = spawnSync(process.execPath, [path.join(projectRoot, 'build.js')], { encoding: 'utf8' });
    expect(build.status === 0, `build.js failed:\n${build.stderr}`);

    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    const consoleErrors = [];

    function watchConsole(page) {
        page.on('console', (message) => {
            // Chrome reports the 404 status of the deliberately missing pages.
            if (message.type() === 'error' && !message.location().url.includes('/missing')) {
                consoleErrors.push(`${page.url()}: ${message.text()}`);
            }
        });
        page.on('pageerror', (error) => {
            consoleErrors.push(`${page.url()}: ${error.message}`);
        });
    }

    const server = await startDistServer();
    const origin = server.origin;

    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    watchConsole(page);

    // 1. The English home page is complete in the built HTML.
    await page.goto(`${origin}/`);
    expect(await page.evaluate(() => document.documentElement.lang) === 'en', '/ should be lang="en".');
    expect((await heading(page)).startsWith('Build a body'), `Unexpected English heading: "${await heading(page)}".`);

    const sections = ['#for-you', '#start', '#everyday', '#services', '#process', '#about', '#faq', '#booking'];
    for (const section of sections) {
        expect(await page.locator(section).count() === 1, `Section ${section} is missing.`);
    }

    const trackingScripts = await page.evaluate(() => [...document.scripts].filter((script) => {
        const content = `${script.src} ${script.textContent}`;
        return /gtag|analytics|pixel|facebook/i.test(content);
    }).length);
    expect(trackingScripts === 0, `Expected no tracking scripts, found ${trackingScripts}.`);

    // 2. DE opens the German page, EN leads back.
    await Promise.all([page.waitForURL(`${origin}/de/`), page.locator('[data-lang-switch="de"]').click()]);
    expect(await page.evaluate(() => document.documentElement.lang) === 'de', '/de/ should be lang="de".');
    expect((await heading(page)).startsWith('Ein starker und beweglicher Körper'), `Unexpected German heading: "${await heading(page)}".`);

    await Promise.all([page.waitForURL(`${origin}/`), page.locator('[data-lang-switch="en"]').click()]);
    expect((await heading(page)).startsWith('Build a body'), 'EN did not lead back to the English page.');

    // 3. Both languages are readable without JavaScript.
    const noScriptContext = await browser.newContext({ javaScriptEnabled: false });
    const noScriptPage = await noScriptContext.newPage();
    await noScriptPage.goto(`${origin}/de/`);
    expect((await heading(noScriptPage)).startsWith('Ein starker und beweglicher Körper'), 'German page needs JavaScript for its heading.');
    await noScriptPage.goto(`${origin}/`);
    expect((await heading(noScriptPage)).startsWith('Build a body'), 'English page needs JavaScript for its heading.');
    await noScriptContext.close();

    // 4. Legal pages switch language, and links stay inside the language.
    await page.goto(`${origin}/impressum`);
    expect(await heading(page) === 'Imprint', `Unexpected English Impressum heading: "${await heading(page)}".`);

    await Promise.all([page.waitForURL(`${origin}/de/impressum`), page.locator('[data-lang-switch="de"]').click()]);
    expect(await heading(page) === 'Impressum', `Unexpected German Impressum heading: "${await heading(page)}".`);

    await Promise.all([page.waitForURL(`${origin}/de/`), page.locator('.legal-page-actions a[href="/de/"]').click()]);
    expect(await page.evaluate(() => document.documentElement.lang) === 'de', 'The German Impressum should link to the German home page.');

    await page.goto(`${origin}/de/datenschutz`);
    expect(await heading(page) === 'Datenschutzerklärung', `Unexpected German privacy heading: "${await heading(page)}".`);

    // 5. Mobile booking bar on a phone-sized screen.
    // The DE click above stored "de"; forget it so the English page stays put.
    await page.evaluate(() => localStorage.removeItem('preferredLanguage'));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${origin}/`);

    // The browser takes a WebP copy of the hero photo, not the JPEG.
    await page.waitForFunction(() => document.querySelector('.hero-media img').complete);
    const heroSource = await page.locator('.hero-media img').evaluate((image) => image.currentSrc);
    expect(/tatsiana-mobility\.[0-9a-f]{8}-\d+\.webp$/.test(heroSource), `Expected a WebP hero photo, found ${heroSource}.`);

    const mobileConversionBar = page.locator('.mobile-conversion-bar');
    const mobileBarState = await mobileConversionBar.evaluate((element) => {
        const style = window.getComputedStyle(element);
        const primary = element.querySelector('.mobile-conversion-primary');
        const secondary = element.querySelector('.mobile-conversion-secondary');

        return {
            display: style.display,
            primaryHeight: primary.getBoundingClientRect().height,
            secondaryHeight: secondary.getBoundingClientRect().height,
            primaryHref: primary.getAttribute('href'),
            secondaryHref: secondary.getAttribute('href')
        };
    });

    expect(mobileBarState.display !== 'none', 'Expected the mobile conversion bar to be visible on a phone viewport.');
    expect(mobileBarState.primaryHref === '#booking', `Expected the mobile primary CTA to point to #booking, found "${mobileBarState.primaryHref}".`);
    expect(mobileBarState.secondaryHref === 'mailto:coaching@tatsi-in-motion.com', `Unexpected mobile email link "${mobileBarState.secondaryHref}".`);
    expect(mobileBarState.primaryHeight >= 44 && mobileBarState.secondaryHeight >= 44,
        `Expected mobile CTA tap targets of at least 44px, found ${mobileBarState.primaryHeight}px and ${mobileBarState.secondaryHeight}px.`);

    await page.locator('#booking').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.body.classList.contains('booking-in-view'));

    // 6. Narrow screens: nothing sticks out to the right, in both languages.
    for (const width of [320, 390]) {
        await page.setViewportSize({ width, height: 800 });
        for (const address of ['/', '/de/', '/impressum', '/de/impressum', '/missing', '/de/missing']) {
            await page.goto(`${origin}${address}`);
            const outside = await page.evaluate(() => [...document.querySelectorAll('h1, h2, h3, p, .button, .language-switcher, picture > img')]
                // The tilted phone and the enlarged portrait are clipped by their frames.
                .filter((element) => !element.closest('.phone-3d, .about-portrait'))
                .filter((element) => element.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
                .map((element) => `${element.tagName} ${element.className} ${element.textContent.trim().slice(0, 40)}`));
            expect(outside.length === 0, `${address} at ${width}px sticks out: ${outside.join(' | ')}`);
        }
    }
    await page.evaluate(() => localStorage.removeItem('preferredLanguage'));

    // 8. Template mode: the root index.html switches language in place and remembers it.
    await page.setViewportSize({ width: 1280, height: 900 });
    const templatePage = templateUrl('index.html');
    await page.goto(templatePage);
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    expect((await heading(page)).startsWith('Build a body'), `Template did not open in English: "${await heading(page)}".`);

    await page.locator('[data-lang-switch="de"]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'de');
    expect((await heading(page)).startsWith('Ein starker und beweglicher Körper'), `Template did not switch to German: "${await heading(page)}".`);
    expect(page.url() === templatePage, `Template switch changed the address to ${page.url()}.`);
    expect(await storedLanguage(page) === 'de', 'Template: DE did not store the choice.');

    // f. With "de" stored, the template opens in German; EN switches in place and stores "en".
    await page.reload();
    await page.waitForFunction(() => document.documentElement.lang === 'de');
    expect((await heading(page)).startsWith('Ein starker und beweglicher Körper'), `Template ignored the stored German choice: "${await heading(page)}".`);

    await page.locator('[data-lang-switch="en"]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    expect((await heading(page)).startsWith('Build a body'), 'Template did not switch back to English.');
    expect(page.url() === templatePage, `Template switch changed the address to ${page.url()}.`);
    expect(await storedLanguage(page) === 'en', 'Template: EN did not store the choice.');

    // a.–e. The remembered language, on a fresh visitor.
    try {
        await runHttpScenarios(browser, origin, watchConsole);
    } finally {
        await new Promise((resolve) => server.close(resolve));
    }

    // 7. No console errors on any page opened above.
    expect(consoleErrors.length === 0, `Console errors:\n${consoleErrors.join('\n')}`);

    await browser.close();
    console.log('Playwright smoke test passed.');
}

async function storedLanguage(page) {
    return page.evaluate(() => localStorage.getItem('preferredLanguage'));
}

/*
 * A tiny static server for dist/ that answers like Cloudflare Pages:
 * /x -> x.html, /dir/ -> dir/index.html, /x.html -> 308 to the clean address,
 * and any unknown path -> the nearest 404.html with status 404.
 */
const contentTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.xml': 'application/xml',
    '.txt': 'text/plain; charset=utf-8'
};

function isFile(filePath) {
    return filePath.startsWith(distDir + path.sep) && fs.existsSync(filePath) && fs.statSync(filePath).isFile();
}

// The 404.html of the deepest folder of the address that has one.
function notFoundPage(pathname) {
    let folder = path.join(distDir, pathname);
    while (folder.startsWith(distDir)) {
        const candidate = path.join(folder, '404.html');
        if (isFile(candidate)) {
            return candidate;
        }
        folder = path.dirname(folder);
    }
    return path.join(distDir, '404.html');
}

function startDistServer() {
    const server = http.createServer((request, response) => {
        const url = new URL(request.url, 'http://localhost');
        let pathname;
        try {
            pathname = decodeURIComponent(url.pathname);
        } catch (error) {
            pathname = '/';
        }

        if (pathname.endsWith('.html') && isFile(path.join(distDir, pathname))) {
            const clean = pathname.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
            response.writeHead(308, { Location: clean + url.search });
            response.end();
            return;
        }

        const candidates = pathname.endsWith('/')
            ? [path.join(distDir, pathname, 'index.html')]
            : [path.join(distDir, pathname), path.join(distDir, `${pathname}.html`)];
        const found = candidates.find(isFile);
        const file = found || notFoundPage(pathname);

        response.writeHead(found ? 200 : 404, { 'Content-Type': contentTypes[path.extname(file)] || 'application/octet-stream' });
        fs.createReadStream(file).pipe(response);
    });

    return new Promise((resolve) => {
        server.listen(0, '127.0.0.1', () => {
            server.origin = `http://127.0.0.1:${server.address().port}`;
            resolve(server);
        });
    });
}

// Opens a URL that may redirect at once, and waits until the expected address has loaded.
async function openAndExpect(page, url, expectedUrl) {
    await page.goto(url, { waitUntil: 'commit' });
    await page.waitForURL(expectedUrl, { waitUntil: 'load' });
    // Give a looping redirect a chance to show itself.
    await page.waitForTimeout(300);
    expect(page.url() === expectedUrl, `${url}: expected to end on ${expectedUrl}, ended on ${page.url()}.`);
}

async function runHttpScenarios(browser, origin, watchConsole) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    watchConsole(page);

    try {
        // a. A first-time visitor gets exactly the address they asked for, and nothing is stored.
        await openAndExpect(page, `${origin}/`, `${origin}/`);
        expect(await page.evaluate(() => document.documentElement.lang) === 'en', 'http: / should be English.');
        await openAndExpect(page, `${origin}/de/`, `${origin}/de/`);
        expect(await page.evaluate(() => document.documentElement.lang) === 'de', 'http: /de/ should be German.');
        expect(await page.evaluate(() => localStorage.length) === 0, 'http: a first visit must not write to storage.');

        // b. DE on / opens the German page and stores the choice.
        await openAndExpect(page, `${origin}/`, `${origin}/`);
        await Promise.all([page.waitForURL(`${origin}/de/`), page.locator('[data-lang-switch="de"]').click()]);
        expect(await page.evaluate(() => document.documentElement.lang) === 'de', 'http: DE did not open the German page.');
        expect(await storedLanguage(page) === 'de', 'http: DE did not store the choice.');

        // c. Return visits open the German version of the same page, keeping query and hash.
        await openAndExpect(page, `${origin}/`, `${origin}/de/`);
        expect((await heading(page)).startsWith('Ein starker und beweglicher Körper'), 'http: / did not show the German page.');
        await openAndExpect(page, `${origin}/impressum`, `${origin}/de/impressum`);
        expect(await heading(page) === 'Impressum', 'http: /impressum did not open the German Impressum.');
        await openAndExpect(page, `${origin}/?x=1#booking`, `${origin}/de/?x=1#booking`);

        // d. Unknown addresses answer 404 in the language of their folder and do not redirect.
        for (const [address, lang, title] of [
            ['/missing/deep/path', 'en', 'This page does not exist.'],
            ['/de/missing', 'de', 'Diese Seite gibt es nicht.']
        ]) {
            const response = await page.goto(`${origin}${address}`);
            expect(response.status() === 404, `http: ${address} answered ${response.status()}.`);
            expect(page.url() === `${origin}${address}`, `http: ${address} moved to ${page.url()}.`);
            expect(await page.evaluate(() => document.documentElement.lang) === lang, `http: ${address} is not "${lang}".`);
            expect(await heading(page) === title, `http: ${address} shows "${await heading(page)}".`);
            // Its files load from the site root, at any depth.
            const styled = await page.evaluate(() => getComputedStyle(document.body).fontFamily.includes('Philosopher'));
            expect(styled, `http: ${address} is missing its styles.`);
        }
        await Promise.all([page.waitForURL(`${origin}/de/`), page.locator('.legal-page-actions a').click()]);

        // e. EN on /de/ opens the English page and stores "en"; German addresses then open in English.
        await Promise.all([page.waitForURL(`${origin}/`), page.locator('[data-lang-switch="en"]').click()]);
        expect(await page.evaluate(() => document.documentElement.lang) === 'en', 'http: EN did not open the English page.');
        expect(await storedLanguage(page) === 'en', 'http: EN did not store the choice.');
        await openAndExpect(page, `${origin}/de/datenschutz`, `${origin}/datenschutz`);
        expect(await heading(page) === 'Privacy Policy', `http: /de/datenschutz did not open the English privacy page: "${await heading(page)}".`);
    } finally {
        await context.close();
    }
}

runSmokeTest().catch((error) => {
    console.error(error);
    process.exit(1);
});
