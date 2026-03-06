import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Shield, Lock, Globe, Zap, Users, BarChart, ArrowRight, CheckCircle2, Server, Key } from 'lucide-react';

export default function EnterprisePage() {
    const { t } = useTranslation();

    const features = [
        { icon: Server, titleKey: "enterprise.item1_title", descKey: "enterprise.item1_desc" },
        { icon: Key, titleKey: "enterprise.item2_title", descKey: "enterprise.item2_desc" },
        { icon: Lock, titleKey: "enterprise.item3_title", descKey: "enterprise.item3_desc" },
        { icon: Users, titleKey: "enterprise.item4_title", descKey: "enterprise.item4_desc" },
        { icon: Globe, titleKey: "enterprise.item5_title", descKey: "enterprise.item5_desc" },
        { icon: Shield, titleKey: "enterprise.item6_title", descKey: "enterprise.item6_desc" }
    ];

    const tableRows = [
        { nameKey: "enterprise.row1", stdKey: "enterprise.row1_std", enterpriseKey: "enterprise.row1_ent" },
        { nameKey: "enterprise.row2", stdKey: "enterprise.row2_std", enterpriseKey: "enterprise.row2_ent" },
        { nameKey: "enterprise.row3", stdKey: "enterprise.row3_std", enterpriseKey: "enterprise.row3_ent" },
        { nameKey: "enterprise.row4", stdKey: "enterprise.row4_std", enterpriseKey: "enterprise.row4_ent" },
        { nameKey: "enterprise.row5", stdKey: "enterprise.row5_std", enterpriseKey: "enterprise.row5_ent" }
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100 overflow-x-hidden">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-amber-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-7xl mx-auto space-y-32 relative z-10">
                {/* Hero */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-900/30 text-amber-500 text-sm font-semibold uppercase tracking-wider">
                            {t('enterprise.tag')}
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                            {t('enterprise.title1')} <br />
                            <span className="text-amber-500">{t('enterprise.title2')}</span>
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed">
                            {t('enterprise.desc')}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link to="/contact" className="px-8 py-4 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-500 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-600/20">
                                {t('enterprise.demo')} <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link to="/pricing" className="px-8 py-4 rounded-xl border border-dark-700 bg-dark-900 text-white font-semibold text-sm hover:bg-dark-800 transition-colors text-center">{t('enterprise.plans')}</Link>
                        </div>
                    </div>
                    <div className="relative aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden border border-dark-800 bg-dark-900 shadow-2xl flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-transparent to-transparent z-10" />
                        <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=1000" alt="Enterprise DC" className="w-full h-full object-cover opacity-30" />
                        <div className="relative z-20 grid grid-cols-2 gap-4 sm:gap-6 p-6 sm:p-10 w-full max-w-lg">
                            {[
                                { val: "99.99%", lab: "UPTIME SLA" },
                                { val: "256-BIT", lab: "ENCRYPTION" },
                                { val: "SOC2", lab: "COMPLIANT" },
                                { val: "24/7", lab: "SUPPORT" }
                            ].map((st, i) => (
                                <div key={i} className="p-4 sm:p-6 rounded-2xl bg-dark-950/80 backdrop-blur-xl border border-dark-800 text-center space-y-2">
                                    <div className="text-2xl sm:text-3xl font-bold text-amber-500">{st.val}</div>
                                    <div className="text-xs font-semibold text-gray-500">{st.lab}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Enterprise Features */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {features.map((feat, i) => (
                        <div key={i} className="group p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors flex flex-col items-start gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-amber-900/20 flex items-center justify-center">
                                <feat.icon className="w-7 h-7 text-amber-500" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-white mb-2">{t(feat.titleKey)}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{t(feat.descKey)}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Comparison Table */}
                <div className="overflow-x-auto rounded-3xl border border-dark-800 bg-dark-900 p-8 sm:p-12">
                    <h2 className="text-3xl font-bold text-white mb-10 text-center">The <span className="text-amber-500">{t('enterprise.difference')}</span></h2>
                    <table className="w-full text-left min-w-[600px]">
                        <thead>
                            <tr className="border-b border-dark-800">
                                <th className="pb-6 font-semibold text-gray-500 text-sm">{t('enterprise.table_cap')}</th>
                                <th className="pb-6 font-semibold text-gray-500 text-sm text-center">{t('enterprise.table_std')}</th>
                                <th className="pb-6 font-semibold text-amber-500 text-sm text-center">{t('enterprise.table_ent')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-dark-800/50">
                            {tableRows.map((row, i) => (
                                <tr key={i} className="group hover:bg-dark-800/50 transition-colors">
                                    <td className="py-6 text-sm font-medium text-white max-w-[200px] whitespace-normal">{t(row.nameKey)}</td>
                                    <td className="py-6 text-sm text-gray-400 text-center">{t(row.stdKey)}</td>
                                    <td className="py-6 text-sm font-semibold text-amber-500 text-center">{t(row.enterpriseKey)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Final CTA */}
                <div className="p-12 sm:p-20 rounded-3xl bg-dark-900 border border-dark-800 text-center flex flex-col items-center gap-10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 to-transparent" />
                    <div className="relative z-10 space-y-6 max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">{t('enterprise.cta_title')}</h2>
                        <p className="text-gray-400 text-base">{t('enterprise.cta_desc')}</p>
                    </div>
                    <Link to="/contact" className="relative z-10 px-10 py-4 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-500 transition-colors flex items-center gap-2 shadow-lg shadow-amber-600/20">
                        {t('enterprise.cta_btn')} <ArrowRight className="w-4 h-4 text-white" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
