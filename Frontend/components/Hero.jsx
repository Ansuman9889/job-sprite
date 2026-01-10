import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Hero = () => {
    const containerRef = useRef(null);
    const navigate = useNavigate();
    const { user } = useAuth();
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    const handleStartSearching = () => {
        if (user) {
            navigate('/dashboard');
        } else {
            navigate('/signup');
        }
    };

    return (
        <div ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black perspective-1000">

            {/* 1. Base Layer: Video Background */}
            <motion.div style={{ y, opacity, scale }} className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover grayscale-[30%] contrast-125"
                >
                    <source src="https://res.cloudinary.com/dunm9cm6e/video/upload/v1767964208/Make_this_silky_202601091820_eg2s0_has9n3.mp4" type="video/mp4" />
                </video>
                {/* Cinematic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
            </motion.div>

            {/* 2. Content Layer */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 w-full flex flex-col items-center text-center">

                <motion.div
                    style={{ y: textY }}
                    className="flex flex-col items-center"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 30, letterSpacing: "0.5em" }}
                        animate={{ opacity: 1, y: 0, letterSpacing: "0.3em" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="mb-8"
                    >
                        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/5 bg-black/20 backdrop-blur-xl shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                            <span className="w-1 h-1 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1] animate-pulse" />
                            <span className="text-[10px] font-bold text-neutral-300 uppercase">
                                Next Gen Job Search
                            </span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-7xl md:text-9xl font-bold tracking-tighter text-white mb-8 leading-[0.85] mix-blend-overlay opacity-90 select-none"
                    >
                        YOUR CAREER, <br />
                        <span className="relative inline-block mt-2">
                            <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-600">
                                AMPLIFIED.
                            </span>
                            <span className="absolute inset-0 z-0 text-white blur-3xl opacity-20 animate-pulse duration-[3s]">
                                AMPLIFIED.
                            </span>
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.2, delay: 0.8 }}
                        className="text-lg md:text-xl text-neutral-400 max-w-2xl leading-relaxed font-light mb-12 drop-shadow-lg"
                    >
                        Command the job market with a single interface.
                        <br className="hidden md:block" />
                        Eight platforms. Real-time intelligence. Zero friction.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
                    >
                        <button
                            onClick={handleStartSearching}
                            className="group relative px-10 py-5 rounded-full bg-white text-black font-bold tracking-wide overflow-hidden transition-all hover:scale-105"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-3">
                                Start Searching
                                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </span>
                            <div className="absolute inset-0 bg-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </button>

                        <button className="group px-10 py-5 rounded-full border border-white/10 bg-black/10 backdrop-blur-md text-white font-medium tracking-wide hover:bg-white/5 transition-all hover:border-white/20">
                            <span className="group-hover:text-neutral-200 transition-colors">Explore Features</span>
                        </button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Refined Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1.5 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 pointer-events-none"
            >
                <span className="text-[9px] tracking-[0.4em] uppercase text-neutral-500/80">Scroll</span>
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-neutral-500/50 to-transparent overflow-hidden">
                    <motion.div
                        animate={{ y: ["-100%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-full h-1/2 bg-white/80 blur-[1px]"
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default Hero;
