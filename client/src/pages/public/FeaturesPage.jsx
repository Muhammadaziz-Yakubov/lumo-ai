import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Sparkles, Zap, Shield, Globe, Cpu, Cloud, ArrowRight } from 'lucide-react';

export default function FeaturesPage() {
    const { t } = useTranslation();

    const features = [
        { icon: Zap, titleKey: "features.item1_title", descKey: "features.item1_desc" },
        { icon: Shield, titleKey: "features.item2_title", descKey: "features.item2_desc" },
        { icon: Globe, titleKey: "features.item4_title", descKey: "features.item4_desc" },
        { icon: Cpu, titleKey: "features.item5_title", descKey: "features.item5_desc" },
        { icon: Cloud, titleKey: "features.item7_title", descKey: "features.item7_desc" },
        { icon: Sparkles, titleKey: "features.item8_title", descKey: "features.item8_desc" }
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-6xl mx-auto space-y-24 relative z-10">
                <div className="text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                        {t('features.tag')}
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                        {t('features.hero_title1')} <br /> <span className="text-primary-400">{t('features.hero_title2')}</span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        {t('features.desc')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <div key={i} className="group p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-900/10 rounded-full -mr-16 -mt-16 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="w-12 h-12 rounded-xl bg-primary-900/20 flex items-center justify-center mb-6">
                                <feature.icon className="w-6 h-6 text-primary-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">{t(feature.titleKey)}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t(feature.descKey)}</p>
                        </div>
                    ))}
                </div>

                <div className="p-10 md:p-16 rounded-3xl bg-dark-900 border border-dark-800 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-transparent" />
                    <div className="relative z-10 space-y-4 max-w-xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">{t('features.cta_title')}</h2>
                        <p className="text-gray-400 text-base">{t('features.cta_desc')}</p>
                    </div>
                    <Link to="/register" className="relative z-10 px-8 py-4 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-500 transition-colors flex items-center gap-2 whitespace-nowrap shadow-lg hover:shadow-primary-600/25">
                        {t('hero.cta')} <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
