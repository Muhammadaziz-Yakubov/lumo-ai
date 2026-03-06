import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../lib/api';
import { Sparkles, Loader2, Save, ArrowLeft, FileText, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function CreateProjectPage() {
    const { user, loadProfile } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        content: '',
    });
    const [result, setResult] = useState('');
    const [generating, setGenerating] = useState(false);
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGenerate = async () => {
        if (!formData.name || !formData.content) {
            toast.error("Loyiha nomi va asosiy kontentni kiriting");
            return;
        }

        if (user?.credits < 5) {
            toast.error("Kreditlar yetarli emas. Rejangizni yangilang.");
            navigate('/dashboard/billing');
            return;
        }

        setGenerating(true);
        setResult('');

        // AI generatsiya simulyatsiyasi
        try {
            await new Promise((resolve) => setTimeout(resolve, 2000));

            const generatedResult = `# ${formData.name} — AI Natijasi

## Loyiha tahlili
${formData.description || 'Tavsif kiritilmagan'}

## Asosiy kontent tahlili
${formData.content}

## AI tavsiyanomasi

### 1. Strategiya
- Loyiha maqsadlarini aniqlab, bosqichma-bosqich rejani tuzing
- Maqsadli auditoriyani aniqlang va ularning ehtiyojlarini o'rganing
- Raqobatchilar tahlilini o'tkazing

### 2. Amaliyot
- Loyiha bosqichlarini belgilang va har biriga muddat qo'ying
- Jamoaviy vazifalarni taqsimlang
- Sifat nazorati tizimini joriy qiling

### 3. Natija
- KPI ko'rsatkichlarni kuzatib boring
- Haftalik hisobotlar tayyorlang
- Muvaffaqiyat mezonlarini baholang

## Xulosa
Loyiha muvaffaqiyatli yakunlanishi uchun yuqoridagi qadamlarni ketma-ket bajarish tavsiya etiladi.

---
*LUMA AI tomonidan yaratilgan — ${new Date().toLocaleDateString('uz-UZ')}*`;

            setResult(generatedResult);
            toast.success('AI natija yaratdi!');
        } catch {
            toast.error('Generatsiyada xatolik');
        } finally {
            setGenerating(false);
        }
    };

    const handleSave = async () => {
        if (!result) {
            toast.error("Avval natija yarating");
            return;
        }

        setSaving(true);
        try {
            await api.post('/projects', {
                name: formData.name,
                description: formData.description,
                content: formData.content,
                result: result,
                status: 'completed',
            });
            await loadProfile(); // Update credits in context
            toast.success('Loyiha saqlandi!');
            navigate('/dashboard/projects');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Saqlashda xatolik');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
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
                        <h1 className="text-2xl font-bold text-white tracking-tight">Yangi loyiha yaratish</h1>
                        <p className="text-dark-400 text-sm mt-1">AI yordamida loyihangizni yarating</p>
                    </div>
                </div>
                {/* Credit info card */}
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-primary-500/10 border border-primary-500/20">
                    <CreditCard className="w-4 h-4 text-primary-400" />
                    <div>
                        <p className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">Mavjud balans</p>
                        <p className="text-sm font-bold text-white">{user?.credits || 0} kredit</p>
                    </div>
                </div>
            </div>

            {/* Form */}
            <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2.5 ml-1">Loyiha nomi *</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Masalan: Marketing strategiyasi"
                        className="w-full px-5 py-3.5 rounded-2xl bg-dark-800/40 border border-dark-800 text-dark-100 placeholder-dark-600 focus:outline-none focus:border-primary-500/50 transition-all"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2.5 ml-1">Tavsif</label>
                    <input
                        type="text"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Loyiha haqida qisqacha"
                        className="w-full px-5 py-3.5 rounded-2xl bg-dark-800/40 border border-dark-800 text-dark-100 placeholder-dark-600 focus:outline-none focus:border-primary-500/50 transition-all"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2.5 ml-1">Asosiy kontent *</label>
                    <textarea
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Loyiha uchun asosiy ma'lumotlarni kiriting. AI bu kontentni tahlil qiladi va natija yaratadi..."
                        rows={8}
                        className="w-full px-5 py-4 rounded-2xl bg-dark-800/40 border border-dark-800 text-dark-100 placeholder-dark-600 focus:outline-none focus:border-primary-500/50 transition-all resize-none"
                    />
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                    <button
                        onClick={handleGenerate}
                        disabled={generating}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-bold text-sm hover:from-primary-500 hover:to-primary-400 transition-all shadow-xl shadow-primary-500/25 disabled:opacity-50"
                    >
                        {generating ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                AI yaratmoqda...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-5 h-5" />
                                AI bilan yaratish
                            </>
                        )}
                    </button>
                    <p className="text-xs text-dark-500 font-medium">
                        * Har bir generatsiya uchun <span className="text-white">5 kredit</span> sarflanadi.
                    </p>
                </div>
            </div>

            {/* Loading animation overlay during gen */}
            {generating && (
                <div className="p-12 rounded-3xl border border-dashed border-primary-500/30 bg-primary-500/5 flex flex-col items-center justify-center animate-pulse">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mb-6 shadow-2xl shadow-primary-500/20">
                        <Sparkles className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">AI ishlamoqda...</h3>
                    <p className="text-dark-400 text-sm max-w-xs text-center leading-relaxed">Sizning ma'lumotlaringiz asosida mukammal natija tayyorlanmoqda.</p>
                </div>
            )}

            {/* Result Display */}
            {result && !generating && (
                <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 animate-fade-in relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none group-hover:scale-110 transition-transform">
                        <FileText className="w-64 h-64" />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 relative z-10">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                                <FileText className="w-6 h-6 text-emerald-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">AI Natijasi</h3>
                                <p className="text-sm text-dark-500">Muvaffaqiyatli tayyorlandi</p>
                            </div>
                        </div>
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-500/20 disabled:opacity-50"
                        >
                            {saving ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Saqlanmoqda...
                                </>
                            ) : (
                                <>
                                    <Save className="w-5 h-5" />
                                    Loyihani saqlash
                                </>
                            )}
                        </button>
                    </div>

                    <div className="p-6 rounded-2xl bg-dark-800/40 border border-dark-800 text-dark-200 text-sm leading-relaxed whitespace-pre-wrap font-medium relative z-10">
                        {result}
                    </div>
                </div>
            )}
        </div>
    );
}
