import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Target, TrendingUp, Users, Zap, Briefcase, Code, ArrowRight } from 'lucide-react';

export default function SolutionsPage() {
    const { t } = useTranslation();

    const solutions = [
        { icon: Briefcase, titleKey: "solutions.item1_title", descKey: "solutions.item1_desc" },
        { icon: TrendingUp, titleKey: "solutions.item2_title", descKey: "solutions.item2_desc" },
        { icon: Code, titleKey: "solutions.item3_title", descKey: "solutions.item3_desc" },
        { icon: Users, titleKey: "solutions.item4_title", descKey: "solutions.item4_desc" },
        { icon: Zap, titleKey: "solutions.item5_title", descKey: "solutions.item5_desc" },
        { icon: Target, titleKey: "solutions.item6_title", descKey: "solutions.item6_desc" }
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-indigo-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-6xl mx-auto space-y-24 relative z-10">
                <div className="text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-900/30 text-indigo-400 text-sm font-semibold uppercase tracking-wider">
                        {t('solutions.tag')}
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                        {t('solutions.title1')} <br /> <span className="text-indigo-400">{t('solutions.title2')}</span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {solutions.map((sol, i) => (
                        <div key={i} className="group p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-900/10 rounded-full -mr-16 -mt-16 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="w-12 h-12 rounded-xl bg-indigo-900/20 flex items-center justify-center mb-6">
                                <sol.icon className="w-6 h-6 text-indigo-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">{t(sol.titleKey)}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t(sol.descKey)}</p>
                        </div>
                    ))}
                </div>

                <div className="p-10 md:p-16 rounded-3xl bg-dark-900 border border-dark-800 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 via-transparent to-primary-900/20 opacity-50" />
                    <div className="relative z-10 space-y-4 max-w-xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">{t('solutions.cta_title')}</h2>
                        <p className="text-gray-400 text-base">{t('solutions.cta_desc')}</p>
                    </div>
                    <Link to="/contact" className="relative z-10 px-8 py-4 rounded-xl border border-indigo-500/30 text-indigo-400 font-semibold text-sm hover:bg-indigo-500/10 transition-colors flex items-center gap-2 whitespace-nowrap">
                        {t('pricing.contact')} <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
