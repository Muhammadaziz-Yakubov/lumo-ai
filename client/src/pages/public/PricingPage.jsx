import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, CheckCircle2, Crown, Zap, Shield, HelpCircle } from 'lucide-react';

export default function PricingPage() {
    const { t } = useTranslation();

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-6xl mx-auto space-y-24 relative z-10">
                <div className="text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                        {t('pricing.tag')}
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                        {t('pricing.title1')} <br /> <span className="text-primary-400">{t('pricing.title2')}</span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                    {/* Basic */}
                    <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 flex flex-col hover:border-dark-700 transition-colors group">
                        <div className="flex items-center gap-3 mb-6">
                            <Zap className="w-5 h-5 text-gray-400 group-hover:text-primary-400 transition-colors" />
                            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{t('plans.basic.name')}</h3>
                        </div>
                        <div className="mb-8 text-white">
                            <span className="text-4xl font-bold">$0</span>
                            <span className="text-gray-500 text-sm ml-2">{t('pricing.monthly')}</span>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1 text-gray-300 text-sm">
                            {[t('plans.basic.f1'), t('plans.basic.f2'), t('plans.basic.f3'), t('plans.basic.f4')].map(text => (
                                <li key={text} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-gray-600" /> {text}
                                </li>
                            ))}
                        </ul>
                        <Link to="/register" className="w-full py-3.5 rounded-xl bg-dark-800 text-white font-semibold text-sm hover:bg-dark-700 transition-colors text-center">{t('pricing.start')}</Link>
                    </div>

                    {/* Pro */}
                    <div className="p-8 rounded-3xl bg-gradient-to-b from-primary-900/40 to-dark-900 border border-primary-500/30 flex flex-col relative shadow-xl shadow-primary-900/20 lg:-translate-y-4">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-500 text-xs font-bold text-white tracking-widest uppercase">{t('pricing.recommended')}</div>
                        <div className="flex items-center gap-3 mb-6">
                            <Shield className="w-5 h-5 text-primary-400" />
                            <h3 className="text-sm font-semibold text-primary-300 uppercase tracking-wider">{t('plans.pro.name')}</h3>
                        </div>
                        <div className="mb-8 text-white">
                            <span className="text-5xl font-bold">$12</span>
                            <span className="text-primary-200/50 text-sm ml-2">{t('pricing.monthly')}</span>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1 text-white text-sm">
                            {[t('plans.pro.f1'), t('plans.pro.f2'), t('plans.pro.f3'), t('plans.pro.f4'), t('plans.pro.f5')].map(text => (
                                <li key={text} className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-primary-500/20 flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3 text-primary-400" />
                                    </div>
                                    {text}
                                </li>
                            ))}
                        </ul>
                        <Link to="/register" className="w-full py-3.5 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-500 transition-colors text-center shadow-lg hover:shadow-primary-600/25">{t('pricing.start')}</Link>
                    </div>

                    {/* Enterprise */}
                    <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 flex flex-col hover:border-dark-700 transition-colors group">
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
                                    <CheckCircle2 className="w-5 h-5 text-amber-500/50" /> {text}
                                </li>
                            ))}
                        </ul>
                        <Link to="/contact" className="w-full py-3.5 rounded-xl border border-amber-500/30 text-amber-500 font-semibold text-sm hover:bg-amber-500/10 transition-colors text-center">{t('pricing.contact')}</Link>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto space-y-12 pt-16 border-t border-dark-800">
                    <h2 className="text-3xl font-bold text-white text-center">{t('pricing.faq_title')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="space-y-2">
                                <h4 className="text-base font-semibold text-white flex items-center gap-2">
                                    <HelpCircle className="w-4 h-4 text-primary-400 shrink-0" />
                                    {t(`pricing.faq_q${i}`)}
                                </h4>
                                <p className="text-gray-400 text-sm pl-6 leading-relaxed">{t(`pricing.faq_a${i}`)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
