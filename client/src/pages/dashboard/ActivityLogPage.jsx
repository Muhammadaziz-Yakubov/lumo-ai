import { useState, useEffect } from 'react';
import api from '../../lib/api';
import {
    Clock,
    ArrowLeft,
    Filter,
    RefreshCw,
    Projector,
    User as UserIcon,
    ShieldCheck,
    Zap,
    Star,
    Key,
    Trash2,
    Calendar
} from 'lucide-react';
import { format } from 'date-fns';
import { uz } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';

export default function ActivityLogPage() {
    const [activities, setActivities] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const navigate = useNavigate();

    const fetchActivities = async (pageNum = 1) => {
        setLoading(true);
        try {
            const { data } = await api.get(`/activities?limit=15&page=${pageNum}`);
            setActivities(data.activities);
            setPagination(data.pagination);
        } catch (error) {
            console.error("Xatolik:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchActivities(page);
    }, [page]);

    const getActivityIcon = (type) => {
        switch (type) {
            case 'project_created': return <Projector className="w-4 h-4 text-primary-400" />;
            case 'project_updated': return <RefreshCw className="w-4 h-4 text-blue-400" />;
            case 'project_deleted': return <Trash2 className="w-4 h-4 text-red-400" />;
            case 'project_pinned': return <Star className="w-4 h-4 text-yellow-500" />;
            case 'profile_updated': return <UserIcon className="w-4 h-4 text-purple-400" />;
            case 'password_changed': return <Key className="w-4 h-4 text-orange-400" />;
            case 'plan_upgraded': return <Zap className="w-4 h-4 text-yellow-400" />;
            default: return <Clock className="w-4 h-4 text-dark-400" />;
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2.5 rounded-xl bg-dark-900 border border-dark-800 text-dark-400 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Harakatlar tarixi</h1>
                        <p className="text-sm text-dark-400 mt-1">Hisobingizdagi barcha o'zgarishlar va amallar jurnali.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => fetchActivities(page)} className="p-2.5 rounded-xl bg-dark-900 border border-dark-800 text-dark-400 hover:text-white transition-colors">
                        <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                </div>
            </div>

            <div className="rounded-2xl border border-dark-800 bg-dark-900 overflow-hidden">
                {loading && activities.length === 0 ? (
                    <div className="p-20 text-center text-dark-500">Yuklanmoqda...</div>
                ) : activities.length > 0 ? (
                    <div className="divide-y divide-dark-800">
                        {activities.map((activity) => (
                            <div key={activity._id} className="p-6 flex gap-5 hover:bg-dark-800/50 transition-colors">
                                <div className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center flex-shrink-0">
                                    {getActivityIcon(activity.type)}
                                </div>
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium text-dark-100 leading-relaxed">
                                        {activity.description}
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <p className="text-xs text-dark-500 flex items-center gap-1.5">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {format(new Date(activity.createdAt), 'd MMMM, HH:mm', { locale: uz })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-20 text-center">
                        <p className="text-dark-500">Hozircha harakatlar tarixi mavjud emas.</p>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {pagination && pagination.pages > 1 && (
                <div className="flex items-center justify-center gap-4">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                        className="px-5 py-2 rounded-xl bg-dark-900 border border-dark-800 text-sm text-dark-400 hover:text-white disabled:opacity-30 transition-all font-medium"
                    >
                        Oldingi
                    </button>
                    <span className="text-sm text-dark-500 font-medium">
                        SAHIFA {page} / {pagination.pages}
                    </span>
                    <button
                        disabled={page === pagination.pages}
                        onClick={() => setPage(page + 1)}
                        className="px-5 py-2 rounded-xl bg-dark-900 border border-dark-800 text-sm text-dark-400 hover:text-white disabled:opacity-30 transition-all font-medium"
                    >
                        Keyingi
                    </button>
                </div>
            )}
        </div>
    );
}
