import React from "react";
import { Flame, Phone, Mail, MapPin, Shield, Award, CheckCircle } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-[#0A0F1D] border-t border-white/5 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Col */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-brand-primary rounded flex items-center justify-center">
                                <Flame className="text-background fill-background" size={18} />
                            </div>
                            <span className="text-lg font-bold font-heading">
                                CHIMNEY<span className="text-brand-primary">CARE</span>
                            </span>
                        </div>
                        <p className="text-surface-muted leading-relaxed">
                            Providing premier chimney cleaning, inspection, and repair services for safer, warmer homes since 2010.
                        </p>
                        <div className="flex gap-4">
                            {[Shield, Award, CheckCircle].map((Icon, i) => (
                                <div key={i} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-brand-primary transition-colors">
                                    <Icon className="text-brand-primary" size={20} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-heading font-bold mb-6">Our Services</h4>
                        <ul className="space-y-4 text-surface-muted">
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Chimney Sweeping</a></li>
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Level 1 & 2 Inspections</a></li>
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Masonry & Crown Repair</a></li>
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Animal & Nest Removal</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-heading font-bold mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-surface-muted">
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-brand-primary" />
                                <span>(555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-brand-primary" />
                                <span>service@chimneycare.com</span>
                            </li>
                            <li className="flex items-center gap-3 text-balance">
                                <MapPin size={18} className="text-brand-primary shrink-0" />
                                <span>123 Hearthside Lane, Fireplace City, ST 12345</span>
                            </li>
                        </ul>
                    </div>

                    {/* Trust Badges */}
                    <div className="bg-surface-card p-6 rounded-2xl border border-white/5">
                        <h4 className="font-heading font-bold mb-4">CSIA Certified</h4>
                        <p className="text-sm text-surface-muted mb-4 italic">
                            "Ensuring the highest standards of safety and professionalism in Every home."
                        </p>
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
                            <Shield size={14} />
                            Fully Insured
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-surface-muted">
                    <p>© {new Date().getFullYear()} ChimneyCare Professional Services. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-brand-primary">Privacy Policy</a>
                        <a href="#" className="hover:text-brand-primary">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
