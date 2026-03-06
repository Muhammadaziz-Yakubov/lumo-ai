import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useGoogleLogin } from '@react-oauth/google';
import { Sparkles, Eye, EyeOff, Loader2, Mail, Lock, User, ArrowRight, Github } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AuthPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const { login, register, googleLogin, githubLogin } = useAuth();

    const [isLogin, setIsLogin] = useState(location.pathname === '/login');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // GitHub Callback handling
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');

        if (code) {
            const handleGithubCallback = async () => {
                setLoading(true);
                try {
                    await githubLogin(code);
                    toast.success("GitHub orqali kirdingiz!");
                    navigate('/dashboard');
                } catch (error) {
                    toast.error("GitHub orqali kirishda xatolik");
                } finally {
                    setLoading(false);
                    // URL dan kodni olib tashlash
                    window.history.replaceState({}, document.title, window.location.pathname);
                }
            };
            handleGithubCallback();
        }
    }, [location.search, githubLogin, navigate]);

    const handleGoogleLogin = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            setLoading(true);
            try {
                await googleLogin({ access_token: tokenResponse.access_token });
                toast.success("Google orqali kirdingiz!");
                navigate('/dashboard');
            } catch (error) {
                console.error(error);
                toast.error("Google orqali kirishda xatolik");
            } finally {
                setLoading(false);
            }
        },
        onError: () => toast.error("Google autentifikatsiyasi bekor qilindi")
    });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    useEffect(() => {
        setIsLogin(location.pathname === '/login');
    }, [location.pathname]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAuth = async (e) => {
        e.preventDefault();

        if (isLogin) {
            if (!formData.email || !formData.password) {
                return toast.error("Barcha maydonlarni to'ldiring");
            }
        } else {
            if (!formData.name || !formData.email || !formData.password) {
                return toast.error("Barcha maydonlarni to'ldiring");
            }
            if (formData.password !== formData.confirmPassword) {
                return toast.error("Parollar mos kelmadi");
            }
        }

        setLoading(true);
        try {
            if (isLogin) {
                await login(formData.email, formData.password);
                toast.success('Xush kelibsiz!');
            } else {
                await register(formData.name, formData.email, formData.password);
                toast.success("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
            }
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Xatolik yuz berdi');
        } finally {
            setLoading(false);
        }
    };

    const toggleTab = (loginMode) => {
        if (isLogin === loginMode) return;
        setIsLogin(loginMode);
        navigate(loginMode ? '/login' : '/register');
    };

    // Simple Google SVG Icon
    const GoogleIcon = () => (
        <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
    );

    return (
        <div className="min-h-screen bg-dark-950 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary-900/10 rounded-full blur-[120px]" />
            </div>

            <div className="w-full max-w-5xl flex bg-dark-900/40 backdrop-blur-2xl rounded-[2.5rem] border border-dark-800 shadow-2xl relative z-10 overflow-hidden">
                {/* Visual Identity Side */}
                <div className="hidden lg:flex flex-1 flex-col justify-between p-14 bg-gradient-to-br from-primary-600/5 to-transparent border-r border-dark-800">
                    <Link to="/" className="flex items-center gap-3 w-fit hover:opacity-80 transition-opacity">
                        <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center shadow-lg shadow-primary-600/20">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-2xl font-black text-white tracking-tighter uppercase">LUMA <span className="text-primary-500">AI</span></span>
                    </Link>

                    <div>
                        <h2 className="text-5xl font-black text-white leading-tight mb-6">
                            {isLogin ? (
                                <>Xush kelibsiz <br /> <span className="text-primary-500">Qaytganingizdan hursandmiz.</span></>
                            ) : (
                                <>Kelajak <br /> <span className="text-primary-500">Siz bilan boshlanadi.</span></>
                            )}
                        </h2>
                        <p className="text-dark-400 text-lg font-medium max-w-sm">
                            Zamonaviy loyihalarni boshqarish va yaratish uchun eng kuchli AI platforma.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-dark-500 text-xs font-bold uppercase tracking-widest">

                    </div>
                </div>

                {/* Form Side */}
                <div className="flex-[1.2] p-8 sm:p-16">
                    {/* Tab Switcher */}
                    <div className="flex bg-dark-950 p-1.5 rounded-2xl border border-dark-800 mb-12 w-fit mx-auto sm:mx-0 relative overflow-hidden">
                        <div
                            className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-primary-600 rounded-xl transition-all duration-500 ease-out shadow-lg shadow-primary-600/20 ${isLogin ? 'left-1.5' : 'left-[calc(50%+3px)]'
                                }`}
                        />
                        <button
                            type="button"
                            onClick={() => toggleTab(true)}
                            className={`relative z-10 px-8 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${isLogin ? 'text-white' : 'text-dark-500'
                                }`}
                        >
                            Kirish
                        </button>
                        <button
                            type="button"
                            onClick={() => toggleTab(false)}
                            className={`relative z-10 px-8 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${!isLogin ? 'text-white' : 'text-dark-500'
                                }`}
                        >
                            Register
                        </button>
                    </div>

                    {/* Social Buttons */}
                    <div className="grid grid-cols-2 gap-4 mb-10">
                        <button
                            type="button"
                            onClick={() => handleGoogleLogin()}
                            className="flex items-center justify-center gap-3 py-4 rounded-xl bg-dark-950 border border-dark-800 hover:border-dark-600 transition-all text-sm font-bold text-white group"
                        >
                            <GoogleIcon />
                            <span>Google</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                const clientId = "Ov23liO3Ha5SwUkMouOP";
                                window.location.href = `https://github.com/login/oauth/authorize?client_id=${clientId}&scope=user:email`;
                            }}
                            className="flex items-center justify-center gap-3 py-4 rounded-xl bg-dark-950 border border-dark-800 hover:border-dark-600 transition-all text-sm font-bold text-white group"
                        >
                            <Github className="w-5 h-5 text-white" />
                            <span>Github</span>
                        </button>
                    </div>

                    <div className="relative flex items-center mb-10">
                        <div className="flex-1 border-t border-dark-800"></div>
                        <span className="px-4 text-[10px] font-black text-dark-600 uppercase tracking-[0.2em]">Yoki email orqali</span>
                        <div className="flex-1 border-t border-dark-800"></div>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-6">
                        {!isLogin && (
                            <div className="space-y-2 animate-fade-in">
                                <label className="text-[10px] font-black text-dark-500 uppercase tracking-widest ml-1">To'liq Ism</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500 group-focus-within:text-primary-500 transition-colors" />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Aziz Alimov"
                                        className="w-full pl-12 pr-4 py-4 rounded-xl bg-dark-950/50 border border-dark-800 text-sm text-white focus:outline-none focus:border-primary-500/50 focus:ring-4 focus:ring-primary-500/5 transition-all font-medium"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-dark-500 uppercase tracking-widest ml-1">Email Manzil</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500 group-focus-within:text-primary-500 transition-colors" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="name@gmail.com"
                                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-dark-950/50 border border-dark-800 text-sm text-white focus:outline-none focus:border-primary-500/50 focus:ring-4 focus:ring-primary-500/5 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between ml-1">
                                <label className="text-[10px] font-black text-dark-500 uppercase tracking-widest">Parol</label>
                                {isLogin && <button type="button" className="text-[10px] font-bold text-primary-500 hover:text-primary-400 uppercase tracking-widest">Unutdingizmi?</button>}
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500 group-focus-within:text-primary-500 transition-colors" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-14 py-4 rounded-xl bg-dark-950/50 border border-dark-800 text-sm text-white focus:outline-none focus:border-primary-500/50 focus:ring-4 focus:ring-primary-500/5 transition-all font-medium"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-500 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {!isLogin && (
                            <div className="space-y-2 animate-fade-in">
                                <label className="text-[10px] font-black text-dark-500 uppercase tracking-widest ml-1">Parolni tasdiqlang</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500 group-focus-within:text-primary-500 transition-colors" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="w-full pl-12 pr-4 py-4 rounded-xl bg-dark-950/50 border border-dark-800 text-sm text-white focus:outline-none focus:border-primary-500/50 focus:ring-4 focus:ring-primary-500/5 transition-all font-medium"
                                    />
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-5 rounded-2xl bg-primary-600 text-white font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-primary-500 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {loading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    {isLogin ? 'Tizimga kirish' : 'Hisobni Tasdiqlash'}
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
