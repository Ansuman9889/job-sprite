import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Layout, BrainCircuit, LineChart, Database, Terminal, Cloud, ArrowUpRight } from 'lucide-react';

const roles = [
    { id: '1', title: 'Frontend Developer', count: '1.2k+', icon: 'Layout', iconComponent: Layout },
    { id: '2', title: 'Backend Developer', count: '900+', icon: 'Server', iconComponent: Server },
    { id: '3', title: 'Fullstack Developer', count: '2k+', icon: 'Code2', iconComponent: Code2 },
    { id: '4', title: 'AI Engineer', count: '450+', icon: 'BrainCircuit', iconComponent: BrainCircuit },
    { id: '5', title: 'Data Scientist', count: '600+', icon: 'LineChart', iconComponent: LineChart },
    { id: '6', title: 'DevOps Engineer', count: '300+', icon: 'Cloud', iconComponent: Cloud },
    { id: '7', title: 'Data Analyst', count: '800+', icon: 'Database', iconComponent: Database },
    { id: '8', title: 'Software Developer', count: '3k+', icon: 'Terminal', iconComponent: Terminal },
];

const JobRoles = () => {
    return (
        <section id="roles" className="py-32 bg-black relative border-t border-white/5">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1 }}
                    className="mb-24 flex flex-col items-end border-b border-white/5 pb-8 text-right"
                >
                    <span className="text-[10px] font-bold tracking-[0.3em] text-violet-500 mb-4 block uppercase">02 / Categories</span>
                    <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
                        CURATED <br /> PATHWAYS
                    </h2>
                    <p className="text-neutral-500 max-w-sm mt-6 font-light text-lg">
                        Specialized streams for high-demand technical roles.
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/5 border border-white/5 overflow-hidden">
                    {roles.map((role, idx) => {
                        const Icon = role.iconComponent;
                        return (
                            <motion.div
                                key={role.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.05 }}
                                className="group relative bg-black p-10 hover:bg-[#030303] transition-colors duration-500"
                            >
                                {/* Internal Glow on Hover */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-violet-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                                <div className="relative z-10 flex flex-col h-full justify-between min-h-[200px]">
                                    <div className="flex justify-between items-start mb-8">
                                        <div className="p-3 rounded-lg bg-white/5 text-neutral-400 group-hover:text-white group-hover:bg-violet-500/10 transition-all duration-300">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <ArrowUpRight className="w-5 h-5 text-neutral-700 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-medium text-white mb-3 tracking-tight group-hover:text-violet-200 transition-colors">{role.title}</h3>
                                        <div className="flex items-center gap-2">
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                            </span>
                                            <p className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase group-hover:text-neutral-400">
                                                {role.count} Active
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <div className="mt-16 text-center">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 rounded-full border border-white/10 text-neutral-400 hover:text-white hover:border-white/30 hover:bg-white/5 text-xs tracking-[0.3em] uppercase transition-all backdrop-blur-md"
                    >
                        View All Categories
                    </motion.button>
                </div>
            </div>
        </section>
    );
};

export default JobRoles;
