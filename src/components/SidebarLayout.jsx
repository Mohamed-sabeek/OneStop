import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import {
    LayoutDashboard,
    FileText,
    Target,
    BookOpen,
    Map,
    User as UserIcon,
    LogOut
} from 'lucide-react';

function SidebarLayout() {
    const { user, loading, logout } = useUser();
    const navigate = useNavigate();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0B1120] text-gray-200 text-xl font-bold">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="h-12 w-12 border-4 border-secondary border-t-accent rounded-full animate-spin mb-4"></div>
                    Loading your career workspace...
                </div>
            </div>
        );
    }

    if (!user || (!user.profileCompleted && !user.aiReport)) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#0B1120]">
                <h2 className="text-2xl font-bold text-gray-100 mb-4 font-poppins">Your profile is incomplete</h2>
                <button onClick={() => navigate('/onboarding')} className="bg-secondary text-white px-6 py-2 rounded-md hover:bg-accent hover:text-primary transition-colors font-medium shadow-md">
                    Complete Onboarding
                </button>
            </div>
        );
    }

    const navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/career-report', label: 'Career Report', icon: FileText },
        { path: '/skills-gap', label: 'Skills Gap', icon: Target },
        { path: '/courses', label: 'Courses', icon: BookOpen },
        { path: '/roadmap', label: 'Roadmap', icon: Map },
        { path: '/profile', label: 'Profile', icon: UserIcon },
    ];

    return (
        <div className="min-h-screen flex bg-[#0B1120] text-white">
            {/* Sidebar Navigation */}
            <aside className="fixed left-0 top-0 h-screen w-64 bg-[#490B3D] text-white flex flex-col shadow-xl z-20">
                <div className="p-6 border-b border-white/10 flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-secondary to-accent flex items-center justify-center font-bold font-poppins text-white">
                        OS
                    </div>
                    <span className="text-xl font-bold font-poppins tracking-wide text-white">OneStop AI</span>
                </div>

                <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                    ? 'bg-white/10 text-accent font-medium shadow-sm'
                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                    }`}
                            >
                                <Icon size={20} className={isActive ? 'text-accent' : 'text-gray-400'} />
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="p-4 mt-auto border-t border-white/10">
                    <button
                        onClick={() => { logout(); navigate('/'); }}
                        className="w-full group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 hover:border-red-500/30 transition-all duration-300 shadow-lg hover:shadow-red-500/5"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                                <LogOut size={16} />
                            </div>
                            <span className="text-sm font-bold text-red-400 group-hover:text-red-300 transition-colors">Logout</span>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 duration-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
                        </div>
                    </button>
                    <p className="text-[10px] text-center text-white/20 font-bold uppercase tracking-[0.2em] mt-4">OneStop AI v1.0</p>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
                <div className="max-w-6xl mx-auto space-y-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

export default SidebarLayout;
