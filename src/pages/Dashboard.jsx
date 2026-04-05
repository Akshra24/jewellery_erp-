import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import {
    TrendingUp, PackageSearch, IndianRupee, Hammer
} from 'lucide-react';
import {
    ResponsiveContainer, LineChart, Line, BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
    const [isLoading, setIsLoading] = useState(true);

    // Simulate network fetching delay
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    // Frame Motion Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        show: {
            opacity: 1, y: 0,
            transition: { type: "spring", stiffness: 300, damping: 24 }
        }
    };

    const statCards = [
        {
            title: "Live Silver Rate", value: "₹ 82,500 /kg",
            icon: TrendingUp, color: "text-blue-400", bgColor: "bg-blue-400/10",
            shadowGlow: "hover:shadow-[0_0_30px_rgba(96,165,250,0.15)]"
        },
        {
            title: "Total Stock", value: "452.8 kg",
            icon: PackageSearch, color: "text-emerald-400", bgColor: "bg-emerald-400/10",
            shadowGlow: "hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]"
        },
        {
            title: "Inventory Value", value: "₹ 3.73 Cr",
            icon: IndianRupee, color: "text-purple-400", bgColor: "bg-purple-400/10",
            shadowGlow: "hover:shadow-[0_0_30px_rgba(192,132,252,0.15)]"
        },
        {
            title: "Work in Progress", value: "18.5 kg",
            icon: Hammer, color: "text-orange-400", bgColor: "bg-orange-400/10",
            shadowGlow: "hover:shadow-[0_0_30px_rgba(251,146,60,0.15)]"
        }
    ];

    const silverRateData = [
        { day: 'Mon', rate: 81200 }, { day: 'Tue', rate: 81500 },
        { day: 'Wed', rate: 81100 }, { day: 'Thu', rate: 82000 },
        { day: 'Fri', rate: 81800 }, { day: 'Sat', rate: 82400 }, { day: 'Sun', rate: 82500 }
    ];

    const productionData = [
        { category: 'Chains', output: 14.5 }, { category: 'Rings', output: 8.2 },
        { category: 'Bracelets', output: 12.0 }, { category: 'Earrings', output: 5.4 },
        { category: 'Pendants', output: 4.1 },
    ];

    const recentActivities = [
        { id: '1', date: '05 Apr 2026', action: 'Inward Raw Silver', quantity: '+50.0 kg', status: 'Completed' },
        { id: '2', date: '05 Apr 2026', action: 'Issued to Karigar', quantity: '-10.5 kg', status: 'Processing' },
        { id: '3', date: '04 Apr 2026', action: 'Finished Goods Receipt', quantity: '+8.2 kg', status: 'Pending Review' },
        { id: '4', date: '03 Apr 2026', action: 'Scrap Melting Return', quantity: '+1.2 kg', status: 'Completed' },
        { id: '5', date: '02 Apr 2026', action: 'Issued to Karigar', quantity: '-25.0 kg', status: 'Processing' },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Completed': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{status}</span>;
            case 'Processing': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">{status}</span>;
            case 'Pending Review': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">{status}</span>;
            default: return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-500/10 text-slate-400 border border-slate-500/20">{status}</span>;
        }
    };

    const customTooltipStyle = {
        backgroundColor: '#1e293b', border: '1px solid #334155',
        borderRadius: '8px', color: '#f1f5f9'
    };

    // UI Loaders
    if (isLoading) {
        return (
            <DashboardLayout title="Dashboard Overview">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="glass-card p-6 h-[132px] flex flex-col justify-between border border-slate-700/50">
                            <div className="flex justify-between items-center">
                                <div className="h-4 w-24 bg-slate-700/50 rounded animate-pulse"></div>
                                <div className="h-10 w-10 bg-slate-700/50 rounded-lg animate-pulse"></div>
                            </div>
                            <div className="h-8 w-32 bg-slate-700/50 rounded animate-pulse mt-1"></div>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {[1, 2].map((i) => (
                        <div key={i} className="glass-card p-6 h-[410px] border border-slate-700/50 flex flex-col">
                            <div className="h-6 w-40 bg-slate-700/50 rounded animate-pulse mb-2"></div>
                            <div className="h-4 w-60 bg-slate-700/50 rounded animate-pulse mb-8"></div>
                            <div className="flex-1 w-full bg-slate-700/20 rounded animate-pulse"></div>
                        </div>
                    ))}
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout title="Dashboard Overview">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-8"
            >
                {/* Top Level Metric Cards Grid */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statCards.map((card, index) => {
                        const Icon = card.icon;
                        return (
                            <motion.div
                                whileHover={{ y: -4, scale: 1.01 }}
                                whileTap={{ scale: 0.98 }}
                                key={index}
                                className={`glass-card p-6 border border-slate-700/50 flex flex-col transition-shadow duration-300 ${card.shadowGlow}`}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-sm font-medium text-slate-400">{card.title}</h3>
                                    <div className={`p-2 rounded-lg ${card.bgColor}`}>
                                        <Icon className={`w-5 h-5 ${card.color}`} />
                                    </div>
                                </div>
                                <div className="mt-1">
                                    <p className="text-2xl font-bold text-white tracking-tight">{card.value}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Charts Grid Area */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    <div className="glass-card p-6 border border-slate-700/50 flex flex-col hover:shadow-[0_0_20px_rgba(0,0,0,0.2)] transition-all duration-300">
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-white">Silver Rate Trend</h3>
                            <p className="text-sm text-slate-400">Past 7 days market fluctuation (₹/kg)</p>
                        </div>
                        <div className="flex-1 w-full min-h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={silverRateData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis domain={['dataMin - 500', 'dataMax + 500']} stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={customTooltipStyle} itemStyle={{ color: '#60a5fa' }} />
                                    <Line type="monotone" dataKey="rate" name="Rate (₹)" stroke="#60a5fa" strokeWidth={3} dot={{ fill: '#60a5fa', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, fill: '#3b82f6' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass-card p-6 border border-slate-700/50 flex flex-col hover:shadow-[0_0_20px_rgba(0,0,0,0.2)] transition-all duration-300">
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-white">Production Output</h3>
                            <p className="text-sm text-slate-400">Total weight manufactured today (kg)</p>
                        </div>
                        <div className="flex-1 w-full min-h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={productionData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                    <XAxis dataKey="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={customTooltipStyle} itemStyle={{ color: '#c084fc' }} cursor={{ fill: '#334155', opacity: 0.4 }} />
                                    <Bar dataKey="output" name="Output (kg)" fill="#c084fc" radius={[4, 4, 0, 0]} barSize={32} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </motion.div>

                {/* Recent Activity Table */}
                <motion.div variants={itemVariants} className="glass-card flex flex-col border border-slate-700/50 hover:shadow-[0_0_20px_rgba(0,0,0,0.2)] transition-all duration-300">
                    <div className="p-6 border-b border-slate-700/50">
                        <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                        <p className="text-sm text-slate-400">Latest transactions and movements across the system</p>
                    </div>

                    <div className="w-full overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-800/30">
                                    <th className="py-4 px-6 text-sm font-semibold text-slate-300 whitespace-nowrap">Date</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-slate-300 whitespace-nowrap">Action</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-slate-300 whitespace-nowrap">Quantity</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-slate-300 whitespace-nowrap">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700/50">
                                {recentActivities.map((activity, index) => (
                                    <tr key={activity.id} className={`hover:bg-slate-700/30 transition-colors ${index % 2 === 0 ? 'bg-transparent' : 'bg-slate-800/20'}`}>
                                        <td className="py-4 px-6 text-sm text-slate-300 whitespace-nowrap">{activity.date}</td>
                                        <td className="py-4 px-6 text-sm text-white font-medium whitespace-nowrap">{activity.action}</td>
                                        <td className={`py-4 px-6 text-sm font-semibold whitespace-nowrap ${activity.quantity.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>{activity.quantity}</td>
                                        <td className="py-4 px-6 text-sm whitespace-nowrap">{getStatusBadge(activity.status)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

            </motion.div>
        </DashboardLayout>
    );
}
