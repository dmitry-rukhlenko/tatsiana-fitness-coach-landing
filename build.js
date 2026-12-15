/*
    Builds the published site into dist/.

    English stays at the site root, German gets its own pages under de/.
    The texts come from the dictionary in script.js; the root HTML files are
    the templates. No dependencies: run it with `node build.js`.

    The templates follow two simple rules, and the build stops with an error
    if they are broken:
    - an element with data-i18n contains only text, no other tags;
    - every key used in a template exists in both languages.
*/

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const siteOrigin = 'https://tatsi-in-motion.com';
const languages = ['en', 'de'];

// English lives at the root, German under de/. `url` is the clean public address.
// Cloudflare Pages answers an unknown address with the nearest 404.html and
// status 404. Without a top-level 404.html it would send the home page instead.
const pages = [
    { file: 'index.html', url: '/', home: true },
    { file: 'impressum.html', url: '/impressum' },
    { file: 'datenschutz.html', url: '/datenschutz' },
    { file: '404.html', url: '/404', notFound: true }
];

const homePage = pages.find((page) => page.home);
const ogLocales = { en: 'en_US', de: 'de_DE' };

// Copied as they are. Folders are copied whole.
const staticFiles = ['style.css', 'script.js', 'robots.txt', 'sitemap.xml'];
const staticFolders = ['images', 'fonts'];

// Attributes filled from the dictionary: data attribute -> target attribute.
const attributeKeys = {
    'data-i18n-placeholder': 'placeholder',
    'data-i18n-alt': 'alt',
    'data-i18n-aria-label': 'aria-label',
    'data-i18n-content': 'content'
};

