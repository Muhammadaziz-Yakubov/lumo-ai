import { useTranslation } from 'react-i18next';
import { Globe, Zap, Heart } from 'lucide-react';

export default function AboutPage() {
    const { t } = useTranslation();

    const values = [
        { icon: Globe, title: t("about.val1_title"), desc: t("about.val1_desc") },
        { icon: Zap, title: t("about.val2_title"), desc: t("about.val2_desc") },
        { icon: Heart, title: t("about.val3_title"), desc: t("about.val3_desc") }
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative">
            <div className="max-w-6xl mx-auto space-y-24">
                {/* Hero */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary-600/10 text-primary-500 text-sm font-semibold">
                            {t('about.tag')}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                            {t('about.hero_title1')} <br /> <span className="text-primary-500">{t('about.hero_title2')}</span>
                        </h1>
                        <p className="text-dark-400 text-lg leading-relaxed">
                            {t('about.desc')}
                        </p>
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-dark-800">
                        <img
                            src="https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&q=80&w=1000"
                            alt="AI Architecture"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Values */}
                <div className="space-y-12">
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl font-bold text-white">Bizning qadriyatlarimiz</h2>
                        <p className="text-dark-400">Biz nimalarga ishonamiz va qanday ishlaymiz</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((val, i) => (
                            <div key={i} className="space-y-4 p-8 rounded-2xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors">
                                <div className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-primary-500">
                                    <val.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-white">{val.title}</h3>
                                <p className="text-dark-400 text-sm leading-relaxed">{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
