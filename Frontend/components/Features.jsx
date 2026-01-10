import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Layers, Clock, Zap } from 'lucide-react';

const platforms = [
    "Naukri", "FoundIt", "Apna", "Internshala",
    "Prosple", "Shine", "Unstop", "Instahyre"
];

const features = [
    {
        icon: <Layers className="w-6 h-6 text-white" />,
        title: "Unified Aggregation",
        subtitle: "8 Platforms. One Dashboard.",
        description: "Consolidating listings from industry giants into a single, cohesive interface. Eliminate the need for multiple tabs."
    },
    {
        icon: <Clock className="w-6 h-6 text-white" />,
        title: "Real-Time Updates",
        subtitle: "Fresh Opportunities Only.",
        description: "Our proprietary algorithm filters for recency. Access only the jobs posted within the last 72 hours."
    },
    {
        icon: <Zap className="w-6 h-6 text-white" />,
        title: "Rapid Filtration",
        subtitle: "Instant Precision.",
        description: "Zero-latency filtering by role, salary, and location. Drill down to your ideal position immediately."
    }
];

const SpotlightCard = ({ children, className = "" }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <div
            className={`relative border border-white/10 bg-black overflow-hidden group ${className}`}
            onMouseMove={handleMouseMove}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.1),
              transparent 80%
            )
          `,
                }}
            />
            <div className="relative h-full">{children}</div>
        </div>
    );
};

const Features = () => {
    return (
        <section id="features" className="py-32 bg-black relative border-t border-white/5 overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/10 via-black to-black pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-8"
                >
                    <div>
                        <span className="text-[10px] font-bold tracking-[0.3em] text-indigo-500 mb-4 block uppercase glow-text">01 / Platform Intelligence</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
                            ADVANCED <br /> AGGREGATION
                        </h2>
                    </div>
                    <p className="text-neutral-500 max-w-sm text-right mt-6 md:mt-0 font-light text-lg leading-relaxed">
                        Engineered to streamline your transition <br /> from applicant to employee.
                    </p>
                </motion.div>

                {/* Platforms Marquee */}
                <div className="mb-40 overflow-hidden relative group">
                    <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
                    <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-black via-black/80 to-transparent z-10" />

                    <motion.div
                        className="flex gap-24 whitespace-nowrap opacity-30 group-hover:opacity-60 transition-opacity duration-1000"
                        animate={{ x: [0, -1000] }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    >
                        {[...platforms, ...platforms, ...platforms].map((p, i) => (
                            <span key={i} className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-neutral-200 to-neutral-800 uppercase tracking-tighter hover:text-white/50 transition-colors cursor-default">
                                {p}
                            </span>
                        ))}
                    </motion.div>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2, duration: 1, ease: "easeOut" }}
                        >
                            <SpotlightCard className="h-full p-10 bg-neutral-900/20 backdrop-blur-sm border-white/5 hover:border-white/10 transition-colors">
                                <div className="mb-12 p-4 bg-white/5 w-fit rounded-full border border-white/5 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                                    {feature.icon}
                                </div>

                                <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">{feature.title}</h3>
                                <p className="text-[10px] font-mono text-indigo-400 tracking-[0.2em] uppercase mb-8 opacity-80">{feature.subtitle}</p>

                                <p className="text-neutral-400 leading-relaxed font-light text-sm">
                                    {feature.description}
                                </p>

                                <div className="absolute top-8 right-8 text-white/5 font-mono text-4xl font-bold">
                                    0{idx + 1}
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
