const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

/*
 * Checks the site that build.js writes into dist/.
 * No browser and no dependencies: the pages are read as text.
 * The build runs first, so dist/ always matches the current templates.
 */

const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const siteOrigin = 'https://tatsi-in-motion.com';
const translations = require(path.join(projectRoot, 'script.js'));
const { photoHash } = require(path.join(projectRoot, 'build.js'));

const pageFiles = ['index.html', 'impressum.html', 'datenschutz.html', '404.html'];
const builtPages = [];
['en', 'de'].forEach((language) => {
    pageFiles.forEach((file) => {
        builtPages.push({ language, file, target: language === 'de' ? `de/${file}` : file });
    });
});

// Expected head values, copied from the specification tables.
const expectedHead = {
    'index.html': {
        path: '/',
        title: { de: 'Fitness-Coaching für mehr Beweglichkeit | Tatsiana Rukhlenko', en: 'Tatsiana Rukhlenko | Mobility & Fitness Coaching' },
        description: {
            de: 'Mobility- und Fitness-Coaching mit Tatsiana Rukhlenko: Ich helfe vielbeschäftigten Frauen, sich frei zu bewegen und sich stark und selbstbewusst zu fühlen.',
            en: 'Mobility and fitness coaching with Tatsiana Rukhlenko: I help busy women move freely and feel strong and confident in their bodies.'
        }
    },
    'impressum.html': {
        path: '/impressum',
        title: { de: 'Impressum | Tatsiana Rukhlenko', en: 'Imprint | Tatsiana Rukhlenko' },
        description: {
            de: 'Impressum und Anbieterkennzeichnung für die Website von Tatsiana Rukhlenko.',
            en: 'Imprint and provider identification for the website of Tatsiana Rukhlenko.'
        }
    },
    'datenschutz.html': {
        path: '/datenschutz',
        title: { de: 'Datenschutz | Tatsiana Rukhlenko', en: 'Privacy Policy | Tatsiana Rukhlenko' },
        description: {
            de: 'Datenschutzerklärung für die Website von Tatsiana Rukhlenko.',
            en: 'Privacy policy for the website of Tatsiana Rukhlenko.'
        }
    },
    // The 404 page has no public address, description or canonical link.
    '404.html': {
        path: '/404',
        title: { de: 'Seite nicht gefunden | Tatsiana Rukhlenko', en: 'Page not found | Tatsiana Rukhlenko' }
    }
};

function publicUrl(file, language) {
    const pagePath = expectedHead[file].path;
    return siteOrigin + (language === 'de' ? `/de${pagePath}` : pagePath);
}

function decode(value) {
    return value
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, '\'')
        .replace(/&amp;/g, '&');
}

// Opening tags with their attributes and the plain text right after them.
function parseTags(html) {
    const tags = [];
    const tagPattern = /<!--[\s\S]*?-->|<([a-zA-Z][a-zA-Z0-9-]*)((?:\s[^>]*)?)>/g;
    let match;

    while ((match = tagPattern.exec(html)) !== null) {
        if (!match[1]) {
            continue;
        }

        const attributes = {};
        const attributePattern = /([^\s=/]+)(?:="([^"]*)")?/g;
        let attribute;
        while ((attribute = attributePattern.exec(match[2])) !== null) {
            attributes[attribute[1]] = attribute[2] === undefined ? '' : decode(attribute[2]);
        }

        const textEnd = html.indexOf('<', tagPattern.lastIndex);
        tags.push({
            name: match[1].toLowerCase(),
            attributes,
            text: decode(html.slice(tagPattern.lastIndex, textEnd === -1 ? undefined : textEnd))
        });
    }

    return tags;
}

function readPage(target) {
    return parseTags(fs.readFileSync(path.join(distDir, target), 'utf8'));
}

