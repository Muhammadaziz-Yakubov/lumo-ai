import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../lib/api';
import {
    ArrowLeft,
    Calendar,
    Clock,
    Edit3,
    Trash2,
    Star,
    History,
    ChevronRight,
    ShieldCheck,
    Layout,
    ExternalLink,
    Save,
    Sparkles,
    X
} from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { uz } from 'date-fns/locale';

export default function ProjectDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [editData, setEditData] = useState({ name: '', description: '', content: '' });
    const [activeTab, setActiveTab] = useState('info'); // info, history

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const { data } = await api.get(`/projects/${id}`);
                setProject(data);
                setEditData({ name: data.name, description: data.description, content: data.content });
            } catch (error) {
                toast.error("Loyiha yuklanmadi");
                navigate('/dashboard/projects');
            } finally {
                setLoading(false);
            }
        };
        fetchProject();
    }, [id, navigate]);

    const handleTogglePin = async () => {
        try {
            const { data } = await api.put(`/projects/${id}/pin`);
            setProject({ ...project, pinned: data.pinned });
            toast.success(data.pinned ? "Loyiha biriktirildi" : "Yulduzcha olib tashlandi");
        } catch (error) {
            toast.error("Xatolik yuz berdi");
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.put(`/projects/${id}`, editData);
            setProject(data);
            setEditing(false);
            toast.success("Muvaffaqiyatli saqlandi");
        } catch (error) {
            toast.error("Saqlashda xatolik");
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Loyihani o'chirishni tasdiqlaysizmi?")) return;
        try {
            await api.delete(`/projects/${id}`);
            toast.success("Loyiha o'chirildi");
            navigate('/dashboard/projects');
        } catch (error) {
            toast.error("O'chirishda xatolik");
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-500" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2.5 rounded-xl bg-dark-900 border border-dark-800 text-dark-400 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-white tracking-tight">{project.name}</h1>
                            <span className={`px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-widest border ${project.status === 'completed' ? 'bg-success/10 text-success border-success/20' : 'bg-primary-500/10 text-primary-400 border-primary-500/20'
                                }`}>
                                {project.status === 'completed' ? 'Bajarildi' : 'Jarayonda'}
                            </span>
                        </div>
                        <div className="flex items-center gap-4 mt-2">
                            <p className="text-sm text-dark-500 flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5" />
                                {format(new Date(project.createdAt), 'd MMMM, yyyy', { locale: uz })}
                            </p>
                            <p className="text-sm text-dark-500 flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" />
                                Oxirgi o'zgarish: {format(new Date(project.updatedAt), 'HH:mm')}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleTogglePin}
                        className={`p-3 rounded-xl border transition-all ${project.pinned
                            ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-500 shadow-lg shadow-yellow-500/10'
                            : 'bg-dark-900 border-dark-800 text-dark-400 hover:text-yellow-500'
                            }`}
                    >
                        <Star className={`w-5 h-5 ${project.pinned ? 'fill-yellow-500' : ''}`} />
                    </button>
                    <button
                        onClick={() => { setEditing(true); setEditData({ name: project.name, description: project.description, content: project.content }); }}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-dark-900 border border-dark-800 text-sm font-medium text-dark-100 hover:border-primary-500/50 transition-all"
                    >
                        <Edit3 className="w-4 h-4" />
                        Tahrirlash
                    </button>
                    <button
                        onClick={handleDelete}
                        className="p-3 rounded-xl bg-dark-900 border border-dark-800 text-red-500 hover:bg-red-500/10 hover:border-red-500/30 transition-all"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 p-1 rounded-2xl bg-dark-800/40 border border-dark-800 w-fit">
                {[
                    { id: 'info', label: 'Ma\'lumot', icon: Layout },
                    { id: 'history', label: 'Versiyalar tarixi', icon: History },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id
                            ? 'bg-dark-900 text-white shadow-xl ring-1 ring-white/5'
                            : 'text-dark-400 hover:text-dark-200 hover:bg-dark-800/50'
                            }`}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {activeTab === 'info' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main content */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 relative group overflow-hidden">
                            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:scale-110 transition-transform pointer-events-none">
                                <Sparkles className="w-64 h-64" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-primary-400" />
                                    Natija
                                </h3>
                                <div className="prose prose-invert max-w-none text-dark-200 leading-relaxed whitespace-pre-wrap">
                                    {project.result || "AI natijasi hali yaratilmagan."}
                                </div>
                            </div>
                        </div>

                        <div className="p-8 rounded-3xl bg-dark-800/30 border border-dark-800/50">
                            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-widest text-dark-500">Asosiy kontent</h3>
                            <div className="text-dark-400 text-sm leading-relaxed whitespace-pre-wrap">
                                {project.content || "Mazmuni bo'sh."}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar info */}
                    <div className="space-y-6">
                        <div className="p-6 rounded-3xl bg-dark-900 border border-dark-800 space-y-6">
                            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Tavsif</h3>
                            <p className="text-sm text-dark-400 leading-relaxed">
                                {project.description || "Tavsif berilmagan."}
                            </p>

                            <div className="pt-6 border-t border-dark-800 space-y-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-dark-500">Kreditlar ishlatildi</span>
                                    <span className="font-semibold text-white">{project.creditsUsed}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-dark-500">Versiyalar</span>
                                    <span className="font-semibold text-white">{project.versions?.length || 0}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-dark-500">Pinned</span>
                                    <span className={project.pinned ? 'text-yellow-500 font-bold' : 'text-dark-400'}>
                                        {project.pinned ? 'Ha' : "Yo'q"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-3xl bg-primary-600/10 border border-primary-500/20">
                            <h3 className="text-sm font-bold text-primary-400 uppercase tracking-widest mb-3">AI Model</h3>
                            <p className="text-xs text-dark-400 leading-relaxed">
                                Bu loyiha LUMA-v1 Engine orqali qayta ishlanmoqda. Sifat darajasi: Yuqori.
                            </p>
                            <button className="mt-4 w-full py-2.5 rounded-xl bg-dark-900 text-white text-xs font-semibold flex items-center justify-center gap-2 border border-dark-700 hover:border-primary-500 transition-all">
                                Qayta generatsiya
                                <ExternalLink className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                /* History Tab */
                <div className="space-y-4 max-w-4xl">
                    {project.versions?.length > 0 ? (
                        [...project.versions].reverse().map((version, i) => (
                            <div key={i} className="p-6 rounded-2xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-all">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-dark-800 flex items-center justify-center text-dark-400 font-bold text-xs">
                                            v{project.versions.length - i}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white">O'zgarish saqlandi</p>
                                            <p className="text-xs text-dark-500">{format(new Date(version.createdAt), 'd MMMM, HH:mm', { locale: uz })}</p>
                                        </div>
                                    </div>
                                    <button className="p-2 rounded-lg hover:bg-dark-800 text-primary-400 hover:text-primary-300 transition-colors">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                                <div className="text-sm text-dark-400 line-clamp-2">
                                    {version.result}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-20 text-center rounded-3xl border border-dashed border-dark-800">
                            <p className="text-dark-500">Hech qanday versiya topilmadi.</p>
                        </div>
                    )}
                </div>
            )}

            {/* Edit Modal / Aside */}
            {editing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setEditing(false)} />
                    <div className="relative w-full max-w-2xl bg-dark-900 border border-dark-800 rounded-3xl shadow-2xl overflow-hidden animate-fade-in">
                        <div className="p-6 border-b border-dark-800 flex items-center justify-between bg-dark-800/20">
                            <h2 className="text-xl font-bold text-white">Loyihani tahrirlash</h2>
                            <button onClick={() => setEditing(false)} className="p-2 rounded-lg hover:bg-dark-800 text-dark-500 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleUpdate} className="p-8 space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-dark-400">Loyiha nomi</label>
                                <input
                                    type="text"
                                    value={editData.name}
                                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                    className="w-full px-5 py-3 rounded-2xl bg-dark-800/50 border border-dark-800 text-white outline-none focus:border-primary-500/50 transition-colors"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-dark-400">Tavsif</label>
                                <textarea
                                    rows="3"
                                    value={editData.description}
                                    onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                                    className="w-full px-5 py-3 rounded-2xl bg-dark-800/50 border border-dark-800 text-white outline-none focus:border-primary-500/50 transition-colors resize-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-dark-400">Kontent</label>
                                <textarea
                                    rows="6"
                                    value={editData.content}
                                    onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                                    className="w-full px-5 py-3 rounded-2xl bg-dark-800/50 border border-dark-800 text-white outline-none focus:border-primary-500/50 transition-colors resize-none"
                                />
                            </div>
                            <div className="pt-4 flex gap-4">
                                <button type="submit" className="flex-1 py-4 rounded-2xl bg-primary-600 text-white font-bold hover:bg-primary-500 transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary-500/20">
                                    <Save className="w-5 h-5" />
                                    O'zgarishlarni saqlash
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
