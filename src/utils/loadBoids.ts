import { supportsWebGL } from "@/utils/webgl";

// Load the <boids-canvas> web component (jdls-boids-canvas), which
// creates its own WebGL context inside its shadow DOM on upgrade.
//
// Gated and lazy, replacing the previous import-on-page-load:
// - No WebGL (probe fails): never import — the package's bundled
//   three.js would throw "Error creating WebGL context." PostHog
//   noise. The element keeps its background-color as a flat
//   fallback panel instead.
// - WebGL available: import only once a <boids-canvas> approaches
//   the viewport, so the home page doesn't hold the hero Scene's
//   context and the boids context at once before the user scrolls
//   (and pays the ~800KB bundle only when it will be seen).
//
// Note the component can't share the hero Scene's renderer: it
// bundles its own three.js (0.146) behind a shadow root. Two
// contexts is well under browser limits; the failures were
// zero-support / already-at-limit devices, not this page alone.
export function loadBoidsCanvasNearViewport(): void {
    const els = document.querySelectorAll<HTMLElement>("boids-canvas");
    if (!els.length) return;

    // Flat fallback colour while loading — and permanently if
    // WebGL is unavailable. The component's canvas covers it once
    // mounted.
    els.forEach((el) => {
        const bg = el.getAttribute("background-color");
        if (bg) el.style.background = bg;
    });

    if (!supportsWebGL()) return;

    let started = false;
    const load = () => {
        if (started) return;
        started = true;
        import("jdls-boids-canvas").catch((err) => {
            console.warn("Failed to load boids webcomponent:", err);
        });
    };

    if (!("IntersectionObserver" in window)) {
        load();
        return;
    }
    const io = new IntersectionObserver(
        (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                load();
                io.disconnect();
            }
        },
        { rootMargin: "600px" }
    );
    els.forEach((el) => io.observe(el));
}
