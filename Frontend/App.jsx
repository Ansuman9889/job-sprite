import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import JobRoles from './components/JobRoles';
import ResumeDemo from './components/ResumeDemo';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Dashboard from './components/Dashboard';
import ResumeGenerator from './components/ResumeGenerator';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30">
                    <CustomCursor />
                    <Routes>
                        <Route path="/" element={
                            <>
                                <Navbar />
                                <main>
                                    <Hero />
                                    <Features />
                                    <JobRoles />
                                    <ResumeDemo />
                                </main>
                                <Footer />
                            </>
                        } />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/resume-generator" element={
                            <ProtectedRoute>
                                <ResumeGenerator />
                            </ProtectedRoute>
                        } />
                    </Routes>
                </div>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
