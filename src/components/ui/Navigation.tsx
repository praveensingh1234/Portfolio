"use client";

import MagneticButton from "./MagneticButton";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Activity, VolumeX } from "lucide-react";

export default function Navigation() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const [isPlaying, setIsPlaying] = useState(true);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const fadeInterval = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        const observerOptions = {
            root: null,
            rootMargin: "-20% 0px -60% 0px",
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        }, observerOptions);

        const sections = document.querySelectorAll("section[id]");
        sections.forEach(section => observer.observe(section));

        // Initialize Audio
        const audio = new Audio("/back-music/nastelbom-soft-music-495878.mp3");
        audio.loop = false; // Do not loop as per requirements
        audio.volume = 0.2; // Softly autoplay
        audioRef.current = audio;

        // Attempt soft autoplay
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                // Autoplay blocked by browser policy
                setIsPlaying(false);
            });
        }

        return () => {
            window.removeEventListener("scroll", handleScroll);
            sections.forEach(section => observer.unobserve(section));
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
            if (fadeInterval.current) clearInterval(fadeInterval.current);
        };
    }, []);

    const toggleAudio = () => {
        if (!audioRef.current) return;
        if (fadeInterval.current) clearInterval(fadeInterval.current);

        if (isPlaying) {
            // Smooth fade out
            setIsPlaying(false);
            fadeInterval.current = setInterval(() => {
                if (audioRef.current!.volume > 0.05) {
                    audioRef.current!.volume -= 0.05;
                } else {
                    audioRef.current!.pause();
                    audioRef.current!.volume = 0;
                    clearInterval(fadeInterval.current!);
                }
            }, 50);
        } else {
            // Smooth fade in
            setIsPlaying(true);
            audioRef.current.play();
            fadeInterval.current = setInterval(() => {
                if (audioRef.current!.volume < 0.2) {
                    audioRef.current!.volume = Math.min(0.2, audioRef.current!.volume + 0.05);
                } else {
                    clearInterval(fadeInterval.current!);
                }
            }, 50);
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${scrolled ? "py-4" : "py-8"
                }`}
        >
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Brand / Logo */}
                <a
                    href="/"
                    className="relative z-10 text-2xl font-serif font-semibold tracking-normal text-[#3A2D28]"
                >
                    Praveen<span className="text-[var(--neon-blue)]">.</span>
                </a>

                {/* Floating Nav Bar */}
                <nav
                    className={`hidden md:flex items-center gap-2 rounded-full px-6 py-2 transition-all duration-500 ${scrolled ? "glass-panel shadow-lg shadow-black/50" : "bg-transparent"
                        }`}
                >
                    {[
                        { name: "About", href: "#about" },
                        { name: "Skills", href: "#skills" },
                        { name: "Projects", href: "#projects" },
                        { name: "Experience", href: "#experience" },
                    ].map((item) => {
                        const isActive = activeSection === item.href.slice(1);
                        return (
                            <MagneticButton key={item.name}>
                                <a
                                    href={item.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        const target = document.querySelector(item.href);
                                        if (target) {
                                            target.scrollIntoView({ behavior: 'smooth' });
                                            window.history.pushState(null, '', item.href);
                                        }
                                    }}
                                    aria-current={isActive ? "page" : undefined}
                                    className={`px-4 py-2 text-sm font-medium transition-colors hover:text-[#3A2D28] ${isActive ? "text-[var(--neon-blue)] font-bold active" : "text-[#A48374]"
                                        }`}
                                >
                                    {item.name}
                                </a>
                            </MagneticButton>
                        )
                    })}
                </nav>

                {/* CTA & Audio Toggle */}
                <div className="relative z-10 hidden sm:flex items-center gap-4">
                    <motion.button
                        onClick={toggleAudio}
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 0 15px rgba(203, 173, 141, 0.5)",
                            borderColor: "#CBAD8D",
                            color: "#CBAD8D"
                        }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${isPlaying
                            ? "border-[#3A2D28] text-[#3A2D28] shadow-[0_0_10px_rgba(203,173,141,0.3)]"
                            : "border-[#A48374] text-[#D1C7BD]"
                            }`}
                        aria-label={isPlaying ? "Pause background music" : "Play background music"}
                    >
                        {isPlaying ? (
                            <Activity className="w-5 h-5 animate-pulse" />
                        ) : (
                            <VolumeX className="w-5 h-5" />
                        )}
                    </motion.button>

                    <MagneticButton>
                        <a
                            href="#contact"
                            onClick={(e) => {
                                e.preventDefault();
                                const target = document.querySelector("#contact");
                                if (target) {
                                    target.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                            className="rounded-full bg-gradient-to-r from-[#C2A180] to-[#E5CCB5] px-8 py-3 text-sm font-semibold tracking-widest uppercase text-[#3A2D28] transition-all hover:shadow-[0_0_20px_rgba(194,161,128,0.5)] hover:bg-white hover:scale-105"
                        >
                            Contact
                        </a>
                    </MagneticButton>
                </div>

                {/* Mobile menu button */}
                <button className="md:hidden relative z-10 p-2 text-[#3A2D28]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
