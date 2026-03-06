import { useState, useEffect } from 'react';
import api from '../../lib/api';
import {
    FolderKanban,
    Search,
    Plus,
    Star,
    ExternalLink
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ProjectSkeleton } from '../../components/LoadingSkeleton';
import EmptyState from '../../components/EmptyState';
import { format } from 'date-fns';
import { uz } from 'date-fns/locale';

export default function ProjectsPage() {
    const [searchParams] = useSearchParams();
    const searchInUrl = searchParams.get('search') || '';

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState(searchInUrl);
    const [activeFilter, setActiveFilter] = useState('all');

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/projects?search=${search}&pinned=${activeFilter === 'pinned'}`);
            setProjects(data);
        } catch (error) {
            toast.error("Loyihalarni yuklashda xatolik");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, [search, activeFilter]);

    useEffect(() => {
        setSearch(searchInUrl);
    }, [searchInUrl]);

    const handleTogglePin = async (id) => {
        try {
            const { data } = await api.put(`/projects/${id}/pin`);
            setProjects(projects.map(p => p._id === id ? { ...p, pinned: data.pinned } : p));
            toast.success(data.pinned ? "Yulduzcha qo'shildi" : "Olib tashlandi");
        } catch (error) {
            toast.error("Xatolik");
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                    <h1 className="text-2xl font-bold text-white">Mening loyihalarim</h1>
                    <p className="text-sm text-dark-400 mt-1">Siz yaratgan barcha loyihalar va ularning holati.</p>
                </div>
                <Link
                    to="/dashboard/create"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-500 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Yangi loyiha
                </Link>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Filters */}
                <div className="flex items-center gap-1 p-1 rounded-lg bg-dark-900 border border-dark-800 w-fit">
                    <button
                        onClick={() => setActiveFilter('all')}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeFilter === 'all' ? 'bg-dark-800 text-white' : 'text-dark-400 hover:text-dark-200'}`}
                    >
                        Barchasi
                    </button>
                    <button
                        onClick={() => setActiveFilter('pinned')}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${activeFilter === 'pinned' ? 'bg-yellow-500/10 text-yellow-500' : 'text-dark-400 hover:text-yellow-500'}`}
                    >
                        <Star className={`w-3.5 h-3.5 ${activeFilter === 'pinned' ? 'fill-yellow-500' : ''}`} />
                        Tanlanganlar
                    </button>
                </div>

                {/* Search */}
                <div className="relative w-full sm:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                    <input
                        type="text"
                        placeholder="Qidirish..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-lg bg-dark-900 border border-dark-800 text-sm text-white placeholder-dark-500 outline-none focus:border-dark-600 transition-colors"
                    />
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ProjectSkeleton />
                    <ProjectSkeleton />
                    <ProjectSkeleton />
                </div>
            ) : projects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <div
                            key={project._id}
                            className="group p-5 rounded-2xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors relative"
                        >
                            {/* Pin indicator inside card */}
                            <button
                                onClick={() => handleTogglePin(project._id)}
                                className={`absolute top-4 right-4 p-1.5 rounded-md transition-colors z-10 ${project.pinned
                                    ? 'bg-yellow-500/10 text-yellow-500'
                                    : 'text-dark-600 hover:text-yellow-500 opacity-0 group-hover:opacity-100'
                                    }`}
                            >
                                <Star className={`w-4 h-4 ${project.pinned ? 'fill-yellow-500' : ''}`} />
                            </button>

                            <Link to={`/dashboard/projects/${project._id}`} className="block">
                                <div className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-primary-400 mb-4">
                                    <FolderKanban className="w-5 h-5" />
                                </div>

                                <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-primary-400 transition-colors">{project.name}</h3>
                                <p className="text-sm text-dark-400 line-clamp-2 h-10">
                                    {project.description || "Hech qanday tavsif yo'q."}
                                </p>

                                <div className="flex items-center justify-between mt-6">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-1.5 h-1.5 rounded-full ${project.status === 'active' ? 'bg-green-500' : 'bg-dark-500'}`} />
                                        <span className="text-xs font-medium text-dark-400 capitalize">{project.status}</span>
                                    </div>
                                    <span className="text-xs text-dark-500">
                                        {format(new Date(project.createdAt), 'd MMM, yyyy', { locale: uz })}
                                    </span>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            ) : (
                <EmptyState
                    title={search ? "Qidiruv bo'yicha natija yo'q" : "Loyihalar topilmadi"}
                    desc={search ? `"${search}" so'zi bo'yicha hech narsa topilmadi.` : "Loyihalar yaratishni hoziroq boshlang."}
                    action={!search ? { label: "Yangi loyiha yaratish", to: "/dashboard/create", icon: Plus } : null}
                />
            )}
        </div>
    );
}
