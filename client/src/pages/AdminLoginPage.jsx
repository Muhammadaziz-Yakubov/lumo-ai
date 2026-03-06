import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Crown, Lock, User, Loader2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminLoginPage() {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { adminLogin } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.username || !formData.password) {
            toast.error("Iltimos, barcha ma'lumotlarni kiriting");
            return;
        }

        setLoading(true);
        try {
            await adminLogin(formData.username, formData.password);
            toast.success('Admin paneliga xush kelibsiz!');
            navigate('/admin');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Admin login xatosi');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-dark-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-600/5 rounded-full blur-[120px]" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
            </div>

            <div className="w-full max-w-lg relative z-10">
                {/* Royal Card */}
                <div className="bg-dark-900/60 backdrop-blur-2xl border border-yellow-500/20 rounded-[3rem] p-10 sm:p-14 shadow-2xl shadow-yellow-500/5 animate-fade-in relative overflow-hidden">
                    {/* Top Accent */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />

                    <div className="flex flex-col items-center text-center mb-12">
                        <div className="w-20 h-20 rounded-3xl bg-yellow-500 flex items-center justify-center shadow-2xl shadow-yellow-500/20 mb-8 transform hover:scale-110 transition-transform">
                            <Crown className="w-10 h-10 text-dark-950 font-black" />
                        </div>
                        <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-3">
                            LUMA <span className="text-yellow-500 italic underline decoration-yellow-500/30 underline-offset-8">PRO</span> ADMIN
                        </h1>
                        <p className="text-dark-400 font-medium max-w-xs uppercase text-[10px] tracking-[0.3em]">
                            System Access Control Terminal
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-7">
                        {/* Username Field */}
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-dark-500 uppercase tracking-widest ml-1">Administrator Identity</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500 group-focus-within:text-yellow-500 transition-colors" />
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="Enter Username"
                                    className="w-full pl-12 pr-4 py-4.5 rounded-2xl bg-dark-950/50 border border-dark-800 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-yellow-500/50 focus:ring-4 focus:ring-yellow-500/5 transition-all outline-none"
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <label className="text-[10px] font-black text-dark-500 uppercase tracking-widest ml-1">Security Keycard</label>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500 group-focus-within:text-yellow-500 transition-colors" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-14 py-4.5 rounded-2xl bg-dark-950/50 border border-dark-800 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-yellow-500/50 focus:ring-4 focus:ring-yellow-500/5 transition-all outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-500 hover:text-yellow-500 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-5 rounded-2xl bg-yellow-500 text-dark-950 font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-yellow-500/20 hover:bg-yellow-400 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 mt-10"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Authenticating...
                                </>
                            ) : (
                                <>
                                    Access Terminal
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Back Link */}
                <div className="flex justify-center mt-10">
                    <button
                        onClick={() => navigate('/')}
                        className="text-[10px] font-black text-dark-500 uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2"
                    >
                        <Lock className="w-3 h-3" />
                        Exit Admin Area
                    </button>
                </div>
            </div>
        </div>
    );
}
