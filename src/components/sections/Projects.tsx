"use client";

import { useEffect, useRef, useState, MouseEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const projectsData = [
    {
        title: "CyberShield IDS",
        category: "Cybersecurity",
        description: "An AI-powered Intrusion Detection System built with Python, TensorFlow, and a robust Next.js dashboard.",
        tech: ["Python", "TensorFlow", "Next.js", "Redis"],
        link: "#",
        image: "/project-1.png"
    },
    {
        title: "Quantum Secure Chat",
        category: "Full-Stack Security",
        description: "A real-time messaging application utilizing post-quantum cryptographic algorithms for ultimate privacy.",
        tech: ["Node.js", "WebSockets", "React", "Rust"],
        link: "#",
        image: "/project-2.png"
    },
    {
        title: "Neural Vision API",
        category: "AI & ML",
        description: "A high-performance object detection API serving scalable ML models using FastAPI and Docker.",
        tech: ["FastAPI", "PyTorch", "Docker", "AWS"],
        link: "#",
        image: "/project-3.png"
    },
    {
        title: "Zero-Trust Architecture Demo",
        category: "Architecture & DevOps",
        description: "A comprehensive demonstration of zero-trust network principles deployed on Kubernetes.",
        tech: ["Kubernetes", "Terraform", "Go", "Envoy"],
        link: "#",
        image: "/project-4.png"
    }
];

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [selectedProject, setSelectedProject] = useState<typeof projectsData[0] | null>(null);

    useEffect(() => {
        // We only want the horizontal scroll effect on md+ screens
        const isMobile = window.matchMedia("(max-width: 768px)").matches;
        if (isMobile) return;

        if (!sectionRef.current || !scrollContainerRef.current) return;

        const ctx = gsap.context(() => {
            const scrollContainer = scrollContainerRef.current;
            const amountToScroll = scrollContainer!.scrollWidth - window.innerWidth;

            gsap.to(scrollContainer, {
                x: -amountToScroll,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: `+=${amountToScroll}`,
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true, // Recalculates on resize
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="relative text-white h-[auto] md:h-screen w-full overflow-hidden flex flex-col pt-24 pb-12"
        >
            <div className="container mx-auto px-6 md:px-12 mb-8 shrink-0">
                <h2 className="text-4xl md:text-6xl font-serif text-[#3A2D28] flex items-center gap-4">
                    <span className="text-[var(--neon-blue)] font-sans text-3xl">03.</span> Featured Work
                </h2>
                <p className="text-[#A48374] mt-4 text-lg">Scroll to explore</p>
            </div>

            <div
                ref={scrollContainerRef}
                className="flex flex-col md:flex-row gap-8 px-6 md:px-12 pb-12 w-fit h-full items-center relative"
            >
                {projectsData.map((project, idx) => (
                    <ProjectCard key={idx} project={project} onOpen={() => setSelectedProject(project)} />
                ))}
            </div>

            {selectedProject && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-[#F1EDE6] p-8 rounded-2xl max-w-2xl w-full relative border border-[#D1C7BD]">
                        <button
                            onClick={() => setSelectedProject(null)}
                            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-[#EBE3DB] hover:bg-[var(--neon-blue)] hover:text-white transition-colors text-black"
                        >
                            ✕
                        </button>
                        <p className="text-[var(--neon-blue)] font-mono text-sm tracking-widest mb-2 uppercase">
                            {selectedProject.category}
                        </p>
                        <h3 className="text-3xl font-serif mb-4 text-[#3A2D28]">{selectedProject.title}</h3>
                        <p className="text-[#A48374] text-lg mb-6 leading-relaxed bg-[#EBE3DB]/50 p-4 rounded-xl">
                            {selectedProject.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {selectedProject.tech.map((t, i) => (
                                <span key={i} className="px-3 py-1 border border-[var(--neon-blue)]/30 text-[#3A2D28] rounded-full text-sm font-medium">
                                    {t}
                                </span>
                            ))}
                        </div>
                        <p className="text-[#A48374] text-sm text-center border-t border-[#D1C7BD] pt-4">Detailed case study coming soon...</p>
                    </div>
                </div>
            )}
        </section>
    );
}

function ProjectCard({ project, onOpen }: { project: typeof projectsData[0], onOpen: () => void }) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    // Calculate rotation state based on mouse distance from center
    const [rotate, setRotate] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePosition({ x, y });

        // Calculate 3D rotation logic
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5; // max 5deg tilt
        const rotateY = ((x - centerX) / centerX) * 5;

        setRotate({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setRotate({ x: 0, y: 0 }); // Reset to flat
    };

    return (
        <div
            style={{ perspective: 1200 }}
            className="w-full md:w-[60vw] lg:w-[45vw] h-[60vh] md:h-[70vh] shrink-0 group cursor-pointer"
        >
            <div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={handleMouseLeave}
                className="w-full h-full glass-panel rounded-3xl overflow-hidden relative border border-zinc-800 flex flex-col will-change-transform"
                style={{
                    transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
                    transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.6s ease-out',
                    transformStyle: 'preserve-3d'
                }}
            >
                {/* Spotlight Effect */}
                <div
                    className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 mix-blend-overlay"
                    style={{
                        opacity: isHovered ? 1 : 0,
                        background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 255, 255, 0.4), transparent 40%)`,
                    }}
                />

                {/* Glowing Border Spotlight */}
                <div
                    className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 rounded-3xl opacity-0 group-hover:opacity-100"
                    style={{
                        background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(203, 173, 141, 0.8), transparent 40%)`,
                        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                        WebkitMaskComposite: "xor",
                        maskComposite: "exclude",
                        padding: "1px",
                    }}
                />

                {/* Project Image Area with Parallax displacement */}
                <div className="relative w-full h-1/2 bg-[#D1C7BD]/30 overflow-hidden transform-gpu" style={{ transform: "translateZ(30px)" }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 z-10 transition-opacity duration-500 group-hover:opacity-30"></div>

                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-all duration-700 ease-out"
                        style={{
                            transform: `scale(${isHovered ? 1.1 : 1}) translate(${-rotate.y * 2}px, ${rotate.x * 2}px)`,
                        }}
                    />
                </div>

                {/* Content Area */}
                <div className="relative z-20 flex-1 p-8 flex flex-col justify-between bg-[#F1EDE6]/50 backdrop-blur-md transform-gpu" style={{ transform: "translateZ(40px)" }}>
                    <div>
                        <p className="text-[#C2A180] font-mono text-sm tracking-[0.2em] mb-3 uppercase font-semibold">
                            {project.category}
                        </p>
                        <h3 className="text-4xl font-serif mb-4 group-hover:text-[#CBAD8D] transition-colors duration-300 drop-shadow-sm">{project.title}</h3>
                        <p className="text-[#A48374] text-lg leading-relaxed font-medium">
                            {project.description}
                        </p>
                    </div>

                    <div className="mt-8">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.tech.map((t, i) => (
                                <span key={i} className="px-4 py-1.5 rounded-full bg-[#EBE3DB]/80 border border-[#A48374]/30 text-sm font-mono text-[#3A2D28] font-medium shadow-sm">
                                    {t}
                                </span>
                            ))}
                        </div>

                        <button
                            onClick={onOpen}
                            className="inline-flex items-center gap-3 text-[#3A2D28] hover:text-[#CBAD8D] font-bold uppercase tracking-widest text-sm transition-all group/button"
                        >
                            Explore Project
                            <svg className="w-5 h-5 -rotate-45 group-hover/button:translate-x-1 group-hover/button:-translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
