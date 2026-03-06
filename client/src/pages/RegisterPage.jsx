import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Eye, EyeOff, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
            toast.error("Barcha maydonlarni to'ldiring");
            return;
        }

        if (formData.password.length < 6) {
            toast.error("Parol kamida 6 ta belgidan iborat bo'lishi kerak");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            toast.error('Parollar mos kelmadi');
            return;
        }

        setLoading(true);
        try {
            await register(formData.name, formData.email, formData.password);
            toast.success("Muvaffaqiyatli ro'yxatdan o'tdingiz!");
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || "Ro'yxatdan o'tishda xatolik");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-dark-950 flex">
            {/* Left - decoration */}
            <div className="hidden lg:flex flex-1 items-center justify-center bg-dark-900/30 border-r border-dark-800/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.12),transparent_70%)]" />
                <div className="relative z-10 text-center px-16">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mx-auto mb-10 animate-pulse-glow">
                        <Sparkles className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-5">LUMAga xush kelibsiz</h3>
                    <p className="text-dark-400 max-w-sm leading-relaxed">
                        Minglab foydalanuvchilar orasiga qo'shiling va loyihalaringizni AI bilan kuchaytiring.
                    </p>
                </div>
            </div>

            {/* Right - form */}
            <div className="flex-1 flex items-center justify-center px-6 sm:px-10 lg:px-16">
                <div className="w-full max-w-md animate-fade-in">
                    <Link to="/" className="flex items-center gap-3 mb-12">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-white tracking-tight">LUMA</span>
                    </Link>

                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Hisob yaratish</h2>
                    <p className="text-dark-400 mb-10">Bepul hisob yarating va darhol boshlang</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2.5">Ism</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Ismingiz"
                                className="w-full px-4 py-3.5 rounded-xl bg-dark-800/50 border border-dark-700/50 text-dark-100 placeholder-dark-500 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2.5">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="email@example.com"
                                className="w-full px-4 py-3.5 rounded-xl bg-dark-800/50 border border-dark-700/50 text-dark-100 placeholder-dark-500 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2.5">Parol</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Kamida 6 ta belgi"
                                    className="w-full px-4 py-3.5 rounded-xl bg-dark-800/50 border border-dark-700/50 text-dark-100 placeholder-dark-500 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all pr-12"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2.5">Parolni tasdiqlash</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Parolni qaytadan kiriting"
                                className="w-full px-4 py-3.5 rounded-xl bg-dark-800/50 border border-dark-700/50 text-dark-100 placeholder-dark-500 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold text-sm hover:from-primary-500 hover:to-primary-400 transition-all duration-300 shadow-lg shadow-primary-500/25 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Yaratilmoqda...
                                </>
                            ) : (
                                "Ro'yxatdan o'tish"
                            )}
                        </button>
                    </form>

                    <p className="text-dark-400 text-sm text-center mt-8">
                        Hisobingiz bormi?{' '}
                        <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
                            Kirish
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