// The file in dist/ that a local link opens, mapped the way Cloudflare Pages does it.
function linkedFile(target, value) {
    const address = value.split(/[?#]/)[0];
    const file = address.startsWith('/')
        ? path.join(distDir, address)
        : path.resolve(path.dirname(path.join(distDir, target)), address);

    if (address.endsWith('/')) {
        return path.join(file, 'index.html');
    }
    return path.extname(file) ? file : `${file}.html`;
}

function isLocal(value) {
    return Boolean(value) && !value.startsWith('#') && !value.startsWith('//') && !/^[a-z][a-z0-9+.-]*:/i.test(value);
}

function jpegSize(file) {
    const data = fs.readFileSync(file);
    for (let offset = 2; offset < data.length; offset += 2 + data.readUInt16BE(offset + 2)) {
        // SOF0–SOF3 markers hold the picture size.
        if (data[offset + 1] >= 0xc0 && data[offset + 1] <= 0xc3) {
            return [data.readUInt16BE(offset + 7), data.readUInt16BE(offset + 5)];
        }
    }
    return null;
}

function listFolder(folder) {
    return fs.readdirSync(folder).filter((name) => name !== '.DS_Store').sort();
}

function sha12(file) {
    return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 12);
}

function runBuild(rootDir) {
    return spawnSync(process.execPath, [path.join(rootDir, 'build.js')], { cwd: rootDir, encoding: 'utf8' });
}

const checks = [];
function check(name, fn) {
    checks.push({ name, fn });
}

check('build runs without errors', () => {
    const result = runBuild(projectRoot);
    assert.equal(result.status, 0, `build.js failed:\n${result.stderr}`);
});

check('1. dist/ contains exactly the published files', () => {
    assert.deepEqual(listFolder(distDir), [
        '404.html', 'datenschutz.html', 'de', 'fonts', 'images', 'impressum.html', 'index.html',
        'robots.txt', 'script.js', 'sitemap.xml', 'style.css'
    ]);
    assert.deepEqual(listFolder(path.join(distDir, 'de')), ['404.html', 'datenschutz.html', 'impressum.html', 'index.html']);
    ['images', 'fonts'].forEach((folder) => {
        assert.deepEqual(listFolder(path.join(distDir, folder)), listFolder(path.join(projectRoot, folder)), `${folder}/ differs`);
    });
});

check('2. every page has the right <html lang> and the build marker', () => {
    builtPages.forEach(({ language, target }) => {
        const html = readPage(target).find((tag) => tag.name === 'html');
        assert.equal(html.attributes.lang, language, `${target}: lang`);
        assert.ok('data-built' in html.attributes, `${target}: data-built marker is missing`);
    });
});

check('3. translated text and attributes match the dictionary', () => {
    const attributeTargets = {
        'data-i18n-placeholder': 'placeholder',
        'data-i18n-alt': 'alt',
        'data-i18n-aria-label': 'aria-label',
        'data-i18n-content': 'content'
    };

    builtPages.forEach(({ language, target }) => {
        const dictionary = translations[language];
        let textCount = 0;

        readPage(target).forEach((tag) => {
            if ('data-i18n' in tag.attributes) {
                textCount += 1;
                assert.equal(tag.text, dictionary[tag.attributes['data-i18n']], `${target}: text of data-i18n="${tag.attributes['data-i18n']}"`);
            }
            Object.entries(attributeTargets).forEach(([dataAttribute, attribute]) => {
                if (dataAttribute in tag.attributes) {
                    const key = tag.attributes[dataAttribute];
                    assert.equal(tag.attributes[attribute], dictionary[key], `${target}: ${attribute} of ${dataAttribute}="${key}"`);
                }
            });
        });

        assert.ok(textCount >= 10, `${target}: expected translated elements, found ${textCount}`);
    });
});

check('4. every template key exists in both languages, and both key sets match', () => {
    const deKeys = Object.keys(translations.de).sort();
    const enKeys = Object.keys(translations.en).sort();
    assert.deepEqual(deKeys, enKeys, 'de and en dictionaries have different keys');

    pageFiles.forEach((file) => {
        const html = fs.readFileSync(path.join(projectRoot, file), 'utf8');
        const keyPattern = /\sdata-i18n(?:-placeholder|-alt|-aria-label|-content)?="([^"]*)"/g;
        let match;
        while ((match = keyPattern.exec(html)) !== null) {
            assert.ok(match[1] in translations.de, `${file}: "${match[1]}" missing in de`);
            assert.ok(match[1] in translations.en, `${file}: "${match[1]}" missing in en`);
        }
    });
});

