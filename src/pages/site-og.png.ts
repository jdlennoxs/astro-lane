import generateOgImage from "@/utils/generateOgImage";
import { SITE } from "@config";
import type { APIRoute } from "astro";

/**
 * Default OG card for non-article pages (home, about, listings), which
 * have no hero image. Replaces the template's leftover Avenue Labs
 * screenshot that SITE.ogImage previously pointed at.
 */
export const GET: APIRoute = async () => {
    const image = await generateOgImage(SITE.title);
    return new Response(new Uint8Array(image), {
        headers: {
            "Content-Type": "image/png",
            "Cache-Control": "public, max-age=31536000"
        }
    });
};
