const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

function distUrl(file) {
    return pathToFileURL(path.join(distDir, file)).href;
}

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
     * It builds the site, opens the built pages from dist/ and the raw
     * template from the project root, and checks the language versions,
     * the switcher, the mobile booking bar and the browser console.
     */
    const build = spawnSync(process.execPath, [path.join(projectRoot, 'build.js')], { encoding: 'utf8' });
    expect(build.status === 0, `build.js failed:\n${build.stderr}`);

    const browser = await chromium.launch({ headless: true });
    const consoleErrors = [];

    function watchConsole(page) {
        page.on('console', (message) => {
            if (message.type() === 'error') {
                consoleErrors.push(`${page.url()}: ${message.text()}`);
            }
        });
        page.on('pageerror', (error) => {
            consoleErrors.push(`${page.url()}: ${error.message}`);
        });
    }

    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    watchConsole(page);

    // 1. The English home page is complete in the built HTML.
    await page.goto(distUrl('index.html'));
    expect(await page.evaluate(() => document.documentElement.lang) === 'en', 'dist/index.html should be lang="en".');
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
    await Promise.all([page.waitForURL(distUrl('de/index.html')), page.locator('[data-lang-switch="de"]').click()]);
    expect(await page.evaluate(() => document.documentElement.lang) === 'de', 'dist/de/index.html should be lang="de".');
    expect((await heading(page)).startsWith('Ein starker und beweglicher Körper'), `Unexpected German heading: "${await heading(page)}".`);

    await Promise.all([page.waitForURL(distUrl('index.html')), page.locator('[data-lang-switch="en"]').click()]);
    expect((await heading(page)).startsWith('Build a body'), 'EN did not lead back to the English page.');

    // 3. Both languages are readable without JavaScript.
    const noScriptContext = await browser.newContext({ javaScriptEnabled: false });
    const noScriptPage = await noScriptContext.newPage();
    await noScriptPage.goto(distUrl('de/index.html'));
    expect((await heading(noScriptPage)).startsWith('Ein starker und beweglicher Körper'), 'German page needs JavaScript for its heading.');
    await noScriptPage.goto(distUrl('index.html'));
    expect((await heading(noScriptPage)).startsWith('Build a body'), 'English page needs JavaScript for its heading.');
    await noScriptContext.close();

    // 4. Legal pages switch language, and links stay inside the language.
    await page.goto(distUrl('impressum.html'));
    expect(await heading(page) === 'Imprint', `Unexpected English Impressum heading: "${await heading(page)}".`);

    await Promise.all([page.waitForURL(distUrl('de/impressum.html')), page.locator('[data-lang-switch="de"]').click()]);
    expect(await heading(page) === 'Impressum', `Unexpected German Impressum heading: "${await heading(page)}".`);

    await Promise.all([page.waitForURL(distUrl('de/index.html')), page.locator('.legal-page-actions a[href="index.html"]').click()]);
    expect(await page.evaluate(() => document.documentElement.lang) === 'de', 'The German Impressum should link to the German home page.');

    await page.goto(distUrl('de/datenschutz.html'));
    expect(await heading(page) === 'Datenschutzerklärung', `Unexpected German privacy heading: "${await heading(page)}".`);

    // 5. Mobile booking bar on a phone-sized screen.
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(distUrl('index.html'));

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

    // 6. A language choice stored by an earlier version is removed on load.
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(distUrl('index.html'));
    await page.evaluate(() => localStorage.setItem('preferredLanguage', 'de'));
    await page.reload();
    expect(await page.evaluate(() => localStorage.getItem('preferredLanguage')) === null, 'The old preferredLanguage value was not removed.');
    expect(await page.evaluate(() => document.documentElement.lang) === 'en', 'The old preferredLanguage value changed the page language.');

    // 8. Template mode: the root index.html switches language in place.
    const templatePage = templateUrl('index.html');
    await page.goto(templatePage);
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    expect((await heading(page)).startsWith('Build a body'), `Template did not open in English: "${await heading(page)}".`);

    await page.locator('[data-lang-switch="de"]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'de');
    expect((await heading(page)).startsWith('Ein starker und beweglicher Körper'), `Template did not switch to German: "${await heading(page)}".`);
    expect(page.url() === templatePage, `Template switch changed the address to ${page.url()}.`);

    await page.locator('[data-lang-switch="en"]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    expect((await heading(page)).startsWith('Build a body'), 'Template did not switch back to English.');

    // 7. No console errors on any page opened above.
    expect(consoleErrors.length === 0, `Console errors:\n${consoleErrors.join('\n')}`);

    await browser.close();
    console.log('Playwright smoke test passed.');
}

runSmokeTest().catch((error) => {
    console.error(error);
    process.exit(1);
});
