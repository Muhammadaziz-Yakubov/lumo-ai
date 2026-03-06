import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    Zap,
    Shield,
    BarChart3,
    Globe,
    Cpu,
    Layers,
    ArrowRight,
    Check,
    Crown,
    PlayCircle
} from 'lucide-react';

export default function LandingPage() {
    const { t } = useTranslation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const features = [
        { icon: Zap, titleKey: "features.item1_title", descKey: "features.item1_desc", color: "text-blue-500", bg: "bg-blue-500/10" },
        { icon: Shield, titleKey: "features.item2_title", descKey: "features.item2_desc", color: "text-emerald-500", bg: "bg-emerald-500/10" },
        { icon: BarChart3, titleKey: "features.item3_title", descKey: "features.item3_desc", color: "text-purple-500", bg: "bg-purple-500/10" },
        { icon: Globe, titleKey: "features.item4_title", descKey: "features.item4_desc", color: "text-orange-500", bg: "bg-orange-500/10" },
        { icon: Cpu, titleKey: "features.item5_title", descKey: "features.item5_desc", color: "text-yellow-500", bg: "bg-yellow-500/10" },
        { icon: Layers, titleKey: "features.item6_title", descKey: "features.item6_desc", color: "text-pink-500", bg: "bg-pink-500/10" }
    ];

    return (
        <div className="min-h-screen text-gray-100 selection:bg-primary-500/30 selection:text-primary-200 overflow-x-hidden">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
                <div className="absolute inset-x-0 top-0 h-[800px] bg-gradient-to-b from-primary-600/10 via-transparent to-transparent opacity-50 pointer-events-none" />
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="flex flex-col items-center text-center space-y-8">
                        {/* Status Badge */}
                        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-dark-800/50 border border-white/5 backdrop-blur-md">
                            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                            <span className="text-sm font-medium text-gray-300 transition-colors uppercase tracking-wide">{t('hero.tag')}</span>
                        </div>

                        {/* Title */}
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-tight">
                            {t('hero.title1')} <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-400">{t('hero.title2')}</span> <br className="hidden md:block" />
                            {t('hero.title3')}
                        </h1>

                        <p className="max-w-2xl text-gray-400 text-lg md:text-xl leading-relaxed">
                            {t('hero.desc')}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 w-full sm:w-auto">
                            <Link
                                to="/register"
                                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-dark-950 font-semibold text-base hover:scale-105 transition-transform flex items-center justify-center gap-2"
                            >
                                {t('hero.cta')} <ArrowRight className="w-5 h-5" />
                            </Link>
                            <button className="w-full sm:w-auto px-8 py-4 rounded-xl border border-dark-700 text-white font-semibold text-base hover:bg-dark-800 transition-colors flex items-center justify-center gap-2">
                                <PlayCircle className="w-5 h-5 text-gray-400" /> {t('hero.demo')}
                            </button>
                        </div>
                    </div>

                    {/* Social Proof */}
                    <div className="mt-32 pt-16 border-t border-dark-800 flex flex-col items-center gap-8">
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">{t('home.trusted') || "TRUSTED BY NEURAL ARCHITECTS"}</p>
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                            {['TECHFLOW', 'NEURALAB', 'CRYSTAL', 'SYNERGY', 'LUMINA'].map(brand => (
                                <div key={brand} className="text-xl md:text-2xl font-bold tracking-tight text-white">{brand}</div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 px-6 relative bg-dark-950/50" id="features">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8 text-center md:text-left">
                        <div className="max-w-xl">
                            <span className="text-primary-400 text-sm font-semibold uppercase tracking-wider">{t('features.tag')}</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">{t('features.title')}</h2>
                        </div>
                        <p className="text-gray-400 max-w-sm text-base">{t('features.desc')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {features.map((f, i) => (
                            <div key={i} className="group p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors flex flex-col text-left">
                                <div className={`w-12 h-12 rounded-2xl ${f.bg} flex items-center justify-center mb-6`}>
                                    <f.icon className={`w-6 h-6 ${f.color}`} />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">{t(f.titleKey)}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{t(f.descKey)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Simplified CTA */}
            <section className="py-24 px-6 relative">
                <div className="absolute inset-0 bg-primary-900/10 skew-y-3 origin-bottom-left -z-10" />
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                        {t('features.cta_title')}
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        {t('features.cta_desc')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                        <Link to="/pricing" className="px-8 py-4 rounded-xl bg-primary-600 text-white font-semibold text-base hover:bg-primary-500 transition-colors flex items-center justify-center gap-2">
                            {t('pricing.start')} <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link to="/contact" className="px-8 py-4 rounded-xl border border-dark-700 text-white font-semibold text-base hover:bg-dark-800 transition-colors text-center flex items-center justify-center">
                            {t('pricing.contact')}
                        </Link>
                    </div>
                </div>
            </section>

            {/* Pricing Section (Simplified Preview) */}
            <section className="py-24 px-6 bg-dark-950 relative" id="pricing">
                <div className="max-w-6xl mx-auto space-y-16">
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">{t('pricing.tag')}</div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">{t('pricing.title1')} <span className="text-primary-400">{t('pricing.title2')}</span></h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch pt-8">
                        {/* Free Plan */}
                        <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 flex flex-col">
                            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">{t('plans.basic.name')}</h3>
                            <div className="mb-8">
                                <span className="text-4xl font-bold text-white">$0</span>
                                <span className="text-gray-500 text-sm ml-2">{t('pricing.monthly')}</span>
                            </div>
                            <ul className="space-y-4 mb-8 flex-1 text-gray-300 text-sm">
                                {[t('plans.basic.f1'), t('plans.basic.f2'), t('plans.basic.f3'), t('plans.basic.f4')].map(text => (
                                    <li key={text} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-gray-600" /> <span>{text}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link to="/register" className="w-full py-3.5 rounded-xl bg-dark-800 text-white font-semibold text-sm hover:bg-dark-700 transition-colors text-center">{t('pricing.start')}</Link>
                        </div>

                        {/* Pro Plan */}
                        <div className="p-8 rounded-3xl bg-gradient-to-b from-primary-900/40 to-dark-900 border border-primary-500/30 flex flex-col relative transform lg:-translate-y-4 shadow-xl shadow-primary-900/20">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-500 text-xs font-bold text-white tracking-widest uppercase">{t('pricing.recommended')}</div>
                            <h3 className="text-sm font-semibold text-primary-300 uppercase tracking-wider mb-6">{t('plans.pro.name')}</h3>
                            <div className="mb-8 text-white">
                                <span className="text-5xl font-bold">$12</span>
                                <span className="text-primary-200/50 text-sm ml-2">{t('pricing.monthly')}</span>
                            </div>
                            <ul className="space-y-4 mb-8 flex-1 text-white text-sm">
                                {[t('plans.pro.f1'), t('plans.pro.f2'), t('plans.pro.f3'), t('plans.pro.f4'), t('plans.pro.f5')].map(text => (
                                    <li key={text} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-primary-400" /> <span>{text}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link to="/register" className="w-full py-3.5 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-500 transition-colors text-center">{t('pricing.start')}</Link>
                        </div>

                        {/* Business Plan */}
                        <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 flex flex-col">
                            <div className="flex items-center gap-3 mb-6">
                                <Crown className="w-5 h-5 text-amber-500" />
                                <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider">{t('plans.ent.name')}</h3>
                            </div>
                            <div className="mb-8 text-white">
                                <span className="text-4xl font-bold">$39</span>
                                <span className="text-gray-500 text-sm ml-2">{t('pricing.monthly')}</span>
                            </div>
                            <ul className="space-y-4 mb-8 flex-1 text-gray-300 text-sm">
                                {[t('plans.ent.f1'), t('plans.ent.f2'), t('plans.ent.f3'), t('plans.ent.f4'), t('plans.ent.f5')].map(text => (
                                    <li key={text} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-amber-500/50" /> <span>{text}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link to="/enterprise" className="w-full py-3.5 rounded-xl border border-amber-500/30 text-amber-500 font-semibold text-sm hover:bg-amber-500/10 transition-colors text-center">{t('pricing.contact')}</Link>
                        </div>
                    </div>

                    <div className="flex justify-center pt-8 text-center">
                        <Link to="/pricing" className="flex items-center gap-2 text-primary-400 font-semibold text-sm hover:text-primary-300 transition-colors">
                            {t('home.compare_all')} <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