function escapeText(value) {
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttribute(value) {
    return escapeText(value).replace(/"/g, '&quot;');
}

function attributePattern(name) {
    return new RegExp(`\\s${name}="([^"]*)"`);
}

function getAttribute(attributes, name) {
    const match = attributes.match(attributePattern(name));
    return match ? match[1] : null;
}

// Values passed here are already escaped.
function setAttribute(attributes, name, value) {
    const pattern = attributePattern(name);
    if (pattern.test(attributes)) {
        return attributes.replace(pattern, () => ` ${name}="${value}"`);
    }
    return `${attributes} ${name}="${value}"`;
}

function removeAttribute(attributes, name) {
    return attributes.replace(attributePattern(name), '');
}

function publicPath(page, language) {
    return language === 'de' ? `/de${page.url}` : page.url;
}

function publicUrl(page, language) {
    return siteOrigin + publicPath(page, language);
}

function fileHash(filePath) {
    return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex').slice(0, 12);
}

// The part of a WebP copy's name that ties it to one version of its JPEG.
function photoHash(filePath) {
    return fileHash(filePath).slice(0, 8);
}

/*
    Finds the WebP copies that tools/make-webp.js wrote for the current JPEGs:
    images/<name>.<hash>-<width>.webp. Copies of a replaced photo do not match.
*/
function findWebpCopies(rootDir) {
    const imagesDir = path.join(rootDir, 'images');
    const copies = {};
    if (!fs.existsSync(imagesDir)) {
        return copies;
    }

    const files = fs.readdirSync(imagesDir);
    files.filter((file) => file.endsWith('.jpg')).forEach((file) => {
        const name = file.slice(0, -'.jpg'.length);
        const prefix = `${name}.${photoHash(path.join(imagesDir, file))}-`;
        const found = files
            .filter((copy) => copy.startsWith(prefix) && copy.endsWith('.webp'))
            .map((copy) => ({ file: `images/${copy}`, width: Number(copy.slice(prefix.length, -'.webp'.length)) }))
            .sort((a, b) => a.width - b.width);
        if (found.length) {
            copies[`images/${file}`] = found;
        }
    });

    return copies;
}

/*
    Rewrites a local link for the page it is on:
    - links between pages become the clean public address of the same language
      (impressum.html -> /impressum or /de/impressum), so nothing redirects;
    - style.css and script.js get ?v=<hash> so browsers fetch new versions;
    - in de/ pages, files outside de/ (style.css, script.js, images/...) get ../;
    - a 404 page answers at any depth, so its files start at the site root;
    - #anchors and absolute addresses stay as they are.
*/
function rewriteLink(value, page, language, hashes) {
    if (value === '' || value.startsWith('#') || value.startsWith('/') || /^[a-z][a-z0-9+.-]*:/i.test(value)) {
        return value;
    }

    const file = value.split(/[?#]/)[0];

    const linkedPage = pages.find((entry) => entry.file === file);
    if (linkedPage) {
        return publicPath(linkedPage, language) + value.slice(file.length);
    }

    const result = hashes[file] ? `${file}?v=${hashes[file]}` : value;
    if (page.notFound) {
        return `/${result}`;
    }

    return language === 'de' ? `../${result}` : result;
}

/*
    The tiny script that build.js puts into <head> of every page except 404,
    right after <meta charset>, before the stylesheet. If the visitor has chosen
    the other language earlier (localStorage "preferredLanguage", written only by
    a click on DE/EN), it opens the same page in that language before anything is
    shown. No stored value, or the page's own language, means no redirect, so
    first-time visitors and search engines always get the page they asked for.

    The target is the clean public address, which only a web server can answer,
    so a built page opened from disk (file://) stays where it is.
*/
function languageRedirectScript(page, language) {
    const otherLanguage = language === 'en' ? 'de' : 'en';
    return '<script>(function(){try{'
        + `if(localStorage.getItem('preferredLanguage')!=='${otherLanguage}'||!/^https?:$/.test(location.protocol))return;`
        + `location.replace('${publicPath(page, otherLanguage)}'+location.search+location.hash);`
        + '}catch(e){}})();</script>';
}

/*
    Facts about the site and the trainer for search engines. Add only what the
    page itself shows: no ratings, prices or address.
*/
function structuredData(page, language, dictionary) {
    const url = publicUrl(page, language);
    const data = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': `${url}#website`,
                name: 'Tatsi in motion',
                url,
                inLanguage: language
            },
            {
                '@type': 'Person',
                '@id': `${siteOrigin}/#tatsiana`,
                name: 'Tatsiana Rukhlenko',
                jobTitle: translationFor(dictionary, 'structuredDataJobTitle', language, page.file),
                image: `${siteOrigin}/images/tatsiana-hero.jpg`,
                sameAs: ['https://www.instagram.com/tatsi_in_motion/'],
                knowsLanguage: ['de', 'en']
            }
        ]
    };

    // "<" is escaped so no text can close the script element early.
    return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function translationFor(dictionary, key, language, templateName) {
    if (!Object.prototype.hasOwnProperty.call(dictionary, key)) {
        throw new Error(`${templateName}: key "${key}" is missing in the "${language}" dictionary of script.js.`);
    }
    return dictionary[key];
}

function renderPage(template, page, language, translations, hashes, webpCopies) {
    const dictionary = translations[language];
    const otherLanguage = language === 'en' ? 'de' : 'en';
    const tagPattern = /<!--[\s\S]*?-->|<([a-zA-Z][a-zA-Z0-9-]*)((?:\s[^>]*)?)>/g;
    let output = '';
    let position = 0;
    let match;
    let hasRedirectScript = false;

    while ((match = tagPattern.exec(template)) !== null) {
        output += template.slice(position, match.index);
        position = tagPattern.lastIndex;

        if (!match[1]) {
            // HTML comment: keep it unchanged.
            output += match[0];
            continue;
        }

        const tag = match[1].toLowerCase();
        let attributes = match[2];
        const templateSource = getAttribute(attributes, 'src');

        if (tag === 'html') {
            attributes = setAttribute(attributes, 'lang', language);
            // The marker tells script.js that this is a finished page.
            attributes += ' data-built';
        }

        if (tag === 'link' && getAttribute(attributes, 'rel') === 'canonical') {
            attributes = setAttribute(attributes, 'href', publicUrl(page, language));
        }

        if (tag === 'meta' && getAttribute(attributes, 'property') === 'og:url') {
            attributes = setAttribute(attributes, 'content', publicUrl(page, language));
        }

        if (tag === 'meta' && getAttribute(attributes, 'property') === 'og:locale') {
            attributes = setAttribute(attributes, 'content', ogLocales[language]);
        }

        if (tag === 'meta' && getAttribute(attributes, 'property') === 'og:locale:alternate') {
            attributes = setAttribute(attributes, 'content', ogLocales[otherLanguage]);
        }

        Object.entries(attributeKeys).forEach(([dataAttribute, target]) => {
            const key = getAttribute(attributes, dataAttribute);
            if (key !== null) {
                const value = translationFor(dictionary, key, language, page.file);
                attributes = setAttribute(attributes, target, escapeAttribute(value));
            }
        });

        const switchLanguage = getAttribute(attributes, 'data-lang-switch');
        if (switchLanguage !== null) {
            const isActive = switchLanguage === language;
            // An unknown address has no other version: the 404 page offers the home pages.
            const href = publicPath(page.notFound ? homePage : page, switchLanguage);
            const classes = (getAttribute(attributes, 'class') || '').split(/\s+/).filter((name) => name && name !== 'is-active');
            if (isActive) {
                classes.push('is-active');
            }
            attributes = setAttribute(attributes, 'class', classes.join(' '));
            attributes = setAttribute(attributes, 'href', href);
            attributes = isActive
                ? setAttribute(attributes, 'aria-current', 'true')
                : removeAttribute(attributes, 'aria-current');
        } else {
            ['href', 'src'].forEach((name) => {
                const value = getAttribute(attributes, name);
                if (value !== null) {
                    attributes = setAttribute(attributes, name, rewriteLink(value, page, language, hashes));
                }
            });
        }

        // <img data-webp-sizes="..."> also offers the WebP copies of its photo; the JPEG stays the fallback.
        const sizes = getAttribute(attributes, 'data-webp-sizes');
        const copies = sizes === null ? undefined : webpCopies[templateSource];
        attributes = removeAttribute(attributes, 'data-webp-sizes');

        if (copies) {
            const srcset = copies
                .map((copy) => `${rewriteLink(copy.file, page, language, hashes)} ${copy.width}w`)
                .join(', ');
            output += `<picture><source type="image/webp" srcset="${srcset}" sizes="${sizes}"><${match[1]}${attributes}></picture>`;
        } else {
            output += `<${match[1]}${attributes}>`;
        }

        if (tag === 'meta' && getAttribute(attributes, 'charset') !== null && !page.notFound) {
            const indent = template.slice(template.lastIndexOf('\n', match.index) + 1, match.index);
            output += `\n${indent}${languageRedirectScript(page, language)}`;
            hasRedirectScript = true;
        }

        if (tag === 'link' && getAttribute(attributes, 'rel') === 'canonical' && page.home) {
            const indent = template.slice(template.lastIndexOf('\n', match.index) + 1, match.index);
            ['en', 'de'].forEach((hreflang) => {
                output += `\n${indent}<link rel="alternate" hreflang="${hreflang}" href="${publicUrl(page, hreflang)}">`;
            });
            output += `\n${indent}<link rel="alternate" hreflang="x-default" href="${publicUrl(page, 'en')}">`;
            output += `\n${indent}${structuredData(page, language, dictionary)}`;
        }

        const key = getAttribute(attributes, 'data-i18n');
        if (key !== null) {
            // The element must contain plain text only, up to its own closing tag.
            const contentEnd = template.indexOf('<', position);
            const closingTag = `</${match[1]}>`;
            if (contentEnd === -1 || template.slice(contentEnd, contentEnd + closingTag.length).toLowerCase() !== closingTag.toLowerCase()) {
                throw new Error(`${page.file}: element <${match[1]}> with data-i18n="${key}" contains a tag. Only plain text is allowed inside.`);
            }
            output += escapeText(translationFor(dictionary, key, language, page.file));
            position = contentEnd;
            tagPattern.lastIndex = contentEnd;
        }
    }

    if (!hasRedirectScript && !page.notFound) {
        throw new Error(`${page.file}: no <meta charset="..."> found in <head>; the language redirect script goes right after it.`);
    }

    return output + template.slice(position);
}

// Builds the templates in rootDir into rootDir/dist (the tests use a temporary copy).
function build(rootDir = __dirname) {
    rootDir = path.resolve(rootDir);
    const distDir = path.join(rootDir, 'dist');

    // Read the dictionary fresh, so a rebuild in the same process sees edits.
    const scriptPath = path.join(rootDir, 'script.js');
    delete require.cache[require.resolve(scriptPath)];
    const translations = require(scriptPath);

    languages.forEach((language) => {
        if (!translations || typeof translations[language] !== 'object') {
            throw new Error(`script.js: no "${language}" dictionary found.`);
        }
    });

    const hashes = {
        'style.css': fileHash(path.join(rootDir, 'style.css')),
        'script.js': fileHash(scriptPath)
    };

    const webpCopies = findWebpCopies(rootDir);

    // Render everything first: a broken template stops the build before dist/ is touched.
    const outputs = [];
    pages.forEach((page) => {
        const template = fs.readFileSync(path.join(rootDir, page.file), 'utf8');
        languages.forEach((language) => {
            const target = language === 'de' ? path.join('de', page.file) : page.file;
            outputs.push({ target, html: renderPage(template, page, language, translations, hashes, webpCopies) });
        });
    });

    fs.rmSync(distDir, { recursive: true, force: true });
    fs.mkdirSync(path.join(distDir, 'de'), { recursive: true });

    outputs.forEach(({ target, html }) => {
        fs.writeFileSync(path.join(distDir, target), html);
    });

    staticFiles.forEach((file) => {
        fs.copyFileSync(path.join(rootDir, file), path.join(distDir, file));
    });

    staticFolders.forEach((folder) => {
        fs.cpSync(path.join(rootDir, folder), path.join(distDir, folder), {
            recursive: true,
            filter: (source) => path.basename(source) !== '.DS_Store'
        });
    });

    return { distDir, pages: outputs.map((output) => output.target) };
}

module.exports = { build, photoHash };

if (require.main === module) {
    try {
        const result = build(__dirname);
        console.log(`Built ${result.pages.length} pages into ${path.relative(process.cwd(), result.distDir) || '.'}/`);
    } catch (error) {
        console.error(`Build failed: ${error.message}`);
        process.exit(1);
    }
}
