"use client";

import React, { useEffect } from "react";
import { Sparkles, Star, Calendar, Scissors, Droplets, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import {
    applyChatbotRuntimeConfig,
    cleanupChatbotArtifacts,
    ensureChatbotBundleLoaded,
} from "@/utils/chatbotLoader";

const PRESTIGE_SERVICES = [
    {
        title: "Signature Haircut & Styling",
        desc: "A bespoke cutting and styling session tailored precisely to your facial structure and lifestyle.",
        price: "₹1,500+",
        icon: <Scissors className="w-6 h-6 text-amber-500" />,
        image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Vibrant Color Alchemy",
        desc: "Advanced color techniques including balayage, ombre, and color melting using premium botanical dyes.",
        price: "₹4,500+",
        icon: <Droplets className="w-6 h-6 text-amber-500" />,
        image: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Keratin Revival Spa",
        desc: "Intensive repair treatment to restore shine, reduce frizz, and rejuvenate damaged hair fibers.",
        price: "₹3,000+",
        icon: <Sparkles className="w-6 h-6 text-amber-500" />,
        image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800"
    }
];

export default function SalonServicesPage() {
    useEffect(() => {
        applyChatbotRuntimeConfig();
        ensureChatbotBundleLoaded().catch((error) => {
            console.error("Failed to load chatbot bundle on services page:", error);
        });

        return () => {
            cleanupChatbotArtifacts();
        };
    }, []);

    return (
        <div className="min-h-screen bg-[#0a0f16] text-white overflow-hidden relative selection:bg-amber-500/30">

            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-amber-500/10 blur-[150px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-rose-500/10 blur-[150px]" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay" />
            </div>

            <div className="relative z-10">
                {/* Navigation Bar */}
                <nav className="flex items-center justify-between px-6 lg:px-12 py-6 border-b border-white/5 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-medium tracking-wide">Glamour <span className="text-white/50">Unisex Salon</span></span>
                    </div>
                    <button
                        className="px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-sm font-medium tracking-wide"
                        onClick={() => {
                            if (window && (window as any).mobiloliteWidgetNew) {
                                const widget = (window as any).mobiloliteWidgetNew;
                                if (widget.container && widget.container.classList.contains('minimized')) {
                                    widget.toggleMinimize();
                                } else if (widget.toggleMinimize) {
                                    widget.toggleMinimize();
                                }
                            } else {
                                alert("Chatbot is initializing...");
                            }
                        }}
                    >
                        Book Appointment
                    </button>
                </nav>

                {/* Hero Section */}
                <main className="px-6 lg:px-12 py-16 lg:py-24 max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="space-y-8"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold tracking-wider uppercase">
                                <Star className="w-3.5 h-3.5" /> Premium Care
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                                Refined <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">Artistry</span> for your Hair.
                            </h1>

                            <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
                                Experience unparalleled personalized grooming and luxury spa treatments. Let our expert stylists transform your vision into an effortless reality.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <button className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-amber-500 hover:bg-amber-400 text-[#0a0f16] font-semibold transition-all shadow-lg shadow-amber-500/25 active:scale-95">
                                    <Calendar className="w-5 h-5" /> View Services Dashboard
                                </button>
                                <div className="flex items-center gap-3 px-6 py-4">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3].map((i) => (
                                            <div key={i} className={`w-10 h-10 rounded-full border-2 border-[#0a0f16] bg-gray-800 flex items-center justify-center z-${4 - i}`}>
                                                <img src={`https://i.pravatar.cc/100?img=${10 + i}`} alt="Client" width={40} height={40} className="w-full h-full rounded-full object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="text-sm">
                                        <span className="text-white font-medium">4.9/5</span> <span className="text-gray-500">Reviews</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative aspect-[4/5] rounded-[2rem] overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f16] via-transparent to-transparent z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&q=80&w=1200"
                                alt="Salon Interior"
                                className="w-full h-full object-cover"
                            />

                            {/* Floating Badge */}
                            <div className="absolute bottom-8 left-8 right-8 z-20 flex items-center justify-between p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
                                <div>
                                    <p className="text-white/60 text-sm mb-1">AI Assistant Enabled</p>
                                    <p className="text-white font-medium flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-green-400" /> Book Instantly via Chat
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 animate-pulse">
                                    <Sparkles className="w-6 h-6 text-amber-400" />
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </main>

                {/* Services Showcase */}
                <section className="px-6 lg:px-12 py-20 border-t border-white/5 bg-[#0a0f16]/50">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
                            <div>
                                <h2 className="text-3xl font-bold mb-4">Curated Experiences</h2>
                                <p className="text-gray-400 max-w-md">Our signature aesthetic treatments designed to elevate your personal style.</p>
                            </div>
                            <button className="text-amber-400 hover:text-amber-300 font-medium flex items-center gap-2 transition-colors">
                                Explore Full Menu &rarr;
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {PRESTIGE_SERVICES.map((service, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group relative rounded-2xl overflow-hidden bg-white/[0.02] border border-white/[0.05] hover:border-amber-500/30 transition-all duration-500"
                                >
                                    <div className="aspect-[4/3] relative overflow-hidden">
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-8">
                                        <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-6 border border-amber-500/20 group-hover:bg-amber-500/20 transition-colors">
                                            {service.icon}
                                        </div>
                                        <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                            {service.desc}
                                        </p>
                                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                            <span className="text-amber-400 font-medium">{service.price}</span>
                                            <button className="text-sm font-semibold text-white/50 hover:text-white transition-colors">Select</button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
