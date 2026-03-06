import { useState, useEffect } from 'react';
import api from '../../lib/api';
import {
    Settings,
    Save,
    ShieldAlert,
    Globe,
    DollarSign,
    Lock,
    Zap,
    Loader2,
    RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';
import LanguageSwitcher from '../../components/public/LanguageSwitcher';

export default function AdminSettingsPage() {
    const [settings, setSettings] = useState({
        site_name: 'LUMA AI',
        maintenance_mode: false,
        pro_plan_price: 12,
        business_plan_price: 39,
        free_credits_limit: 5,
        referral_bonus: 2
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const fetchSettings = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/admin/settings');
            if (data.length > 0) {
                const settingsMap = {};
                data.forEach(s => {
                    settingsMap[s.key] = s.value;
                });
                setSettings(prev => ({ ...prev, ...settingsMap }));
            }
        } catch (error) {
            toast.error("Tizim sozlamalarini yuklab bo'lmadi");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    const handleChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            setSaving(true);
            const payload = Object.keys(settings).map(key => ({
                key,
                value: settings[key]
            }));
            await api.put('/admin/settings', { settings: payload });
            toast.success("Tizim sozlamalari saqlandi");
        } catch (error) {
            toast.error("Saqlashda xatolik yuz berdi");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-dark-500 gap-4">
                <Loader2 className="w-8 h-8 animate-spin text-dark-400" />
                <p className="text-sm font-medium">Sozlamalar yuklanmoqda...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-10">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-dark-900 p-6 rounded-2xl border border-dark-800">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center">
                        <Settings className="w-6 h-6 text-yellow-500" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Tizim Sozlamalari</h1>
                        <p className="text-sm text-dark-400 mt-1">Global platforma sozlamalari va ma'muriy boshqaruv.</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <LanguageSwitcher />
                    <button
                        onClick={fetchSettings}
                        className="p-2.5 rounded-lg bg-dark-800 text-dark-400 hover:text-white hover:bg-dark-700 transition-colors"
                        title="Yangilash"
                    >
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-6 py-2.5 rounded-lg bg-yellow-500 text-dark-950 font-semibold text-sm hover:bg-yellow-400 transition-colors flex items-center gap-2 disabled:opacity-50"
                    >
                        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        Saqlash
                    </button>
                </div>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* General Settings */}
                <div className="p-6 rounded-2xl bg-dark-900 border border-dark-800 space-y-6">
                    <div className="flex items-center gap-3 border-b border-dark-800 pb-4">
                        <div className="w-8 h-8 rounded-lg bg-dark-800 flex items-center justify-center text-blue-500">
                            <Globe className="w-4 h-4" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white">Umumiy ma'lumotlar</h2>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-dark-400">Platforma nomi</label>
                            <input
                                type="text"
                                value={settings.site_name}
                                onChange={(e) => handleChange('site_name', e.target.value)}
                                className="w-full bg-dark-950 border border-dark-800 rounded-lg px-4 py-2.5 text-sm text-white focus:border-dark-600 outline-none transition-colors"
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-xl bg-dark-950 border border-dark-800">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-red-900/20 flex items-center justify-center text-red-500">
                                    <ShieldAlert className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">Maintenance Mode</p>
                                    <p className="text-xs text-dark-500">Foydalanuvchilar kirishini cheklash</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => handleChange('maintenance_mode', !settings.maintenance_mode)}
                                className={`w-12 h-6 rounded-full relative transition-colors ${settings.maintenance_mode ? 'bg-red-500' : 'bg-dark-800'
                                    }`}
                            >
                                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.maintenance_mode ? 'left-7' : 'left-1'
                                    }`} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Billing Config */}
                <div className="p-6 rounded-2xl bg-dark-900 border border-dark-800 space-y-6">
                    <div className="flex items-center gap-3 border-b border-dark-800 pb-4">
                        <div className="w-8 h-8 rounded-lg bg-dark-800 flex items-center justify-center text-yellow-500">
                            <DollarSign className="w-4 h-4" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white">To'lov va Limitlar</h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-dark-400 flex items-center gap-1.5">
                                <Zap className="w-3.5 h-3.5" /> Pro Price ($)
                            </label>
                            <input
                                type="number"
                                value={settings.pro_plan_price}
                                onChange={(e) => handleChange('pro_plan_price', parseFloat(e.target.value))}
                                className="w-full bg-dark-950 border border-dark-800 rounded-lg px-4 py-2.5 text-sm text-white focus:border-dark-600 outline-none transition-colors"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-dark-400 flex items-center gap-1.5">
                                <ShieldAlert className="w-3.5 h-3.5" /> Business Price ($)
                            </label>
                            <input
                                type="number"
                                value={settings.business_plan_price}
                                onChange={(e) => handleChange('business_plan_price', parseFloat(e.target.value))}
                                className="w-full bg-dark-950 border border-dark-800 rounded-lg px-4 py-2.5 text-sm text-white focus:border-dark-600 outline-none transition-colors"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-dark-400">Kunlik kreditlar (Free)</label>
                            <input
                                type="number"
                                value={settings.free_credits_limit}
                                onChange={(e) => handleChange('free_credits_limit', parseInt(e.target.value))}
                                className="w-full bg-dark-950 border border-dark-800 rounded-lg px-4 py-2.5 text-sm text-white focus:border-dark-600 outline-none transition-colors"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-dark-400">Referral bonusi</label>
                            <input
                                type="number"
                                value={settings.referral_bonus}
                                onChange={(e) => handleChange('referral_bonus', parseInt(e.target.value))}
                                className="w-full bg-dark-950 border border-dark-800 rounded-lg px-4 py-2.5 text-sm text-white focus:border-dark-600 outline-none transition-colors"
                            />
                        </div>
                    </div>
                </div>

                {/* Additional Warning text */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-dark-900 border border-dark-800 flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-dark-800 flex items-center justify-center text-yellow-500 shrink-0">
                        <Lock className="w-4 h-4" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-white mb-1">Eslatma</h3>
                        <p className="text-sm text-dark-400 leading-relaxed">
                            Ushbu sozlamalar butun tizim bo'ylab ta'sir qiladi. Narxlarni o'zgartirish faqat kelgusidagi hisob-kitoblar uchun amal qiladi. Maintenance Mode yoqilganda faqat adminlar tizimga kira oladi.
                        </p>
                    </div>
                </div>
            </form>
        </div>
    );
}
