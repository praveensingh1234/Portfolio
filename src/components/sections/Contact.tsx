"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "../ui/MagneticButton";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".contact-content",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="contact" ref={sectionRef} className="relative py-32 min-h-[80vh] flex flex-col items-center justify-center">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-3xl max-h-3xl bg-[#CBAD8D] rounded-full blur-[150px] opacity-10 pointer-events-none mix-blend-screen"></div>

            <div className="container mx-auto px-6 text-center relative z-10 max-w-3xl">
                <h2 className="contact-content text-[var(--neon-blue)] font-mono tracking-widest uppercase mb-4 text-sm">
                    05. What&apos;s Next?
                </h2>

                <h3 className="contact-content text-5xl md:text-7xl font-serif text-[#3A2D28] mb-8">
                    Get In Touch
                </h3>

                <p className="contact-content text-[#A48374] text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
                    Currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
                    Let&apos;s build secure, intelligent systems together.
                </p>

                <div className="contact-content w-full max-w-2xl mx-auto">
                    <form
                        className="flex flex-col gap-6"
                        onSubmit={(e) => {
                            e.preventDefault();
                            alert("Message sent!");
                        }}
                    >
                        <div className="flex flex-col sm:flex-row gap-6">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                                className="flex-1 bg-[#F1EDE6]/50 border border-[#D1C7BD] rounded-xl px-6 py-4 focus:outline-none focus:border-[var(--neon-blue)] text-[#3A2D28] placeholder:text-[#A48374]"
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                required
                                className="flex-1 bg-[#F1EDE6]/50 border border-[#D1C7BD] rounded-xl px-6 py-4 focus:outline-none focus:border-[var(--neon-blue)] text-[#3A2D28] placeholder:text-[#A48374]"
                            />
                        </div>
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            required
                            rows={5}
                            className="w-full bg-[#F1EDE6]/50 border border-[#D1C7BD] rounded-xl px-6 py-4 focus:outline-none focus:border-[var(--neon-blue)] text-[#3A2D28] placeholder:text-[#A48374] resize-none"
                        ></textarea>

                        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                            <div className="flex gap-4">
                                <MagneticButton>
                                    <a href="https://github.com/praveensingh1234" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-12 h-12 rounded-full border border-[#A48374] flex items-center justify-center text-[#A48374] hover:text-[var(--neon-blue)] hover:border-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10 transition-colors">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
                                    </a>
                                </MagneticButton>
                                <MagneticButton>
                                    <a href="https://www.linkedin.com/in/praveen-singh-608a4b266" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-12 h-12 rounded-full border border-[#A48374] flex items-center justify-center text-[#A48374] hover:text-[var(--neon-blue)] hover:border-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10 transition-colors">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                                    </a>
                                </MagneticButton>
                            </div>
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center px-10 py-4 bg-[var(--neon-blue)] text-white font-semibold rounded-full hover:bg-[#3A2D28] hover:text-[#F1EDE6] transition-all duration-300 shadow-[0_0_15px_rgba(203,173,141,0.4)] hover:shadow-[0_0_20px_rgba(203,173,141,0.6)] text-lg"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="absolute bottom-6 w-full text-center text-[#A48374] text-sm font-mono tracking-widest">
                <p>Built by Praveen Singh © {new Date().getFullYear()}</p>
            </div>
        </section>
    );
}
