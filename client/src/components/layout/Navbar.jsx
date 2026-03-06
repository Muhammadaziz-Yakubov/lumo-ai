import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../public/LanguageSwitcher';

export default function Navbar() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        {
            name: t('nav.product'),
            dropdown: [
                { name: t('nav.features'), href: '/features' },
                { name: t('nav.solutions'), href: '/solutions' },
                { name: t('nav.enterprise'), href: '/enterprise' },
                { name: t('nav.integrations'), href: '/integrations' }
            ]
        },
        {
            name: t('nav.company'),
            dropdown: [
                { name: t('nav.about'), href: '/about' },
                { name: t('nav.team'), href: '/team' },
                { name: t('nav.history'), href: '/history' },
                { name: t('nav.careers'), href: '/careers' },
                { name: t('nav.contact'), href: '/contact' }
            ]
        },
        {
            name: t('nav.resources'),
            dropdown: [
                { name: t('nav.docs'), href: '/docs' },
                { name: t('nav.help'), href: '/help' },
                { name: t('nav.blog'), href: '/blog' },
                { name: t('nav.status'), href: '/status' }
            ]
        },
        { name: t('nav.pricing'), href: '/pricing' }
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled ? 'py-4 backdrop-blur-xl bg-dark-950/90 border-b border-white/5 shadow-xl shadow-black/20' : 'py-6 bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight group-hover:text-primary-400 transition-colors">LUMA <span className="text-primary-500">AI</span></span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navItems.map((item, idx) => (
                            <div key={idx} className="relative group">
                                {item.dropdown ? (
                                    <>
                                        <button className="flex items-center gap-1.5 text-[15px] font-medium text-gray-300 hover:text-white transition-colors py-2 outline-none">
                                            {item.name} <ChevronDown className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-all group-hover:rotate-180" />
                                        </button>
                                        <div className="absolute top-full left-0 pt-3 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200">
                                            <div className="w-56 bg-dark-900 border border-white/5 rounded-2xl shadow-2xl p-2 flex flex-col gap-1 backdrop-blur-xl">
                                                {item.dropdown.map((link, i) => (
                                                    <Link
                                                        key={i}
                                                        to={link.href}
                                                        className="px-4 py-2.5 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors block"
                                                    >
                                                        {link.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <Link
                                        to={item.href}
                                        className="text-[15px] font-medium text-gray-300 hover:text-white transition-colors py-2 block"
                                    >
                                        {item.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="hidden lg:flex items-center gap-6">
                        <LanguageSwitcher />
                        <div className="w-px h-6 bg-dark-800" />

                        {user ? (
                            <Link
                                to="/dashboard"
                                className="px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-semibold hover:bg-primary-500 transition-colors shadow-lg"
                            >
                                {t('nav.dashboard')}
                            </Link>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link
                                    to="/login"
                                    className="text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                                >
                                    {t('nav.login')}
                                </Link>
                                <Link
                                    to="/register"
                                    className="px-5 py-2.5 rounded-xl bg-white text-dark-950 text-sm font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2"
                                >
                                    {t('nav.register')}
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden p-2 rounded-lg bg-dark-900 text-gray-300 hover:text-white border border-dark-800 transition-colors"
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile side menu */}
                {mobileOpen && (
                    <div className="lg:hidden absolute top-full left-0 right-0 bg-dark-950/95 backdrop-blur-2xl border-b border-dark-800 shadow-2xl p-6 flex flex-col gap-6 max-h-[85vh] overflow-y-auto z-50">
                        <div className="flex flex-col gap-6">
                            {navItems.map((item, idx) => (
                                <div key={idx} className="flex flex-col gap-3 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                                    {item.dropdown ? (
                                        <>
                                            <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">{item.name}</div>
                                            <div className="flex flex-col gap-3 pl-4 border-l-2 border-dark-800">
                                                {item.dropdown.map((link, i) => (
                                                    <Link
                                                        key={i}
                                                        to={link.href}
                                                        className="text-[15px] font-medium text-gray-300 hover:text-white transition-colors"
                                                        onClick={() => setMobileOpen(false)}
                                                    >
                                                        {link.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </>
                                    ) : (
                                        <Link
                                            to={item.href}
                                            className="text-sm font-bold text-gray-500 uppercase tracking-widest hover:text-white transition-colors"
                                            onClick={() => setMobileOpen(false)}
                                        >
                                            {item.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="pt-2 flex flex-col gap-4">
                            <div className="flex justify-center pb-4 border-b border-white/5">
                                <LanguageSwitcher />
                            </div>
                            {user ? (
                                <Link to="/dashboard" className="w-full py-3.5 rounded-xl bg-primary-600 text-white font-semibold text-center" onClick={() => setMobileOpen(false)}>
                                    {t('nav.dashboard')}
                                </Link>
                            ) : (
                                <div className="flex flex-col gap-3">
                                    <Link to="/login" className="w-full py-3.5 rounded-xl bg-dark-900 border border-dark-700 text-white font-semibold text-center hover:bg-dark-800 transition-colors" onClick={() => setMobileOpen(false)}>Kirish</Link>
                                    <Link to="/register" className="w-full py-3.5 rounded-xl bg-primary-600 text-white font-semibold text-center hover:bg-primary-500 transition-colors" onClick={() => setMobileOpen(false)}>Ro'yxatdan o'tish</Link>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
