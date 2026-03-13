"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Shield, Network, Lock, ExternalLink, Calendar, ChevronRight, Linkedin } from "lucide-react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// Data Models
const professionalExp = [
    {
        role: "Developer",
        company: "Cyclora Tech",
        period: "Recent",
        description: "Worked on technical development tasks. Contributed to cybersecurity related projects. Helped in designing and developing digital solutions."
    },
    {
        role: "HR Intern",
        company: "Cyclora Tech",
        period: "Previous",
        description: "Managed internship coordination and communication with interns. Organized workflow and helped manage internship projects. Assisted with recruitment and team collaboration."
    }
];

const blogPosts = [
    {
        title: "Zero-Trust Architecture in Modern Enterprises",
        preview: "Exploring how continuous verification prevents lateral movement inside compromised networks.",
        date: "Oct 12, 2023",
        link: "#"
    },
    {
        title: "AI-Driven Threat Anomaly Detection",
        preview: "Leveraging machine learning models to identify zero-day vulnerabilities before they are exploited.",
        date: "Sep 28, 2023",
        link: "#"
    },
    {
        title: "The Evolution of Cryptographic Standards",
        preview: "A deep dive into post-quantum cryptography and preparing systems for the next tier of encryption.",
        date: "Aug 15, 2023",
        link: "#"
    }
];

const linkedinPosts = [
    {
        preview: "Excited to share that CyberShield successfully intercepted a simulated ransomware attack during our latest infrastructure stress test! The AI behavioral analysis engine performed exactly as intended. #CyberSecurity #AI #TechInnovation",
        date: "2 days ago",
        link: "https://linkedin.com"
    },
    {
        preview: "Just published a new paper on implementing resilient network security architectures in cloud-native environments. Thanks to the team for the incredible support! #CloudSecurity #Engineering",
        date: "1 week ago",
        link: "https://linkedin.com"
    }
];

