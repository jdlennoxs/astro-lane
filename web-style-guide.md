# jdlennoxs — website style guide

The brand rules for jdlennoxs.com (or any jdlennoxs web page). Written for whoever, human or agent, builds or edits the site. Everything you need is in this file: tokens, type, hierarchy, components and the pixelated highlight.

**The idea in one line:** a quiet, bookish page (light serif titles, serif reading text) with a crisp sans layer for navigation, olive used for structure, and one pixelated blue italic word that carries the message.

---

## 1. Colour

Five colours. Don't add others, and don't make tints of other hues. If you need a softer shade, use opacity on one of these.

```css
:root {
    --accent: #5162ff; /* the highlight word, plus at most one small callout per page */
    --paper: #fbfaf7; /* page background (warm off-white) */
    --stone: #e3e1d6; /* cards, panels, code blocks, dividers, secondary chart data */
    --olive: #545f4f; /* STRUCTURE: kicker, subheads, rules, quote bars, bullets, meta, labels */
    --ink: #181817; /* ALL reading text: titles, lede, body, links; key chart data */
}
```

| Colour           | Use it for                                                                                                                                                                                                         | Never                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| Accent `#5162ff` | The pixelated highlight word in a title. At most one other small accent per page, such as a single key data label or an active-nav marker.                                                                         | Body text, large fills, buttons, every link. It works because it's rare. |
| Paper `#fbfaf7`  | Page background.                                                                                                                                                                                                   | —                                                                        |
| Stone `#e3e1d6`  | Card and panel fills, code blocks, hairline dividers, context series in charts.                                                                                                                                    | Text.                                                                    |
| Olive `#545f4f`  | Structure and wayfinding: the kicker, h3 subheads, the thick rule above section headings, blockquote bars, list markers, meta lines (date, read time), captions, chart labels. Text in olive is always Barlow 600. | Paragraphs or the lede. Olive text next to ink reads as skippable.       |
| Ink `#181817`    | Everything people read: titles, lede, body, links, big numbers.                                                                                                                                                    | —                                                                        |

**Rule of thumb:** if someone needs to _read_ it, it's ink. If it helps them _find their way_, it can be olive.

### Dark sections (optional)

