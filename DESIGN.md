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
(`#F4FFFE`, almost white) only for the booking calendar box, and the two teal colors of the
logo (`#BCF7F3` and `#1D6964`) for small accents only. Do not use purple or
lavender anywhere. Do not fill large sections or big cards with the stronger
teal or aqua: use the neutrals or the very light aqua for those. Mix the
surface colors so neighbouring sections do not all look the same. Text uses
the near-black of the logo letter, without a purple tint.

| Token | Value | Use |
|---|---:|---|
| `--color-bg` | `#FFFDF3` | Page background and soft icon circles |
| `--color-neutral` | `#FAF8EE` | Light neutral surface: services card ("My approach") |
| `--color-sand` | `#F0ECDF` | Deeper neutral surface: legal warning |
| `--color-mist` | `#F4FFFE` | Very light aqua surface: only the booking section (calendar box) |
| `--color-aqua` | `#BCF7F3` | Small accents only: icon circles, hover states, hero lines, mobile email button |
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
  contact (one block), footer.
- The menu is always visible, with no menu button. It has five items: My
  approach / Mein Ansatz (`#services`), The process / Der Ablauf (`#process`),
  About me / Über mich (`#about`), FAQ (`#faq`), and the Free consultation /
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
  fitness and nutrition…" as the big heading (Tatsiana's choice).
- The sentence "Give your body the movement it deserves and see your life
  change for the better." is the heading of the About section (it replaced
  "Training should feel like more freedom…", and is no longer a quote in
  "My approach"). Because it is a full sentence, it is a bit smaller than
  other headings. There is no separate quote on the page any more.
- The hero has no info blocks (they were removed as redundant with "My
  approach"). It has the label, headline, intro text and one button,
  "Kostenlose Beratung" / "Free consultation" (`.hero-cta`), below
  the intro text. From 641px up, the photo is on the right. Next to it on
  the left are the label, headline and intro text, then the flowing lines,
  then the button; this block is centred beside the photo. Do not
  spread the headline across the full width (tried and replaced: it left
  too much empty space). On
  phones, the order is label and headline, text, button, photo.
- The "My approach" card has no photo and uses the full width (the photo was
  removed at Tatsiana's request).
- The process photo (`.process-media`) also keeps its vertical 2:3 shape on every
  screen. Limit its width, not its height. Do not give photo frames a fixed
  height, because that crops heads, hands, and feet.
- Photo frames (chosen by Tatsiana): every photo has a thin teal line around
  it at a small distance (`outline` with `outline-offset`), and no shadow.
  The hero photo (`tatsiana-mobility.jpg`) is a plain upright rectangle with
  small, equal corners (18px). The process photo has the top-left and
  bottom-right corners strongly rounded and the other two only slightly.
  Sizes: hero 400px / 340px / 300px (desktop / tablet / phone), process photo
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
  von deinem Körper ausbremsen zu lassen?", then "Working with me will help
  you:" / "Mit mir an deiner Seite kannst du:".
- Below, five benefits in Tatsiana's words (`benefit1` to `benefit5`): a
  healthy, strong back; better posture and confidence; muscles that move
  together; trust and joy in movement; doing the activities you love.
- They form one calm white list (`ul.situation-panel`, at most 880px wide),
  each line with a teal check mark in a small aqua circle, separated by thin
  lines. It replaced three cards with titles and descriptions.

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
  introduces six soft cards: personal start (flag), training
  plans (clipboard), training plan with mobility and strength (dumbbell),
  feedback and 1:1 training (video camera), nutrition (leaf), daily support
  and motivation (speech bubble with a heart). The "Free consultation"
  button follows them.
- The icons are simple teal line drawings (SVG, written directly in
  `index.html`), not emojis (Tatsiana's choice: more professional). They
  sit in a round circle with a light aqua tint that turns full aqua on
  hover. Never load an icon library from another server.
- The cards are almost white and rounded, with a bold title, a short text
  and a small lift on hover. They stand in two columns (three rows). If the
  number of cards becomes odd, the last card spans both columns
  automatically. On phones they stack in one column.
- Do not add session lengths or frequencies for the 1:1 training until
  Tatsiana confirms them.

### Booking And Contact

- There is no contact form on the site. Visitors book the free consultation
  through the Calendly calendar in `#booking` at the bottom of the page.
- Every consultation button (header, hero, services, mobile bar) links
  to `#booking`.
- Booking and contact are one block (Tatsiana asked that the contact parts
  look good together, without big gaps). From 861px up: on the left the
  label, heading, short text and, under a thin line, "Lieber direkt
  schreiben?" / "Prefer to message me directly?" with the email and
  Instagram rows; on the right the white box with the calendar note and
  button. Once the calendar is loaded it uses the full width, and the
  contact rows move to the right of the text. On smaller screens everything
  stacks. The contact part keeps `id="contact"` because the legal page links
  to it.
- The footer follows directly below: name and tagline on the left, only
  Impressum and Datenschutz on the right (email and Instagram are already in
  the block above). Small, muted text with a thin line on top.
- If a form is added again, every input needs a visible label and required
  fields use native HTML validation.

### Legal

- Impressum and privacy information must be reachable from the footer.
- Detailed legal placeholders belong on the legal page, not inside the main marketing flow.
- Use DDG wording, not deprecated TMG wording.
- The final legal text must be reviewed before public launch.

## Motion

- Motion should be subtle: hover lift, small zoom, and gentle reveal.
- Current hover details: photos zoom slightly inside their frame, round icons
  and step numbers grow and tilt, the logo turns a little, menu links get a
  growing teal underline, primary buttons grow slightly. Thin flowing
  lines stand for movement, like the wave in the logo. They fill only the
  empty area below the intro text, left of the photo and above the button,
  and must never run behind text or the photo. `script.js`
  measures that area and places them there; when it is too small (phones),
  they are hidden.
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
  § 25 TDDDG, storage without consent is only allowed once the visitor actually
  uses the language function. Without a stored choice, the page opens in German.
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
