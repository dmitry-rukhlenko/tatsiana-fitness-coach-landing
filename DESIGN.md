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
| `--color-sand` | `#F0ECDF` | Deeper neutral surface: offer section, legal warning |
| `--color-mist` | `#F4FFFE` | Very light aqua surface: only the booking section (calendar box) |
| `--color-aqua` | `#BCF7F3` | Small accents only: icon circles, hover states, hero lines, mobile email button |
| `--color-teal` | `#1D6964` | Primary buttons, menu band, section labels, active language, list dots, focus rings |
| `--color-text` | `#14292A` | Primary text (logo letter color) |
| `--color-muted` | `#4D5E5E` | Secondary text |
| `--color-line` | `rgba(20, 41, 42, 0.12)` | Dividers and quiet borders |
| `--color-white` | `#FFFFFF` | Cards: process steps, about section, contact strip |
| `--color-deep` | `#1D6964` | Skip link |

## Typography

- `Lora` (bold) is for all headings. `Philosopher` (regular and bold) is for all
  other text. `Dancing Script` (bold) is only for the name "Tatsi in motion" in
  the header and the two quotes, because long script text is hard to read.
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
  consultation (`#offer`), process, about, FAQ, booking calendar, contact.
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
  head and feet are never cropped. Limit its width, not its height: up to
  380px on desktop, 360px on tablets, and 300px on phones.
- The about photo sits at the top of its section: to the right of the text from
  761px up, and above the text on smaller screens.
- The about photo has a short quote at the top, where it does not cover the
  trainer. It is real, translated text (`aboutQuote`) in white, with an aqua
  line on the left. A dark filter (`#14292A`) is strongest behind the text and
  fades toward the bottom. Keep the quote short so it stays above the feet.
- A separate quote (`topQuote`, class `top-quote`) sits at the top of the "My
  approach" card (`#services`), in place of a small section label and above
  the heading. It is left-aligned and teal, with an aqua line on the left like
  the photo quote. It appears only once on the page.
- The hero has no info blocks (they were removed as redundant with "My
  approach"). It has the label, headline, intro text and one button,
  "Kostenlose Beratung" / "Free consultation" (`.hero-cta`), directly under
  the intro text. From 641px up, the text and button are on the left and the
  photo is on the right. On phones, the order is text, button, photo.
- The other photos (services, offer, about) also keep their vertical 2:3 shape
  on every screen. Limit their width, not their height: up to 340px on
  desktop, 320px on tablets, and 280px on phones. Do not give photo frames a
  fixed height, because that crops heads, hands, and feet.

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

### Process

- The four process steps must read as a sequence, not as four separate cards.
  Each step has a filled teal number circle, and one thin teal line connects
  the circles like a timeline. No arrows: they were tried and rejected.
- From 981px up, the steps stand in one row, with the numbers on a horizontal
  line above the cards. On smaller screens, the cards stack in one column, and
  the numbers sit on a vertical line to the left of the cards.

### What's Included In The Coaching

- In the "My approach" card, under the heading and the short intro text, the
  subheading "Das ist im Coaching enthalten" / "What's included in the
  coaching" introduces six soft cards: personal start 🤝, training plans 📋,
  exercise selection (mobility and strength) 💪, feedback and 1:1 training 🎥,
  nutrition 🥗, daily support 💬. The "Free consultation" button follows
  them.
- The cards keep the style of the former consultation-topic cards: almost
  white, rounded, a round icon circle in the page color that turns aqua on
  hover, a bold title and a short text, and a small lift on hover. They stand
  in two columns (three rows). If the number of cards becomes odd, the last
  card spans both columns automatically. On phones they stack in one column.
- Do not add session lengths or frequencies for the 1:1 training until
  Tatsiana confirms them.

### Booking

- There is no contact form on the site. Visitors book the free consultation
  through the Calendly calendar in `#booking` at the bottom of the page.
- Every consultation button (header, hero, services, offer, mobile bar) links
  to `#booking`.
- Email stays available as a fallback in the contact section and the footer.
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
  empty area to the right of the headline and above the intro text, and must
  never run behind text. `script.js` measures where the headline ends and
  places them there; when that area is too small (phones), they are hidden.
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
