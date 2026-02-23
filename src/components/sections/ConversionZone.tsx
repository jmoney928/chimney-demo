"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, ShieldCheck, Clock } from "lucide-react";

export const ConversionZone = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 1500);
    };

    return (
        <section id="quote" className="relative py-24 overflow-hidden">
            {/* Dark Brick Texture Background Simulation */}
            <div className="absolute inset-0 bg-[#3B0707] opacity-20" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h38v18H0V0zm40 20h38v18H40V20zM0 20h38v18H0V20z' fill='%23000000' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")` }} />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">

                    <div className="w-full lg:w-1/2">
                        <motion.h2
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-4xl md:text-5xl font-bold font-heading text-white mb-6 leading-tight"
                        >
                            Ready for a Safer, <br /> <span className="text-brand-primary">Warmer Home?</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-surface-muted mb-8 max-w-lg"
                        >
                            Fill out the form below, and our experts will contact you within 24 hours with a free, no-obligation quote.
                        </motion.p>

                        <div className="space-y-6">
                            {[
                                { icon: ShieldCheck, text: "Licensed, Bonded, and Fully Insured" },
                                { icon: Clock, text: "Fast 24-Hour Response Guaranteed" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-white font-medium">
                                    <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center border border-brand-primary/20">
                                        <item.icon className="text-brand-primary" size={24} />
                                    </div>
                                    {item.text}
                                </div>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="bg-surface-card p-8 md:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl relative">
                            {isSubmitted ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-brand-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <ShieldCheck className="text-brand-primary" size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4">Quote Request Received!</h3>
                                    <p className="text-surface-muted">Thank you for choosing ChimneyCare. We'll be in touch within 24 hours.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-white/70 ml-1">Full Name</label>
                                            <input
                                                required
                                                className="w-full bg-background border border-white/10 rounded-xl px-4 py-4 text-white focus:border-brand-primary outline-none transition-colors"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-white/70 ml-1">Phone Number</label>
                                            <input
                                                required
                                                type="tel"
                                                className="w-full bg-background border border-white/10 rounded-xl px-4 py-4 text-white focus:border-brand-primary outline-none transition-colors"
                                                placeholder="(555) 000-0000"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-white/70 ml-1">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            className="w-full bg-background border border-white/10 rounded-xl px-4 py-4 text-white focus:border-brand-primary outline-none transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-white/70 ml-1">Service Needed</label>
                                            <select className="w-full bg-background border border-white/10 rounded-xl px-4 py-4 text-white focus:border-brand-primary outline-none transition-colors appearance-none">
                                                <option>Chimney Cleaning</option>
                                                <option>Safety Inspection</option>
                                                <option>Masonry Repair</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-white/70 ml-1">Living Area (Zip)</label>
                                            <input
                                                required
                                                className="w-full bg-background border border-white/10 rounded-xl px-4 py-4 text-white focus:border-brand-primary outline-none transition-colors"
                                                placeholder="12345"
                                            />
                                        </div>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        disabled={isSubmitting}
                                        className="w-full bg-brand-primary text-background py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-[0_10px_30px_-5px_rgba(245,158,11,0.4)] relative overflow-hidden group"
                                    >
                                        {isSubmitting ? (
                                            <div className="w-6 h-6 border-4 border-background border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                Get My Free Quote
                                                <Send size={20} />
                                            </>
                                        )}
                                        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                                    </motion.button>

                                    <p className="text-center text-xs text-surface-muted italic">
                                        Fast response. No obligation. No spam.
                                    </p>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