export default function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
    const cyberRef = useRef<HTMLDivElement>(null);
    const blogRef = useRef<HTMLDivElement>(null);
    const linkedinRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current || !lineRef.current) return;

        const ctx = gsap.context(() => {
            // Animate the vertical line drawing down
            gsap.fromTo(
                lineRef.current,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    duration: 1.5,
                    ease: "none",
                    transformOrigin: "top",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%",
                        end: "bottom 80%",
                        scrub: 1,
                    },
                }
            );

            // Animate each timeline item appearing
            itemsRef.current.forEach((item, index) => {
                if (!item) return;
                const isLeft = index % 2 === 0;

                gsap.fromTo(
                    item,
                    { x: isLeft ? -50 : 50, opacity: 0 },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 80%",
                        },
                    }
                );
            });

            // Reveal CyberShield section
            if (cyberRef.current) {
                gsap.fromTo(cyberRef.current,
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: cyberRef.current, start: "top 75%" } }
                );
            }

            // Reveal Blog section
            if (blogRef.current) {
                gsap.fromTo(blogRef.current.children,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: blogRef.current, start: "top 80%" } }
                );
            }

            // Reveal LinkedIn section
            if (linkedinRef.current) {
                gsap.fromTo(linkedinRef.current.children,
                    { x: -30, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power2.out", scrollTrigger: { trigger: linkedinRef.current, start: "top 85%" } }
                );
            }

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="experience" ref={containerRef} className="relative min-h-screen py-24 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                <h2 className="text-4xl md:text-6xl font-serif text-[#3A2D28] mb-16 text-center">
                    <span className="text-[var(--neon-blue)] font-sans text-3xl">04.</span> Experience & Research
                </h2>

                {/* 1. Professional Experience (Timeline) */}
                <div className="relative max-w-4xl mx-auto pl-8 flex flex-col items-center">
                    {/* Timeline Center Line */}
                    <div
                        ref={lineRef}
                        className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--neon-blue)] to-transparent opacity-50"
                    ></div>

                    {professionalExp.map((exp, index) => {
                        const isLeft = index % 2 === 0;
                        return (
                            <div
                                key={index}
                                ref={(el) => {
                                    itemsRef.current[index] = el;
                                }}
                                className={`relative w-full md:w-1/2 pl-12 md:pl-0 mb-16 ${isLeft ? "md:pr-12 md:self-start md:text-right text-left" : "md:pl-12 md:self-end text-left"
                                    }`}
                            >
                                {/* Timeline Node */}
                                <div className={`absolute left-0 md:left-auto top-1.5 w-4 h-4 rounded-full border-2 border-[var(--neon-blue)] bg-[#F1EDE6] z-10 
                  ${isLeft ? "md:-right-[8px] -translate-x-1.5 md:translate-x-0" : "md:-left-[8px] -translate-x-1.5 md:translate-x-0"}
                  shadow-[0_0_10px_rgba(203,173,141,0.8)]`}
                                />

                                <div className="glass-panel p-6 md:p-8 rounded-2xl border border-[#D1C7BD] hover:border-[var(--neon-blue)] hover:shadow-[0_0_20px_rgba(203,173,141,0.2)] transition-all duration-300 group">
                                    <span className="text-[var(--neon-blue)] font-mono text-sm tracking-wider mb-2 block object-contain">
                                        {exp.period}
                                    </span>
                                    <h3 className="text-2xl font-bold text-[#3A2D28] mb-1 group-hover:text-[var(--neon-blue)] transition-colors">{exp.role}</h3>
                                    <h4 className="text-lg text-[#A48374] font-medium mb-4">{exp.company}</h4>
                                    <p className="text-[#A48374] leading-relaxed text-[15px]">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* 2. CyberShield Research Section */}
                <div ref={cyberRef} className="mt-20 relative w-full rounded-3xl overflow-hidden glass-panel border border-[#D1C7BD] p-8 md:p-12 hover:border-[var(--neon-blue)] transition-colors duration-500 group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#EBE3DB]/40 to-transparent z-0"></div>

                    <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <h3 className="text-3xl md:text-5xl font-serif text-[#3A2D28] mb-6 flex items-center gap-4">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="relative flex items-center justify-center w-12 h-12"
                                >
                                    <Shield className="absolute w-10 h-10 text-[var(--neon-blue)]" />
                                    <Shield className="absolute w-10 h-10 text-[var(--neon-blue)] opacity-50 blur-[8px]" />
                                </motion.div>
                                CyberShield Research
                            </h3>
                            <p className="text-[#A48374] text-lg md:text-xl leading-relaxed mb-8">
                                CyberShield is a cybersecurity initiative focused on researching and developing intelligent systems for detecting, monitoring, and preventing cyber threats in real-time.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {['Research on cyber attacks', 'Threat detection techniques', 'Network security concepts', 'AI based cybersecurity approaches'].map(item => (
                                    <motion.div
                                        key={item}
                                        whileHover={{ scale: 1.02, backgroundColor: "rgba(203,173,141,0.2)" }}
                                        className="flex items-center gap-3 text-[#3A2D28] font-medium bg-[#EBE3DB]/80 rounded-lg p-4 border border-[#A48374]/30 cursor-default transition-colors"
                                    >
                                        <Lock className="w-4 h-4 text-[var(--neon-blue)] shrink-0" />
                                        <span className="text-sm">{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 w-full relative h-[350px] rounded-2xl border border-[var(--neon-blue)]/30 overflow-hidden bg-[#3A2D28] flex items-center justify-center p-6 shadow-2xl">
                            {/* Security Dashboard Style Background */}
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#CBAD8D 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>

                            {/* Animated Nodes Overlay */}
                            <div className="relative w-full h-full border border-white/10 rounded-xl bg-black/40 backdrop-blur-sm p-6 flex flex-col">
                                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                    </div>
                                    <span className="text-xs font-mono text-[#D1C7BD]">CYBERSHIELD_NODE_01</span>
                                </div>
                                <div className="flex-1 relative flex items-center justify-center">
                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className="absolute w-32 h-32 rounded-full border border-[var(--neon-blue)]/40 flex items-center justify-center"
                                    />
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.8, 0.3] }}
                                        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                                        className="absolute w-48 h-48 rounded-full border border-[#A48374]/30 flex items-center justify-center"
                                    />
                                    <Network className="w-16 h-16 text-[var(--neon-blue)] relative z-10" />
                                </div>
                                <div className="mt-auto pt-4 border-t border-white/10 flex justify-between text-xs font-mono text-[#CBAD8D]">
                                    <span>STATUS: ANALYZING</span>
                                    <span className="animate-pulse">SECURE</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Blog / Research Articles */}
                <div className="mt-32">
                    <h3 className="text-3xl md:text-5xl font-serif text-[#3A2D28] mb-12 text-center">Blog & Research Articles</h3>
                    <div ref={blogRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post, i) => (
                            <div key={i} className="glass-panel rounded-2xl p-8 border border-[#D1C7BD] hover:border-[var(--neon-blue)] hover:shadow-[0_10px_30px_rgba(203,173,141,0.15)] transition-all duration-300 group hover:-translate-y-2 flex flex-col h-full bg-[#F1EDE6]/50">
                                <div className="flex items-center gap-2 text-sm font-mono text-[var(--neon-blue)] mb-4">
                                    <Calendar className="w-4 h-4" />
                                    {post.date}
                                </div>
                                <h4 className="text-xl font-bold text-[#3A2D28] mb-4 group-hover:text-[var(--neon-blue)] transition-colors leading-snug">{post.title}</h4>
                                <p className="text-[#A48374] leading-relaxed mb-8 flex-1">{post.preview}</p>
                                <a href={post.link} className="mt-auto inline-flex items-center gap-2 text-[#3A2D28] font-medium group-hover:text-[var(--neon-blue)] transition-colors w-fit pb-1 border-b border-transparent group-hover:border-[var(--neon-blue)]">
                                    Read More <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 4. Latest Insights from LinkedIn */}
                <div className="mt-32">
                    <h3 className="text-3xl md:text-5xl font-serif text-[#3A2D28] mb-12 text-center flex items-center justify-center gap-4">
                        <div className="bg-[#0a66c2] p-2 rounded-lg text-white shadow-lg">
                            <Linkedin className="w-8 h-8" />
                        </div>
                        Latest Insights from LinkedIn
                    </h3>

                    <div ref={linkedinRef} className="flex flex-col gap-6 max-w-4xl mx-auto">
                        <div className="bg-[#EBE3DB]/50 border border-[#A48374]/30 rounded-xl p-4 mb-4 text-center">
                            <p className="text-[#A48374] text-sm">
                                <strong>Integration Note:</strong> Posts are currently displaying via local structure to demonstrate layout architecture while awaiting active LinkedIn API integration.
                            </p>
                        </div>

                        {linkedinPosts.map((post, i) => (
                            <div key={i} className="glass-panel rounded-2xl p-6 md:p-8 border border-[#D1C7BD] flex flex-col md:flex-row gap-6 items-start md:items-center hover:shadow-[0_10px_30px_rgba(203,173,141,0.15)] hover:border-[var(--neon-blue)] transition-all duration-300 bg-white/40 group">
                                <div className="bg-[#F1EDE6] p-4 rounded-xl border border-[#D1C7BD] flex-1 w-full">
                                    <p className="text-[#3A2D28] font-medium leading-relaxed mb-4">&quot;{post.preview}&quot;</p>
                                    <div className="flex items-center gap-2 text-sm font-mono text-[#A48374]">
                                        <Calendar className="w-3.5 h-3.5" />
                                        {post.date}
                                    </div>
                                </div>
                                <a
                                    href={post.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3A2D28] text-[#F1EDE6] font-medium hover:bg-[var(--neon-blue)] hover:text-[#3A2D28] transition-all shadow-md active:scale-95 group-hover:-translate-y-1"
                                >
                                    View on LinkedIn <ExternalLink className="w-4 h-4" />
                                </a>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
