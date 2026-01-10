import React from 'react';
import { Twitter, Github, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#020202] border-t border-white/5 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center mb-4">
                            <span className="text-xl font-bold tracking-tight text-white">
                                JobSprite
                            </span>
                        </div>
                        <p className="text-neutral-500 text-sm leading-relaxed max-w-sm">
                            The premier job aggregator for modern tech professionals.
                            Fresh listings, powerful filters, and AI-driven tools to land your dream role faster.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-neutral-400">
                            <li><a href="#" className="hover:text-white transition-colors">Browse Jobs</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Resume AI</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Salary Insights</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Companies</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-neutral-400">
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-neutral-600 text-sm">© 2024 JobSprite. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-neutral-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                        <a href="#" className="text-neutral-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                        <a href="#" className="text-neutral-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