For a footer, a pull-quote band or a dark mode, swap roles: background `--ink`, reading text `--paper`, structure `--stone` instead of olive. The accent stays `#5162ff` and is only for large text there (it's around 4:1 against ink). On a dark card that means reading text (titles, descriptions) is paper, never stone — stone is only for structure there (e.g. the kicker label).

**Site-chrome accent budget:** on the landing page the accent appears in chrome only on the pixelated hero word, plus one small callout — the planet glyph beside the wordmark in the header (`src/components/header/thick.svg`). Every other control follows §5 and never uses accent: the hero availability pill and card CTAs are ink buttons with paper text, nav is ink Barlow with an olive active underline, and footer links/icons are ink (olive on hover). No accent buttons, no accent hover states.

**Project artwork exception (retained as-is — do not recolour):** the five-colour rule governs site chrome, cards and text. It does not govern the artwork inside project media slots, which keeps its own colours:

-   The boids canvas on the landing page (`background-color="#5162FF"`, `light-color="#FFFCEC"`, `fog-color="#9DA7FF"`, `boid-color="#40e0d0"`, `highlight="#ffc0cb"` in `src/pages/index.astro`).
-   The IK canvas demo and its warm `#ede6d8` backdrop wrapper in `src/pages/index.astro`.
-   The hero three.js scene (`src/components/react/scene.tsx` / `sphere.tsx`): sphere `#1f1f1f`, accent hover/light `#5162ff`, ambient `#E0FFE9`.
-   Project images and GIFs as supplied (`object-cover`, no filter or recolour), and the live Bookstack iframe embed, whose third-party site keeps its own colours.

If a future project brings its own media palette, list it here rather than recolouring the artwork to fit the chrome palette.

---

## 2. Type

Two families, both from Google Fonts. **The serif carries what you read; Barlow carries what you scan.**

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
    href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600&display=swap"
    rel="stylesheet"
/>
```

```css
:root {
    --serif: "Crimson Pro", Georgia, serif;
    --sans: "Barlow", system-ui, sans-serif;
}
```

| Role            | Family      | Weight     | Size (desktop → mobile)        | Colour  | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------- | ----------- | ---------- | ------------------------------ | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kicker          | Barlow      | 600        | 0.8rem                         | olive   | Uppercase, `letter-spacing: .14em`. Names the series or topic.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| H1 title        | Crimson Pro | **250**    | `clamp(2.6rem, 6vw, 4.2rem)`   | ink     | `line-height: 1.04; letter-spacing: -.015em`. Up to 10 words. States the point, not the topic.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Lede            | Crimson Pro | 300 italic | `clamp(1.3rem, 2vw, 1.625rem)` | **ink** | `line-height: 1.4`. One or two sentences. The first subheading under the H1 only — kickers, meta and section subheads stay Barlow. Sized clearly above the article body (1.125rem).                                                                                                                                                                                                                                                                                                                                                                                                            |
| Meta / byline   | Barlow      | 400        | 0.85rem                        | olive   | "By jdlennoxs · 6 min read".                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| H2 section      | Crimson Pro | 250        | `clamp(1.7rem, 3vw, 2.2rem)`   | ink     | `line-height: 1.1`. Olive rule above (see components).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| H3 subhead      | Barlow      | 600        | 1rem                           | olive   | Short labels, not sentences.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Body            | Crimson Pro | 300        | `1.15rem` (≈18–19px)           | ink     | `line-height: 1.55`. Crimson runs small, so don't go below 18px. Measure 60–70ch. 300 not 400 — 400 read heavier than the 250 headings. **Exception:** article prose (posts/projects) is Barlow 400, `1.125rem`, `line-height: 1.65`, paragraph gap `1.4em` — see `src/utils/articleProse.ts`. Article headers carry a metadata rail (category/author/date/reading time) and TOCs use a labelled “Contents” rail with an olive heading and ink medium title links, after Claude's article layout; sidebar link headings (e.g. project “Links”) use the same olive-heading/ink-entry treatment. |
| Pull quote      | Crimson Pro | 300 italic | 1.5rem                         | ink     | Olive bar on the left.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Caption / label | Barlow      | 600        | 0.8rem                         | olive   | Figures, charts, footnotes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Big stat        | Barlow      | 700        | 2.5–3.5rem                     | ink     | `line-height: 1`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Highlight word  | Crimson Pro | 500 italic | inherits                       | accent  | With the pixelate filter. See section 3.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Wordmark        | Barlow      | 500        | 0.875rem (`text-sm`, same as nav) | ink     | The text `jdlennoxs`. No filter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

**Hierarchy, top to bottom:** big light serif title → italic serif lede → olive Barlow subheads sitting under an olive rule → ink serif body. Contrast comes from switching family (serif ↔ sans) and size, not from greying text out.

Don't use Barlow for paragraphs or the serif for UI labels, nav or buttons.

---

## 3. The pixelated highlight

The brand's signature: one to three words in each title set in **Crimson Pro italic 500**, in the accent colour, with an SVG filter that redraws them as crisp, hard-edged pixels. It's adapted from the `pixelate-emotion` effect on cindyly.design.

### Markup

Put the filter once per page, at the top of `<body>` (or in your layout component):

```html
<svg
    width="0"
    height="0"
    style="position:absolute"
    aria-hidden="true"
    focusable="false"
>
    <filter id="pixelate" x="0" y="0" width="100%" height="100%">
        <!-- 1. a 1×1 dot, tiled on a 2.25px grid -->
        <feFlood x="1" y="1" width="1" height="1" />
        <feComposite width="2.25" height="2.25" />
        <feTile result="grid" />
        <!-- 2. keep only the dots that fall inside the letters -->
        <feComposite in="SourceGraphic" in2="grid" operator="in" />
        <!-- 3. grow each dot into a ~2.4px square so neighbours just touch -->
        <feMorphology operator="dilate" radius="0.7" />
        <!-- 4. snap alpha to fully on/off: hard pixel edges, no blur -->
        <feComponentTransfer>
            <feFuncA type="discrete" tableValues="0 1 1 1" />
        </feComponentTransfer>
    </filter>
</svg>
```

Then wrap the word:

```html
<h1>AI is much <span class="hl">more</span> than chat</h1>
```

```css
.hl {
    font-style: italic;
    font-weight: 500;
    color: var(--accent);
    filter: url(#pixelate);
    display: inline-block; /* required: the filter needs a box, or the word can disappear */
    padding: 0 0.06em; /* stops the italic overhang being clipped by the filter region */
}

/* Windows High Contrast and similar: drop the effect, keep the word */
@media (forced-colors: active) {
    .hl {
        filter: none;
    }
}
```

### Rules

-   **Only in h1 and h2 titles**, 24px and up. Below that the pixels eat the letterforms. Never in body text, buttons or nav.
-   **One to three words per title**: the words that carry the message ("Ship _smaller_ batches", "Your spend is _drifting_"). At most one highlighted phrase per heading.
-   **Keep the tuning:**
    -   The 2.25px grid and 0.7 dilate sit between "too coarse" (2.5/0.9) and "barely pixelated" (2/0.5).
    -   Don't drop the weight below 500. Don't add an `feMorphology operator="erode"` step: thin serif strokes fall apart.
    -   Don't remove the `feComponentTransfer` step. It's what stops the edges looking blurry.
-   **It's still real text.** Screen readers, search engines and copy-paste see "more" as normal text, so don't add `aria-label`s or duplicate the word.
-   **Line breaks:** `inline-block` means a highlighted phrase won't wrap mid-phrase. Keep phrases short, or wrap each word in its own `.hl`.
-   **Several filters on one page:** the `id` must be unique in the document. If a framework renders the SVG more than once, render it once in the root layout.
-   **Rendering differences:** the filter runs in CSS pixels. On 2× screens the squares are crisper; in print or PDF they look finer. Both are expected. Check in Chrome, Safari and Firefox, because Safari can soften filter output slightly at fractional zoom levels.
-   **Animation (optional):** if you animate it, as on cindyly.design, animate the grid size from coarse to the final 2.25px on first view. Respect `prefers-reduced-motion` and show the final state straight away.

---

## 4. Layout and spacing

-   **Page:** paper background. Content column max ~720px for articles, centred, with 24px side gutters on mobile. Landing or hero sections can go wider (~1100px).
-   **Measure:** body text 60–70 characters per line.
-   **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96px. Keep the vertical rhythm generous: ~48px before a section h2, ~16px after it, 12px between paragraphs.
-   **Grid for summaries:** three equal columns (stacking on mobile), each topped by a 2.5px olive rule with an olive Barlow heading and one serif line under it.
-   **Corners:** cards and images 12–16px radius. No shadows; use stone fills and rules instead.
-   **No decoration for its own sake:** no gradients, no extra icons, no emoji in headings.

---

## 5. Components

```css
/* Kicker above a title */
.kicker {
    font: 600 0.8rem/1 var(--sans);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--olive);
}

/* Lede under the title — first subheading only: serif italic */
.lede {
    font: italic 300 clamp(1.3rem, 2vw, 1.625rem) / 1.4 var(--serif);
    color: var(--ink);
}

/* Byline / meta */
.meta {
    font: 400 0.85rem/1.3 var(--sans);
    color: var(--olive);
}

/* Section heading with the olive structural rule */
h2 {
    font: 250 clamp(1.7rem, 3vw, 2.2rem) / 1.1 var(--serif);
    letter-spacing: -0.01em;
    color: var(--ink);
    border-top: 3px solid var(--olive);
    padding-top: 14px;
    margin: 48px 0 14px;
}

/* Subhead */
h3 {
    font: 600 1rem/1.3 var(--sans);
    color: var(--olive);
    margin: 20px 0 4px;
}

/* Body */
p,
li {
    font: 400 1.15rem/1.55 var(--serif);
    color: var(--ink);
}
li::marker {
    color: var(--olive);
}

/* Pull quote */
blockquote {
    font: italic 300 1.5rem/1.3 var(--serif);
    color: var(--ink);
    border-left: 3px solid var(--olive);
    padding-left: 18px;
    margin: 28px 0;
}

/* Links: ink text, olive underline; underline turns ink on hover. Not accent. */
a {
    color: var(--ink);
    text-decoration: underline;
    text-decoration-color: var(--olive);
    text-decoration-thickness: 1.5px;
    text-underline-offset: 0.18em;
}
a:hover {
    text-decoration-color: var(--ink);
}
a:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 2px;
    border-radius: 2px;
}