check('5. title, description, canonical and og tags match the specification', () => {
    builtPages.forEach(({ language, file, target }) => {
        const tags = readPage(target);
        const expected = expectedHead[file];
        const meta = (attribute, value) => tags.find((tag) => tag.name === 'meta' && tag.attributes[attribute] === value);

        assert.equal(tags.find((tag) => tag.name === 'title').text, expected.title[language], `${target}: title`);

        const canonical = tags.filter((tag) => tag.name === 'link' && tag.attributes.rel === 'canonical');
        if (file === '404.html') {
            assert.equal(canonical.length, 0, `${target}: no canonical`);
        } else {
            assert.equal(meta('name', 'description').attributes.content, expected.description[language], `${target}: description`);
            assert.equal(canonical.length, 1, `${target}: one canonical`);
            assert.equal(canonical[0].attributes.href, publicUrl(file, language), `${target}: canonical`);
        }

        if (file === 'index.html') {
            // Search results cut longer titles and descriptions.
            assert.ok(expected.title[language].length <= 60, `${target}: title is over 60 characters`);
            assert.ok(expected.description[language].length <= 155, `${target}: description is over 155 characters`);
            assert.equal(meta('property', 'og:title').attributes.content, expected.title[language], `${target}: og:title`);
            assert.equal(meta('property', 'og:description').attributes.content, expected.description[language], `${target}: og:description`);
            assert.equal(meta('property', 'og:url').attributes.content, publicUrl(file, language), `${target}: og:url`);
        } else {
            assert.equal(tags.some((tag) => tag.name === 'meta' && /^og:/.test(tag.attributes.property || '')), false, `${target}: no og tags`);
        }
    });
});

check('6. hreflang on both home pages only; legal and 404 pages keep noindex', () => {
    builtPages.forEach(({ file, target }) => {
        const tags = readPage(target);
        const alternates = tags
            .filter((tag) => tag.name === 'link' && 'hreflang' in tag.attributes)
            .map((tag) => `${tag.attributes.rel} ${tag.attributes.hreflang} ${tag.attributes.href}`);
        const noindex = tags.some((tag) => tag.name === 'meta' && tag.attributes.name === 'robots' && tag.attributes.content === 'noindex');

        if (file === 'index.html') {
            assert.deepEqual(alternates, [
                `alternate en ${siteOrigin}/`,
                `alternate de ${siteOrigin}/de/`,
                `alternate x-default ${siteOrigin}/`
            ], `${target}: hreflang links`);
            assert.equal(noindex, false, `${target}: must stay indexable`);
        } else {
            assert.deepEqual(alternates, [], `${target}: no hreflang links`);
            assert.equal(noindex, true, `${target}: noindex`);
        }
    });
});

