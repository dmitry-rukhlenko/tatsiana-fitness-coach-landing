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
const pages = [
    { file: 'index.html', url: '/', hreflang: true },
    { file: 'impressum.html', url: '/impressum' },
    { file: 'datenschutz.html', url: '/datenschutz' }
];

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

function publicUrl(page, language) {
    return siteOrigin + (language === 'de' ? `/de${page.url}` : page.url);
}

function fileHash(filePath) {
    return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex').slice(0, 12);
}

/*
    Rewrites a local link for the page's language:
    - style.css and script.js get ?v=<hash> so browsers fetch new versions;
    - in de/ pages, files outside de/ (style.css, script.js, images/...) get ../;
    - links between pages, #anchors and absolute addresses stay as they are,
      so page links lead to the page of the same language.
*/
function rewriteLink(value, language, hashes) {
    if (value === '' || value.startsWith('#') || value.startsWith('/') || /^[a-z][a-z0-9+.-]*:/i.test(value)) {
        return value;
    }

    const file = value.split(/[?#]/)[0];

    if (pages.some((page) => page.file === file)) {
        return value;
    }

    let result = value;
    if (hashes[file]) {
        result = `${file}?v=${hashes[file]}`;
    }

    return language === 'de' ? `../${result}` : result;
}

/*
    The tiny script that build.js puts into <head> of every page, right after
    <meta charset>, before the stylesheet. If the visitor has chosen the other
    language earlier (localStorage "preferredLanguage", written only by a click
    on DE/EN), it opens the same page in that language before anything is shown.
    No stored value, or the page's own language, means no redirect, so first-time
    visitors and search engines always get the page they asked for.

    Over http(s) the target is the absolute public path. A relative one would
    loop: Cloudflare Pages answers an unknown path such as /foo/bar with the
    root index.html, and "de/index.html" from there is /foo/de/index.html,
    which again is the root index.html. Opened from disk (file://), the page
    uses the same relative file link as its language switcher.
*/
function languageRedirectScript(page, language) {
    const otherLanguage = language === 'en' ? 'de' : 'en';
    const publicPath = otherLanguage === 'de' ? `/de${page.url}` : page.url;
    const filePath = otherLanguage === 'de' ? `de/${page.file}` : `../${page.file}`;
    return '<script>(function(){try{'
        + `if(localStorage.getItem('preferredLanguage')!=='${otherLanguage}')return;`
        + `var t=/^https?:$/.test(location.protocol)?'${publicPath}':'${filePath}';`
        + 'location.replace(t+location.search+location.hash);'
        + '}catch(e){}})();</script>';
}

function translationFor(dictionary, key, language, templateName) {
    if (!Object.prototype.hasOwnProperty.call(dictionary, key)) {
        throw new Error(`${templateName}: key "${key}" is missing in the "${language}" dictionary of script.js.`);
    }
    return dictionary[key];
}

function renderPage(template, page, language, translations, hashes) {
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
            let href = page.file;
            if (!isActive) {
                href = otherLanguage === 'de' ? `de/${page.file}` : `../${page.file}`;
            }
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
                    attributes = setAttribute(attributes, name, rewriteLink(value, language, hashes));
                }
            });
        }

        output += `<${match[1]}${attributes}>`;

        if (tag === 'meta' && getAttribute(attributes, 'charset') !== null) {
            const indent = template.slice(template.lastIndexOf('\n', match.index) + 1, match.index);
            output += `\n${indent}${languageRedirectScript(page, language)}`;
            hasRedirectScript = true;
        }

        if (tag === 'link' && getAttribute(attributes, 'rel') === 'canonical' && page.hreflang) {
            const indent = template.slice(template.lastIndexOf('\n', match.index) + 1, match.index);
            ['en', 'de'].forEach((hreflang) => {
                output += `\n${indent}<link rel="alternate" hreflang="${hreflang}" href="${publicUrl(page, hreflang)}">`;
            });
            output += `\n${indent}<link rel="alternate" hreflang="x-default" href="${publicUrl(page, 'en')}">`;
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

    if (!hasRedirectScript) {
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

    // Render everything first: a broken template stops the build before dist/ is touched.
    const outputs = [];
    pages.forEach((page) => {
        const template = fs.readFileSync(path.join(rootDir, page.file), 'utf8');
        languages.forEach((language) => {
            const target = language === 'de' ? path.join('de', page.file) : page.file;
            outputs.push({ target, html: renderPage(template, page, language, translations, hashes) });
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

module.exports = { build };

if (require.main === module) {
    try {
        const result = build(__dirname);
        console.log(`Built ${result.pages.length} pages into ${path.relative(process.cwd(), result.distDir) || '.'}/`);
    } catch (error) {
        console.error(`Build failed: ${error.message}`);
        process.exit(1);
    }
}
