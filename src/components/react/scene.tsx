import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, Environment } from "@react-three/drei";
import Sphere from "./sphere";
import { supportsWebGL } from "@/utils/webgl";
import {
    Component,
    Suspense,
    useEffect,
    useRef,
    useState,
    type ReactNode
} from "react";
import type { PointLight as PointLightType } from "three";

// Last line of defence if the context still cannot be created
// (limit reached by other tabs between the probe and mount, GPU
// reset, …): three.js throws "Error creating WebGL context." out
// of the Canvas constructor. Swallow it here and leave the empty
// wrapper behind instead of taking the island down with it.
class WebGLBoundary extends Component<
    { children: ReactNode },
    { failed: boolean }
> {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    render() {
        return this.state.failed ? null : this.props.children;
    }
}

const Scene = () => {
    const light = useRef<PointLightType>(null);

    const [hovered, setHovered] = useState(false);

    // NOTE: this returns Three.js objects ONLY. It renders inside R3F's scene
    // graph, so DOM elements (<div>, <span>, …) throw
    // "X is not part of the THREE namespace". Anything HTML belongs on the
    // Canvas wrapper in the default export below.
    return (
        <>
            <Suspense fallback={null}>
                {/* drei's preset="*" fetches its HDR from rawcdn.githack.com, which
                    now returns 403 for every file — suspend-react rejects inside
                    <Suspense> and the whole scene stays unmounted (blank canvas,
                    no error). Use an explicit, working URL instead. To go fully
                    offline, download an .hdr into public/ and use
                    files="/hdri/your.hdr". */}
                <Environment files="https://cdn.jsdelivr.net/gh/pmndrs/drei-assets@master/hdri/dikhololo_night_1k.hdr" />
                <Sphere
                    scale={1.3}
                    light={light}
                    hovered={hovered}
                    setHovered={setHovered}
                />

                <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={80} />
                <ambientLight intensity={1} color="#E0FFE9" />
                <pointLight
                    ref={light}
                    position-z={5}
                    intensity={4}
                    decay={0}
                    color="#5162ff"
                />
            </Suspense>
        </>
    );
};

export default () => {
    // Gate the Canvas on a real WebGL probe (set in an effect so
    // SSR and first client render agree on the empty wrapper).
    // Without it, no-WebGL / context-limit devices throw from the
    // renderer constructor — the PostHog "Error creating WebGL
    // context." reports. Unsupported visitors just see the empty
    // hero band; the copy above it is unaffected.
    // (R3F already disposes + force-loses the context on unmount,
    // so no explicit dispose is needed here.)
    const [webgl, setWebgl] = useState(false);
    useEffect(() => {
        if (supportsWebGL()) setWebgl(true);
    }, []);

    return (
        // The Canvas fills its parent, so the parent must have a resolved height —
        // a percentage height against an auto-height ancestor resolves to 0 and
        // the scene renders invisibly.
        //
        // The dark gradient band behind the hero is NOT here: it has to be a direct
        // child of <body> to escape <main>'s max-w-7xl + px-*. See Layout.astro.
        // touch-action: pan-y — vertical touch drags must always scroll the
        // page (never be swallowed by the canvas), while horizontal drags
        // still reach the sphere's pointer tracking. Matters most on mobile,
        // where the canvas now sits in-flow in the hero's reserved band.
        <div
            className="relative h-full w-full"
            style={{ touchAction: "pan-y" }}
        >
            {webgl && (
                <WebGLBoundary>
                    <Canvas>
                        <Scene />
                    </Canvas>
                </WebGLBoundary>
            )}
        </div>
    );
};
