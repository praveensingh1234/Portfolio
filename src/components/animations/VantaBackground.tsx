"use client";

import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";

export default function VantaBackground() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [vantaEffect, setVantaEffect] = useState<any>(null);
    const vantaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let effect: any = null;

        const loadScript = (src: string) => {
            return new Promise<void>((resolve, reject) => {
                // Return immediately if script is already present
                if (document.querySelector(`script[src="${src}"]`)) {
                    resolve();
                    return;
                }
                const script = document.createElement("script");
                script.src = src;
                script.async = true;
                script.onload = () => resolve();
                script.onerror = () => reject(new Error(`Failed to load script ${src}`));
                document.body.appendChild(script);
            });
        };

        const initBackground = async () => {
            try {
                // Check if window.THREE is loaded, but ensure it's specifically an older version or simply load it
                if (!(window as any).THREE) {
                    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js");
                }
                if (!(window as any).VANTA || !(window as any).VANTA.BIRDS) {
                    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/vanta/0.5.24/vanta.birds.min.js");
                }

                if ((window as any).VANTA && (window as any).VANTA.BIRDS && vantaRef.current && !effect) {
                    effect = (window as any).VANTA.BIRDS({
                        el: vantaRef.current,
                        THREE: (window as any).THREE,
                        mouseControls: true,
                        touchControls: true,
                        gyroControls: false,
                        minHeight: 200.00,
                        minWidth: 200.00,
                        scale: 1.00,
                        scaleMobile: 1.00,
                        backgroundColor: 0xF1EDE6,
                        backgroundAlpha: 0.00,
                        color1: 0x3A2D28,
                        color2: 0xA48374,
                        colorMode: "variance",
                        birdSize: 1.80,
                        wingSpan: 35.00,
                        speedLimit: 4.00,
                        separation: 25.00,
                        alignment: 20.00,
                        cohesion: 20.00,
                        quantity: 4.50
                    });
                    setVantaEffect(effect);
                }
            } catch (error) {
                console.error("Vanta initialization failed:", error);
            }
        };

        if (!vantaEffect && vantaRef.current) {
            initBackground();
        }

        return () => {
            if (effect) {
                effect.destroy();
            } else if (vantaEffect) {
                vantaEffect.destroy();
            }
        };
    }, [vantaEffect]);

    return (
        <div
            ref={vantaRef}
            className="fixed inset-0 z-[-1] pointer-events-none opacity-80"
        />
    );
}
