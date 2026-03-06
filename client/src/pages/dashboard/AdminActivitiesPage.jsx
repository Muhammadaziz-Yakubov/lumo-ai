import { useState, useEffect } from 'react';
import api from '../../lib/api';
import {
    Activity as ActivityIcon,
    History,
    Calendar,
    User,
    ShieldCheck,
    Zap,
    Star,
    Key,
    Trash2,
    Projector,
    RefreshCw
} from 'lucide-react';
import { format } from 'date-fns';
import { uz } from 'date-fns/locale';

export default function AdminActivitiesPage() {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchActivities = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/admin/activities');
            setActivities(data);
        } catch (error) {
            console.error("Xatolik:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchActivities();
    }, []);

    const getActivityIcon = (type) => {
        switch (type) {
            case 'project_created': return <Projector className="w-4 h-4 text-primary-400" />;
            case 'project_updated': return <RefreshCw className="w-4 h-4 text-blue-400" />;
            case 'project_deleted': return <Trash2 className="w-4 h-4 text-red-400" />;
            case 'project_pinned': return <Star className="w-4 h-4 text-yellow-500" />;
            case 'profile_updated': return <User className="w-4 h-4 text-purple-400" />;
            case 'password_changed': return <Key className="w-4 h-4 text-orange-400" />;
            case 'plan_upgraded': return <Zap className="w-4 h-4 text-yellow-400" />;
            case 'account_created': return <ShieldCheck className="w-4 h-4 text-success" />;
            default: return <ActivityIcon className="w-4 h-4 text-dark-400" />;
        }
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-dark-900/50 p-6 rounded-3xl border border-yellow-500/10 shadow-xl">
                <div>
                    <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
                        <History className="w-8 h-8 text-yellow-500" />
                        Global Activities
                    </h1>
                    <p className="text-dark-400 mt-1">Sistemadagi barcha foydalanuvchilarning real-vaqtdagi harakatlari.</p>
                </div>
                <button onClick={fetchActivities} className="px-6 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white font-bold hover:bg-dark-700 transition-all flex items-center gap-2">
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    Refresh Feed
                </button>
            </div>

            <div className="rounded-[2.5rem] border border-dark-800 bg-dark-900/40 backdrop-blur-md overflow-hidden shadow-2xl">
                {loading && activities.length === 0 ? (
                    <div className="p-20 text-center text-dark-500">Global log yuklanmoqda...</div>
                ) : activities.length > 0 ? (
                    <div className="divide-y divide-dark-800/50">
                        {activities.map((act) => (
                            <div key={act._id} className="p-7 flex gap-6 hover:bg-yellow-500/[0.01] transition-colors group">
                                <div className="w-12 h-12 rounded-2xl bg-dark-800 border border-dark-700/50 flex items-center justify-center flex-shrink-0 group-hover:border-yellow-500/30 transition-all">
                                    {getActivityIcon(act.type)}
                                </div>
                                <div className="flex-1 space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-black text-yellow-500 uppercase tracking-widest">{act.type.replace('_', ' ')}</span>
                                            <span className="w-1 h-1 rounded-full bg-dark-700" />
                                            <span className="text-xs font-bold text-dark-200">{act.userId?.name || 'Unknown User'}</span>
                                        </div>
                                        <span className="text-[10px] text-dark-500 font-bold uppercase tracking-widest bg-dark-800/80 px-2 py-0.5 rounded-md">
                                            {format(new Date(act.createdAt), 'HH:mm:ss')}
                                        </span>
                                    </div>
                                    <p className="text-sm font-medium text-dark-100 leading-relaxed max-w-3xl">
                                        <span className="text-yellow-500/80 font-bold">@{act.userId?.name.toLowerCase().replace(/\s/g, '')}</span> {act.description}
                                    </p>
                                    <div className="flex items-center gap-4 pt-1">
                                        <p className="text-[10px] text-dark-600 font-bold flex items-center gap-1.5 uppercase tracking-tighter">
                                            <Calendar className="w-3 h-3" />
                                            {format(new Date(act.createdAt), 'd MMMM, yyyy', { locale: uz })}
                                        </p>
                                        <p className="text-[10px] text-dark-600 font-bold uppercase tracking-tighter">
                                            ID: {act._id.slice(-8)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-20 text-center">
                        <p className="text-dark-500">Hozircha hech qanday harakat qayd etilmagan.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
