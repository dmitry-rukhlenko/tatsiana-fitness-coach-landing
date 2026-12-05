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
  name in the header uses two lines.
- Headings should be large, calm, and readable.
- Avoid negative letter spacing.
- Use sentence-style labels more often than tiny uppercase section eyebrows.
- Keep body text comfortable, usually below 75 characters per line.

## Layout

- Main container: `--container: 1160px`.
- Section order: hero, My approach (`#services`), who it helps (`#for-you`),
  process (with the stone-wall photo), about, FAQ, booking calendar,
  footer with contact.
- The menu is always visible, with no menu button. It has five items: My
  approach / Mein Ansatz (`#services`), The process / Der Ablauf (`#process`),
  About me / Ãber mich (`#about`), FAQ (`#faq`), and the Free consultation /
  Kostenlose Beratung button (`#booking`). From 981px up it sits in one row
  next to the logo. On smaller screens the header has two rows: logo and
  language on top, the menu centred below (on phones in two short rows).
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
- The hero photo keeps its original vertical 2:3 shape on every screen, so the
  head and feet are never cropped. Limit its width, not its height (sizes
  below).
- The about photo is a small round portrait of the face (`tatsiana-hero.jpg`,
  the meadow photo), without a quote. It always sits on the side, never above
  the text
  (Tatsiana's choice): to the right of the text from 761px up, and on smaller
  screens to the right of the label and heading, with the paragraphs below
  at full width.
- The "My approach" card (`#services`) starts with the small teal label "Mein
  Ansatz" / "My approach", then the promise "I will show you how to approach
  fitness and nutritionâ¦" as the big heading (Tatsiana's choice).
- The sentence "Give your body the movement it deserves and see your life
  change for the better." is the heading of the About section (it replaced
  "Training should feel like more freedomâ¦", and is no longer a quote in
  "My approach"). Because it is a full sentence, it is a bit smaller than
  other headings. There is no separate quote on the page any more.
- The hero (chosen by Tatsiana from three options, "soft panel", then
  without any background card). On the left: label, headline, intro
  text, four short facts (`.hero-facts`: online or in person, 1:1 coaching,
  training & nutrition, individual approach) in a 2x2 grid (one column
  on narrow phones) with check marks, not pills, so they do not look
  like buttons, and the "Free consultation" button. On
  the right: the photo with the same thin teal line as the other photos
  (no shadow), but as an upright rectangle with equal corners. No background
  card, no blue and no decorative circle (her wish). The flowing lines were removed with this
  design. On phones: text first, then the photo.
