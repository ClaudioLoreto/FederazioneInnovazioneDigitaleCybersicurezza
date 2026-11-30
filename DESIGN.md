# Design: Federazione Innovazione, Digitale e Cybersicurezza

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.
It summarises the locked rules in `CLAUDE.md` § 3 and § 4-bis (Italian); where the two differ, `CLAUDE.md` wins.

## System
- Genre: editorial (institutional: authoritative, sober, modern; the audience is senior, cultured and exacting)
- Shape of the first page: institutional home (hero with slogan, four pillars, association, projects, events, news, newsletter, footer), plus app screens for the backoffice
- Theme: custom (vibe: "authoritative institution guarding a secure digital country"). Never deal a catalog theme.
- Three veils over one content: `[data-theme="1"]` Istituzionale (default, alternating blue / cream / purple bands), `2` Centro di comando (all dark, visible grid, square corners), `3` Comunità (light, rounded, airy). Structure per veil lives in components under `:host-context([data-theme='n'])`, colours in `frontend/src/styles/_themes.scss`.

## Tokens
`frontend/src/styles/_palette.scss` and `_themes.scss` are the source of truth. Only four colours exist, plus their alpha:
```css
:root {
  --c-deep-blue: #333D6D;  --c-purple: #723EC3;  --c-peach: #FFCF95;  --c-cream: #FFF0D9;
  /* roles, resolved per band by .tone-dark / .tone-light / .tone-brand / .tone-signal */
  --text; --text-soft; --text-muted; --surface; --surface-strong; --line; --line-strong;
  --accent; --on-accent; --accent-soft; --signal; --card-bg; --card-text; --card-soft; --card-border;
  --font-display: 'IBM Plex Serif', Georgia, serif;   /* headings, weight 600 */
  --font-body: 'IBM Plex Sans', system-ui, sans-serif;
  --radius: 4px + 12px cut corners (veil 1), 0 (veil 2), 18px (veil 3);
}
```
- Allowed text/background pairs: cream on blue, blue on cream, blue on peach, peach on blue, cream on purple, purple on cream. Forbidden: purple on blue, peach on cream, blue on purple. On a purple band, cards are cream.
- Fonts are self-hosted with `@fontsource` (no Google Fonts). Never a third family on the public site.
- No new hex values anywhere except emblems, illustrations, favicon and canvas fallbacks, which use the four colours.

## Marks and imagery (locked)
- Logo: the faceted shield (three faces meeting in one point). Still, no letters, never redrawn.
- Hero emblem: the digital safe (`fidc-safe-logo`) or the chosen emblem; its SVG and animation are not touched.
- Emblem family `shared/emblemi`: dark shield plate, purple-to-peach rim, one peach line symbol. Icons of other styles never sit beside them.
- People are drawn by `shared/illustrazioni` (one mannequin, formal clothes, no faces). No stock photographs and no Wikimedia photographs on this site unless the owners supply them.
- Background: a 2D network canvas (grid, nodes, packets). Never sliding bars, orbiting dots or fade-up entrances on every section.

## Controls
- Primary: filled accent (`.btn-primary`), radius per veil, 44px minimum height
- Secondary: outline (`.btn-outline`) or ghost (`.btn-ghost`), same radius and height
- Button text in sentence case, no arrows. Every control has a visible `:focus-visible`.

## Content
- Every text comes from the backoffice (`ContenutiService`); nothing invented: no numbers, quotes, logos or people the owners did not enter. Empty sections are hidden.
- Hero slogan: at most 50 characters, one line from a 900px container.

## Motion
- Character: calm. The slogan "decryption" is the only load animation; reveals on entering the viewport; under reduced motion everything ends at once.

## House style (Hallmark waivers, recorded in the stamp at the top of `styles.scss`)
These are choices of the system, not exceptions to argue on every run:
- 80: people, emblems and the safe are drawn by the project; photographs only when the owners supply them.
- 38iii: the second sentence of the slogan in the accent colour, once, in the hero.
- 9: veil 1 separates sections by a change of band.
- 3: the four pillars are four equal cards (only a full redesign would vary them).
- 85: the home closes on the newsletter band (job: join).
- 39b: the floating-label fields of the sign-in forms stand 58px.

## Rules added by the Hallmark polish (2026-11-30)
- Field edges: the text colour at 64% (3:1 on every band of the three veils). Focus ring: `outline`, at once, never built from the border and never transitioned.
- One hover signal per element (the rising fill on buttons, a border step on linked cards); no hover on cards that are not links.
- No thick side stripe on cards: a highlighted card takes a full 1.5px border in the signal colour.
- Controls on the public site stand 44px or more; `.btn-sm` drops to 38px only inside the backoffice (`.app-ui`).
- No label above a title: the category, status and date line goes under the title. No em dashes or middle dots in copy; typographic apostrophes (’).
- The mark is never narrower than 190px, so its name reads at 12px.

## Exports
The project's own SCSS tokens. No `tokens.css` or `base.css` scaffold: a Hallmark run maps its findings onto these tokens.
