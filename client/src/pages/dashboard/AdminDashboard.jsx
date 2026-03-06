import { useState, useEffect } from 'react';
import api from '../../lib/api';
import {
    Users,
    FolderKanban,
    DollarSign,
    TrendingUp,
    Search,
    Trash2,
    Crown,
    Activity as ActivityIcon,
    ArrowUpRight,
    Users as UsersGroup,
    Briefcase,
    Zap
} from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { uz } from 'date-fns/locale';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, activityRes] = await Promise.all([
                    api.get('/admin/stats'),
                    api.get('/admin/activities')
                ]);
                setStats(statsRes.data);
                setActivities(activityRes.data.slice(0, 5));
            } catch (error) {
                toast.error("Admin ma'lumotlari yuklanmadi");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div className="flex items-center justify-center min-h-[400px] text-dark-500">Admin paneli yuklanmoqda...</div>;
    }

    const statCards = [
        { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-500', trend: '+12%' },
        { label: 'System Projects', value: stats.totalProjects, icon: FolderKanban, color: 'text-yellow-500', trend: '+5%' },
        { label: 'Revenue (USD)', value: `$${stats.revenue.toLocaleString()}`, icon: DollarSign, color: 'text-success', trend: '+18%' },
        { label: 'User Growth', value: `${stats.userGrowth}%`, icon: TrendingUp, color: 'text-primary-500', trend: '+2%' },
    ];

    return (
        <div className="space-y-10 animate-fade-in pb-20">
            {/* Header section with royal gold theme */}
            <div className="relative p-10 rounded-[2.5rem] bg-gradient-to-br from-yellow-500/10 via-dark-900 to-yellow-900/10 border border-yellow-500/20 overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-12 opacity-[0.05] grayscale brightness-200">
                    <Crown className="w-64 h-64 rotate-12" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-3xl bg-yellow-500 flex items-center justify-center shadow-lg shadow-yellow-500/20">
                            <Crown className="w-8 h-8 text-dark-950 font-bold" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter uppercase">
                                System <span className="text-yellow-500 italic">Control</span>
                            </h1>
                            <p className="text-dark-400 font-medium tracking-wide">Tizim holati va global boshqaruv markazi.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <Link to="/admin/users" className="px-6 py-3 rounded-2xl bg-yellow-500 text-dark-950 font-black text-xs uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/10">
                            Manage Users
                        </Link>
                        <Link to="/admin/projects" className="px-6 py-3 rounded-2xl bg-dark-800 text-white font-black text-xs uppercase tracking-widest hover:bg-dark-700 transition-all">
                            View Projects
                        </Link>
                    </div>
                </div>
            </div>

            {/* Premium Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, i) => (
                    <div key={i} className="p-7 rounded-[2rem] bg-dark-900/50 border border-dark-800 backdrop-blur-sm hover:border-yellow-500/20 transition-all group overflow-hidden relative shadow-lg">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-125 transition-transform duration-500">
                            <stat.icon className="w-16 h-16" />
                        </div>
                        <div className={`w-12 h-12 rounded-2xl bg-dark-800 flex items-center justify-center mb-5 ${stat.color} group-hover:scale-110 transition-transform`}>
                            <stat.icon className="w-5 h-5 font-bold" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-dark-500 uppercase tracking-[0.2em]">{stat.label}</p>
                            <div className="flex items-end gap-3 mt-1.5">
                                <p className="text-3xl font-black text-white tracking-tighter">{stat.value}</p>
                                <span className="text-[10px] font-black text-success mb-1 py-0.5 px-2 rounded-lg bg-success/10 border border-success/20">
                                    {stat.trend}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                {/* Secondary Stats/Chart Area Mockup */}
                <div className="xl:col-span-2 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-8 rounded-[2rem] bg-dark-900/40 border border-dark-800 hover:border-yellow-500/10 transition-colors shadow-lg">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-lg font-black text-white uppercase tracking-tighter flex items-center gap-3">
                                    <UsersGroup className="w-5 h-5 text-yellow-500" />
                                    Subscription Plans
                                </h3>
                                <div className="text-[10px] font-bold text-dark-500">Distribution</div>
                            </div>
                            <div className="space-y-6">
                                {[
                                    { name: 'Business', count: stats.businessUsers, color: 'bg-yellow-500', icon: Crown },
                                    { name: 'Pro', count: stats.proUsers, color: 'bg-primary-500', icon: Zap },
                                    { name: 'Free', count: stats.totalUsers - stats.proUsers - stats.businessUsers, color: 'bg-dark-700', icon: Users },
                                ].map((plan, i) => (
                                    <div key={i} className="space-y-2.5">
                                        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                                            <span className="text-dark-400 flex items-center gap-2">
                                                <plan.icon className="w-3.5 h-3.5" /> {plan.name}
                                            </span>
                                            <span className="text-white">{Math.round((plan.count / stats.totalUsers) * 100)}%</span>
                                        </div>
                                        <div className="h-2 rounded-full bg-dark-800 overflow-hidden border border-dark-700/50">
                                            <div
                                                className={`h-full rounded-full ${plan.color} shadow-lg shadow-${plan.color}/20`}
                                                style={{ width: `${(plan.count / stats.totalUsers) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 rounded-[2rem] bg-dark-900/40 border border-dark-800 hover:border-yellow-500/10 transition-colors shadow-lg">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-lg font-black text-white uppercase tracking-tighter flex items-center gap-3">
                                    <Briefcase className="w-5 h-5 text-yellow-500" />
                                    Project Velocity
                                </h3>
                                <span className="text-[10px] font-black text-yellow-500/60 uppercase">System Load</span>
                            </div>
                            <div className="flex items-center justify-center py-6">
                                <div className="relative w-40 h-40">
                                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                        <path
                                            className="stroke-dark-800 fill-none"
                                            strokeWidth="3"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                        <path
                                            className="stroke-yellow-500 fill-none"
                                            strokeDasharray="75, 100"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-3xl font-black text-white">75%</span>
                                        <span className="text-[10px] font-black text-dark-500 uppercase leading-none">Optimal</span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-center text-xs text-dark-500 font-medium px-4">Loyihalar yaratish sur'ati o'tgan haftaga nisbatan <span className="text-yellow-500">22% ga uste</span>.</p>
                        </div>
                    </div>

                    {/* Quick Access Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: 'Users', path: '/admin/users', color: 'bg-blue-500/10 text-blue-500' },
                            { label: 'Projects', path: '/admin/projects', color: 'bg-yellow-500/10 text-yellow-500' },
                            { label: 'Logs', path: '/admin/activities', color: 'bg-primary-500/10 text-primary-500' },
                            { label: 'Settings', path: '/admin/settings', color: 'bg-dark-800 text-dark-400' },
                        ].map((link, i) => (
                            <Link
                                key={i}
                                to={link.path}
                                className={`flex flex-col items-center justify-center p-6 rounded-3xl border border-dark-800 hover:border-yellow-500/30 transition-all gap-3 bg-dark-900/30 shadow-md group`}
                            >
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${link.color} group-hover:scale-110 transition-transform`}>
                                    <ArrowUpRight className="w-5 h-5" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-dark-400 group-hover:text-white transition-colors">{link.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Global Activity Mini Feed */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                            <ActivityIcon className="w-5 h-5 text-yellow-500" />
                            Live Feed
                        </h2>
                        <Link to="/admin/activities" className="p-2 rounded-xl bg-dark-800 text-dark-500 hover:text-white transition-all">
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="rounded-[2.5rem] border border-dark-800 bg-dark-950/50 p-6 space-y-6 max-h-[640px] overflow-y-auto custom-scrollbar shadow-2xl">
                        {activities.map((act) => (
                            <div key={act._id} className="relative pl-6 border-l-2 border-dark-800 hover:border-yellow-500/50 transition-colors py-1 group">
                                <div className="absolute top-2 -left-[5px] w-2 h-2 rounded-full bg-dark-800 border border-dark-700 group-hover:bg-yellow-500 transition-colors" />
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-[10px] font-black text-yellow-500 uppercase tracking-widest">{act.type}</span>
                                    <span className="text-[10px] text-dark-600 font-bold">{format(new Date(act.createdAt), 'HH:mm')}</span>
                                </div>
                                <p className="text-xs text-dark-200 font-bold leading-relaxed mb-2 uppercase tracking-tight">
                                    <span className="text-white">@{act.userId.name.split(' ')[0]}</span>: {act.description}
                                </p>
                                <span className="text-[10px] text-dark-600 font-bold flex items-center gap-1 uppercase tracking-widest">
                                    <ActivityIcon className="w-3 h-3" /> System Event
                                </span>
                            </div>
                        ))}
                        <Link to="/admin/activities" className="block w-full text-center py-4 rounded-2xl bg-dark-800/50 border border-dark-800 text-[10px] font-black text-dark-500 uppercase tracking-[0.2em] hover:text-white hover:bg-dark-800 transition-all">
                            View Full History
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
