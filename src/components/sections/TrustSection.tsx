"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const TestimonialCard = ({ name, location, content, delay }: { name: string; location: string; content: string; delay: number }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className="bg-surface-card p-8 rounded-3xl border border-white/5 relative"
    >
        <div className="flex gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-brand-primary text-brand-primary" />
            ))}
        </div>
        <Quote size={40} className="absolute top-6 right-8 text-white/5" />
        <p className="text-white/90 mb-6 italic leading-relaxed">
            "{content}"
        </p>
        <div>
            <p className="font-bold text-white">{name}</p>
            <p className="text-sm text-surface-muted">{location}</p>
        </div>
    </motion.div>
);

export const TrustSection = () => {
    const testimonials = [
        {
            name: "Sarah Johnson",
            location: "Hearthside Estates",
            content: "They found a major crack in my flue that three other companies missed. I'm so glad I called them before winter. Truly professional.",
            delay: 0.1
        },
        {
            name: "Michael Chen",
            location: "Historic District",
            content: "No mess at all! I was worried about soot in my white living room, but their HEPA system is the real deal. Highest recommendation.",
            delay: 0.2
        },
        {
            name: "Robert Miller",
            location: "Ridgeview",
            content: "Fast, efficient, and honest. They didn't try to upsell me on unnecessary repairs. Just great service at a fair price.",
            delay: 0.3
        }
    ];

    return (
        <section id="reviews" className="py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold font-heading text-white mb-6"
                    >
                        What Your Neighbors <br /> Are Saying.
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <TestimonialCard key={i} {...t} />
                    ))}
                </div>
            </div>
        </section>
    );
};
