"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (!containerRef.current || !headingRef.current) return;

        const ctx = gsap.context(() => {
            // Heading reveal
            gsap.fromTo(
                headingRef.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: headingRef.current,
                        start: "top 80%",
                    },
                }
            );

            // We'll simulate split text by splitting words over multiple paragraphs
            const paragraphs = containerRef.current?.querySelectorAll('.animated-paragraph') ?? [];
            paragraphs.forEach((p) => {
                const element = p as HTMLElement;
                const text = element.innerText || "";
                if (!text.trim()) return;

                const words = text.split(" ").filter(w => w.length > 0);
                element.innerHTML = "";

                words.forEach((word) => {
                    const wordSpan = document.createElement("span");
                    wordSpan.innerText = word;
                    wordSpan.style.opacity = "0";
                    wordSpan.style.transform = "translateY(20px)";
                    wordSpan.style.display = "inline-block";
                    element.appendChild(wordSpan);

                    const spaceSpan = document.createElement("span");
                    spaceSpan.innerHTML = "&nbsp;";
                    spaceSpan.style.display = "inline-block";
                    element.appendChild(spaceSpan);
                });
            });

            // Word stagger reveal
            gsap.to(containerRef.current?.querySelectorAll('.animated-paragraph span') ?? [], {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.01,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="about"
            ref={containerRef}
            className="relative min-h-screen w-full flex items-center justify-center py-24 px-6 md:px-12 object-contain"
        >
            <div className="max-w-4xl mx-auto flex flex-col items-center sm:items-start">
                <h2
                    ref={headingRef}
                    className="text-4xl md:text-6xl font-serif text-[#3A2D28] mb-12 flex items-center gap-4"
                >
                    <span className="text-[var(--neon-blue)] font-sans text-3xl">01.</span> About Me
                </h2>

                <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden group">
                    {/* subtle moving gradient background that glows on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#CBAD8D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    <div className="text-lg md:text-xl leading-relaxed text-[#A48374] font-medium font-sans flex flex-col gap-6 relative z-10">
                        <p className="animated-paragraph text-2xl md:text-3xl"><strong className="text-[var(--neon-blue)] font-semibold">Hi, I'm Praveen Singh 👋</strong></p>
                        <p className="animated-paragraph">I am a passionate technology enthusiast, developer, and cybersecurity researcher who enjoys building innovative digital solutions and exploring the future of technology.</p>
                        <p className="animated-paragraph">I have experience working at Cyclora Tech, where I contributed as both an HR and Developer, gaining practical exposure to team management, technical development, and real-world business operations. This experience helped me understand how technology and management work together to build successful digital products.</p>
                        <p className="animated-paragraph">One of my key projects is CyberShield, a cybersecurity-focused initiative where I research and develop concepts related to digital threat detection, cyber defense systems, and secure infrastructure. Through this project, I publish research blogs and technical insights about modern cybersecurity challenges and solutions.</p>
                        <p className="animated-paragraph">I enjoy working on modern web technologies, creating interactive websites, smooth animations, and user-focused digital experiences. I am also passionate about experimenting with AI, security systems, and innovative tech ideas that can shape the future.</p>

                        <div className="flex flex-col gap-3">
                            <p className="animated-paragraph">Currently, I am focused on:</p>
                            <ul className="list-none pl-4 md:pl-6 flex flex-col gap-3 border-l-2 border-[var(--neon-blue)]/30">
                                <li className="animated-paragraph pl-4 relative before:content-[''] before:absolute before:left-[-21px] before:top-3 before:w-2 before:h-2 before:bg-[var(--neon-blue)] before:rounded-full">Building advanced portfolio and web applications</li>
                                <li className="animated-paragraph pl-4 relative before:content-[''] before:absolute before:left-[-21px] before:top-3 before:w-2 before:h-2 before:bg-[var(--neon-blue)] before:rounded-full">Developing CyberShield as a cybersecurity research platform</li>
                                <li className="animated-paragraph pl-4 relative before:content-[''] before:absolute before:left-[-21px] before:top-3 before:w-2 before:h-2 before:bg-[var(--neon-blue)] before:rounded-full">Creating modern UI/UX experiences with smooth animations</li>
                                <li className="animated-paragraph pl-4 relative before:content-[''] before:absolute before:left-[-21px] before:top-3 before:w-2 before:h-2 before:bg-[var(--neon-blue)] before:rounded-full">Sharing technical insights and research through blogs and LinkedIn</li>
                            </ul>
                        </div>

                        <p className="animated-paragraph font-medium">My goal is to build impactful technology that solves real-world problems while continuously learning and pushing the boundaries of innovation.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
