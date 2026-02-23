"use client";

import React, { useState, useEffect } from "react";
import { Flame, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Services", href: "#services" },
        { name: "Why Us", href: "#why-us" },
        { name: "Reviews", href: "#reviews" },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-background/80 backdrop-blur-md border-b border-white/10 py-3"
                    : "bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                        <Flame className="text-background fill-background" size={24} />
                    </div>
                    <span className="text-xl font-bold font-heading tracking-tight">
                        CHIMNEY<span className="text-brand-primary">CARE</span>
                    </span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium hover:text-brand-primary transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <motion.a
                        href="#quote"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-brand-primary text-background px-6 py-2.5 rounded-full font-bold text-sm transition-all hover:shadow-[0_0_15px_rgba(245,158,11,0.5)]"
                    >
                        Get a Quote
                    </motion.a>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-foreground"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-surface-card border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg font-medium py-2 border-b border-white/5"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#quote"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="bg-brand-primary text-background text-center py-4 rounded-xl font-bold mt-2"
                        >
                            Get a Quote Now
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
