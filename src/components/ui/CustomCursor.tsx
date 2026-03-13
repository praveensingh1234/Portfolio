"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorDotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Hide default cursor on devices that support hover
        if (window.matchMedia("(any-hover: hover)").matches) {
            document.body.style.cursor = "none";
        }

        const cursor = cursorRef.current;
        const cursorDot = cursorDotRef.current;

        // Animate cursor movement
        const onMouseMove = (e: MouseEvent) => {
            // Smoothly track the mouse with elastic ease
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.6,
                ease: "power3.out",
            });
            gsap.to(cursorDotRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out",
            });
        };

        // Hover effects on interactive elements
        const onMouseEnter = () => {
            gsap.to(cursorRef.current, { scale: 3.5, duration: 0.4, ease: "power3.out" });
            gsap.to(cursorDotRef.current, { scale: 0, duration: 0.3 });
        };

        const onMouseLeave = () => {
            gsap.to(cursorRef.current, { scale: 1, duration: 0.4, ease: "power3.out" });
            gsap.to(cursorDotRef.current, { scale: 1, duration: 0.3 });
        };

        window.addEventListener("mousemove", onMouseMove);

        // Attach hover listeners to specific elements dynamically
        const attachHoverListeners = () => {
            const interactiveElements = document.querySelectorAll("a, button, input, textarea, select, .magnetic-element, .group");
            interactiveElements.forEach((el) => {
                el.addEventListener("mouseenter", onMouseEnter);
                el.addEventListener("mouseleave", onMouseLeave);
            });
        };

        // Re-attach listeners periodically for dynamically added content (like Next.js navigations)
        attachHoverListeners();
        const interval = setInterval(attachHoverListeners, 1000);

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            clearInterval(interval);
            document.body.style.cursor = "auto";
        };
    }, []);

    return (
        <>
            {/* The outer liquid blob (mix blend difference) */}
            <div
                ref={cursorRef}
                className="pointer-events-none fixed top-0 left-0 z-[9999] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference max-md:hidden shadow-lg transition-transform"
                style={{ willChange: "transform" }}
            />
            {/* The inner precise dot */}
            <div
                ref={cursorDotRef}
                className="pointer-events-none fixed top-0 left-0 z-[10000] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference max-md:hidden"
                style={{ willChange: "transform" }}
            />
        </>
    );
}
