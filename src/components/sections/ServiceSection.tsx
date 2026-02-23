"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Settings, Search, Ruler } from "lucide-react";
import { cn } from "@/lib/utils";

const ServiceItem = ({ title, description, features, icon: Icon, index }: { title: string; description: string; features: string[]; icon: any; index: number }) => {
    const isEven = index % 2 === 0;

    return (
        <div className={cn(
            "flex flex-col md:flex-row items-center gap-12 py-16",
            !isEven && "md:flex-row-reverse"
        )}>
            {/* Visual Placeholder (Replacing images with styled CSS blocks as per requirements) */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 aspect-video bg-gradient-to-br from-surface-card to-brand-accent/20 rounded-3xl border border-white/5 relative overflow-hidden flex items-center justify-center group"
            >
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#F59E0B_0%,transparent_70%)] group-hover:opacity-40 transition-opacity duration-500" />
                <Icon size={80} className="text-brand-primary opacity-20 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                    <p className="text-xs font-bold tracking-widest uppercase text-brand-primary mb-1">Professional Excellence</p>
                    <p className="text-sm font-medium text-white italic">"Cleaned according to CSIA standards."</p>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 space-y-6"
            >
                <h3 className="text-3xl md:text-4xl font-bold font-heading text-white">{title}</h3>
                <p className="text-surface-muted text-lg leading-relaxed">
                    {description}
                </p>
                <ul className="space-y-4">
                    {features.map((feature: string, i: number) => (
                        <li key={i} className="flex items-start gap-3">
                            <div className="mt-1 bg-brand-primary/20 p-1 rounded">
                                <Check className="text-brand-primary" size={16} />
                            </div>
                            <span className="text-white font-medium">{feature}</span>
                        </li>
                    ))}
                </ul>
                <motion.a
                    href="#quote"
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 text-brand-primary font-bold group"
                >
                    Book this service
                    <span className="w-8 h-[2px] bg-brand-primary transition-all group-hover:w-12" />
                </motion.a>
            </motion.div>
        </div>
    );
};

export const ServiceSection = () => {
    const services = [
        {
            icon: Ruler,
            title: "Comprehensive Sweeping",
            description: "Our high-tech power sweeping system removes creosote and soot without making a mess in your home. We use HEPA filtration to ensure your air stays pure.",
            features: [
                "Mess-free high-suction vacuuming",
                "Deep creosote removal",
                "Air quality check included"
            ]
        },
        {
            icon: Search,
            title: "Level 1 & 2 Inspections",
            description: "Using internal video cameras, we inspect the hard-to-reach areas of your flue for cracks, gaps, and hidden hazards that can lead to gas leaks.",
            features: [
                "Internal video flue scan",
                "Full safety documentation",
                "Real Estate closing certified"
            ]
        },
        {
            icon: Settings,
            title: "Precision Masonry Repair",
            description: "From crowning to tuckpointing, our master masons restore the integrity of your chimney to prevent water intrusion and structural failure.",
            features: [
                "Waterproofing & Sealants",
                "Crown reconstruction",
                "Traditional brick restoration"
            ]
        }
    ];

    return (
        <section id="services" className="py-24 bg-[#0A0F1D]">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-brand-primary font-bold tracking-widest text-sm uppercase mb-4 block"
                    >
                        Our Solutions
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold font-heading text-white mb-6"
                    >
                        Everything You Need <br /> For a Safer Fireplace.
                    </motion.h2>
                </div>

                <div className="divide-y divide-white/5">
                    {services.map((service, i) => (
                        <ServiceItem key={i} {...service} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};
