import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Briefcase, MapPin, Clock, ArrowRight, Zap, Star, LayoutGrid, Heart } from 'lucide-react';

export default function CareersPage() {
    const { t } = useTranslation();

    const jobs = [
        { id: 1, title: t("careers.job1_title"), dept: t("careers.cat_eng"), loc: "SF / Hybrid", salary: "$180k - $250k" },
        { id: 2, title: t("careers.job2_title"), dept: t("careers.cat_ops"), loc: "NYC / Remote", salary: "$160k - $220k" },
        { id: 3, title: t("careers.job3_title"), dept: t("careers.cat_sec"), loc: "London / Hybrid", salary: "£120k - £180k" },
        { id: 4, title: t("careers.job4_title"), dept: t("careers.cat_des"), loc: "Berlin / Remote", salary: "€90k - €140k" },
        { id: 5, title: t("careers.job5_title"), dept: t("careers.cat_inf"), loc: "Tokyo / Hybrid", salary: "¥15M - ¥22M" },
        { id: 6, title: t("careers.job6_title"), dept: t("careers.cat_mkt"), loc: "Austin / Remote", salary: "$110k - $160k" }
    ];

    const perks = [
        t('careers.perk1'), t('careers.perk2'), t('careers.perk3'),
        t('careers.perk4'), t('careers.perk5'), t('careers.perk6')
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-6xl mx-auto space-y-32 relative z-10">
                {/* Hero */}
                <div className="text-center space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                        {t('careers.tag')}
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                        {t('careers.title1')} <br /> <span className="text-primary-400">{t('careers.title2')}</span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        {t('careers.desc')}
                    </p>
                </div>

                {/* Culture Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: Heart, titleKey: "careers.val1_title", descKey: "careers.val1_desc" },
                        { icon: Zap, titleKey: "careers.val2_title", descKey: "careers.val2_desc" },
                        { icon: LayoutGrid, titleKey: "careers.val3_title", descKey: "careers.val3_desc" },
                        { icon: Star, titleKey: "careers.val4_title", descKey: "careers.val4_desc" }
                    ].map((val, i) => (
                        <div key={i} className="p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors group">
                            <div className="w-12 h-12 rounded-xl bg-primary-900/20 flex items-center justify-center mb-6">
                                <val.icon className="w-6 h-6 text-primary-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">{t(val.titleKey)}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t(val.descKey)}</p>
                        </div>
                    ))}
                </div>

                {/* Job List */}
                <div className="space-y-12">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 text-center md:text-left">
                        <div className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-bold text-white">{t('careers.active_title')}</h2>
                            <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">{jobs.length} {t('careers.open_roles')}</p>
                        </div>
                        <div className="flex flex-wrap justify-center md:justify-end gap-3 rounded-xl bg-dark-900 p-2 border border-dark-800">
                            {[t('careers.cat_all'), t('careers.cat_eng'), t('careers.cat_mkt'), t('careers.cat_des')].map(cat => (
                                <button key={cat} className="px-5 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-800 text-sm font-semibold text-gray-300 hover:text-white transition-colors">
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        {jobs.map((job) => (
                            <Link to={`/careers/${job.id}`} key={job.id} className="group flex flex-col md:flex-row md:items-center justify-between p-8 rounded-2xl bg-dark-900 border border-dark-800 hover:border-primary-500/50 transition-colors gap-6">
                                <div className="space-y-3">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                        <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors">{job.title}</h3>
                                        <span className="w-fit px-3 py-1 rounded bg-dark-800 text-xs font-semibold text-gray-400 border border-dark-700">{job.dept}</span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 font-medium">
                                        <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-gray-500" /> {job.loc}</div>
                                        <div className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gray-500" /> Full-Time</div>
                                        <div className="text-primary-400">{job.salary}</div>
                                    </div>
                                </div>
                                <button className="w-full md:w-auto px-8 py-3.5 rounded-xl bg-dark-800 text-white font-semibold text-sm hover:bg-dark-700 transition-colors flex items-center justify-center gap-2">
                                    {t('careers.apply')} <ArrowRight className="w-4 h-4" />
                                </button>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Perks Section */}
                <div className="p-10 md:p-16 rounded-3xl bg-dark-900 border border-dark-800 relative z-10 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">The <span className="text-primary-400">{t('careers.package')}</span></h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {perks.map(p => (
                                    <li key={p} className="flex items-center gap-3 text-base font-medium text-gray-300">
                                        <div className="w-8 h-8 rounded-lg bg-primary-900/30 flex items-center justify-center shrink-0">
                                            <Zap className="w-4 h-4 text-primary-400" />
                                        </div>
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative aspect-video rounded-2xl overflow-hidden border border-dark-800">
                            <img src="https://images.unsplash.com/photo-1522071823991-b1ae057400d6?auto=format&fit=crop&q=80&w=800" alt="Team" className="w-full h-full object-cover opacity-80" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 to-transparent" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Link to="/about" className="px-8 py-3.5 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-500 transition-colors shadow-xl">See Our Space</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
