import React, { useState } from 'react';
import {
    LayoutDashboard,
    Package,
    Factory,
    Users,
    FileBarChart,
    LogOut,
    User,
    Menu
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function DashboardLayout({ children, title = "Dashboard" }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const sidebarLinks = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Inventory', path: '/inventory', icon: Package },
        { name: 'Production', path: '/production', icon: Factory },
        { name: 'Labour', path: '/labour', icon: Users },
        { name: 'Reports', path: '/reports', icon: FileBarChart },
    ];

    const handleLogout = () => {
        // Perform any logout logic here (clear tokens, etc.)
        navigate('/');
    };

    return (
        <div className="flex h-screen bg-slate-900 overflow-hidden text-slate-200 font-sans">

            {/* Mobile Sidebar Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-20 lg:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar Navigation */}
            <aside
                className={`fixed inset-y-0 left-0 z-30 w-64 border-r border-slate-700/50 bg-slate-800/80 backdrop-blur-md transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="flex items-center h-16 px-6 border-b border-slate-700/50">
                    <div className="w-8 h-8 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center mr-3">
                        <Factory className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">ERP Jewel Suite</span>
                </div>

                <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
                    {sidebarLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        const Icon = link.icon;
                        return (
                            <button
                                key={link.name}
                                onClick={() => {
                                    navigate(link.path);
                                    setIsMobileMenuOpen(false);
                                }}
                                className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 group ${isActive
                                        ? 'bg-indigo-500/10 text-indigo-400 font-medium'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 mr-3 transition-colors ${isActive ? 'text-indigo-400' : 'group-hover:text-slate-200'}`} />
                                {link.name}
                            </button>
                        )
                    })}
                </nav>
            </aside>

            {/* Main Content Viewport */}
            <div className="flex-1 flex flex-col min-w-0">

                {/* Topbar */}
                <header className="h-16 flex items-center bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50 px-4 sm:px-6 z-10 transition-all">
                    <button
                        className="lg:hidden p-2 mr-3 text-slate-400 hover:text-slate-200 rounded-md hover:bg-slate-700/50 transition-colors"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <Menu className="w-6 h-6" />
                    </button>

                    <h1 className="text-lg font-semibold text-slate-200 truncate flex-1">
                        {title}
                    </h1>

                    <div className="flex items-center space-x-3 sm:space-x-4">
                        <button className="flex items-center space-x-2 text-sm text-slate-400 hover:text-slate-200 transition-colors p-2 rounded-lg hover:bg-slate-800">
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600">
                                <User className="w-4 h-4" />
                            </div>
                            <span className="hidden sm:inline-block font-medium">Admin Profile</span>
                        </button>

                        <div className="h-6 w-px bg-slate-700 mx-2 hidden sm:block"></div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center text-sm text-slate-400 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-slate-800/50 group"
                            title="Logout"
                        >
                            <LogOut className="w-5 h-5 group-hover:block transition-transform group-hover:scale-110" />
                            <span className="hidden sm:inline-block ml-2 font-medium">Logout</span>
                        </button>
                    </div>
                </header>

                {/* Dynamic Empty Area for Children */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-900/50 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 pointer-events-none"></div>
                    <div className="relative z-10 h-full">
                        {children}
                    </div>
                </main>
            </div>

        </div>
    );
}
