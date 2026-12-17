import { existsSync } from "node:fs";

/**
 * Single source of truth for an article's OG image, shared by both layouts
 * and the [ogImage].png endpoint so they cannot disagree.
 *
 * A post's heroImage only counts if the file actually exists in public/ —
 * previously the endpoint generated cards only for posts *without* a
 * heroImage field, so a dangling heroImage path (sheepdog, boids) produced
 * an og:image URL that 404'd in the static build.
 *
 * Server-only (node:fs): call from layout frontmatter / endpoints.
 */
export const hasHeroImage = (heroImage?: string): boolean =>
    !!heroImage && existsSync(`public${heroImage}`);

export const ogImagePath = (
    heroImage: string | undefined,
    postId: string
): string =>
    hasHeroImage(heroImage)
        ? (heroImage as string)
        : `${encodeURIComponent(postId.replace(/\.mdx?$/, ""))}.png`;
