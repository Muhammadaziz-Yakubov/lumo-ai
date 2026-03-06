import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

export default function HistoryPage() {
    const { t } = useTranslation();

    const milestones = [
        { year: "2024", event: t("about.m1") || "LUMA Alpha Protocol Launched" },
        { year: "2025", event: t("about.m2") || "Neural Edge Network Surpasses 10PB" },
        { year: "2026", event: t("about.m3") || "LUMA AI Becomes Protocol Standard" }
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative">
            <div className="max-w-4xl mx-auto space-y-16">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">{t('about.mission_title')}</h1>
                    <p className="text-dark-400 text-lg leading-relaxed">Tariximiz va bosib o'tgan yo'limiz bilan tanishing.</p>
                </div>

                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-dark-800 before:to-transparent">
                    {milestones.map((mile, i) => (
                        <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-dark-800 bg-dark-900 group-[.is-active]:bg-primary-600 group-[.is-active]:border-primary-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                <Star className="w-4 h-4" />
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-bold text-white">{mile.year}</h3>
                                </div>
                                <p className="text-dark-400 text-sm leading-relaxed">{mile.event}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="pt-12 text-center">
                    <div className="inline-block p-8 rounded-3xl bg-dark-900 border border-dark-800 w-full max-w-lg">
                        <Star className="w-8 h-8 text-primary-500 mx-auto mb-4" />
                        <h4 className="text-2xl font-bold text-white mb-2">{t('about.growing')}</h4>
                        <p className="text-dark-400 text-sm mb-6 max-w-sm mx-auto">{t('about.growing_desc')}</p>
                        <Link to="/contact" className="inline-flex h-12 px-8 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-500 transition-colors items-center gap-2">
                            {t('about.join_team')} <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
