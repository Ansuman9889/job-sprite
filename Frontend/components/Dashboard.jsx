import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    LogOut,
    Briefcase,
    ChevronRight,
    Search,
    MapPin,
    Clock,
    DollarSign,
    ArrowLeft,
    Building2,
    ExternalLink,
    Loader2,
    Code2,
    Database,
    Cpu,
    Layout,
    Terminal,
    BarChart3,
    LineChart,
    Filter,
    X,
    FileText
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import jobService from '../services/jobService';

const platforms = [
    { id: 'naukri', name: 'Naukri' },
    { id: 'internshala', name: 'Internshala' },
    { id: 'shine', name: 'Shine' },
    { id: 'prosple', name: 'Prosple' },
    { id: 'foundit', name: 'Foundit' },
    { id: 'unstop', name: 'Unstop' },
    { id: 'apna', name: 'Apna' },
    { id: 'instahyre', name: 'Instahyre' }
];

const fixedRoles = [
    { id: 'fullstack', name: 'Fullstack Developer', icon: Code2, keywords: ['fullstack', 'full stack', 'full-stack'] },
    { id: 'frontend', name: 'Frontend Developer', icon: Layout, keywords: ['frontend', 'front end', 'front-end', 'react', 'angular', 'vue'] },
    { id: 'backend', name: 'Backend Developer', icon: Database, keywords: ['backend', 'back end', 'back-end', 'node', 'java', 'python', 'golang'] },
    { id: 'software', name: 'Software Development', icon: Terminal, keywords: ['software', 'sde', 'engineer', 'developer'] },
    { id: 'ai', name: 'AI Engineer', icon: Cpu, keywords: ['ai', 'artificial intelligence', 'ml', 'machine learning', 'deep learning'] },
    { id: 'devops', name: 'DevOps Engineer', icon: Briefcase, keywords: ['devops', 'cloud', 'aws', 'azure', 'docker', 'kubernetes'] },
    { id: 'analyst', name: 'Data Analyst', icon: BarChart3, keywords: ['analyst', 'analytics', 'business analyst'] },
    { id: 'scientist', name: 'Data Scientist', icon: LineChart, keywords: ['data scientist', 'data science'] }
];

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [view, setView] = useState('platforms'); // platforms, roles, jobs, search-results
    const [selectedPlatform, setSelectedPlatform] = useState(null);
    const [selectedRole, setSelectedRole] = useState(null);
    const [allJobs, setAllJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Search & Filter State
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [filters, setFilters] = useState({
        location: '',
        experience: '',
        datePosted: '',
        sortBy: 'relevance'
    });

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const fetchJobs = async (platformId) => {
        setLoading(true);
        setError('');
        try {
            const data = await jobService.getJobs(platformId);
            setAllJobs(data);
            setSelectedPlatform(platforms.find(p => p.id === platformId));
            setView('roles');
        } catch (err) {
            console.error(err);
            setError('Failed to fetch jobs. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGlobalSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setLoading(true);
        setError('');
        try {
            const results = await jobService.searchJobs(searchQuery);
            setSearchResults(results);
            setView('search-results');
        } catch (err) {
            console.error(err);
            setError('Failed to search jobs. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleRoleSelect = (role) => {
        setSelectedRole(role);
        // Initial filtering by role keywords
        const roleFiltered = allJobs.filter(job => {
            const title = (job.jobTitle || '').toLowerCase();
            return role.keywords.some(keyword => title.includes(keyword));
        });
        setFilteredJobs(roleFiltered);
        setView('jobs');
        // Reset filters
        setFilters({
            location: '',
            experience: '',
            datePosted: '',
            sortBy: 'relevance'
        });
    };

    const parsePostedDate = (job) => {
        const dateStr = (job.postedDate || '').toLowerCase().trim();
        if (!dateStr) return new Date(job.createdAt || 0).getTime();

        const now = new Date();

        if (dateStr === 'today' || dateStr === 'just now') return now.getTime();

        const dayMatch = dateStr.match(/(\d+)\s+day/);
        if (dayMatch) {
            now.setDate(now.getDate() - parseInt(dayMatch[1]));
            return now.getTime();
        }

        const weekMatch = dateStr.match(/(\d+)\s+week/);
        if (weekMatch) {
            now.setDate(now.getDate() - (parseInt(weekMatch[1]) * 7));
            return now.getTime();
        }

        const monthMatch = dateStr.match(/(\d+)\s+month/);
        if (monthMatch) {
            now.setMonth(now.getMonth() - parseInt(monthMatch[1]));
            return now.getTime();
        }

        // Fallback to createdAt if string doesn't match relative patterns
        const parsed = new Date(dateStr);
        return !isNaN(parsed.getTime()) ? parsed.getTime() : new Date(job.createdAt || 0).getTime();
    };

    const getDisplayDate = (job) => {
        if (job.postedDate && job.postedDate.trim() !== '') {
            return job.postedDate;
        }

        const created = new Date(job.createdAt || job.lastUpdated || Date.now());
        const now = new Date();
        const diffInMs = now - created;
        const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

        if (diffInDays === 0) return 'Today';
        if (diffInDays === 1) return '1 day ago';
        if (diffInDays < 7) return `${diffInDays} days ago`;
        if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
        return `${Math.floor(diffInDays / 30)} months ago`;
    };

    const getFormattedLink = (job, sourceId) => {
        let link = job.jobLink || '';
        if (!link) return '#';

        const lowerSource = (job.source || sourceId || '').toLowerCase();

        // 1. Shine Fix - Handle Concatenation and Typo
        // Bad: https://www.shine.comhttps//www.shine.com/jobs/...
        // Bad: https://www.shine.comhttps://www.shine.com/jobs/...
        if (link.includes('shine.com')) {
            // Check for double http occurrence
            if ((link.match(/http/g) || []).length > 1) {
                // Split by common delimiters of the error
                // The error often manifests as 'https//' or 'https://' concatenated
                // We take the last part which is likely the real path
                if (link.includes('https//')) {
                    const parts = link.split('https//');
                    return 'https://' + parts[parts.length - 1];
                }
                if (link.includes('https://')) {
                    const parts = link.split('https://');
                    return 'https://' + parts[parts.length - 1];
                }
            }
        }

        // 2. Foundit Fix
        if (lowerSource.includes('foundit')) {
            const domain = 'https://www.foundit.in';
            // If it doesn't start with http, it's relative (e.g. "job/..." or "/job/...")
            if (!link.startsWith('http')) {
                // Ensure leading slash for cleanliness, though not strictly required if appending to domain without slash
                const cleanPath = link.startsWith('/') ? link : `/${link}`;
                return `${domain}${cleanPath}`;
            }

            // Regex Replace any localhost/IP origin if it somehow came as absolute localhost URL
            return link.replace(/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+)(:\d+)?/, domain);
        }

        // 3. Unstop Fix
        if (lowerSource.includes('unstop')) {
            const domain = 'https://unstop.com';

            // If it doesn't start with http, it's relative (e.g. "jobs/..." or "/jobs/...")
            if (!link.startsWith('http')) {
                const cleanPath = link.startsWith('/') ? link : `/${link}`;
                return `${domain}${cleanPath}`;
            }

            // Force fix for localhost:3001 specifically strings first (in case backend sends explicit localhost)
            if (link.includes('localhost:3001')) {
                return link.replace('http://localhost:3001', domain).replace('https://localhost:3001', domain);
            }

            // General Regex Replace
            return link.replace(/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+)(:\d+)?/, domain);
        }

        return link;
    };

    // Apply filters effect
    useEffect(() => {
        if (view !== 'jobs' || !selectedRole) return;

        let result = allJobs.filter(job => {
            const title = (job.jobTitle || '').toLowerCase();
            return selectedRole.keywords.some(keyword => title.includes(keyword));
        });

        // Location Filter
        if (filters.location) {
            const loc = filters.location.toLowerCase();
            result = result.filter(job => (job.location || '').toLowerCase().includes(loc));
        }

        // Experience Filter
        if (filters.experience) {
            const exp = filters.experience.toLowerCase();
            result = result.filter(job => (job.experience || '').toLowerCase().includes(exp));
        }

        // Sort
        if (filters.sortBy === 'newest') {
            result.sort((a, b) => parsePostedDate(b) - parsePostedDate(a));
        }

        setFilteredJobs(result);
    }, [filters, allJobs, selectedRole, view]);


    const handleBack = () => {
        if (view === 'jobs') {
            setView('roles');
            setSelectedRole(null);
            setFilteredJobs([]);
        } else if (view === 'roles') {
            setView('platforms');
            setSelectedPlatform(null);
            setAllJobs([]);
        } else if (view === 'search-results') {
            setView('platforms');
            setSearchResults([]);
            setSearchQuery('');
        }
    };

    return (
        <div className="relative min-h-screen w-full bg-black text-white overflow-x-hidden font-sans selection:bg-white/30">

            {/* Cinematic Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/50 via-black to-black" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
            </div>

            {/* Navbar */}
            <nav className="relative z-50 px-6 py-6 flex flex-wrap justify-between items-center gap-4 max-w-7xl mx-auto border-b border-white/5 backdrop-blur-sm">
                <div className="flex items-center cursor-pointer mr-4" onClick={() => setView('platforms')}>
                    <span className="text-xl font-bold tracking-tight text-white">
                        JobSprite
                    </span>
                </div>

                {/* Global Search Bar */}
                <form onSubmit={handleGlobalSearch} className="flex order-last w-full mt-4 md:mt-0 md:order-none md:w-auto md:flex-1 items-center max-w-md mx-auto md:mx-8 relative group">
                    <Search className="absolute left-4 w-4 h-4 text-neutral-500 group-focus-within:text-white transition-colors" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search jobs across all platforms..."
                        className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm text-white placeholder-neutral-500 focus:outline-none focus:bg-white/10 focus:border-white/20 transition-all"
                    />
                </form>

                <div className="flex items-center gap-6">
                    <button
                        onClick={() => navigate('/resume-generator')}
                        className="flex items-center gap-2 px-3 py-2 md:px-4 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all duration-300"
                    >
                        <FileText className="w-4 h-4" />
                        <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">AI Resume</span>
                    </button>
                    <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                        <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_10px_white]" />
                        <span className="text-xs tracking-widest uppercase text-neutral-400">User: <span className="text-white font-bold">{user?.fullName || 'Guest'}</span></span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="group flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white text-neutral-400 hover:text-black transition-all duration-300"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase">Sign Out</span>
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
                <AnimatePresence mode="wait">

                    {/* PLATFORMS VIEW */}
                    {view === 'platforms' && (
                        <motion.div
                            key="platforms"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="text-center mb-20">
                                <motion.h1
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 1, delay: 0.2 }}
                                    className="text-5xl md:text-8xl font-bold mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-neutral-500"
                                >
                                    SELECT SOURCE
                                </motion.h1>
                                <p className="text-neutral-500 text-sm md:text-base tracking-[0.2em] uppercase max-w-2xl mx-auto">
                                    Access real-time intelligence from premium job boards
                                </p>
                            </div>

                            {loading ? (
                                <div className="flex flex-col items-center justify-center py-20 gap-4">
                                    <Loader2 className="w-12 h-12 animate-spin text-white" />
                                    <span className="text-xs tracking-widest text-neutral-500 uppercase">Establishing Connection...</span>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                    {platforms.map((platform, index) => (
                                        <motion.div
                                            key={platform.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 + 0.5 }}
                                            onClick={() => fetchJobs(platform.id)}
                                            className="group relative h-40 rounded-none border border-white/10 bg-black hover:bg-white/5 transition-all duration-500 cursor-pointer overflow-hidden"
                                        >
                                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 transition-transform duration-500 group-hover:scale-105">
                                                <h3 className="text-2xl font-bold text-neutral-300 group-hover:text-white tracking-tight transition-colors">{platform.name}</h3>
                                                <div className="w-8 h-[1px] bg-white/20 group-hover:w-16 transition-all duration-500" />
                                                <span className="text-[10px] tracking-widest text-neutral-600 group-hover:text-neutral-400 uppercase opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                                                    Access Database
                                                </span>
                                            </div>

                                            {/* Corner Accents */}
                                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* ROLES VIEW */}
                    {view === 'roles' && (
                        <motion.div
                            key="roles"
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100, filter: "blur(10px)" }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <button
                                onClick={handleBack}
                                className="mb-12 flex items-center gap-3 text-neutral-500 hover:text-white transition-colors group uppercase text-xs tracking-widest"
                            >
                                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                Return to Source Selection
                            </button>

                            <div className="mb-16 border-b border-white/10 pb-8">
                                <h2 className="text-4xl md:text-7xl font-bold mb-4 tracking-tighter text-white">
                                    {selectedPlatform?.name.toUpperCase()}
                                </h2>
                                <p className="text-neutral-500 tracking-[0.2em] uppercase text-sm">
                                    Select a specialization protocol
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
                                {fixedRoles.map((role, index) => {
                                    const Icon = role.icon;
                                    return (
                                        <motion.div
                                            key={role.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: index * 0.05 }}
                                            onClick={() => handleRoleSelect(role)}
                                            className="relative bg-black p-8 hover:bg-neutral-900/50 transition-colors cursor-pointer group h-64 flex flex-col justify-between"
                                        >
                                            <div className="flex justify-between items-start">
                                                <Icon className="w-8 h-8 text-neutral-600 group-hover:text-white transition-colors duration-500" />
                                                <span className="text-[10px] text-neutral-700 group-hover:text-neutral-500 font-mono">0{index + 1}</span>
                                            </div>

                                            <div>
                                                <h3 className="text-xl font-bold text-neutral-300 group-hover:text-white mb-2 transition-colors">{role.name}</h3>
                                                <div className="h-[1px] w-0 bg-white group-hover:w-full transition-all duration-500 ease-out" />
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}

                    {/* JOBS VIEW */}
                    {view === 'jobs' && (
                        <motion.div
                            key="jobs"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -40 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex flex-col gap-8 mb-12">
                                <div className="flex items-center justify-between">
                                    <button
                                        onClick={handleBack}
                                        className="flex items-center gap-3 text-neutral-500 hover:text-white transition-colors group uppercase text-xs tracking-widest"
                                    >
                                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                        Back to Categories
                                    </button>
                                    <div className="text-right">
                                        <h2 className="text-2xl font-bold text-white tracking-tight">{selectedRole?.name}</h2>
                                        <p className="text-neutral-500 text-xs tracking-widest uppercase">
                                            {filteredJobs.length} Positions Found
                                        </p>
                                    </div>
                                </div>

                                {/* Filter Bar */}
                                <div className="flex flex-wrap gap-4 p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                                    <div className="flex items-center gap-2 text-neutral-400 text-xs uppercase tracking-widest border-r border-white/10 pr-4 mr-2">
                                        <Filter className="w-4 h-4" />
                                        Filters
                                    </div>

                                    <input
                                        type="text"
                                        placeholder="Location..."
                                        value={filters.location}
                                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                                        className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/30"
                                    />

                                    <select
                                        value={filters.experience}
                                        onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                                        className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-white/30"
                                    >
                                        <option value="">Experience</option>
                                        <option value="0-1">0-1 Years</option>
                                        <option value="1-3">1-3 Years</option>
                                        <option value="3-5">3-5 Years</option>
                                        <option value="5+">5+ Years</option>
                                    </select>

                                    <select
                                        value={filters.sortBy}
                                        onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                                        className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-white/30 ml-auto"
                                    >
                                        <option value="relevance">Relevance</option>
                                        <option value="newest">Newest First</option>
                                    </select>

                                    {(filters.location || filters.experience || filters.sortBy !== 'relevance') && (
                                        <button
                                            onClick={() => setFilters({ location: '', experience: '', datePosted: '', sortBy: 'relevance' })}
                                            className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
                                        >
                                            <X className="w-3 h-3" />
                                            Reset
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-px bg-white/10 border border-white/10">
                                {filteredJobs.length > 0 ? (
                                    filteredJobs.map((job, index) => (
                                        <motion.div
                                            key={job._id || index}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="group relative bg-black p-6 hover:bg-neutral-900/80 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                                        >
                                            <div className="flex-1">
                                                <div className="flex items-baseline gap-4 mb-2">
                                                    <h3 className="text-xl font-bold text-white group-hover:text-neutral-200 transition-colors tracking-tight">
                                                        {job.jobTitle}
                                                    </h3>
                                                    <span className="text-[10px] uppercase tracking-widest text-neutral-600 border border-neutral-800 px-2 py-0.5 rounded-full">
                                                        {getDisplayDate(job)}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-2 text-neutral-400 mb-4">
                                                    <Building2 className="w-4 h-4" />
                                                    <span className="font-medium text-sm">{job.companyName}</span>
                                                </div>

                                                <div className="flex flex-wrap gap-6 text-xs text-neutral-500 font-mono uppercase tracking-wider">
                                                    {job.location && (
                                                        <div className="flex items-center gap-2">
                                                            <MapPin className="w-3 h-3" />
                                                            <span>{job.location}</span>
                                                        </div>
                                                    )}
                                                    {job.experience && (
                                                        <div className="flex items-center gap-2">
                                                            <Briefcase className="w-3 h-3" />
                                                            <span>{job.experience}</span>
                                                        </div>
                                                    )}
                                                    {job.salary && (
                                                        <div className="flex items-center gap-2">
                                                            <DollarSign className="w-3 h-3" />
                                                            <span>{job.salary}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex items-center">
                                                {job.jobLink && (
                                                    <a
                                                        href={getFormattedLink(job, selectedPlatform?.id)}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="relative px-8 py-3 bg-white text-black font-bold text-xs tracking-widest uppercase hover:bg-neutral-200 transition-colors overflow-hidden group/btn"
                                                    >
                                                        <span className="relative z-10 flex items-center gap-2">
                                                            Apply Now
                                                            <ExternalLink className="w-3 h-3" />
                                                        </span>
                                                    </a>
                                                )}
                                            </div>

                                            {/* Hover Accent */}
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="bg-black p-20 text-center">
                                        <p className="text-neutral-500 uppercase tracking-widest text-sm">No active positions found matching this protocol.</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {/* SEARCH RESULTS VIEW */}
                    {view === 'search-results' && (
                        <motion.div
                            key="search-results"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -40 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex items-center justify-between mb-12">
                                <button
                                    onClick={handleBack}
                                    className="flex items-center gap-3 text-neutral-500 hover:text-white transition-colors group uppercase text-xs tracking-widest"
                                >
                                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                    Back to Sources
                                </button>
                                <div className="text-right">
                                    <h2 className="text-2xl font-bold text-white tracking-tight">Search Results</h2>
                                    <p className="text-neutral-500 text-xs tracking-widest uppercase">
                                        "{searchQuery}" - {searchResults.length} Results
                                    </p>
                                </div>
                            </div>

                            {loading ? (
                                <div className="flex flex-col items-center justify-center py-20 gap-4">
                                    <Loader2 className="w-12 h-12 animate-spin text-white" />
                                    <span className="text-xs tracking-widest text-neutral-500 uppercase">Searching Database...</span>
                                </div>
                            ) : (
                                <div className="space-y-px bg-white/10 border border-white/10">
                                    {searchResults.length > 0 ? (
                                        searchResults.map((job, index) => (
                                            <motion.div
                                                key={job._id || index}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: index * 0.05 }}
                                                className="group relative bg-black p-6 hover:bg-neutral-900/80 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                                            >
                                                <div className="flex-1">
                                                    <div className="flex items-baseline gap-4 mb-2">
                                                        <h3 className="text-xl font-bold text-white group-hover:text-neutral-200 transition-colors tracking-tight">
                                                            {job.jobTitle}
                                                        </h3>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-[10px] uppercase tracking-widest text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded-full">
                                                                {job.source}
                                                            </span>
                                                            <span className="text-[10px] uppercase tracking-widest text-neutral-600 border border-neutral-800 px-2 py-0.5 rounded-full">
                                                                {getDisplayDate(job)}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2 text-neutral-400 mb-4">
                                                        <Building2 className="w-4 h-4" />
                                                        <span className="font-medium text-sm">{job.companyName}</span>
                                                    </div>

                                                    <div className="flex flex-wrap gap-6 text-xs text-neutral-500 font-mono uppercase tracking-wider">
                                                        {job.location && (
                                                            <div className="flex items-center gap-2">
                                                                <MapPin className="w-3 h-3" />
                                                                <span>{job.location}</span>
                                                            </div>
                                                        )}
                                                        {job.experience && (
                                                            <div className="flex items-center gap-2">
                                                                <Briefcase className="w-3 h-3" />
                                                                <span>{job.experience}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="flex items-center">
                                                    {job.jobLink && (
                                                        <a
                                                            href={getFormattedLink(job, null)}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="relative px-8 py-3 bg-white text-black font-bold text-xs tracking-widest uppercase hover:bg-neutral-200 transition-colors overflow-hidden group/btn"
                                                        >
                                                            <span className="relative z-10 flex items-center gap-2">
                                                                Apply Now
                                                                <ExternalLink className="w-3 h-3" />
                                                            </span>
                                                        </a>
                                                    )}
                                                </div>

                                                {/* Hover Accent */}
                                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                                            </motion.div>
                                        ))
                                    ) : (
                                        <div className="bg-black p-20 text-center">
                                            <p className="text-neutral-500 uppercase tracking-widest text-sm">No results found for your query.</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    )}

                </AnimatePresence>
            </main >
        </div >
    );
};

export default Dashboard;