- The "My approach" card has no photo and uses the full width (the photo was
  removed at Tatsiana's request).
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

## Components

### Buttons

- Primary buttons use dark background and white text.
- Secondary buttons use a light surface and a quiet border.
- Buttons should have visible hover, focus, and active states.
- Button text should describe the action, for example `Beratung anfragen` or `Termin buchen`.
- On mobile, the primary booking action may stay reachable in a compact bottom bar until the visitor reaches the booking calendar.

### Cards And Tiles

- Pastel-card style is approved.
- Cards should feel soft and calm, not like a repeated template.
- Do not pair a visible 1px border with a very large soft shadow on the same card.
- Use rounded corners, but avoid over-rounding cards.
- Use hover lift and a small zoom only when it helps the user understand interactivity or focus.

### Who It Helps

- Heading "Tired of feeling held back by your body?" / "Keine Lust mehr, dich
  von deinem KÃ¶rper ausbremsen zu lassen?", then "Working with me will help
  you:" / "Mit mir an deiner Seite kannst du:".
- Below, five benefits in Tatsiana's words (`benefit1` to `benefit5`): a
  healthy, strong back; better posture and confidence; muscles that move
  together; trust and joy in movement; doing the activities you love.
- No small label above the heading (Tatsiana removed "Who it helps").
- The heading, intro text and a short aqua line are centred on top
  (Tatsiana's choice). Below is one white panel with the five benefits side
  by side as five columns, separated by thin lines. Each column has the
  same teal check mark in a soft aqua circle and the sentence, with no
  numbers (Tatsiana's choice). Tablets: two columns, the fifth benefit
  across the full width, check mark next to the text. Phones: one column.
- Tried and replaced: three cards with titles and descriptions; one white
  list with check marks; heading on the left with cards stacked on the
  right; a staggered "honeycomb" of cards (Tatsiana found it looked bad).

### Process

- The four process steps must read as a sequence, not as four separate cards.
  Each step has a filled teal number circle, and one thin teal line connects
  the circles like a timeline. No arrows: they were tried and rejected.
- The steps always stand under each other (Tatsiana's choice), with the
  numbers on a vertical line to the left of the cards. The stone-wall photo
  (`tatsiana-offer.jpg`, class `process-media`) sits to the right of the
  steps, centred beside them. From 760px down, the photo moves below the
  steps. A one-row layout with a horizontal line was tried and replaced.

### What's Included In The Coaching

- In the "My approach" card, under the small label and the big heading, the
  subheading "Davon profitierst du:" / "You will benefit from:"
  introduces six parts: personal start (flag), easy to fit into daily
  life (clipboard), training plan with mobility and strength (dumbbell),
  feedback and 1:1 training (video camera), nutrition (leaf), daily support
  and motivation (speech bubble with a heart). The "Free consultation"
  button follows them.
- The icons are simple line drawings (SVG, written directly in
  `index.html`), not emojis (Tatsiana's choice: more professional). Never
  load an icon library from another server.
- Tatsiana wanted to see that all parts work together, so the six parts sit
  on one path ("A path", chosen from several options; compared in
  `demo/coaching-options.html`, `demo/thread-options.html` and
  `demo/path-options.html`). In `index.html` the parts are grouped into two
  `.coaching-row`s of three white blocks. One solid dark teal line (3px)
  runs fully visible in the free space just above the blocks, never behind
  them: left to right above row 1, a rounded curve down on the right, and
  back from right to left above row 2, ending at the last icon. No "result"
  at the end (removed on request). Each icon is a dark teal circle with a
  white icon and a ring in the background colour, sitting on the line
  directly above its block. Blocks are centred text and lift slightly on
  hover.
- Up to 860px wide the path becomes one straight line on the left, with
  the icons on it and the blocks one below another in their normal order;
  the line stops at the last icon.
- Do not add session lengths or frequencies for the 1:1 training until
  Tatsiana confirms them.

### FAQ

- Only the small "FAQ" label, no heading (removed at Tatsiana's request).
- All questions sit in one white panel, separated by thin lines. Each
  question has a round aqua "+" button on the right; an open question turns
  teal and its button becomes a dark green "−".
- Questions: fitness level, gym membership, equipment, costs, deciding after
  the first call (15-minute phone call, then the 30-minute video call), language.

### Booking And Contact

- There is no contact form on the site. Visitors book the free consultation
  through the Calendly calendar in `#booking` at the bottom of the page.
- Every consultation button (header, hero, services, mobile bar) links
  to `#booking`.
- Booking block (dark teal background): the heading and short text across the full
  width (her choice), below them the white box with the calendar note and
  button, or the loaded calendar.
- The footer follows directly below in three parts: name and tagline on
  the left, "Kontakt" / "Contact" with the email and Instagram rows in the
  middle (`id="contact"`, linked from the legal page), and Impressum and
  Datenschutz on the right. Small, muted text with a thin line on top. On
  phones the three parts stack. (Tatsiana moved email and Instagram from
  the booking block into the footer.)
- If a form is added again, every input needs a visible label and required
  fields use native HTML validation.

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
- The selected language is stored in `localStorage` as `preferredLanguage`, but
  only after the visitor clicks DE or EN. Never store it on page load: under
  Â§ 25 TDDDG, storage without consent is only allowed once the visitor actually
  uses the language function. Without a stored choice, the page opens in English.
- Legal pages should open in the language selected on the main page.

## QA Checklist

- Desktop and mobile layouts have no horizontal overflow.
- DE/EN switching updates all visible text.
- All consultation buttons scroll to the booking calendar.
- On a first visit, nothing loads from Calendly until "Show calendar" is clicked.
- No analytics, pixels, Google Fonts, or cookie banner are loaded.
- The only third-party widget is the Calendly booking calendar in `#booking`.
  On a first visit nothing from Calendly loads: no requests, no cookies. It
  loads only after the visitor clicks "Show calendar" (two-click solution), and
  a direct link to open Calendly in a new tab is always offered.
- That click is the visitor's consent. It is stored in `localStorage` as
  `calendlyConsent`, so on later visits the calendar loads directly (when the
  visitor scrolls near it). The note above the button says the choice is saved.
  "Hide calendar and forget my choice" below the calendar removes the stored
  consent and shows the button again; withdrawing must stay as easy as agreeing.
- Any other third-party content must follow the same rules.
- Footer legal links work.
