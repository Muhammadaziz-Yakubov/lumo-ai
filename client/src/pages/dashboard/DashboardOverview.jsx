import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../lib/api';
import {
    FolderKanban,
    Zap,
    CreditCard,
    ArrowUpRight,
    Sparkles,
    Clock,
    ExternalLink,
    Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { StatsSkeleton, ProjectSkeleton } from '../../components/LoadingSkeleton';
import EmptyState from '../../components/EmptyState';
import { format } from 'date-fns';
import { uz } from 'date-fns/locale';

export default function DashboardOverview() {
    const { user, stats } = useAuth();
    const [recentProjects, setRecentProjects] = useState([]);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [projectsRes, activitiesRes] = await Promise.all([
                    api.get('/projects?limit=3'),
                    api.get('/activities?limit=5')
                ]);
                setRecentProjects(projectsRes.data);
                setActivities(activitiesRes.data.activities);
            } catch (error) {
                console.error("Xatolik:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="space-y-8">
                <StatsSkeleton />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <ProjectSkeleton />
                    <ProjectSkeleton />
                </div>
            </div>
        );
    }

    const statCards = [
        { label: 'Jami loyihalar', value: stats?.totalProjects || 0, icon: FolderKanban, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { label: 'Faol loyihalar', value: stats?.activeProjects || 0, icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
        { label: 'Qolgan kreditlar', value: user?.credits || 0, icon: CreditCard, color: 'text-primary-500', bg: 'bg-primary-500/10' },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome */}
            <div>
                <h1 className="text-2xl font-bold text-white mb-2">
                    Xush kelibsiz, {user?.name}! 👋
                </h1>
                <p className="text-sm text-dark-400">Platformadagi bugungi statistikangiz bilan tanishing.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {statCards.map((stat, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-dark-400">{stat.label}</p>
                            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Projects */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            Oxirgi loyihalar
                        </h2>
                        <Link to="/dashboard/projects" className="text-sm font-medium text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors">
                            Barchasi
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {recentProjects.length > 0 ? (
                            recentProjects.map((project) => (
                                <Link
                                    key={project._id}
                                    to={`/dashboard/projects/${project._id}`}
                                    className="block p-4 rounded-xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors group"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-primary-400">
                                                <FolderKanban className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-semibold text-white group-hover:text-primary-400 transition-colors">{project.name}</h3>
                                                <p className="text-xs text-dark-400 mt-1 capitalize">{project.status}</p>
                                            </div>
                                        </div>
                                        <ExternalLink className="w-4 h-4 text-dark-600 group-hover:text-dark-400 transition-colors" />
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <EmptyState
                                title="Hali loyihalar yo'q"
                                desc="Birinchi loyihangizni yarating va AI kuchini sinab ko'ring."
                                action={{ label: "Loyiha yaratish", to: "/dashboard/create", icon: Plus }}
                            />
                        )}
                    </div>
                </section>

                {/* Activity Log */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            Harakatlar tarixi
                        </h2>
                    </div>

                    <div className="rounded-xl border border-dark-800 bg-dark-900 p-2">
                        {activities.length > 0 ? (
                            <div className="divide-y divide-dark-800">
                                {activities.map((activity) => (
                                    <div key={activity._id} className="p-4 flex gap-4 transition-colors">
                                        <div className="w-2 h-2 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm text-dark-200">{activity.description}</p>
                                            <p className="text-xs text-dark-500 mt-1">
                                                {format(new Date(activity.createdAt), 'd MMMM, HH:mm', { locale: uz })}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-8 text-center">
                                <p className="text-sm text-dark-500">Hozircha harakatlar yo'q</p>
                            </div>
                        )}
                    </div>
                </section>
            </div>

            {/* Upgrade CTA */}
            {user?.plan === 'free' && (
                <section className="p-8 rounded-2xl bg-dark-900 border border-primary-500/20 flex flex-col items-center text-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-900/30 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-primary-400" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-2">Professional imkoniyatlarga ega bo'ling</h3>
                        <p className="text-sm text-dark-400">Pro rejaga o'ting va loyihalar sonidagi cheklovlarni unuting.</p>
                    </div>
                    <Link to="/dashboard/billing" className="mt-2 px-6 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-500 transition-colors">
                        Hozir yangilash
                    </Link>
                </section>
            )}
        </div>
    );
}
