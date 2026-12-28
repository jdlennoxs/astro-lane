// Capability probe for WebGL, cached after the first call.
//
// Three.js throws "Error creating WebGL context." during renderer
// construction when getContext() returns null — no WebGL support,
// GPU/driver refusal, or the browser's simultaneous-context limit
// (typically 8–16, shared across tabs) already reached. Mounting a
// <Canvas> or the boids component on such a device only produces
// that PostHog exception and a broken island, so callers gate on
// this first and render their static fallback instead.
//
// The probe context is surrendered immediately via
// WEBGL_lose_context: a leaked probe canvas would itself burn one
// of the slots we are trying to protect.
let cached: boolean | undefined;

export function supportsWebGL(): boolean {
    if (cached !== undefined) return cached;
    if (typeof document === "undefined") return false;
    try {
        const canvas = document.createElement("canvas");
        const ctx =
            canvas.getContext("webgl2") ?? canvas.getContext("webgl");
        if (!ctx) {
            cached = false;
        } else {
            ctx.getExtension("WEBGL_lose_context")?.loseContext();
            cached = true;
        }
    } catch {
        cached = false;
    }
    return cached;
}
