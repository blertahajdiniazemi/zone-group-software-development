# Zone Software & Development

Website for **ZONE GROUP SOFTWARE & DEVELOPMENT**, built as a sibling to
the Zone Real Estate site. Plain HTML, CSS and JavaScript — no build
step, no dependencies, no framework.

Official URL: **https://software-development.zonegroup-ks.com/**

Open `index.html` to see it. Everything works offline except the web
fonts, which need a connection.

The entire customer-facing site is in Albanian. Code, class names and
comments are in English.

---

## Relationship to Zone Real Estate

The two sites share a skeleton, so they read as one brand:

| Shared | Changed |
|---|---|
| Token-driven CSS with one `:root` block | Palette |
| `.reveal` scroll engine with staggered delays | Motion metaphor |
| Sticky bar + sticky filter row + filtered card grid | Display font |
| Detail panel opened from a card | Section dividers |
| Data separated from builder (`content.js` / `script.js`) | Signature element |
| Body typeface (Outfit) | Content and imagery |
| Layout rhythm, spacing scale, responsive breakpoints | — |

Real Estate flows **down and to the right, like water**. This site flows
**forward along the wire, like data** — packets run start-to-end on every
connection, the pipeline advances left to right, the deploy rail fills
top to bottom. Same discipline, different physics.

---

## The design decisions

**Palette: instrument panel, not neon.** Near-black blue-grey ground,
one lime that means *this is live* and one blue that means *this is
connected*. The lime is rationed deliberately — it appears on primary
actions, eyebrows and active nodes, and nowhere else. Flooding the page
with it would turn a software company into a gaming brand.

**Typography: shared body, different display.** Outfit carries over from
Zone Real Estate, which is what makes the two sites feel related.
Real Estate's serif display (Fraunces) is replaced with Space Grotesk,
and DM Mono with JetBrains Mono. Mono does real work here — labels,
diagram nodes, buttons, metadata — because that is the vernacular of the
subject.

**Hero: a live system map, not a stat block.** The most characteristic
object in a software company's world is an architecture diagram, so the
hero shows one with traffic moving through it: Frontend and Mobile into
the API layer, out to Backend, Cloud and Database, with AI, integrations
and automation branching off.

**Signature: the deploy rail.** Down the right edge on desktop, in the
same slot where Real Estate put its liquid gauge. It reads scroll
progress as a build — the stage label advances COMMIT → BUILD → TEST →
DEPLOY → LIVE, ticks light as they are passed, and the fill is a damped
spring, so it overshoots and settles when you stop. Alongside it, scroll
velocity feeds a `--flow` variable that brightens and thickens every
packet on the page while you are moving.

---

## The motion system

| Effect | Where | How |
|---|---|---|
| Packets | Every diagram | A short dash marching along each wire. Paths carry `pathLength="100"`, so one duration reads as the same speed on a long run and a short one. |
| Reveal | All content | Modules settle up into place on an overshoot curve. |
| Deploy rail | Right edge, desktop | Spring-simulated fill with stage labels. |
| Flow | Global | Scroll velocity drives `--flow`; packets brighten while scrolling. |
| Bus dividers | Between sections | Packets running the width of the page. |
| Card connector | Hover | A lime-to-blue line draws across the top edge — the card joining the system. |
| Pipeline | Cloud & DevOps | A packet hops stage to stage, one at a time. |
| Pointer trace | Desktop only | A cool smear lagging heavily behind the cursor. |
| Wordmark node | In the wordmark | A status LED, pulsing on the rail's rhythm. |

`prefers-reduced-motion` stops all of it. Nothing is left hidden or
unreadable when it does.

---

## Files

```
index.html    Structure, plus the three hand-built SVG diagrams
style.css     Design tokens and every rule
content.js    ← edit this: copy, services, contact, industries
script.js     Builds the page from content.js; detail panel; form
engine.js     Reveal observer, --flow, deploy rail, pointer trace
images/       dashboard.svg — the product mockup
```

### Editing content

Almost everything lives in `content.js`:

- `CONTACT` — phone, email, city, hours
- `SERVICES` — the twelve service cards and their detail panels
- `LIFECYCLE`, `HOW_IT_WORKS` — the two process sections
- `CUSTOM_SYSTEMS`, `INTEGRATIONS`, `AI_FLOWS`, `INDUSTRIES`, `REASONS`
- `PROJECT_TYPES` — the chips in the quote form
- `UI` — button labels, validation messages, filter names

### Before going live

1. **Contact details.** `CONTACT` at the top of `content.js` contains the
   current Zone Group phone number, official email, base locations and working hours.
2. **Check the form destination.** The quote form validates in the
   browser and then hands a fully written message to the visitor's own
   mail client via `mailto:`. Nothing is sent anywhere without them
   seeing it. If you want server-side submission, replace the
   `window.location.href` call in `initForm()`.

---

## Colour tokens

Defined once, at the top of `style.css`. Nothing is hardcoded anywhere
else in the file.

```css
--background: #080C12;
--surface:    #101720;
--primary:    #B7F34A;
--secondary:  #4A8FFF;
--text:       #F4F7FA;
```

Everything else — surface elevations, text opacities, hairlines, tinted
washes — is derived from these five in the same block. To restyle the
site, change them there and nowhere else.

---

## Case studies

The `#projekte` section is **hidden by default** and contains nothing.

No client names, user numbers, revenue figures, performance gains, cost
savings, testimonials or certifications have been invented anywhere on
this site. When you have real projects to show, add them to
`CASE_STUDIES` in `content.js` and set `SHOW_CASE_STUDIES = true`; the
section reveals itself.

---

## Browser support

Modern evergreen browsers. Uses IntersectionObserver (with a fallback
that shows all content if unsupported), CSS custom properties,
`backdrop-filter` and `clamp()`. No polyfills, no transpiling.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://software-development.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
