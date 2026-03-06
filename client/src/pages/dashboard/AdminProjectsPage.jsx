import { useState, useEffect } from 'react';
import api from '../../lib/api';
import {
    FolderKanban,
    Search,
    Trash2,
    ExternalLink,
    Calendar,
    Cpu,
    X,
    Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { uz } from 'date-fns/locale';

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedProject, setSelectedProject] = useState(null);
    const [detailsLoading, setDetailsLoading] = useState(false);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/admin/projects?search=${search}`);
            setProjects(data.projects);
        } catch (error) {
            toast.error("Loyihalarni yuklashda xatolik");
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetails = async (id) => {
        try {
            setDetailsLoading(true);
            const { data } = await api.get(`/admin/projects/${id}`);
            setSelectedProject(data);
        } catch (error) {
            toast.error("Ma'lumotlarni yuklashda xatolik");
        } finally {
            setDetailsLoading(false);
        }
    };

    const handleDeleteProject = async (id) => {
        if (!window.confirm("Loyihani butunlay o'chirishni tasdiqlaysizmi?")) return;
        try {
            await api.delete(`/admin/projects/${id}`);
            toast.success("Loyiha o'chirildi");
            fetchProjects();
            if (selectedProject?._id === id) setSelectedProject(null);
        } catch (error) {
            toast.error("O'chirishda xatolik");
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchProjects();
        }, 300);
        return () => clearTimeout(timer);
    }, [search]);

    if (loading && projects.length === 0) {
        return <div className="flex items-center justify-center min-h-[400px] text-dark-500 font-bold uppercase tracking-widest text-xs">Loyihalar yuklanmoqda...</div>;
    }

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-dark-900/50 p-6 rounded-3xl border border-yellow-500/10 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-[0.03] rotate-12">
                    <FolderKanban className="w-40 h-40" />
                </div>
                <div className="relative z-10">
                    <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
                        <Cpu className="w-8 h-8 text-yellow-500" />
                        System Projects
                    </h1>
                    <p className="text-dark-400 mt-1">Platformadagi barcha foydalanuvchilar tomonidan yaratilgan loyihalar.</p>
                </div>
                <div className="flex items-center gap-4 relative z-10">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500 group-focus-within:text-yellow-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-dark-950/50 border border-dark-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:border-yellow-500/50 outline-none w-64 transition-all"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div
                        key={project._id}
                        className="group p-6 rounded-[2rem] bg-dark-900/60 border border-dark-800 hover:border-yellow-500/30 hover:shadow-2xl hover:shadow-yellow-500/5 transition-all relative overflow-hidden"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-dark-800 flex items-center justify-center text-yellow-500 group-hover:scale-110 transition-transform">
                                <FolderKanban className="w-6 h-6" />
                            </div>
                            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${project.status === 'active' ? 'bg-success/10 text-success' : 'bg-dark-800 text-dark-500'
                                }`}>
                                {project.status}
                            </span>
                        </div>

                        <h3 className="text-lg font-black text-white mb-2 line-clamp-1 group-hover:text-yellow-500 transition-colors uppercase tracking-tight">
                            {project.name}
                        </h3>

                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-6 h-6 rounded-lg bg-dark-800 flex items-center justify-center text-[10px] font-bold text-dark-400 font-black">
                                {project.userId?.name.charAt(0)}
                            </div>
                            <p className="text-xs text-dark-500 font-medium truncate">
                                Owner: <span className="text-dark-200">{project.userId?.name || 'Unknown'}</span>
                            </p>
                        </div>

                        <div className="space-y-3 pt-5 border-t border-dark-800/50">
                            <div className="flex items-center justify-between text-[11px]">
                                <span className="text-dark-500 flex items-center gap-1.5 uppercase font-bold tracking-widest">
                                    <Calendar className="w-3.5 h-3.5" /> Created
                                </span>
                                <span className="text-dark-200 font-bold">
                                    {format(new Date(project.createdAt), 'd-MMM, yyyy', { locale: uz })}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 flex items-center gap-2">
                            <button
                                onClick={() => handleViewDetails(project._id)}
                                className="flex-1 py-2.5 rounded-xl bg-dark-800 text-white text-xs font-bold hover:bg-dark-700 transition-all flex items-center justify-center gap-2"
                            >
                                <ExternalLink className="w-3.5 h-3.5" /> Details
                            </button>
                            <button
                                onClick={() => handleDeleteProject(project._id)}
                                className="p-2.5 rounded-xl bg-red-500/5 text-dark-600 hover:text-red-500 hover:bg-red-500/10 transition-all"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Details Modal */}
            {selectedProject && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-dark-950/80 backdrop-blur-md animate-fade-in">
                    <div className="w-full max-w-2xl bg-dark-900 border border-yellow-500/20 rounded-[2.5rem] overflow-hidden shadow-2xl">
                        <div className="p-8 border-b border-dark-800 bg-yellow-500/5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-yellow-500 flex items-center justify-center shadow-lg shadow-yellow-500/20">
                                    <FolderKanban className="w-6 h-6 text-dark-950" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Project Details</h2>
                                    <p className="text-xs text-yellow-500/70 font-bold uppercase tracking-widest">System Asset ID: {selectedProject._id}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="p-2 rounded-xl bg-dark-800 text-dark-400 hover:text-white transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="p-8 space-y-8">
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-dark-500 uppercase tracking-widest">Project Name</p>
                                    <p className="text-lg font-bold text-white uppercase">{selectedProject.name}</p>
                                </div>
                                <div className="space-y-1 text-right">
                                    <p className="text-[10px] font-black text-dark-500 uppercase tracking-widest">Owner</p>
                                    <p className="text-lg font-bold text-white">{selectedProject.userId?.name}</p>
                                    <p className="text-xs text-dark-500">{selectedProject.userId?.email}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="p-4 rounded-2xl bg-dark-800/50 border border-dark-700">
                                    <p className="text-[10px] font-black text-dark-500 uppercase mb-2">Status</p>
                                    <span className="text-xs font-black text-success uppercase">{selectedProject.status}</span>
                                </div>
                                <div className="p-4 rounded-2xl bg-dark-800/50 border border-dark-700 text-center">
                                    <p className="text-[10px] font-black text-dark-500 uppercase mb-2">Plan</p>
                                    <span className="text-xs font-black text-yellow-500 uppercase underline decoration-yellow-500/20">{selectedProject.userId?.plan}</span>
                                </div>
                                <div className="p-4 rounded-2xl bg-dark-800/50 border border-dark-700 text-right">
                                    <p className="text-[10px] font-black text-dark-500 uppercase mb-2">Created</p>
                                    <span className="text-xs font-bold text-white">{format(new Date(selectedProject.createdAt), 'dd.MM.yyyy')}</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <p className="text-[10px] font-black text-dark-500 uppercase tracking-widest">Description</p>
                                <div className="p-5 rounded-2xl bg-dark-950 border border-dark-800 italic text-dark-300 text-sm leading-relaxed">
                                    {selectedProject.description || "Tavsif berilmagan."}
                                </div>
                            </div>

                            <div className="pt-4 flex gap-4">
                                <button className="flex-1 py-4 rounded-2xl bg-yellow-500 text-dark-950 font-black text-xs uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/10 active:scale-95 transition-transform">
                                    Access Project Files
                                </button>
                                <button
                                    onClick={() => handleDeleteProject(selectedProject._id)}
                                    className="px-6 py-4 rounded-2xl bg-red-500/10 text-red-500 font-bold text-xs uppercase hover:bg-red-500/20 transition-all border border-red-500/20"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
