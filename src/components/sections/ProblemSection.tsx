"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Wind, Landmark } from "lucide-react";

const RiskCard = ({ icon: Icon, title, description, delay }: { icon: any; title: string; description: string; delay: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay }}
        viewport={{ once: true }}
        className="group bg-surface-card p-8 rounded-3xl border border-white/5 hover:border-brand-primary/30 transition-all duration-300 relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-bl-full group-hover:bg-brand-primary/10 transition-all" />
        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Icon className="text-brand-primary" size={32} />
        </div>
        <h3 className="text-xl font-bold font-heading mb-4 text-white">{title}</h3>
        <p className="text-surface-muted leading-relaxed">
            {description}
        </p>
    </motion.div>
);

export const ProblemSection = () => {
    const risks = [
        {
            icon: AlertTriangle,
            title: "Explosive Fire Risk",
            description: "Creosote is highly flammable. Just 1/8 of an inch of buildup can ignite a chimney fire that spreads to your entire home in minutes.",
            delay: 0.1
        },
        {
            icon: Wind,
            title: "Carbon Monoxide Poisoning",
            description: "Blockages or cracks can force deadly, odorless gases back into your living space. Regular inspections are life-saving.",
            delay: 0.2
        },
        {
            icon: Landmark,
            title: "Structural Decay",
            description: "Neglected masonry can lead to water damage, mold, and total collapse. Prevention is 10x cheaper than full chimney reconstruction.",
            delay: 0.3
        }
    ];

    return (
        <section id="why-us" className="py-24 bg-background overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-brand-primary font-bold tracking-widest text-sm uppercase mb-4 block"
                        >
                            The Hidden Danger
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight"
                        >
                            Ignoring Your Chimney <br /> Is a <span className="text-brand-secondary underline decoration-brand-secondary/30">Dangerous Gamble.</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-surface-muted max-w-sm"
                    >
                        Most homeowners don't realize their chimney is unsafe until it's too late. Protect your property and your loved ones today.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {risks.map((risk, i) => (
                        <RiskCard key={i} {...risk} />
                    ))}
                </div>
            </div>
        </section>
    );
};
