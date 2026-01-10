import React, { useState, useEffect } from 'react';
import { Sparkles, TerminalSquare, ScanLine } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeJobDescription } from '../services/geminiService';

const TypingEffect = ({ text, delay = 0 }) => {
    const [displayedText, setDisplayedText] = useState('');

    useEffect(() => {
        let index = 0;
        const timeout = setTimeout(() => {
            const interval = setInterval(() => {
                setDisplayedText((prev) => prev + text.charAt(index));
                index++;
                if (index === text.length) clearInterval(interval);
            }, 15);
            return () => clearInterval(interval);
        }, delay);

        return () => clearTimeout(timeout);
    }, [text, delay]);

    return <span>{displayedText}</span>;
};

const ResumeDemo = () => {
    const [jdText, setJdText] = useState('');
    const [status, setStatus] = useState('IDLE');
    const [result, setResult] = useState(null);

    const handleGenerate = async () => {
        if (!jdText.trim()) return;
        setStatus('LOADING');
        setResult(null);

        try {
            const data = await analyzeJobDescription(jdText);
            setResult(data);
            setStatus('SUCCESS');
        } catch (error) {
            console.error(error);
            setStatus('ERROR');
        }
    };

    return (
        <section id="resume-ai" className="py-40 relative overflow-hidden bg-black border-t border-white/5">

            {/* Background light leak - Enhanced visibility */}
            <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[1000px] h-[600px] bg-pink-600/20 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header - Increased Sizes */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <span className="text-xs font-bold tracking-[0.4em] text-pink-500 mb-6 block uppercase glow-text">03 / AI Analysis</span>
                    <h2 className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-8 drop-shadow-[0_0_30px_rgba(236,72,153,0.3)]">
                        OPTIMIZATION <br /> ENGINE
                    </h2>
                    <p className="text-neutral-300 max-w-3xl mx-auto text-xl md:text-2xl font-light leading-relaxed">
                        Align your profile with the algorithms. <br />
                        Our AI analyzes job descriptions to extract critical keywords and skill gaps.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch perspective-1000">

                    {/* Left Side: Input Terminal */}
                    <motion.div
                        initial={{ opacity: 0, rotateY: 5, x: -30 }}
                        whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col h-full group"
                    >
                        <div className="bg-[#0a0a0a] border border-white/10 rounded-t-xl p-5 flex items-center justify-between backdrop-blur-md">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                            </div>
                            <span className="text-xs text-neutral-500 font-mono tracking-widest uppercase flex items-center gap-2">
                                <TerminalSquare className="w-4 h-4" />
                                Input Stream
                            </span>
                        </div>

                        <div className="flex-1 bg-black/60 border-x border-b border-white/10 p-0 flex flex-col relative min-h-[600px] rounded-b-xl overflow-hidden backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-shadow duration-500 group-hover:shadow-[0_0_80px_rgba(255,255,255,0.08)]">
                            <textarea
                                value={jdText}
                                onChange={(e) => setJdText(e.target.value)}
                                placeholder="// Paste Job Description string here..."
                                className="w-full h-full bg-transparent p-8 text-neutral-300 font-mono text-base focus:outline-none resize-none placeholder:text-neutral-600 leading-relaxed z-10 relative"
                                spellCheck={false}
                            />

                            {/* Background Grid inside TextArea */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

                            <div className="absolute bottom-8 right-8 z-20">
                                <button
                                    onClick={handleGenerate}
                                    disabled={status === 'LOADING' || !jdText}
                                    className={`px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase flex items-center gap-3 transition-all ${status === 'LOADING'
                                            ? 'bg-neutral-900 border border-white/10 text-neutral-500 cursor-not-allowed'
                                            : 'bg-white text-black hover:bg-neutral-200 hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)]'
                                        }`}
                                >
                                    {status === 'LOADING' ? (
                                        <>
                                            <span className="w-2 h-2 bg-pink-500 rounded-full animate-ping" />
                                            Processing...
                                        </>
                                    ) : (
                                        <>
                                            <TerminalSquare className="w-4 h-4" />
                                            Initialize Analysis
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Output Data */}
                    <motion.div
                        initial={{ opacity: 0, rotateY: -5, x: 30 }}
                        whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative min-h-[600px] bg-[#050505] border border-white/10 rounded-xl p-1 overflow-hidden shadow-2xl"
                    >
                        {/* Holographic Container */}
                        <div className="h-full w-full bg-black/40 backdrop-blur-3xl rounded-lg p-10 relative overflow-hidden">

                            {/* Scanning Laser Effect */}
                            <AnimatePresence>
                                {status === 'LOADING' && (
                                    <motion.div
                                        initial={{ top: 0, opacity: 0 }}
                                        animate={{ top: "100%", opacity: [0, 1, 0] }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                        className="absolute left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-pink-500 to-transparent shadow-[0_0_30px_#ec4899] z-50 pointer-events-none"
                                    />
                                )}
                            </AnimatePresence>

                            {/* Ambient Light */}
                            <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/10 blur-[100px] rounded-full pointer-events-none" />

                            {result ? (
                                <motion.div
                                    initial={{ opacity: 0, filter: "blur(10px)" }}
                                    animate={{ opacity: 1, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8 }}
                                    className="relative z-10"
                                >
                                    <div className="mb-10 flex items-center justify-between border-b border-white/5 pb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_15px_#22c55e]" />
                                            <span className="text-xs text-green-500 font-mono tracking-widest uppercase">Analysis Complete</span>
                                        </div>
                                        <ScanLine className="w-5 h-5 text-neutral-600" />
                                    </div>

                                    <div className="space-y-12">
                                        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                                            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                                                <span className="w-1.5 h-4 bg-pink-500 shadow-[0_0_10px_#ec4899]"></span> Detected Keywords
                                            </h4>
                                            <div className="flex flex-wrap gap-3">
                                                {result.keywords.map((kw, i) => (
                                                    <motion.span
                                                        key={i}
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        transition={{ delay: 0.1 * i }}
                                                        className="px-4 py-2 bg-white/5 border border-white/10 text-neutral-200 text-sm font-mono hover:bg-white/10 transition-colors cursor-default"
                                                    >
                                                        {kw}
                                                    </motion.span>
                                                ))}
                                            </div>
                                        </motion.div>

                                        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                                            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                                                <span className="w-1.5 h-4 bg-indigo-500 shadow-[0_0_10px_#6366f1]"></span> Technical Competencies
                                            </h4>
                                            <div className="flex flex-wrap gap-3">
                                                {result.skills.map((skill, i) => (
                                                    <motion.span
                                                        key={i}
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        transition={{ delay: 0.1 * i }}
                                                        className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-mono hover:bg-indigo-500/20 transition-colors cursor-default"
                                                    >
                                                        {skill}
                                                    </motion.span>
                                                ))}
                                            </div>
                                        </motion.div>

                                        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
                                            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                                                <span className="w-1.5 h-4 bg-white shadow-[0_0_10px_white]"></span> Executive Summary
                                            </h4>
                                            <ul className="space-y-5">
                                                {result.summary.map((point, i) => (
                                                    <li key={i} className="flex gap-4 text-neutral-300 text-base leading-relaxed border-l border-white/10 pl-6 hover:border-pink-500/50 transition-colors">
                                                        <TypingEffect text={point} delay={i * 800} />
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                                    <div className="relative mb-8">
                                        <Sparkles className="w-20 h-20 text-neutral-700" />
                                        <div className="absolute inset-0 bg-white/20 blur-2xl animate-pulse" />
                                    </div>
                                    <p className="text-neutral-500 font-mono text-xs tracking-[0.3em] uppercase">
                                        Awaiting Data Input...
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default ResumeDemo;
