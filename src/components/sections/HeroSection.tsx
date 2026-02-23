"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, ShieldCheck, Zap } from "lucide-react";

const Ember = ({ delay = 0, x = "0%", duration = 5 }: { delay?: number; x?: string; duration?: number }) => (
    <motion.div
        initial={{ y: "100%", x: x, opacity: 0, scale: 0 }}
        animate={{
            y: "-200%",
            x: `calc(${x} + ${(Math.random() * 100 - 50)}px)`,
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0]
        }}
        transition={{
            duration: duration,
            repeat: Infinity,
            delay: delay,
            ease: "easeOut"
        }}
        className="absolute bottom-0 w-1.5 h-1.5 bg-brand-primary rounded-full blur-[1px] shadow-[0_0_10px_rgba(245,158,11,0.8)]"
    />
);

export const HeroSection = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-[radial-gradient(circle_at_bottom,#1E293B_0%,#0F172A_100%)]">
            {/* Ember Animation Container */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <Ember
                        key={i}
                        delay={Math.random() * 5}
                        x={(i * 5) + "%"}
                        duration={3 + Math.random() * 4}
                    />
                ))}
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/20 px-4 py-1.5 rounded-full text-brand-primary text-sm font-bold mb-8"
                    >
                        <ShieldCheck size={16} />
                        <span>Trusted Professional Chimney Services</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 tracking-tight text-white leading-[1.1]"
                    >
                        Don't Let a Hidden Hazard <br className="hidden md:block" />
                        <span className="text-brand-primary">Ruin Your Home.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-surface-muted mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        Protect your family from chimney fires and carbon monoxide. Get a comprehensive inspection and deep clean today.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <motion.a
                            href="#quote"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-brand-primary text-background px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 shadow-[0_20px_40px_-15px_rgba(245,158,11,0.3)] hover:shadow-[0_20px_40px_-10px_rgba(245,158,11,0.5)] transition-all"
                        >
                            Get Your Free Quote Now
                            <ChevronRight size={20} />
                        </motion.a>

                        <a href="#services" className="text-white font-bold px-8 py-4 flex items-center gap-2 hover:bg-white/5 rounded-xl transition-all">
                            <Zap size={20} className="text-brand-primary" />
                            See Our Services
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
                    >
                        <div className="flex items-center gap-2 font-bold tracking-widest text-sm">
                            <ShieldCheck className="text-brand-primary" size={20} />
                            FULLY INSURED
                        </div>
                        <div className="flex items-center gap-2 font-bold tracking-widest text-sm">
                            <ShieldCheck className="text-brand-primary" size={20} />
                            CSIA CERTIFIED
                        </div>
                        <div className="flex items-center gap-2 font-bold tracking-widest text-sm">
                            <ShieldCheck className="text-brand-primary" size={20} />
                            LIFETIME GUARANTEE
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
