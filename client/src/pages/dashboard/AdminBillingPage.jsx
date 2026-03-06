import { useState, useEffect } from 'react';
import api from '../../lib/api';
import {
    CreditCard,
    Search,
    Edit2,
    Check,
    X,
    Zap,
    Crown,
    Coins,
    ArrowUpRight,
    Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminBillingPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ plan: '', credits: 0 });
    const [saving, setSaving] = useState(false);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/admin/users?search=${search}`);
            setUsers(data.users);
        } catch (error) {
            toast.error("Ma'lumotlarni yuklashda xatolik");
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

    const startEditing = (user) => {
        setEditingId(user._id);
        setEditForm({ plan: user.plan, credits: user.credits });
    };

    const cancelEditing = () => {
        setEditingId(null);
    };

    const handleUpdate = async (id) => {
        try {
            setSaving(true);
            await api.put(`/admin/users/${id}/billing`, editForm);
            toast.success("Billing ma'lumotlari yangilandi");
            setEditingId(null);
            fetchUsers();
        } catch (error) {
            toast.error("Yangilashda xatolik");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-dark-900/50 p-7 rounded-[2rem] border border-yellow-500/10 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-[0.03] rotate-12">
                    <CreditCard className="w-40 h-40" />
                </div>
                <div className="relative z-10">
                    <h1 className="text-3xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
                        <CreditCard className="w-8 h-8 text-yellow-500" />
                        Billing Control
                    </h1>
                    <p className="text-dark-400 mt-1 font-medium">Foydalanuvchilarning hisobi va obunalarini boshqarish.</p>
                </div>
                <div className="relative z-10">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500 group-focus-within:text-yellow-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="User search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-12 pr-4 py-3 rounded-2xl bg-dark-950 border border-dark-800 text-sm text-white focus:border-yellow-500/50 outline-none w-64 transition-all"
                        />
                    </div>
                </div>
            </div>

            <div className="rounded-[2.5rem] border border-dark-800 bg-dark-900/40 overflow-hidden shadow-2xl backdrop-blur-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-dark-800 bg-dark-800/20">
                                <th className="px-8 py-5 text-[10px] font-black text-dark-500 uppercase tracking-[0.2em]">Foydalanuvchi</th>
                                <th className="px-8 py-5 text-[10px] font-black text-dark-500 uppercase tracking-[0.2em] text-center">Obuna Turi (Plan)</th>
                                <th className="px-8 py-5 text-[10px] font-black text-dark-500 uppercase tracking-[0.2em] text-center">Balans (Credits)</th>
                                <th className="px-8 py-5 text-[10px] font-black text-dark-500 uppercase tracking-[0.2em] text-right">Amallar</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-dark-800/50">
                            {users.map((u) => (
                                <tr key={u._id} className="hover:bg-yellow-500/[0.01] transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-11 h-11 rounded-2xl bg-dark-800 border border-dark-700 flex items-center justify-center text-yellow-500 font-black text-lg group-hover:border-yellow-500/30 transition-all">
                                                {u.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-white uppercase tracking-tight">{u.name}</p>
                                                <p className="text-xs text-dark-500 font-medium">{u.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        {editingId === u._id ? (
                                            <select
                                                value={editForm.plan}
                                                onChange={(e) => setEditForm({ ...editForm, plan: e.target.value })}
                                                className="bg-dark-950 border border-dark-700 rounded-xl px-4 py-2 text-xs font-bold text-white focus:border-yellow-500 outline-none"
                                            >
                                                <option value="free">FREE</option>
                                                <option value="pro">PRO</option>
                                                <option value="business">BUSINESS</option>
                                            </select>
                                        ) : (
                                            <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-2 ${u.plan === 'business' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                                                    u.plan === 'pro' ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' :
                                                        'bg-dark-800 text-dark-500'
                                                }`}>
                                                {u.plan === 'business' && <Crown className="w-3 h-3" />}
                                                {u.plan === 'pro' && <Zap className="w-3 h-3" />}
                                                {u.plan}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        {editingId === u._id ? (
                                            <div className="flex items-center justify-center gap-2">
                                                <Coins className="w-4 h-4 text-yellow-500" />
                                                <input
                                                    type="number"
                                                    value={editForm.credits}
                                                    onChange={(e) => setEditForm({ ...editForm, credits: parseInt(e.target.value) || 0 })}
                                                    className="w-24 bg-dark-950 border border-dark-700 rounded-xl px-4 py-2 text-xs font-bold text-white focus:border-yellow-500 outline-none text-center"
                                                />
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-center gap-2">
                                                <Coins className="w-3.5 h-3.5 text-yellow-500/60" />
                                                <span className="text-sm font-black text-white tracking-widest">{u.credits?.toLocaleString() || 0}</span>
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        {editingId === u._id ? (
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleUpdate(u._id)}
                                                    disabled={saving}
                                                    className="p-2.5 rounded-xl bg-success/10 text-success hover:bg-success/20 transition-all border border-success/20"
                                                >
                                                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                                </button>
                                                <button
                                                    onClick={cancelEditing}
                                                    className="p-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-all border border-red-500/20"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => startEditing(u)}
                                                className="p-2.5 rounded-xl bg-dark-800 text-dark-400 hover:text-white hover:bg-dark-700 transition-all border border-dark-700/50"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {loading && (
                    <div className="p-20 text-center">
                        <Loader2 className="w-10 h-10 text-yellow-500 animate-spin mx-auto mb-4" />
                        <p className="text-dark-500 font-bold uppercase tracking-widest text-xs">Sincronizing data...</p>
                    </div>
                )}

                {!loading && users.length === 0 && (
                    <div className="p-20 text-center">
                        <p className="text-dark-500 font-bold uppercase tracking-widest text-xs">Foydalanuvchilar topilmadi</p>
                    </div>
                )}
            </div>
        </div>
    );
}
