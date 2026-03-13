"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import gsap from "gsap";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ParticleBackground(props: Record<string, any>) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ref = useRef<any>(null);

    // Create an array with deterministic random bounds to avoid NaN issues
    const [sphere] = useState(() => {
        const positions = new Float32Array(5000 * 3);
        for (let i = 0; i < 5000; i++) {
            // Simple random distribution in a sphere
            const u = Math.random();
            const v = Math.random();
            const theta = u * 2.0 * Math.PI;
            const phi = Math.acos(2.0 * v - 1.0);
            const r = Math.cbrt(Math.random()) * 1.5; // Radius 1.5

            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        return positions;
    });

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#3A2D28"
                    size={0.005}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
}

export default function Hero() {
    const textRef1 = useRef<HTMLHeadingElement>(null);
    const textRef2 = useRef<HTMLHeadingElement>(null);
    const textRef3 = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        // GSAP text reveal animations
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(
            textRef1.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: 0.2 }
        )
            .fromTo(
                textRef2.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1 },
                "-=0.7"
            )
            .fromTo(
                textRef3.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1 },
                "-=0.7"
            );
    }, []);

    return (
        <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Three.js Background Canvas */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 1] }}>
                    <ParticleBackground />
                </Canvas>
            </div>

            {/* Hero Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 mt-20">
                <h1
                    ref={textRef1}
                    className="text-6xl md:text-8xl lg:text-[10rem] font-serif mb-2 tracking-tight bg-gradient-to-br from-[#3A2D28] via-[#8A6D5C] to-[#CBAD8D] text-transparent bg-clip-text drop-shadow-sm"
                >
                    Praveen Singh
                </h1>
                <h2
                    ref={textRef2}
                    className="text-2xl md:text-4xl lg:text-5xl font-serif italic text-[#A48374] tracking-[0.1em] mb-8 font-light"
                >
                    Cybersecurity Engineer
                </h2>
                <h3
                    ref={textRef3}
                    className="text-sm md:text-lg text-[var(--neon-blue)] tracking-[0.5em] uppercase font-sans font-medium"
                >
                    &nbsp;& AI Builder
                </h3>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce opacity-80">
                <span className="text-xs uppercase tracking-widest text-[#A48374]">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-[#3A2D28] to-transparent"></div>
            </div>
        </section>
    );
}
