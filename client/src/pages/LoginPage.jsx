import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Eye, EyeOff, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            toast.error("Barcha maydonlarni to'ldiring");
            return;
        }

        setLoading(true);
        try {
            await login(formData.email, formData.password);
            toast.success('Muvaffaqiyatli kirdingiz!');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Kirishda xatolik yuz berdi');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-dark-950 flex">
            {/* Left - form */}
            <div className="flex-1 flex items-center justify-center px-6 sm:px-10 lg:px-16">
                <div className="w-full max-w-md animate-fade-in">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 mb-12">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-white tracking-tight">LUMA</span>
                    </Link>

                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Qayta xush kelibsiz</h2>
                    <p className="text-dark-400 mb-10">Hisobingizga kirish uchun ma'lumotlarni kiriting</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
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
                                    placeholder="••••••••"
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

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold text-sm hover:from-primary-500 hover:to-primary-400 transition-all duration-300 shadow-lg shadow-primary-500/25 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Kirish...
                                </>
                            ) : (
                                'Kirish'
                            )}
                        </button>
                    </form>

                    <p className="text-dark-400 text-sm text-center mt-8">
                        Hisobingiz yo'qmi?{' '}
                        <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
                            Ro'yxatdan o'ting
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right - decoration */}
            <div className="hidden lg:flex flex-1 items-center justify-center bg-dark-900/30 border-l border-dark-800/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.12),transparent_70%)]" />
                <div className="relative z-10 text-center px-16">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mx-auto mb-10 animate-pulse-glow">
                        <Sparkles className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-5">AI bilan kuchaytirilgan</h3>
                    <p className="text-dark-400 max-w-sm leading-relaxed">
                        Loyihalaringizni tezkor yarating va sun'iy intellekt bilan yangi imkoniyatlarga erishing.
                    </p>
                </div>
            </div>
        </div>
    );
}