/* Card / panel */
.card {
    background: var(--stone);
    border-radius: 14px;
    padding: 24px;
}

/* Summary points (three-up) */
.points {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
}
.points > div {
    border-top: 2.5px solid var(--olive);
    padding-top: 10px;
}

/* Caption */
.caption,
figcaption {
    font: 600 0.8rem/1.35 var(--sans);
    color: var(--olive);
}

/* Code */
code,
pre {
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    background: var(--stone);
    border-radius: 6px;
}
code {
    padding: 0.1em 0.35em;
    font-size: 0.9em;
}
pre {
    padding: 16px 20px;
    overflow-x: auto;
    font-size: 0.9rem;
    line-height: 1.5;
}

/* Wordmark (header/footer) */
.wordmark {
    font: 500 0.875rem/1 var(--sans);
    color: var(--ink);
    text-decoration: none;
}
```

**Buttons**, if you need them: Barlow 600, ink background, paper text, 10px radius. The secondary style is an ink 1.5px outline. Don't use accent buttons.

**Navigation:** Barlow 500–600, ink. Mark the active item with an olive underline (or the page's one accent use, if you want it to stand out).

**Charts and diagrams:**

-   Inline SVG in brand colours: ink for the series that matters, stone for context, olive for labels and axes (Barlow).
-   Accent is allowed on that series' single value label, if anywhere.

---

## 6. Article page skeleton

```html
<article>
    <div class="kicker">AI playbook · Essay</div>
    <h1>AI is much <span class="hl">more</span> than chat</h1>
    <p class="lede">
        Seven ways to use it, from asking questions to handing over whole jobs.
    </p>
    <div class="meta">By jdlennoxs · 6 min read</div>

    <p>Body text in Crimson Pro…</p>

    <h2>Start by <span class="hl">asking</span> better</h2>
    <h3>Chat and one-shot prompts</h3>
    <p>…</p>
    <blockquote>
        The question isn't whether the model is clever enough. It's whether it
        can see what you can see.
    </blockquote>
</article>
```

---

## 7. Writing

-   UK spelling.
-   Short, concrete sentences.
-   Titles state the point ("Batch size is the bottleneck"), not the topic ("Thoughts on batch size").
-   Don't make up statistics. If figures are illustrative, say so in a caption.

## 8. Checklist before shipping a page

-   [ ] Only the five colours. Accent appears on the highlight word plus at most one other small element (on the landing page: the header planet glyph).
-   [ ] Project artwork/media is untouched — any non-palette media colours are documented as retained exceptions in §1, not recoloured.
-   [ ] No paragraph or lede text in olive.
-   [ ] Titles are Crimson Pro 250, not a fallback serif. Check the Network tab and that `font-display: swap` doesn't leave Georgia showing for long.
-   [ ] The highlight is visibly pixelated with hard edges, still readable, and not clipped (`inline-block` and padding are present).
-   [ ] The filter SVG is on the page exactly once.
-   [ ] Body text is ≥18px with a 60–70ch measure.
-   [ ] Focus states are visible. The `forced-colors` fallback is in place.
