/**
 * Controlled-random placement for snippet slots.
 *
 * Every project gets one Snippet plus its media (images / components).
 * All of them share the same rounding, but each project is "assorted"
 * differently — so placement is re-rolled on every load (see the client
 * script in SnippetSlot.astro). The ranges below are the guardrails.
 *
 * Layout: media and snippet take opposite sides of the slot, the
 * caption resting fully beside the media (rolled overlap capped
 * at 3% against a 3% gap, so it never covers the media). The
 * media's side and the snippet's height along its side both
 * roll, so the snippet lands anywhere on its side.
 *
 * Units are percentages of the slot, so the layout scales with it.
 * No tilt: rotations were tried and rejected (review).
 */

export interface MediaPlacement {
    /** % from slot left / top, % of slot width / height. */
    left: number;
    top: number;
    width: number;
    height: number;
}

export interface SnippetPlacement {
    /** % from slot left / top, % of slot width. Height is content-driven. */
    left: number;
    top: number;
    width: number;
}

export interface TopicPlacement {
    /** % from slot left / top, % of slot width. Height is content-driven. */
    left: number;
    top: number;
    width: number;
}

/** A caller-sized extra card (image/GIF) to place in the slot. */
export interface ExtraCardSpec {
    /** Card width as % of slot width — the size control. */
    width: number;
    /** Card content w/h (e.g. 4/3, or 1/3 for a tall stacked GIF). */
    aspect: number;
}

export interface ExtraPlacement {
    /** % from slot left / top, % of slot width / height. */
    left: number;
    top: number;
    width: number;
    height: number;
}

export interface SlotLayout {
    media: MediaPlacement;
    snippet: SnippetPlacement;
    topic: TopicPlacement;
    extras: ExtraPlacement[];
}

const between = (rand: () => number, min: number, max: number) =>
    min + rand() * (max - min);

/** Slot content box at md+: max-w-6xl (1152px) minus 2×40px padding,
 *  over the fixed 520px slot height. Used to turn an aspect ratio
 *  into the media's effective width %. */
const SLOT_WIDTH_RATIO = 1072 / 520;

/**
 * One roll of the layout. Pass a different `rand` source in tests;
 * defaults to Math.random, so every call (every page load) differs.
 * `aspectRatio` (w/h, e.g. 4/3) is the media's locked ratio when the
 * slot has one: the media's width is then derived from its rolled
 * height instead of rolled, so the snippet column still clears it.
 * `height` (%) overrides the rolled media height for projects that
 * want to take up more of the slot (e.g. portrait or tall media).
 * `snippetChars` / `topicChars` are the rendered text lengths, used
 * to estimate box sizes so the topic card can avoid the snippet.
 * `extraCards` are caller-sized image cards (see ExtraCardSpec): they
 * get the same treatment as the topic card — rolled anywhere over
 * the media side of the slot, re-rolled until they clear both the
 * snippet's box and each other. Larger cards are placed first.
 */
