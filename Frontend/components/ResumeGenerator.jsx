import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Loader2, FileText, Edit3, Check, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import html2pdf from 'html2pdf.js';
import { useAuth } from '../context/AuthContext';

const ResumeGenerator = () => {
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();
    const [jobDescription, setJobDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [resumeHtml, setResumeHtml] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const resumeRef = useRef(null);

    const generateResume = async () => {
        if (!jobDescription.trim()) return;
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await axios.post('https://jobsprite-backend.onrender.com/api/generate-resume', {
                jobDescription
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // Update trials from header
            const remainingTrials = response.headers['x-trials-remaining'];
            if (remainingTrials !== undefined) {
                updateUser({ trials: parseInt(remainingTrials) });
            }

            // Extract body content if full HTML is returned
            let content = response.data;

            // 1. Remove <think> blocks (robust regex)
            content = content.replace(/<think>[\s\S]*?<\/think>/gi, '');

            // 2. Find the start of the HTML (<!DOCTYPE or <html)
            const htmlStartMatch = content.match(/<!DOCTYPE html>|<html/i);
            if (htmlStartMatch) {
                content = content.substring(htmlStartMatch.index);
            }

            // 3. Find the end of the HTML (to remove trailing markdown ticks)
            const htmlEndMatch = content.match(/<\/html>/i);
            if (htmlEndMatch) {
                content = content.substring(0, htmlEndMatch.index + 7);
            }

            setResumeHtml(content);
        } catch (error) {
            console.error('Error generating resume:', error);
            if (error.response && error.response.status === 403) {
                alert('No free trials left. Please upgrade to continue.');
            } else {
                alert('Failed to generate resume. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    const downloadPDF = () => {
        const element = resumeRef.current;
        const opt = {
            margin: [10, 10, 10, 10], // top, left, bottom, right
            filename: `Resume_${user?.fullName || 'Candidate'}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save();
    };

    const handleOpenNewWindow = () => {
        if (!resumeHtml) return;

        const newWindow = window.open('', '_blank');
        if (newWindow) {
            newWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Resume - ${user?.fullName || 'Candidate'}</title>
                    <script src="https://cdn.tailwindcss.com"></script>
                    <style>
                        body { background: #525252; padding: 40px; font-family: sans-serif; display: flex; justify-content: center; }
                        .resume-wrapper {
                            width: 210mm;
                            height: 297mm;
                            background: white;
                            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
                            overflow: hidden;
                            position: relative;
                        }
                        .resume-container { 
                            width: 100%;
                            height: 100%;
                            padding: 0; 
                            transform-origin: top left;
                        }
                        @media print {
                            body { background: white; padding: 0; display: block; }
                            .resume-wrapper { 
                                box-shadow: none; 
                                margin: 0; 
                                width: 210mm; 
                                height: 297mm; 
                                page-break-after: avoid;
                                page-break-before: avoid;
                            }
                            .no-print { display: none !important; }
                            @page { size: A4; margin: 0; }
                        }
                    </style>
                    <script>
                        function fitToPage() {
                            const wrapper = document.querySelector('.resume-wrapper');
                            const container = document.querySelector('.resume-container');
                            
                            // Reset to measure natural height
                            container.style.transform = 'none';
                            container.style.height = 'auto';
                            container.style.width = '100%';
                            
                            const contentHeight = container.scrollHeight;
                            const pageHeight = wrapper.clientHeight; // 297mm in px
                            const pageWidth = wrapper.clientWidth; // 210mm in px
                            
                            // Calculate scale to fit height
                            let scale = 1;
                            if (contentHeight > pageHeight) {
                                scale = pageHeight / contentHeight;
                            }
                            
                            // Apply scale
                            if (scale < 1) {
                                container.style.transform = \`scale(\${scale})\`;
                                container.style.width = \`\${100 / scale}%\`; // Compensate width reduction
                                container.style.height = \`\${100 / scale}%\`; // Compensate height
                                alert('Resume scaled down by ' + Math.round((1 - scale) * 100) + '% to fit one page.');
                            } else {
                                container.style.height = '100%'; // Force full height
                                alert('Resume fits perfectly on one page.');
                            }
                        }
                        
                        // Auto-fit on load
                        window.onload = setTimeout(fitToPage, 500);
                    </script>
                </head>
                <body>
                    <div class="fixed top-4 right-4 flex gap-2 no-print z-50">
                        <button onclick="fitToPage()" class="px-4 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700 font-bold text-sm uppercase tracking-wider">Refit to Page</button>
                        <button onclick="window.print()" class="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 font-bold text-sm uppercase tracking-wider">Save PDF</button>
                    </div>
                    <div class="resume-wrapper">
                        <div class="resume-container" contenteditable="true">
                            ${resumeHtml}
                        </div>
                    </div>
                </body>
                </html>
            `);
            newWindow.document.close();
        }
    };

    return (
        <div className="min-h-screen bg-black text-white p-6 relative overflow-hidden font-sans">
            {/* Cinematic Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/50 via-black to-black" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto">
                {/* Header */}
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors uppercase text-xs tracking-widest self-start"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Dashboard
                    </button>
                    <div className="flex flex-col md:flex-row md:items-center gap-4 self-start md:self-auto w-full md:w-auto">
                        <div className="flex items-center justify-between w-full md:w-auto gap-4">
                            <h1 className="text-2xl md:text-3xl font-bold tracking-tight order-last md:order-none">AI Resume Generator</h1>
                            <div className="px-4 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-bold uppercase tracking-widest whitespace-nowrap">
                                Trials: <span className={user?.trials > 0 ? "text-green-400" : "text-red-500"}>{user?.trials}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-120px)]">
                    {/* Input Section */}
                    <div className="flex flex-col gap-4">
                        <div className="bg-white/5 border border-white/10 rounded-lg p-6 flex-1 flex flex-col backdrop-blur-sm">
                            <label className="text-sm text-neutral-400 uppercase tracking-widest mb-4 block">
                                Job Description
                            </label>
                            <textarea
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                placeholder="Paste the job description here..."
                                className="flex-1 w-full bg-black/50 border border-white/10 rounded-lg p-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/30 resize-none mb-4"
                            />
                            <button
                                onClick={generateResume}
                                disabled={loading || !jobDescription.trim() || (user?.trials <= 0)}
                                className="w-full py-3 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Generating...
                                    </>
                                ) : (user?.trials <= 0) ? (
                                    <>
                                        <FileText className="w-4 h-4" />
                                        No Free Trials Left
                                    </>
                                ) : (
                                    <>
                                        <FileText className="w-4 h-4" />
                                        Generate Resume
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Preview Section */}
                    <div className="bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col backdrop-blur-sm relative overflow-hidden">
                        <div className="flex items-center justify-between mb-4">
                            <label className="text-sm text-neutral-400 uppercase tracking-widest">
                                Preview & Edit
                            </label>
                            {resumeHtml && (
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleOpenNewWindow}
                                        className="p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors"
                                        title="Open in New Window"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setIsEditing(!isEditing)}
                                        className={`p-2 rounded-full transition-colors ${isEditing ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white hover:bg-white/20'}`}
                                        title={isEditing ? "Finish Editing" : "Edit Resume"}
                                    >
                                        {isEditing ? <Check className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                                    </button>
                                    <button
                                        onClick={downloadPDF}
                                        className="p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors"
                                        title="Download PDF"
                                    >
                                        <Download className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="flex-1 overflow-y-auto bg-white rounded-lg text-black p-8 shadow-2xl">
                            {resumeHtml ? (
                                <div
                                    ref={resumeRef}
                                    contentEditable={isEditing}
                                    suppressContentEditableWarning={true}
                                    className={`outline-none min-h-full ${isEditing ? 'cursor-text' : 'cursor-default'}`}
                                    dangerouslySetInnerHTML={{ __html: resumeHtml }}
                                />
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-neutral-400 gap-4">
                                    <FileText className="w-12 h-12 opacity-20" />
                                    <p className="text-sm uppercase tracking-widest opacity-50">Resume preview will appear here</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeGenerator;