check('7. every local href, src and srcset opens a file in dist/, without .html addresses', () => {
    builtPages.forEach(({ target }) => {
        readPage(target).forEach((tag) => {
            const values = [tag.attributes.href, tag.attributes.src];
            if (tag.attributes.srcset) {
                values.push(...tag.attributes.srcset.split(',').map((candidate) => candidate.trim().split(/\s+/)[0]));
            }
            values.filter(isLocal).forEach((value) => {
                assert.equal(/\.html([?#]|$)/.test(value), false, `${target}: ${value} would redirect`);
                const file = linkedFile(target, value);
                assert.ok(file.startsWith(distDir + path.sep), `${target}: ${value} leaves dist/`);
                assert.ok(fs.existsSync(file) && fs.statSync(file).isFile(), `${target}: ${value} does not exist`);
            });
        });
    });
});

check('8. the language switcher marks the current language and links to the other one', () => {
    builtPages.forEach(({ language, file, target }) => {
        const links = readPage(target).filter((tag) => 'data-lang-switch' in tag.attributes);
        assert.deepEqual(links.map((tag) => tag.attributes['data-lang-switch']), ['en', 'de'], `${target}: EN then DE`);

        links.forEach((tag) => {
            const switchLanguage = tag.attributes['data-lang-switch'];
            const isActive = switchLanguage === language;
            const classes = tag.attributes.class.split(/\s+/);
            assert.equal(tag.name, 'a', `${target}: switcher must be a link`);
            assert.equal(classes.includes('is-active'), isActive, `${target}: is-active on ${switchLanguage}`);
            assert.equal(tag.attributes['aria-current'], isActive ? 'true' : undefined, `${target}: aria-current on ${switchLanguage}`);
            assert.equal(tag.attributes.hreflang, switchLanguage, `${target}: hreflang on ${switchLanguage}`);
            assert.equal(tag.attributes.lang, switchLanguage, `${target}: lang on ${switchLanguage}`);

            // The 404 page has no other version, so its switcher leads to the home pages.
            const linkedName = file === '404.html' ? 'index.html' : file;
            const expectedTarget = switchLanguage === 'de' ? `de/${linkedName}` : linkedName;
            assert.equal(linkedFile(target, tag.attributes.href), path.join(distDir, expectedTarget), `${target}: ${switchLanguage} link`);
        });
    });
});

check('9. style.css and script.js carry a ?v= hash of their content', () => {
    const hashes = {
        'style.css': sha12(path.join(distDir, 'style.css')),
        'script.js': sha12(path.join(distDir, 'script.js'))
    };

    builtPages.forEach(({ target }) => {
        const found = [];
        readPage(target).forEach((tag) => {
            const value = tag.attributes.href || tag.attributes.src || '';
            const match = value.match(/(?:^|\/)(style\.css|script\.js)(\?.*)?$/);
            if (match) {
                found.push(match[1]);
                assert.equal(match[2], `?v=${hashes[match[1]]}`, `${target}: ${value}`);
            }
        });
        assert.deepEqual(found.sort(), ['script.js', 'style.css'], `${target}: style.css and script.js links`);
    });
});

check('10. sitemap.xml lists only / and /de/, with mutual alternates', () => {
    const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
    assert.ok(sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'), 'xhtml namespace');

    const entries = {};
    sitemap.split('<url>').slice(1).forEach((entry) => {
        const loc = entry.match(/<loc>([^<]+)<\/loc>/)[1];
        const alternates = [];
        const alternatePattern = /<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g;
        let match;
        while ((match = alternatePattern.exec(entry)) !== null) {
            alternates.push(`${match[1]} ${match[2]}`);
        }
        entries[loc] = alternates;
    });

    const expectedAlternates = [`en ${siteOrigin}/`, `de ${siteOrigin}/de/`, `x-default ${siteOrigin}/`];
    assert.deepEqual(entries[`${siteOrigin}/`], expectedAlternates, 'alternates of /');
    assert.deepEqual(entries[`${siteOrigin}/de/`], expectedAlternates, 'alternates of /de/');
    // The legal pages are noindex, so the sitemap does not offer them.
    assert.deepEqual(Object.keys(entries), [`${siteOrigin}/`, `${siteOrigin}/de/`]);
});

check('12. every page but 404 opens the stored other language from an inline script before the stylesheet', () => {
    builtPages.forEach(({ language, file, target }) => {
        const html = fs.readFileSync(path.join(distDir, target), 'utf8');
        const otherLanguage = language === 'en' ? 'de' : 'en';
        const pagePath = expectedHead[file].path;
        const absoluteTarget = otherLanguage === 'de' ? `/de${pagePath}` : pagePath;

        const scripts = html.match(/<script>[\s\S]*?<\/script>/g) || [];
        if (file === '404.html') {
            assert.equal(scripts.length, 0, `${target}: an unknown address is not redirected`);
            return;
        }
        assert.equal(scripts.length, 1, `${target}: one inline script`);
        const script = scripts[0];

        const charsetIndex = html.search(/<meta charset="[^"]*">/);
        const scriptIndex = html.indexOf(script);
        const stylesheetIndex = html.search(/<link rel="stylesheet"/);
        assert.ok(charsetIndex !== -1 && charsetIndex < scriptIndex, `${target}: script comes after <meta charset>`);
        assert.ok(stylesheetIndex !== -1 && scriptIndex < stylesheetIndex, `${target}: script comes before the stylesheet`);

        assert.ok(script.includes(`localStorage.getItem('preferredLanguage')!=='${otherLanguage}'`), `${target}: redirects only to the stored other language`);
        assert.ok(script.includes('!/^https?:$/.test(location.protocol))return;'), `${target}: stays put when opened from disk`);
        assert.ok(script.includes(`location.replace('${absoluteTarget}'+location.search+location.hash)`), `${target}: opens ${absoluteTarget}, keeping query and hash`);
        assert.ok(/^<script>\(function\(\)\{try\{[\s\S]*\}catch\(e\)\{\}\}\)\(\);<\/script>$/.test(script), `${target}: wrapped in a function and try/catch`);

        // A page in the stored language must not redirect: its own address is never a target.
        const ownPath = language === 'de' ? `/de${pagePath}` : pagePath;
        assert.equal(script.includes(`'${ownPath}'`), false, `${target}: never redirects to itself`);
        assert.equal(script.includes(`'${language}'`), false, `${target}: never reacts to its own language`);
    });
});

check('13. the privacy policy names both stored settings', () => {
    assert.ok(translations.de.privacyStorage.includes('nur zwei Einstellungen') && translations.de.privacyStorage.includes('deine Sprachauswahl'), 'de privacyStorage');
    assert.ok(translations.en.privacyStorage.includes('Only two settings') && translations.en.privacyStorage.includes('your language choice'), 'en privacyStorage');

    ['en', 'de'].forEach((language) => {
        const target = language === 'de' ? 'de/datenschutz.html' : 'datenschutz.html';
        const paragraph = readPage(target).find((tag) => tag.attributes['data-i18n'] === 'privacyStorage');
        assert.equal(paragraph.text, translations[language].privacyStorage, `${target}: privacyStorage text`);
    });

    const template = fs.readFileSync(path.join(projectRoot, 'datenschutz.html'), 'utf8');
    assert.ok(template.includes(translations.de.privacyStorage), 'datenschutz.html placeholder matches the German text');
});

check('14. the 404 pages work at any address and lead to both home pages', () => {
    ['en', 'de'].forEach((language) => {
        const target = language === 'de' ? 'de/404.html' : '404.html';
        const tags = readPage(target);

        tags.forEach((tag) => {
            [tag.attributes.href, tag.attributes.src].filter(isLocal).forEach((value) => {
                assert.ok(value.startsWith('/'), `${target}: ${value} must start at the site root`);
            });
        });

        const links = tags.filter((tag) => tag.name === 'a').map((tag) => tag.attributes.href);
        assert.ok(links.includes('/'), `${target}: link to /`);
        assert.ok(links.includes('/de/'), `${target}: link to /de/`);
    });
});

check('15. the home pages describe the site and the trainer in JSON-LD', () => {
    builtPages.forEach(({ language, file, target }) => {
        const html = fs.readFileSync(path.join(distDir, target), 'utf8');
        const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
        if (file !== 'index.html') {
            assert.equal(blocks.length, 0, `${target}: no JSON-LD`);
            return;
        }

        assert.equal(blocks.length, 1, `${target}: one JSON-LD block`);
        const [site, person, ...others] = JSON.parse(blocks[0][1])['@graph'];
        assert.equal(others.length, 0, `${target}: only WebSite and Person`);

        assert.equal(site['@type'], 'WebSite');
        assert.equal(site.name, 'Tatsi in motion');
        assert.equal(site.url, publicUrl(file, language));
        assert.equal(site.inLanguage, language);

        assert.equal(person['@type'], 'Person');
        assert.equal(person.name, 'Tatsiana Rukhlenko');
        assert.equal(person.jobTitle, translations[language].structuredDataJobTitle);
        assert.deepEqual(person.sameAs, ['https://www.instagram.com/tatsi_in_motion/']);
        assert.deepEqual(person.knowsLanguage, ['de', 'en']);
        assert.ok(fs.existsSync(path.join(distDir, person.image.replace(`${siteOrigin}/`, ''))), `${target}: ${person.image} does not exist`);
    });
});

check('16. link previews get a 1200×630 picture and the page language', () => {
    assert.deepEqual(jpegSize(path.join(distDir, 'images', 'og-tatsiana.jpg')), [1200, 630]);

    ['en', 'de'].forEach((language) => {
        const target = language === 'de' ? 'de/index.html' : 'index.html';
        const tags = readPage(target);
        const content = (property) => tags.find((tag) => tag.name === 'meta' && tag.attributes.property === property).attributes.content;

        assert.equal(content('og:image'), `${siteOrigin}/images/og-tatsiana.jpg`, `${target}: og:image`);
        assert.equal(content('og:image:width'), '1200', `${target}: og:image:width`);
        assert.equal(content('og:image:height'), '630', `${target}: og:image:height`);
        assert.equal(content('og:locale'), language === 'de' ? 'de_DE' : 'en_US', `${target}: og:locale`);
        assert.equal(content('og:locale:alternate'), language === 'de' ? 'en_US' : 'de_DE', `${target}: og:locale:alternate`);
    });
});

/*
 * The photos of the home page, as the template names them. The template keeps a
 * plain <img>, so Tatsiana sees a replaced photo when she opens it from disk.
 */
function templatePhotos() {
    const template = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
    assert.equal(/<source\s|<picture/.test(template), false, 'index.html: build.js adds <picture>, not the template');
    return [...template.matchAll(/<img [^>]*src="(images\/[^"]+\.jpg)"[^>]*>/g)].map((match) => {
        assert.ok(match[0].includes(' data-webp-sizes="'), `index.html: ${match[1]} has no data-webp-sizes`);
        return match[1];
    });
}

check('17. every photo offers WebP copies of its current JPEG, which stays the fallback', () => {
    const photos = templatePhotos();
    assert.ok(photos.length >= 7, `expected the photos of the home page, found ${photos.length}`);

    ['en', 'de'].forEach((language) => {
        const target = language === 'de' ? 'de/index.html' : 'index.html';
        const up = language === 'de' ? '../' : '';
        const html = fs.readFileSync(path.join(distDir, target), 'utf8');
        assert.equal(html.includes('data-webp-sizes'), false, `${target}: build attribute left in the page`);

        photos.forEach((photo) => {
            const copy = `${up}${photo.replace(/\.jpg$/, '')}.${photoHash(path.join(projectRoot, photo))}-`;
            const picture = (html.match(/<picture>[\s\S]*?<\/picture>/g) || [])
                .find((block) => block.includes(` src="${up}${photo}"`));
            assert.ok(picture && picture.includes(`<source type="image/webp" srcset="${copy}`),
                `${target}: no current WebP copies for ${photo}; run node tools/make-webp.js`);
        });
    });
});

check('18. a replaced photo is published as JPEG until its WebP copies are remade', () => {
    const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'tatsi-build-test-'));

    try {
        ['build.js', 'script.js', 'style.css', 'robots.txt', 'sitemap.xml', ...pageFiles].forEach((file) => {
            fs.copyFileSync(path.join(projectRoot, file), path.join(tempRoot, file));
        });
        ['images', 'fonts'].forEach((folder) => {
            fs.cpSync(path.join(projectRoot, folder), path.join(tempRoot, folder), { recursive: true });
        });
        // Any change of the file stands for a new photo.
        fs.appendFileSync(path.join(tempRoot, 'images', 'tatsiana-hero.jpg'), 'new photo');

        const result = runBuild(tempRoot);
        assert.equal(result.status, 0, result.stderr);
        const html = fs.readFileSync(path.join(tempRoot, 'dist', 'index.html'), 'utf8');
        assert.ok(html.includes('src="images/tatsiana-hero.jpg"'), 'the new JPEG is published');
        assert.equal(/images\/tatsiana-hero\.[0-9a-f]{8}-/.test(html), false, 'old WebP copies are not offered');
        assert.ok(/images\/tatsiana-mobility\.[0-9a-f]{8}-/.test(html), 'other photos keep their copies');
    } finally {
        fs.rmSync(tempRoot, { recursive: true, force: true });
    }
});

