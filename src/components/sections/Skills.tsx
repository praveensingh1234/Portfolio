"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const skillsData = [
    { category: "Frontend", items: [{ name: "Next.js", level: 90 }, { name: "React", level: 95 }, { name: "TypeScript", level: 85 }, { name: "Tailwind CSS", level: 95 }, { name: "GSAP", level: 80 }, { name: "Three.js", level: 60 }] },
    { category: "Backend", items: [{ name: "Node.js", level: 85 }, { name: "Express", level: 80 }, { name: "Python", level: 75 }, { name: "SQL", level: 80 }, { name: "NoSQL", level: 70 }, { name: "GraphQL", level: 65 }] },
    { category: "Cybersecurity", items: [{ name: "Penetration Testing", level: 75 }, { name: "Network Security", level: 85 }, { name: "Cryptography", level: 70 }, { name: "OWASP Top 10", level: 90 }] },
    { category: "AI & ML", items: [{ name: "TensorFlow", level: 70 }, { name: "PyTorch", level: 65 }, { name: "OpenAI API", level: 90 }, { name: "Hugging Face", level: 80 }] },
];

export default function Skills() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // Animate section heading
            gsap.fromTo(
                ".skills-heading",
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, scrollTrigger: { trigger: ".skills-heading", start: "top 80%" } }
            );

            // Stagger cards
            gsap.fromTo(
                cardsRef.current,
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                    },
                }
            );

            // Animate progress bars
            gsap.to(".skill-progress-bar", {
                width: (i, el) => el.getAttribute("data-width"),
                duration: 1.5,
                ease: "power3.out",
                stagger: 0.05,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 60%",
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="skills" ref={containerRef} className="relative min-h-screen py-24 px-6 md:px-12">
            <div className="max-w-6xl mx-auto">
                <h2 className="skills-heading text-4xl md:text-6xl font-serif text-[#3A2D28] mb-16 flex items-center gap-4">
                    <span className="text-[var(--neon-blue)] font-sans text-3xl">02.</span> Technical Arsenal
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {skillsData.map((skillGroup, index) => (
                        <div
                            key={index}
                            ref={(el) => {
                                cardsRef.current[index] = el;
                            }}
                            className="glass-panel p-8 rounded-2xl border border-[#D1C7BD] hover:border-[var(--neon-blue)] transition-colors duration-300 group"
                        >
                            <h3 className="text-2xl font-semibold text-[#3A2D28] mb-6 group-hover:text-[var(--neon-blue)] transition-colors">
                                {skillGroup.category}
                            </h3>
                            <div className="flex flex-col gap-4">
                                {skillGroup.items.map((item, i) => (
                                    <div key={i} className="flex flex-col gap-1">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-[#3A2D28] font-medium">{item.name}</span>
                                            <span className="text-[var(--neon-blue)] font-mono">{item.level}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-[#EBE3DB]/80 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-[var(--neon-blue)] rounded-full skill-progress-bar"
                                                style={{ width: `0%` }}
                                                data-width={`${item.level}%`}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
