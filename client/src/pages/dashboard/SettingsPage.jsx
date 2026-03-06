import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../lib/api';
import {
    User as UserIcon,
    Lock,
    Trash2,
    Loader2,
    Save,
    Calendar,
    Sparkles,
    ShieldCheck,
    Mail,
    Zap,
    Camera
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { uz } from 'date-fns/locale';
import LanguageSwitcher from '../../components/public/LanguageSwitcher';

export default function SettingsPage() {
    const { user, stats, logout, loadProfile } = useAuth();
    const navigate = useNavigate();

    const [nameForm, setNameForm] = useState({ name: user?.name || '', avatar: user?.avatar || '' });
    const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [savingName, setSavingName] = useState(false);
    const [savingPassword, setSavingPassword] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const handleNameUpdate = async (e) => {
        e.preventDefault();
        if (!nameForm.name) {
            toast.error("Ismni kiriting");
            return;
        }
        setSavingName(true);
        try {
            await api.put('/auth/update-profile', {
                name: nameForm.name,
                avatar: nameForm.avatar
            });
            await loadProfile();
            toast.success('Profil yangilandi');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Xatolik yuz berdi');
        } finally {
            setSavingName(false);
        }
    };

    const handlePasswordUpdate = async (e) => {
        e.preventDefault();
        if (!passwordForm.currentPassword || !passwordForm.newPassword) {
            toast.error("Barcha maydonlarni to'ldiring");
            return;
        }
        if (passwordForm.newPassword.length < 6) {
            toast.error("Yangi parol kamida 6 ta belgidan iborat bo'lishi kerak");
            return;
        }
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            toast.error('Yangi parollar mos kelmadi');
            return;
        }
        setSavingPassword(true);
        try {
            await api.put('/auth/update-password', {
                currentPassword: passwordForm.currentPassword,
                newPassword: passwordForm.newPassword,
            });
            toast.success('Parol yangilandi');
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Xatolik yuz berdi');
        } finally {
            setSavingPassword(false);
        }
    };

    const handleDeleteAccount = async () => {
        setDeleting(true);
        try {
            await api.delete('/auth/delete-account');
            toast.success("Hisob o'chirildi");
            logout();
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.message || "O'chirishda xatolik");
        } finally {
            setDeleting(false);
            setShowDeleteConfirm(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                    <h1 className="text-2xl font-bold text-white">Sozlamalar</h1>
                    <p className="text-sm text-dark-400 mt-1">Hisob ma'lumotlaringizni va afzalliklaringizni boshqaring</p>
                </div>
                <div className="flex items-center gap-4">
                    <LanguageSwitcher />
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-900 border border-dark-800 text-sm text-dark-400">
                        <Calendar className="w-4 h-4" />
                        Sana: {user?.createdAt ? format(new Date(user.createdAt), 'd MMM, yyyy', { locale: uz }) : '...'}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Stats & Profile Card */}
                <div className="space-y-6">
                    <div className="p-6 rounded-2xl bg-dark-900 border border-dark-800 text-center relative">
                        <div className="relative mb-4 mx-auto w-20 h-20">
                            <div className="w-20 h-20 rounded-2xl bg-primary-600 flex items-center justify-center text-2xl font-bold text-white overflow-hidden shadow-sm">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    user?.name?.charAt(0).toUpperCase()
                                )}
                            </div>
                            <button className="absolute -right-2 -bottom-2 p-1.5 rounded-lg bg-dark-800 border border-dark-700 text-dark-400 hover:text-white transition-colors">
                                <Camera className="w-4 h-4" />
                            </button>
                        </div>

                        <h2 className="text-lg font-bold text-white mb-1">{user?.name}</h2>
                        <p className="text-xs text-dark-500 mb-4">{user?.email}</p>

                        <div className="flex items-center justify-center gap-1.5 px-3 py-1 rounded-md bg-primary-500/10 text-primary-400 w-fit mx-auto mb-6">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span className="text-xs font-semibold uppercase tracking-wider">{user?.plan} plan</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-dark-800">
                            <div className="text-center">
                                <p className="text-xs text-dark-500 font-medium mb-1">Loyihalar</p>
                                <p className="text-lg font-bold text-white">{stats?.totalProjects || 0}</p>
                            </div>
                            <div className="text-center border-l border-dark-800">
                                <p className="text-xs text-dark-500 font-medium mb-1">Kreditlar</p>
                                <p className="text-lg font-bold text-white">{user?.credits || 0}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-dark-900 border border-dark-800">
                        <div className="flex items-center gap-2 mb-3">
                            <Zap className="w-5 h-5 text-yellow-500" />
                            <h3 className="text-sm font-bold text-white">Plan holati</h3>
                        </div>
                        <p className="text-sm text-dark-400 leading-relaxed mb-4">
                            Siz hozirda <span className="text-white font-semibold capitalize">{user?.plan}</span> rejasidasiz. Ko'proq imkoniyatlar uchun rejangizni yangilang.
                        </p>
                        <button onClick={() => navigate('/dashboard/billing')} className="w-full py-2 rounded-lg bg-white text-dark-950 text-sm font-semibold hover:bg-gray-100 transition-colors">
                            Rejani yangilash
                        </button>
                    </div>
                </div>

                {/* Right: Forms */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Shaxsiy ma'lumotlar */}
                    <div className="p-6 rounded-2xl bg-dark-900 border border-dark-800">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center">
                                <UserIcon className="w-5 h-5 text-primary-400" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-white">Profilni tahrirlash</h3>
                                <p className="text-xs text-dark-400">Ism va profil rasmini o'zgartiring</p>
                            </div>
                        </div>

                        <form onSubmit={handleNameUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-dark-400">To'liq ism</label>
                                <div className="relative">
                                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                                    <input
                                        type="text"
                                        value={nameForm.name}
                                        onChange={(e) => setNameForm({ ...nameForm, name: e.target.value })}
                                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-dark-950 border border-dark-800 text-white focus:border-dark-600 transition-colors outline-none text-sm"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-dark-400">Email manzili</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                                    <input
                                        type="email"
                                        value={user?.email || ''}
                                        disabled
                                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-dark-950 border border-dark-800 opacity-50 text-dark-400 cursor-not-allowed outline-none text-sm"
                                    />
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-1.5">
                                <label className="text-sm font-medium text-dark-400">Avatar URL (ixtiyoriy)</label>
                                <input
                                    type="text"
                                    placeholder="https://example.com/image.jpg"
                                    value={nameForm.avatar}
                                    onChange={(e) => setNameForm({ ...nameForm, avatar: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl bg-dark-950 border border-dark-800 text-white focus:border-dark-600 transition-colors outline-none text-sm"
                                />
                            </div>
                            <div className="md:col-span-2 pt-4">
                                <button
                                    type="submit"
                                    disabled={savingName}
                                    className="px-6 py-2.5 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-500 transition-colors disabled:opacity-50 flex items-center gap-2 text-sm"
                                >
                                    {savingName ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    Profilni saqlash
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Xavfsizlik */}
                    <div className="p-6 rounded-2xl bg-dark-900 border border-dark-800">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center">
                                <Lock className="w-5 h-5 text-amber-500" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-white">Xavfsizlik</h3>
                                <p className="text-xs text-dark-400">Parolni yangilash orqali hisobingizni himoyalang</p>
                            </div>
                        </div>

                        <form onSubmit={handlePasswordUpdate} className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="space-y-1.5 md:col-span-2">
                                    <label className="text-sm font-medium text-dark-400">Joriy parol</label>
                                    <input
                                        type="password"
                                        value={passwordForm.currentPassword}
                                        onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl bg-dark-950 border border-dark-800 text-white focus:border-dark-600 outline-none transition-colors text-sm"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-dark-400">Yangi parol</label>
                                    <input
                                        type="password"
                                        value={passwordForm.newPassword}
                                        onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl bg-dark-950 border border-dark-800 text-white focus:border-dark-600 outline-none transition-colors text-sm"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-dark-400">Tasdiqlash</label>
                                    <input
                                        type="password"
                                        value={passwordForm.confirmPassword}
                                        onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl bg-dark-950 border border-dark-800 text-white focus:border-dark-600 outline-none transition-colors text-sm"
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={savingPassword}
                                className="px-6 py-2.5 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-500 transition-colors disabled:opacity-50 flex items-center gap-2 text-sm mt-4"
                            >
                                {savingPassword ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                                Parolni yangilash
                            </button>
                        </form>
                    </div>

                    {/* Xavfli hudud */}
                    <div className="p-6 rounded-2xl bg-red-900/10 border border-red-900/50">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-red-900/30 flex items-center justify-center">
                                <Trash2 className="w-5 h-5 text-red-500" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-red-500">Xavfli hudud</h3>
                                <p className="text-xs text-dark-400">Hisobni butunlay o'chirish</p>
                            </div>
                        </div>
                        <p className="text-sm text-dark-300 mb-6 max-w-xl leading-relaxed">
                            Hisobni o'chirish barcha loyihalar, kreditlar va harakatlar tarixini o'chirib yuboradi. Buni bekor qilib bo'lmaydi.
                        </p>
                        <button
                            onClick={() => setShowDeleteConfirm(true)}
                            className="px-6 py-2.5 rounded-lg border border-red-900 text-red-500 font-semibold hover:bg-red-900/30 transition-colors text-sm"
                        >
                            Hisobni o'chirish
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-dark-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-dark-900 border border-dark-800 rounded-2xl p-8 max-w-sm w-full shadow-2xl">
                        <div className="w-12 h-12 rounded-xl bg-red-900/20 flex items-center justify-center mx-auto mb-4">
                            <Trash2 className="w-6 h-6 text-red-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white text-center mb-2">Hisobni o'chirish?</h3>
                        <p className="text-sm text-dark-400 text-center mb-8">
                            Barcha ma'lumotlaringiz o'chib ketadi. Bunga ishonchingiz komilmi?
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="flex-1 py-2.5 rounded-lg bg-dark-800 text-white text-sm font-semibold hover:bg-dark-700 transition-colors"
                            >
                                Bekor qilish
                            </button>
                            <button
                                onClick={handleDeleteAccount}
                                disabled={deleting}
                                className="flex-1 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-500 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {deleting && <Loader2 className="w-4 h-4 animate-spin" />}
                                O'chirish
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
