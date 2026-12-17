import * as THREE from "three";
import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import { a, useSpring } from "@react-spring/three";

// React-spring animates native elements, in this case <mesh/> etc,
// but it can also handle 3rd–party objs, just wrap them in "a".
const AnimatedMaterial = a(MeshDistortMaterial);

import type { PointLight as PointLightType } from "three";

// Below sm the hero reserves a separate in-flow band for this object
// (see index.astro), underneath all copy. Movement is clamped to that
// band's frustum so idle, pointer and touch motion can never carry the
// sphere out of its region and into the headline / intro / pill above it.
// Desktop keeps the original follow behaviour and scale untouched.
const MOBILE_QUERY = "(max-width: 639px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
// Geometry radius is 1 (scaled by `scale`); MeshDistortMaterial can bulge
// past that, so clamp with headroom rather than the bare radius.
const DISTORT_HEADROOM = 1.35;

type SphereProps = {
    light: React.RefObject<PointLightType | null>;
    position?: [number, number, number];
    colour?: string;
    rotation?: [number, number, number];
    /** Uniform scale factor; also drives the spring mass. */
    scale?: number;
    setHovered?: Function;
    hovered: boolean;
};

export default function Sphere({
    light,
    position = [0, 0, 0],
    colour = "#1f1f1f",
    rotation = [0, 0, 0],
    scale = 1,
    hovered,
    setHovered = () => {}
}: SphereProps) {
    const sphere = useRef<THREE.Mesh>(null);

    const [isMobile, setIsMobile] = useState(
        () =>
            typeof window !== "undefined" &&
            window.matchMedia(MOBILE_QUERY).matches
    );
    useEffect(() => {
        const query = window.matchMedia(MOBILE_QUERY);
        const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        query.addEventListener("change", onChange);
        return () => query.removeEventListener("change", onChange);
    }, []);

    // Reduced motion: hero is static — no idle bob, pointer follow or
    // hover spring (see useFrame / useSpring below).
    const [reducedMotion, setReducedMotion] = useState(
        () =>
            typeof window !== "undefined" &&
            window.matchMedia(REDUCED_MOTION_QUERY).matches
    );
    useEffect(() => {
        const query = window.matchMedia(REDUCED_MOTION_QUERY);
        const onChange = (e: MediaQueryListEvent) =>
            setReducedMotion(e.matches);
        query.addEventListener("change", onChange);
        return () => query.removeEventListener("change", onChange);
    }, []);

    // Change cursor on hovered state (never hides the native cursor
    // under reduced motion).
    useEffect(() => {
        if (reducedMotion) {
            document.body.style.cursor = "auto";
            return;
        }
        document.body.style.cursor = hovered
            ? "none"
            : `url('data:image/svg+xml;base64,${btoa(
                  '<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="10" fill="#E0FFE9"/></svg>'
              )}'), auto`;
    }, [hovered, reducedMotion]);

    // Make the bubble float and follow the mouse
    // This is frame-based animation, useFrame subscribes the component to the render-loop
    useFrame((state) => {
        if (reducedMotion) {
            if (sphere.current) sphere.current.position.set(...position);
            if (light.current) {
                light.current.position.x = 0;
                light.current.position.y = 0;
            }
            return;
        }
        if (light.current) {
            light.current.position.x = state.pointer.x * 20;
            light.current.position.y = state.pointer.y * 20;
        }
        if (sphere.current) {
            // Touch/hover must not amplify travel on mobile: always use the
            // gentler idle follow factors there.
            const follow = !isMobile && hovered;
            let targetX = follow ? state.pointer.x : state.pointer.x / 2;
            let targetY =
                Math.sin(state.clock.elapsedTime / 1.5) / 6 +
                (follow ? state.pointer.y / 3 : state.pointer.y / 5);
            if (isMobile) {
                // Visible half-extents of the frustum at the sphere's depth.
                const cam = state.camera as THREE.PerspectiveCamera;
                const dist = Math.abs(
                    cam.position.z - sphere.current.position.z
                );
                const halfH =
                    Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * dist;
                const halfW =
                    halfH * (state.size.width / state.size.height);
                const r = scale * DISTORT_HEADROOM + 0.05;
                const maxX = Math.max(0, halfW - r);
                const maxY = Math.max(0, halfH - r);
                targetX = THREE.MathUtils.clamp(targetX, -maxX, maxX);
                targetY = THREE.MathUtils.clamp(targetY, -maxY, maxY);
            }
            sphere.current.position.x = THREE.MathUtils.lerp(
                sphere.current.position.x,
                targetX,
                0.5
            );
            sphere.current.position.y = THREE.MathUtils.lerp(
                sphere.current.position.y,
                targetY,
                0.5
            );
            if (isMobile) {
                // Hard clamp the result too, so a resize/orientation change
                // (or a stale position from desktop) can never leave the
                // sphere outside the reserved band for a frame.
                const cam = state.camera as THREE.PerspectiveCamera;
                const dist = Math.abs(
                    cam.position.z - sphere.current.position.z
                );
                const halfH =
                    Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * dist;
                const halfW =
                    halfH * (state.size.width / state.size.height);
                const r = scale * DISTORT_HEADROOM + 0.05;
                sphere.current.position.x = THREE.MathUtils.clamp(
                    sphere.current.position.x,
                    -Math.max(0, halfW - r),
                    Math.max(0, halfW - r)
                );
                sphere.current.position.y = THREE.MathUtils.clamp(
                    sphere.current.position.y,
                    -Math.max(0, halfH - r),
                    Math.max(0, halfH - r)
                );
            }
        }
    });

    const [{ coat, color, env }] = useSpring(
        {
            coat: !reducedMotion && hovered ? 0.2 : 0.1,
            env: !reducedMotion && hovered ? 1 : 0.4,
            color: !reducedMotion && hovered ? "#5162ff" : colour
        },
        [hovered, reducedMotion, colour]
    );

    return (
        <a.mesh
            ref={sphere}
            position={position}
            rotation={rotation}
            scale={scale}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
        >
            <sphereGeometry args={[1, 64, 64]} />
            <AnimatedMaterial
                speed={reducedMotion ? 0 : 1}
                distort={0.5}
                color={color}
                envMapIntensity={env}
                clearcoat={0.8}
                clearcoatRoughness={coat}
                metalness={0.1}
            />
        </a.mesh>
    );
}
