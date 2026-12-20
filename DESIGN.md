# Design System

This file documents the visual rules for the Tatsiana Rukhlenko landing page.
It is intentionally simple because the project is a static HTML/CSS/JS website.

## Design Direction

The brand should feel calm, precise, and warm.

The page should stay pastel-card based, but it must not feel like a cheap generic fitness template. Real trainer photos, clear mobility language, and careful spacing should do more work than decorative elements.

Avoid:

- aggressive gym or bodybuilding visuals;
- medical pain-cure promises;
- fake urgency, before/after pressure, or loud transformation copy;
- too many identical icon cards in a row;
- legal placeholders inside the main conversion path.

## Color Tokens

Use the existing CSS variables in `style.css` as the single source of truth.

The palette is the beige background, two warm neutrals and one very light aqua
(`#F4FFFE`, almost white; not used on the main page right now), and the two teal colors of the
logo (`#BCF7F3` and `#1D6964`) for small accents only. Do not use purple or
lavender anywhere. Do not fill large sections or big cards with the stronger
teal or aqua: use the neutrals or the very light aqua for those. Exception
(Tatsiana's choice): the booking block has the dark teal background, with
white heading and light text (no small label above the heading); the calendar box stays white. Mix the
surface colors so neighbouring sections do not all look the same. Text uses
the near-black of the logo letter, without a purple tint.

The aqua ring of the logo image (`images/logo.png`, also the browser tab
icon) was made a little darker (about `#93E1DD` instead of `#BCF7F3`) so it
shows better on the light background (Tatsiana's wish). The aqua accent
color in the CSS stays `#BCF7F3`.

| Token | Value | Use |
|---|---:|---|
| `--color-bg` | `#FFFDF3` | Page background and soft icon circles |
| `--color-neutral` | `#FAF8EE` | Light neutral surface: services card ("My approach") |
| `--color-sand` | `#F0ECDF` | Deeper neutral surface: About section and photo background |
| `--color-mist` | `#F4FFFE` | Very light aqua surface (currently unused on the main page) |
| `--color-aqua` | `#BCF7F3` | Small accents only: icon circles, hover states, mobile email button |
| `--color-teal` | `#1D6964` | Primary buttons, menu band, section labels, active language, list dots, focus rings |
| `--color-text` | `#14292A` | Primary text (logo letter color) |
| `--color-muted` | `#4D5E5E` | Secondary text |
| `--color-line` | `rgba(20, 41, 42, 0.12)` | Dividers and quiet borders |
| `--color-white` | `#FFFFFF` | Cards: process steps, about section, calendar note box |
| `--color-deep` | `#1D6964` | Skip link |

## Typography

- `Lora` (bold) is for all headings. `Philosopher` (regular and bold) is for all
  other text. `Dancing Script` (bold) is only for the name "Tatsi in motion" in
  the header, because long script text is hard to read.
- Each font has backup fonts in `style.css` in case a file does not load.
- The font files are in `fonts/`, together with their licenses (SIL Open Font
  License). Keep the licenses there. Never load fonts from Google Fonts or
  another server, because that would share visitors' IP addresses.
- The files only contain Latin letters, including German ones. Another alphabet,
  such as Cyrillic, needs extra font files.
- Headings use moderate sizes and a line height of about 1.2. On phones, the
  name in the header stays on one line (Tatsiana's wish), a little smaller on
  very narrow phones.
- The EN/DE buttons show a small round flag before the letters (UK flag,
  German flag), drawn in the CSS, so nothing loads from another server.
- Headings should be large, calm, and readable.
- Avoid negative letter spacing.
- Use sentence-style labels more often than tiny uppercase section eyebrows.
- Keep body text comfortable, usually below 75 characters per line.

## Layout

- Main container: `--container: 1160px`.
- Section order (December 2026, after feedback from Tatsiana's business
  coach): hero, "Sound familiar?" (`#for-you`), every starting point
  (`#start`), everyday life (`#everyday`), the whole concept / My approach
  (`#services`), process (with the stone-wall photo), about, FAQ, booking calendar,
  footer with contact.
- While scrolling, the menu marks the part the visitor is reading
  (`initializeActiveNav` in `script.js`, class `.is-current`, `aria-current`):
  aqua text with a full aqua line under it; the booking button turns aqua.
  Nothing is marked on the hero.
- The menu is always visible, with no menu button. It has five items: My
  approach / Mein Ansatz (`#for-you`, so it starts at "Sound familiar?" and covers the first three sections and the concept), The process / Der Ablauf (`#process`),
  About me / Ãber mich (`#about`), FAQ (`#faq`), and the Free consultation /
  Kennenlerngespräch button (`#booking`). From 981px up it sits in one row
  next to the logo. On smaller screens the header has two rows: logo and
  language on top, the menu centred below. On phones (up to 640px) only the
  logo row slides away while scrolling down; the green menu row always stays
  visible (Tatsiana's choice, December 2026), and the logo row comes back on
  the way up, and
  on the home page it has no booking button, because the bottom bar has one
  (Dima's review, step 4, Tatsiana's choice). The four menu links then fit
  in one row.
  `--header-height` is set to the full header height for each screen size, so
  menu links do not scroll a section under the header.
- Only the menu has a teal background (`#1D6964`, the button color), so it
  stands out; the logo part of the header keeps the page color. On wide
  screens the menu is a rounded teal band next to the logo. On smaller screens
  the menu row is a teal band across the full screen width. Menu links are
  white and turn aqua on hover, with a growing aqua underline. The "Free
  consultation" item is a white pill with teal text that turns aqua on hover.
  This is the one deliberate exception to "no large teal areas".
- Mobile gutters should keep the page inside the viewport. No horizontal scroll.
- Use CSS Grid for multi-column sections and switch to one column on mobile.
- Let the first viewport show the hero and a hint of the next section.
- Use real photos as trust anchors, especially in hero and about sections.
- Photos support the text and must not dominate: photo columns stay narrower
  than the text column, and photo frames do not stretch to the text height.
- On phones the main heading is a little smaller (about 26px), so the
  German heading needs three lines instead of four (Dima's review, step 5).
  No extra portrait in the first screen (Tatsiana's choice).
- The hero photo keeps its original vertical 2:3 shape on every screen, so the
  head and feet are never cropped. Limit its width, not its height (sizes
  below).
- The about photo is a small round portrait of the face (`tatsiana-hero.jpg`,
  the meadow photo), without a quote. It always sits on the side, never above
  the text
  (Tatsiana's choice): to the right of the text from 761px up, and on smaller
  screens smaller (96px, phones 84px) to the right of the small label only,
  with the heading and the paragraphs below at full width (Dima's review,
  step 10: next to the photo the heading broke into six short lines).
- The "My approach" section (`#services`) shows the whole concept: only the heading
  "Ich verfolge einen ganzheitlichen Ansatz." / "I follow a holistic
  approach." (Tatsiana's wording; no small label above it any more) and a round graphic (see Components).
- The About heading is the before-and-after story "Vom Training gegen meinen
  Körper zum Training mit ihm." / "From training against my body to training
  with it.", followed by the story in three sentences and one bold closing
  sentence (the coach asked for three or four sentences).
- The hero (chosen by Tatsiana from three options, "soft panel", then
  without any background card). On the left: label, headline, intro
  text, three short facts (`.hero-facts`: at home and without equipment,
  holistic approach, long-term results) in a wrapping row (one column
  on narrow phones) with check marks, not pills, so they do not look
  like buttons, and the "Kennenlerngespräch anfragen" button. On
  the right: the photo with the same thin teal line as the other photos
  (no shadow), but as an upright rectangle with equal corners. No background
  card, no blue and no decorative circle (her wish). The flowing lines were removed with this
  design. On phones: text first, then the photo.
- The concept section has no photo; its round graphic is the visual.
- No thick coloured stripes on the edge of boxes. Boxes have a thin light
  line and softly rounded corners (the concept list: 14px) (Dima's review,
  step 6).
- The process photo (`.process-media`) also keeps its vertical 2:3 shape on every
  screen. Limit its width, not its height. Do not give photo frames a fixed
  height, because that crops heads, hands, and feet.
- Photo frames (chosen by Tatsiana): every photo has a thin teal line around
  it at a small distance (`outline` with `outline-offset`), and no shadow.
  The hero photo has the same line, but equal corners (see above). The
  process photo has the top-left and
  bottom-right corners strongly rounded and the other two only slightly.
  Sizes: hero 380px / 300px / 280px (desktop / tablet / phone), process photo
  360px / 320px / 290px.
- The about photo is the one exception: a circle with the same thin teal line
  around it, showing the face and shoulders. The photo is enlarged inside the
  circle (`.about-portrait img`); if the photo changes, adjust its position
  so the face stays in the middle. 180px / 150px / 110px, smaller than
  the other photos.
- Tried and replaced: an arch, a tilted printed photo and offset color
  blocks behind the photos.

## Photos

- Templates keep a plain `<img src="images/name.jpg">` with `width`, `height`
  and `data-webp-sizes` (the `sizes` value: how wide the photo is drawn). The
  build wraps it in `<picture>` with the WebP copies; the JPEG stays the
  fallback. Never delete or overwrite a JPEG to make it smaller.
- The copies are `images/name.<hash of the JPEG>-<width>.webp`. After adding or
  replacing a photo, run `node tools/make-webp.js` (needs `cwebp`) and commit
  the result. Until then the site shows the new JPEG, never the old copy;
  `npm test` reports the missing copies.
- `images/og-tatsiana.jpg` (1200×630, `og:image`) is a crop of
  `tatsiana-hero.jpg` for link previews. Crop it again if that photo changes:
  `magick images/tatsiana-hero.jpg -crop 1200x630+0+300 +repage -strip -interlace Plane -quality 82 images/og-tatsiana.jpg`
  (the `+300` moves the crop down to keep the face).

## Components

### Buttons

- Primary buttons use dark background and white text.
- Secondary buttons use a light surface and a quiet border.
- Buttons should have visible hover, focus, and active states.
- Button text should describe the action, for example `Kennenlerngespräch anfragen`.
- On mobile, the primary booking action may stay reachable in a compact bottom bar until the visitor reaches the booking form.

### Cards And Tiles

- Pastel-card style is approved.
- Cards should feel soft and calm, not like a repeated template.
- Do not pair a visible 1px border with a very large soft shadow on the same card.
- Use rounded corners, but avoid over-rounding cards.
- Use hover lift and a small zoom only when it helps the user understand interactivity or focus.

- The coach's main point: the page should read like the visitor's own
  thoughts, not like a list of services. The visitor's situations therefore
  come directly after the hero.
- "Sound familiar?" (`#for-you`, no small label): heading "Hast du es satt,
  dich von deinem Körper ausgebremst zu fühlen?". Below, a before-and-after
  layout (Tatsiana chose it in December 2026): on the left a solid teal card
  (her choice; beige, grey, pink and lavender were rejected, only brand
  colours) with the aqua pill label "Kennst du das?", four situations in her
  words as white message bubbles (each only as wide as its sentence, small
  corner bottom left, all on the left side, no symbols) (Dima's review,
  step 7: the information-flood and gym sentences were dropped); a teal circle with a white arrow in the middle,
  and on the right a light aqua card with a teal border, the teal pill label
  "Mit mir an deiner Seite" and the five benefits as single white boxes with
  teal check marks in aqua circles. Up to 860px the cards stack and the
  arrow points down. Below, the closing sentence "Wenn du dich hier
  wiederfindest: Es liegt nicht an dir. Dir hat nur der richtige Weg
  gefehlt." in the script font (no booking button here any more, Tatsiana's
  choice).
- Every starting point (`#start`): the handstand photo
  `tatsiana-about-handstand.jpg` on the left (top-right and bottom-left
  corners strongly rounded), the heading "Egal, wo du gerade stehst.", three
  questions as white cards, and the answer "Ich hole dich genau da ab, wo du
  stehst." in the script font. Phones: photo on top.
- Everyday life (`#everyday`, no photo): centred heading, three advantages
  as white cards side by side with the teal icon circle on top (at home
  without gym or equipment; fits into a busy day; small steps week by week),
  then a closing block without a box: on the left the note as a big Lora
  heading with an aqua marker on "das ist der Unterschied", on the right
  Tatsiana's personal note in the regular font (teal, a bit larger), with
  only its last sentence "Das schaffst du auch." / "You can do it too." in the
  script font (Dima's review, step 9: long script text is hard to read; keep
  the script font for short phrases), no signature, and the button,
  next to an aqua line. Up to 860px the cards stack, with the icon on the
  left, and the closing block stacks and is centred.
- About me (`#about`): the closing line "Und genau dabei möchte ich dir
  helfen." is set in the script font (Dancing Script, teal).
- Image descriptions (alt) and screen-reader labels are translated too
  (`data-i18n-alt`, `data-i18n-aria-label`).
- Do not state session lengths in minutes until Tatsiana confirms them.

### Process

- The three process steps must read as a sequence, not as four separate cards.
  Overview style (Tatsiana's choice, from her Instagram slide "How we get
  started"): no cards; each step has a filled teal circle with a white icon
  (phone, video, app) instead of a number, a thin aqua line
  connects the circles, the step title is in the script font, then one short
  sentence. No lead line under the heading (Tatsiana's choice). All three steps sit together in one white box (no closing
  script line, Tatsiana's choice). The fourth step "Jeden Montag" was removed (Tatsiana's choice); the texts use the full width of the column. Earlier: white cards with number circles. No arrows: they were
  tried and rejected.
- The steps always stand under each other (Tatsiana's choice), with the
  numbers on a vertical line to the left of the cards. The stone-wall photo
  (`tatsiana-offer.jpg`, class `process-media`) sits to the right of the
  steps, centred beside them. From 760px down, the photo moves below the
  steps. A one-row layout with a horizontal line was tried and replaced.

### The Whole Concept (My Approach)

- The former six "What's included" cards on a path were replaced (coach
  feedback: one holistic concept, short texts). Five building blocks:
  Training, Mobility, Ernährung / Nutrition, Mindset (was Gewohnheiten / Habits; icon: a head
  with a small spark, Tatsiana's choice),
  Begleitung / Support.
- On the left a round graphic (`.concept-wheel`, hidden from screen readers
  because the list repeats it): a teal centre circle "Du / im Mittelpunkt" and
  the five blocks as white circles with line icons on a dashed ring. On the
  right a list with a heading and one sentence per block. Tablets and phones:
  graphic above the list.
- The icons are simple line drawings (SVG, written directly in
  `index.html`), not emojis (Tatsiana's choice: more professional). Never
  load an icon library from another server.
- One name for every booking button (Dima's review, step 3): "Kennenlerngespräch
  anfragen" / "Request free consultation" (`ctaBook`, also the form button). The menu button stays
  short: "Kennenlerngespräch" / "Free consultation"; the mobile bar says "Gespräch
  anfragen" / "Request a call". There are five big buttons (Tatsiana's
  choice): in the hero, after "Egal, wo du gerade stehst", after the
  everyday section, after the concept and after "Über mich". The pain and
  process sections have none (the process links to the form in step 1).
- Do not add session lengths or frequencies for the 1:1 training until
  Tatsiana confirms them.
- In the process section (`#process`), after the three steps and the photo,
  closing the section without its own button (Tatsiana
  moved it there from below the concept):
  "Alles, was wir gemeinsam machen, findest du in einer App." / "Everything we do together lives in one app.", and on its own line below "Du musst dir nichts mehr selbst zusammensuchen." / "No more piecing it all together yourself."
  (`.app-preview`). One phone lying tilted in 3D (`.phone-3d`, her wish,
  instead of three flat phones). Its screen switches every 4 seconds between
  three real screenshots of her app (training plan, nutrition, exercise;
  `images/app-*.jpg`, 923x2000). Beside it (below it on phones) the three
  features as buttons (`.app-feature`); the one shown is teal, and a click
  shows its screenshot. No automatic switching with "reduce motion".
  Alt texts are translated via `data-i18n-alt`.

### FAQ

- Only a small label, no large heading (removed at Tatsiana's request). The
  label is an `<h2>` styled as that small text (`.faq-section h2.eyebrow`):
  "Häufige Fragen" / "Frequently asked questions" (key `faqTitle`).
- All questions sit in one white panel, separated by thin lines. Each
  question has a round aqua "+" button directly on its left (Tatsiana's
  choice); the answer is indented to line up with the question text. An open
  question turns teal and its button becomes a dark green "−".
- Questions: what happens after the contact form, fitness level, back or knee
  issues (Dima's review, step 12: no health promises, see a doctor first,
  limitations are taken into account), gym or
  equipment (one question since Dima's review, step 8: not needed to start,
  the gym is possible too), costs, duration, language. The question about deciding after the first call was
  removed on the coach's advice (the page addresses women ready to decide).

### Booking And Contact

- Visitors ask for the free call through the contact form in `#booking` at
  the bottom of the page (Tatsiana replaced the Calendly calendar with it):
  topic chips (Ernährung, Muskelaufbau, Beweglichkeit, Rückengesundheit,
  Sonstiges with its own text field), then name, email and phone (required)
  and an optional message. Tatsiana calls back.
- On phones (up to 640px) the topic chips sit two per row in equal columns,
  with slightly smaller text, so the form is shorter (Tatsiana's choice,
  December 2026). Long names may wrap onto two lines; "Rückengesundheit"
  carries a hidden hyphen (`\u00AD`), so it breaks as "Rücken-/gesundheit".
  The hidden hyphen is removed before the topics go into the email.
- When a topic is chosen, the chip turns teal and an aqua tick takes the
  place of the topic icon, so the chip keeps its size and its neighbours do
  not move (Tatsiana's choice, December 2026).
- Every consultation button (header, hero, services, mobile bar) links
  to `#booking`.
- Booking block (dark teal background): the heading and short text across the full
  width (her choice), below them the white form card. After sending, the card
  shows a thank-you message with a tick that draws itself.
- The footer follows directly below in three parts: name and tagline on
  the left, "Kontakt" / "Contact" with the email and Instagram rows in the
  middle (`id="contact"`, linked from the legal page), and Impressum and
  Datenschutz on the right. Small, muted text with a thin line on top. On
  phones the three parts stack. (Tatsiana moved email and Instagram from
  the booking block into the footer.) Under the tagline, on every page, a
  short health note: "Mein Coaching ersetzt keine ärztliche Behandlung." /
  "My coaching does not replace medical treatment." (`footerHealthNote`).
- The booking heading is "Passt mein Ansatz zu dir?" / "Does my approach
  feel right for you?" (Tatsiana's wording, December 2026), with the small aqua line "Lass uns in Kontakt kommen." / "Let's get in touch." below it (no transformation wording). Nothing else stands between the heading and
  the form (the facts about the call were dropped, Tatsiana's choice). Under the send button a short privacy
  note with the privacy link; Dima checks the wording before publishing.
- The form is sent to the address in `data-endpoint` on `#contact-form`. While
  it is empty, the visitor's email app opens with the answers filled in. Since
  18 December 2026 it goes to Web3Forms (`data-access-key`), which emails the
  answers to coaching@tatsi-in-motion.com with a German subject; the
  Datenschutz page names Web3Forms (Tatsiana's choice). A
  hidden trap field (`website`) catches spam bots.
- Every form input has a visible label (it floats up when typing); required
  fields are checked by script.js with a clear error message.

### Legal

- Impressum (`impressum.html`) and Datenschutz (`datenschutz.html`) are two separate pages, both reachable from the footer.
- Both legal pages read like one calm document: the sections stand underneath each other with a small heading and a thin line between them, aligned with the page heading. No separate boxes.
- Detailed legal placeholders belong on the legal pages, not inside the main marketing flow.
- Use DDG wording, not deprecated TMG wording.
- The final legal text must be reviewed before public launch.

## Motion

- Motion should be subtle: hover lift, small zoom, and gentle reveal.
- Current hover details: photos zoom slightly inside their frame, round icons
  and step numbers grow and tilt, the logo turns a little, menu links get a
  growing teal underline, primary buttons grow slightly. (The flowing hero lines were removed with the
  soft-panel hero.)
  They appear from left to right, then each one slowly flows between three
  wave shapes (9, 11, and 13 seconds per cycle), so they never move in step.
  The waves are SVG `<animate>` in `index.html`; `script.js` pauses them for
  visitors who prefer less motion.
- Hover effects live inside `@media (hover: hover)` so touch screens do not
  get stuck in a hover state.
- Content must remain readable if JavaScript does not run.
- Respect `prefers-reduced-motion`.
- Do not animate layout properties such as width, height, margin, or padding.

## Bilingual Rules

- German and English content must cover the same visible sections.
- New visible text needs a `data-i18n` key and matching translations in `script.js`.
- English is the default language and lives at the site root; German has its
  own pages under `/de/` (`/de/`, `/de/impressum`, `/de/datenschutz`). Each
  address serves its own language. There is no automatic redirect by browser
  language.
- The site remembers an explicit choice (owner's decision, 13 Dec 2026): a
  click on DE or EN stores `preferredLanguage` (`en` or `de`) in
  `localStorage`, and nothing else writes it. On a return visit, a tiny inline
  script that `build.js` puts into `<head>` of every built page (right after
  `<meta charset>`, before the stylesheet, so the wrong language never flashes)
  opens the same page in the stored language with `location.replace`, keeping
  the query and the `#anchor`. A page already in the stored language, or a
  visitor with nothing stored (first visit, search engines), is never
  redirected. The target is the clean public path (`/`, `/de/`,
  `/de/impressum` and so on), so a built page opened from disk is not
  redirected. Storage access is always in `try/catch`; blocked storage simply
  means the choice is not remembered.
- `build.js` (`npm run build`) writes the published pages into `dist/`: the
  root `index.html`, `impressum.html`, `datenschutz.html` and `404.html` are
  templates, and every text comes from the dictionary in `script.js`. The build
  also sets the per-language `title`, description, `canonical`, `hreflang`,
  `og:locale` and the DE/EN link addresses, and adds JSON-LD (`WebSite` and
  `Person`) to the two home pages. Put only facts that the page shows into the
  JSON-LD. The template text is only a readable placeholder.
- In the templates, link pages by file name (`impressum.html`). The build turns
  these links into clean addresses (`/impressum`, `/de/impressum`), so nothing
  redirects and the templates still work opened from disk.
- `404.html` is what Cloudflare Pages sends, with status 404, for an unknown
  address (under `/de/` the German one). It has `noindex`, no language
  redirect, and the build starts its file addresses at the site root.
- The same markup works in two modes. Built page (from `dist/`, marked with
  `data-built` on `<html>`): DE and EN are ordinary links to the same page in
  the other language. Template (a root HTML file opened directly, no build):
  the page opens in the stored language, or in English, and DE/EN switch the
  text in place and store the choice.
- Links inside the German pages (menu, footer, back to home) lead to German
  pages, and links inside the English pages to English ones.
- Elements with `data-i18n` contain plain text only, no nested tags; the build
  stops with an error otherwise, and also when a key is missing in one language.

## QA Checklist

- Desktop and mobile layouts have no horizontal overflow.
- DE/EN switching updates all visible text.
- All consultation buttons scroll to the contact form.
- The form shows an error for missing name, email or phone, and a thank-you
  message after sending.
- No analytics, pixels, Google Fonts, or cookie banner are loaded.
- There is no third-party widget on the page (the Calendly calendar was
  replaced by the contact form, Tatsiana's choice).
- Any other third-party content must follow the same rules.
- Footer legal links work.