/*
 * Broken templates are tested on a temporary copy, never on the real files.
 * The build renders every page before it writes anything, so a copy without
 * images/ and fonts/ is enough to reach the error.
 */
function expectBuildFailure(description, edit, expectedMessage) {
    const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'tatsi-build-test-'));

    try {
        ['build.js', 'script.js', 'style.css', ...pageFiles].forEach((file) => {
            fs.copyFileSync(path.join(projectRoot, file), path.join(tempRoot, file));
        });

        const [file, from, to] = edit;
        const filePath = path.join(tempRoot, file);
        const original = fs.readFileSync(filePath, 'utf8');
        assert.ok(original.includes(from), `${description}: test setup did not find the text to change`);
        fs.writeFileSync(filePath, original.replace(from, to));

        const result = runBuild(tempRoot);
        assert.notEqual(result.status, 0, `${description}: the build should fail`);
        assert.ok(result.stderr.includes(expectedMessage), `${description}: unexpected error output:\n${result.stderr}`);
        assert.equal(fs.existsSync(path.join(tempRoot, 'dist')), false, `${description}: dist/ should not be written`);
    } finally {
        fs.rmSync(tempRoot, { recursive: true, force: true });
    }
}

check('11. the build stops on broken templates', () => {
    expectBuildFailure(
        'unknown key',
        ['index.html', 'data-i18n="heroTitle"', 'data-i18n="noSuchKey"'],
        'noSuchKey'
    );
    expectBuildFailure(
        'key missing in one language',
        ['script.js', '        heroFact2: \'Holistic approach\',\n', ''],
        '"heroFact2" is missing in the "en" dictionary'
    );
    expectBuildFailure(
        'tag inside a data-i18n element',
        ['index.html', 'data-i18n="heroEyebrow">Tatsiana Rukhlenko', 'data-i18n="heroEyebrow"><strong>Tatsiana</strong> Rukhlenko'],
        'contains a tag'
    );
    expectBuildFailure(
        'no <meta charset> for the redirect script',
        ['impressum.html', '<meta charset="UTF-8">', ''],
        'no <meta charset'
    );
});

let failures = 0;
checks.forEach(({ name, fn }) => {
    try {
        fn();
        console.log(`ok   ${name}`);
    } catch (error) {
        failures += 1;
        console.error(`FAIL ${name}\n     ${error.message.split('\n').join('\n     ')}`);
    }
});

if (failures) {
    console.error(`\n${failures} of ${checks.length} build checks failed.`);
    process.exit(1);
}

console.log(`\nAll ${checks.length} build checks passed.`);