export function snippetLayout(
    rand: () => number = Math.random,
    aspectRatio?: number,
    height?: number,
    snippetChars?: number,
    topicChars?: number,
    extraCards?: ExtraCardSpec[]
): SlotLayout {
    // Media hugs one side (left or right by roll), never full-bleed.
    const mediaHeight = height ?? between(rand, 70, 78);
    const width = aspectRatio
        ? (mediaHeight * aspectRatio) / SLOT_WIDTH_RATIO
        : between(rand, 50, 58);
    const mediaOnLeft = rand() > 0.5;
    const media: MediaPlacement = {
        left: mediaOnLeft
            ? between(rand, 0, 4)
            : 100 - width - between(rand, 0, 4),
        top: between(rand, 0, 6),
        width,
        height: mediaHeight
    };

    // Snippet takes the opposite side, beside the media. The rolled
    // overlap is capped at 3% of slot width on top of a 3% gap, so
    // actual penetration is 0% — the caption never needs to sit over
    // the media, it rests fully beside it with a 0–3% gap.
    // Its width rolls, then nudges with content: less text -> a box
    // ~30–40px narrower, more text -> wider, so the box feels sized
    // to what it holds. Only the far edge is clamped to the slot.
    // Vertical position rolls along the side as before.
    const overlap = between(rand, 0, 3);
    const contentNudge = snippetChars
        ? Math.max(-3.5, Math.min(3.5, (snippetChars - 110) * 0.07))
        : 0;
    console.log(contentNudge);
    let snippetWidth = Math.max(
        27,
        Math.min(35, between(rand, 22, 42) + contentNudge)
    );
    let snippetLeft: number;
    if (mediaOnLeft) {
        snippetLeft = media.left + media.width + 3 - overlap;
    } else {
        snippetLeft = media.left - 3 + overlap - snippetWidth;
    }
    snippetLeft = Math.max(2, Math.min(snippetLeft, 98 - snippetWidth));

    // Guarantee zero overlap with the media: for wide media (e.g.
    // Boids at ~70% wide) the far-edge clamp above can push the
    // caption back over the media's edge, so re-seat it against that
    // edge and narrow it to fit beside the media instead.
    if (mediaOnLeft) {
        const mediaRight = media.left + media.width;
        snippetLeft = Math.max(snippetLeft, mediaRight);
        snippetWidth = Math.max(16, Math.min(snippetWidth, 98 - snippetLeft));
    } else if (snippetLeft + snippetWidth > media.left) {
        snippetWidth = Math.max(16, media.left - snippetLeft);
    }

    // Estimated rendered snippet height. The card is content-driven
    // (padding, kicker, title, CTA, wrapped sub), so budget
    // ~240px of fixed chrome plus 26px per wrapped sub line, counted
    // on the padded content width. Deliberately conservative: the
    // client script re-measures the real box and reserves the true
    // height (see SnippetSlot.astro).
    const containerPx = media.height * 5.2; // media height, in px
    const snipWidthPx = snippetWidth * 10.72;
    const snipLines = snippetChars
        ? Math.ceil(
              snippetChars / Math.max(16, (snipWidthPx - 56) / 8)
          ) + 1
        : 3;
    const snipHeightPx = 240 + snipLines * 26;
    const snipHeight = (snipHeightPx / containerPx) * 100;
    // Bound the caption's top so its (estimated) bottom stays within
    // the furthest of the media's bottom or the nominal 520px slot:
    // it may straddle the media's bottom edge, but never run past
    // that bound into the next project group.
    const boundBottomPct = Math.max(100, (520 / containerPx) * 100);
    const snippetTopMax = Math.max(0, Math.min(50, boundBottomPct - snipHeight));

    const snippet: SnippetPlacement = {
        left: snippetLeft,
        top: between(rand, 0, snippetTopMax),
        width: snippetWidth
    };

    // Topic card: the small olive card, hugging its text. It re-rolls
    // until it clears the snippet's box (estimated from the text
    // lengths — the snippet's height is content-driven). It may sit
    // over the media; only the snippet is avoided.
    const topicWidth = topicChars
        ? Math.min(24, ((40 + topicChars * 8.5) / 1072) * 100)
        : 14;
    const topicHeight = (48 / containerPx) * 100; // % of container height
    const overlapsSnippet = (left: number, top: number) =>
        left < snippetLeft + snippetWidth + 2 &&
        left + topicWidth > snippetLeft - 2 &&
        top < snippet.top + snipHeight + 2 &&
        top + topicHeight > snippet.top - 2;
    let topic: TopicPlacement = {
        left: 2,
        top: 0,
        width: topicWidth
    };
    for (let attempt = 0; attempt < 16; attempt++) {
        const left = between(rand, 2, Math.max(2, 96 - topicWidth));
        const top = between(rand, 0, Math.max(0, 88 - topicHeight));
        topic = { left, top, width: topicWidth };
        if (!overlapsSnippet(left, top)) break;
    }

    // Extra cards: same rules as the text snippet — they straddle the
    // media edge facing the snippet's side (partly over the media,
    // partly beside it), never sitting completely inside the media.
    // Height is estimated from the card's width control and content
    // aspect (plus p-4 card padding), as % of the slot height. They
    // re-roll until they clear the snippet and each other; if a tall
    // card cannot fit clear, the least-overlapping roll wins.
    const extras: ExtraPlacement[] = new Array(extraCards?.length ?? 0);
    const specs = (extraCards ?? []).map((spec, i) => {
        const w = Math.max(8, Math.min(60, spec.width));
        // Abs-positioned % widths resolve against the padding box
        // (max-w-6xl = 1152px), unlike the in-flow media maths above.
        const hPx = Math.max(20, (w / 100) * 1152 - 32) / spec.aspect + 32;
        const h = Math.min(94, (hPx / containerPx) * 100);
        return { i, w, h };
    });
    const snippetBox = {
        left: snippetLeft,
        top: snippet.top,
        width: snippetWidth,
        height: snipHeight
    };
    // X-range straddling the media edge on the snippet's side: the
    // card always crosses that edge (min. ~6% of slot width over it),
    // and may also land fully beside the media — like the snippet.
    const edgeX = mediaOnLeft ? media.left + media.width : media.left;
    // The badge pill pinned to the media's top-right (approx. box, %
    // of slot): extra cards re-roll clear of it too, like the snippet.
    const badgeBox = {
        left: Math.max(0, (mediaOnLeft ? edgeX : edgeX + media.width) - 13),
        top: 2,
        width: 12,
        height: 6
    };
    const zoneFor = (specW: number) => {
        const lo = mediaOnLeft
            ? Math.max(2, edgeX - specW + 6)
            : Math.max(2, edgeX - 18);
        const hi = mediaOnLeft
            ? Math.min(98 - specW, edgeX + 18)
            : Math.min(98 - specW, edgeX - 6);
        return { lo: Math.min(lo, hi), hi: Math.max(lo, hi) };
    };
    const overlapArea = (
        l: number,
        t: number,
        w: number,
        h: number,
        b: { left: number; top: number; width: number; height: number }
    ) =>
        Math.max(0, Math.min(l + w, b.left + b.width) - Math.max(l, b.left)) *
        Math.max(0, Math.min(t + h, b.top + b.height) - Math.max(t, b.top));
    const byHeightDesc = [...specs].sort((a, b) => b.h - a.h);
    const placedSoFar: ExtraPlacement[] = [];
    for (const { i, w, h } of byHeightDesc) {
        const { lo, hi } = zoneFor(w);
        const topMax = Math.max(0, 96 - h);
        let placement: ExtraPlacement = {
            left: mediaOnLeft ? lo : hi,
            top: topMax,
            width: w,
            height: h
        };
        let bestScore = Infinity;
        for (let attempt = 0; attempt < 40; attempt++) {
            const left = between(rand, lo, hi);
            const top = between(rand, 0, topMax);
            // Snippet/badge overlaps weigh heaviest: a tall card that
            // cannot fit fully clear still keeps off the text.
            const score =
                overlapArea(left, top, w, h, snippetBox) * 3 +
                overlapArea(left, top, w, h, badgeBox) * 3 +
                placedSoFar.reduce(
                    (sum, b) => sum + overlapArea(left, top, w, h, b),
                    0
                );
            if (score < bestScore) {
                bestScore = score;
                placement = { left, top, width: w, height: h };
            }
            if (score === 0) break;
        }
        placedSoFar.push(placement);
        extras[i] = placement;
    }

    return { media, snippet, topic, extras };
}
