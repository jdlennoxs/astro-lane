/**
 * Shared article typography for posts and projects (web-style-guide.md §2).
 *
 * One class string for both layouts — BlogPostRedesigned and ProjectLayout
 * previously each carried their own prose-* list and they had drifted apart
 * (different h2/body sizes, centered headings in projects only, h4–h6
 * falling through to the serif headings rule). Edit the scale here only.
 *
 * Values mirror the element defaults in base.css §2, which the typography
 * plugin's .prose rules would otherwise override inside articles:
 *   h1 Crimson 250 clamp(2.6rem,6vw,4.2rem) lh 1.04 ls -.015em
 *   h2 Crimson 250 clamp(1.7rem,3vw,2.2rem) lh 1.1, 3px olive rule above
 *   h3 Barlow 600 1rem lh 1.3 · h4 Barlow 600 1.125rem · h5/h6 Barlow 600 1rem
 *   body Barlow 400 1.125rem lh 1.65, paragraph gap 1.4em (article prose
 *        only — sans chosen over the guide's Crimson body; Barlow's
 *        x-height runs larger, so it takes a smaller size than Crimson's
 *        1.15rem. Serif still carries titles, pull quotes and non-article
 *        text via base.css.)
 *   Generous heading spacing for reading rhythm: h2 mt-16/mb-6 under its
 *        3px olive rule (20px rule-to-text gap), h3 mt-8/mb-3, h4–h6 mt-6/mb-2.
 * Headings are left-aligned; prose-headings sets the serif/250 base that
 * the per-level h3–h6 rules below override back to sans.
 */
export const articleProseClass = [
    "prose max-w-[65ch] font-title",
    "prose-headings:font-title prose-headings:font-[250] prose-headings:tracking-[-0.01em] prose-headings:text-text prose-headings:scroll-mt-24",
    "prose-h1:text-[clamp(2.6rem,6vw,4.2rem)] prose-h1:leading-[1.04] prose-h1:tracking-[-0.015em]",
    "prose-h2:text-[clamp(1.7rem,3vw,2.2rem)] prose-h2:leading-[1.1] prose-h2:border-t-[3px] prose-h2:border-[var(--olive)] prose-h2:pt-[20px] prose-h2:mt-16 prose-h2:mb-6",
    "prose-h3:font-sans prose-h3:font-semibold prose-h3:text-[1rem] prose-h3:leading-[1.3] prose-h3:text-text prose-h3:mt-8 prose-h3:mb-3",
    "prose-h4:font-sans prose-h4:font-semibold prose-h4:text-[1.125rem] prose-h4:leading-[1.4] prose-h4:text-text prose-h4:mt-6 prose-h4:mb-2",
    "prose-h5:font-sans prose-h5:font-semibold prose-h5:text-[1rem] prose-h5:leading-[1.4] prose-h5:text-text prose-h5:mt-6 prose-h5:mb-2",
    "prose-h6:font-sans prose-h6:font-semibold prose-h6:text-[1rem] prose-h6:leading-[1.4] prose-h6:text-text prose-h6:mt-6 prose-h6:mb-2",
    "prose-p:font-sans prose-p:font-normal prose-p:text-[1.125rem] prose-p:leading-[1.65] prose-p:mb-[1.4em] prose-p:text-text",
    "prose-li:font-sans prose-li:font-normal prose-li:text-[1.125rem] prose-li:leading-[1.65] prose-li:text-text prose-li:marker:text-[var(--olive)]",
    "prose-blockquote:font-title prose-blockquote:font-light prose-blockquote:italic prose-blockquote:text-[1.5rem] prose-blockquote:text-text prose-blockquote:border-l-[3px] prose-blockquote:border-[var(--olive)]",
    "prose-a:font-sans prose-a:font-semibold prose-a:text-text prose-a:decoration-[var(--olive)] prose-a:decoration-[1.5px] prose-a:underline-offset-[0.18em] hover:prose-a:decoration-text",
    "prose-img:rounded-[14px]"
].join(" ");

/** Article H1 per guide §2 — identical in posts and projects. */
export const articleTitleClass =
    "text-[clamp(2.6rem,6vw,4.2rem)] leading-[1.04] tracking-[-0.015em] text-text font-title font-[250]";

/* Article lede (subheading under the H1) is the .lede component class in base.css. */
