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

The palette is the beige background, two warm neutrals for large surfaces,
and the two teal colors of the logo (`#BCF7F3` and `#1D6964`) for small
accents only. Do not use purple or lavender anywhere. Do not fill large
sections or big cards with teal or aqua: use the neutrals for those. Text
uses the near-black of the logo letter, without a purple tint.

| Token | Value | Use |
|---|---:|---|
| `--color-bg` | `#FAF7F2` | Page background and soft icon circles |
| `--color-neutral` | `#FAF8EE` | Light neutral surface: services card, process steps, about section, contact strip |
| `--color-sand` | `#F0ECDF` | Deeper neutral surface: offer section, consultation section, legal warning |
| `--color-aqua` | `#BCF7F3` | Small accents only: icon circles, hover states, hero lines, mobile email button |
| `--color-teal` | `#1D6964` | Primary buttons, section labels, active language, list dots, focus rings |
| `--color-text` | `#14292A` | Primary text (logo letter color) |
| `--color-muted` | `#4D5E5E` | Secondary text |
| `--color-line` | `rgba(20, 41, 42, 0.12)` | Dividers and quiet borders |
| `--color-white` | `#FFFFFF` | Cards and form surfaces |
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
- A separate quote (`topQuote`) sits just below the two hero buttons, in the
  text column. It is left-aligned and teal, with an aqua line on the left like
  the photo quote. Do not put it on the hero photo or above the headline.
- The hero also contains the four info blocks. On desktop, the text and blocks
  are on the left and the photo is on the right. On tablets (641–980px), the
  text is on top, with the blocks on the left and the photo on the right. On
  phones, the order is text, photo, blocks.
- The other photos (services, offer, about) also keep their vertical 2:3 shape
  on every screen. Limit their width, not their height: up to 340px on
  desktop, 320px on tablets, and 280px on phones. Do not give photo frames a
  fixed height, because that crops heads, hands, and feet.

## Components

### Buttons

- Primary buttons use dark background and white text.
- Secondary buttons use a light surface and a quiet border.
- Buttons should have visible hover, focus, and active states.
- Button text should describe the action, for example `Beratung anfragen` or `Prepare email`.
- On mobile, the primary consultation action may stay reachable in a compact bottom bar until the visitor reaches the form.

### Cards And Tiles

- Pastel-card style is approved.
- Cards should feel soft and calm, not like a repeated template.
- Do not pair a visible 1px border with a very large soft shadow on the same card.
- Use rounded corners, but avoid over-rounding cards.
- Use hover lift and a small zoom only when it helps the user understand interactivity or focus.

### Forms

- Every input needs a visible label.
- Required fields use native HTML validation.
- The MVP form uses `mailto:` and must explain that no data is stored on the website.
- Always provide a direct email fallback near the form.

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
- The consultation form validates required fields.
- The mailto message contains name, email, goal, message, and privacy confirmation.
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
