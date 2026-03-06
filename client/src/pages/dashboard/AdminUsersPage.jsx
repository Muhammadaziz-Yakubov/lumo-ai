import { useState, useEffect } from 'react';
import api from '../../lib/api';
import {
    Users as UsersIcon,
    Search,
    Trash2,
    ShieldCheck,
    Filter,
    ArrowUpDown,
    Download
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminUsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/admin/users?search=${search}`);
            setUsers(data.users);
        } catch (error) {
            toast.error("Foydalanuvchilarni yuklashda xatolik");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchUsers();
        }, 300);
        return () => clearTimeout(timer);
    }, [search]);

    const handleDeleteUser = async (id) => {
        if (!window.confirm("Foydalanuvchini o'chirishni tasdiqlaysizmi?")) return;
        try {
            await api.delete(`/admin/users/${id}`);
            setUsers(users.filter(u => u._id !== id));
            toast.success("Foydalanuvchi o'chirildi");
        } catch (error) {
            toast.error("Xatolik");
        }
    };

    if (loading && users.length === 0) {
        return <div className="flex items-center justify-center min-h-[400px] text-dark-500">Yuklanmoqda...</div>;
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-dark-900/50 p-6 rounded-3xl border border-yellow-500/10 shadow-xl">
                <div>
                    <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
                        <UsersIcon className="w-8 h-8 text-yellow-500" />
                        User Management
                    </h1>
                    <p className="text-dark-400 mt-1">Sistemadagi barcha foydalanuvchilarni boshqarish va nazorat qilish.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="p-3 rounded-xl bg-dark-800 border border-dark-700 text-dark-300 hover:text-white transition-all">
                        <Download className="w-5 h-5" />
                    </button>
                    <button className="px-6 py-3 rounded-xl bg-yellow-500 text-dark-950 font-bold hover:bg-yellow-400 transition-all shadow-lg shadow-yellow-500/20">
                        Add New User
                    </button>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative w-full sm:w-96 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-dark-500 group-focus-within:text-yellow-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search by name, email or ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-dark-900 border border-dark-800 text-sm text-white placeholder-dark-600 outline-none focus:border-yellow-500/50 focus:ring-4 focus:ring-yellow-500/5 transition-all"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex p-1 rounded-xl bg-dark-900 border border-dark-800">
                        <button className="px-4 py-2 rounded-lg bg-dark-800 text-white text-xs font-bold uppercase tracking-wider">All</button>
                        <button className="px-4 py-2 rounded-lg text-dark-500 hover:text-dark-200 text-xs font-bold uppercase tracking-wider">Pro</button>
                        <button className="px-4 py-2 rounded-lg text-dark-500 hover:text-dark-200 text-xs font-bold uppercase tracking-wider">Admins</button>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto rounded-[2rem] border border-dark-800 bg-dark-900/40 backdrop-blur-md shadow-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-dark-800 bg-yellow-500/[0.02]">
                            <th className="px-8 py-5 text-[11px] font-black text-dark-500 uppercase tracking-[0.2em]">Foydalanuvchi</th>
                            <th className="px-8 py-5 text-[11px] font-black text-dark-500 uppercase tracking-[0.2em] text-center">Plan</th>
                            <th className="px-8 py-5 text-[11px] font-black text-dark-500 uppercase tracking-[0.2em] text-center">Loyihalar</th>
                            <th className="px-8 py-5 text-[11px] font-black text-dark-500 uppercase tracking-[0.2em] text-center">Kreditlar</th>
                            <th className="px-8 py-5 text-[11px] font-black text-dark-500 uppercase tracking-[0.2em] text-right">Amallar</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-800/50">
                        {users.map((u) => (
                            <tr key={u._id} className="hover:bg-yellow-500/[0.015] transition-colors group">
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-4">
                                        <div className="relative">
                                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-dark-800 to-dark-700 p-[1px] shadow-lg">
                                                <div className="w-full h-full rounded-[14px] bg-dark-900 flex items-center justify-center text-yellow-500 font-black text-sm">
                                                    {u.name.charAt(0)}
                                                </div>
                                            </div>
                                            {u.role === 'admin' && (
                                                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg border-2 border-dark-950">
                                                    <ShieldCheck className="w-3 h-3 text-dark-950" />
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white group-hover:text-yellow-500 transition-colors uppercase tracking-tight">{u.name}</p>
                                            <p className="text-[11px] text-dark-500 font-medium">{u.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-center">
                                    <span className={`inline-flex px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${u.plan === 'pro' ? 'bg-primary-500/10 text-primary-400 border-primary-500/20' :
                                        u.plan === 'business' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20 shadow-lg shadow-yellow-500/10' : 'bg-dark-800 text-dark-500 border-transparent'
                                        }`}>
                                        {u.plan}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-center">
                                    <span className="text-sm font-bold text-dark-200 bg-dark-800/50 px-3 py-1 rounded-lg border border-dark-700/50">
                                        {u.projectCount}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-center">
                                    <span className="text-xs font-bold text-yellow-500/80">
                                        {u.credits?.toLocaleString()} cr
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-2.5 rounded-xl bg-dark-800/50 text-dark-500 hover:text-white hover:bg-dark-700 transition-all">
                                            <ArrowUpDown className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteUser(u._id)}
                                            disabled={u.role === 'admin'}
                                            className={`p-2.5 rounded-xl transition-all ${u.role === 'admin' ? 'opacity-20 cursor-not-allowed' : 'bg-red-500/5 text-dark-600 hover:text-red-500 hover:bg-red-500/10'}`}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-between items-center px-8 py-4 bg-dark-900/30 rounded-2xl border border-dark-800">
                <p className="text-xs text-dark-500 font-medium">Showing <span className="text-white">{users.length}</span> active users in this section</p>
                <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-xl bg-dark-800 text-dark-400 text-xs font-bold disabled:opacity-30" disabled>Previous</button>
                    <button className="px-4 py-2 rounded-xl bg-dark-800 text-dark-400 text-xs font-bold hover:bg-dark-700 hover:text-white transition-all">Next Page</button>
                </div>
            </div>
        </div>
    );
}
