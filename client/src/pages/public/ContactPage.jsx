import { Link } from 'react-router-dom';
import { Mail, MessageSquare, Phone, MapPin, Send, ArrowRight, Zap, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

export default function ContactPage() {
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success(t("contact.success"));
        }, 1500);
    };

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-6xl mx-auto space-y-24 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                                {t('contact.tag')}
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                                {t('contact.title1')} <br /> <span className="text-primary-400">{t('contact.title2')}</span>
                            </h1>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="w-12 h-12 rounded-xl bg-primary-900/20 flex items-center justify-center">
                                    <Mail className="w-6 h-6 text-primary-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-white">{t('contact.email')}</h4>
                                <p className="text-gray-400 text-sm">support@luma.ai</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-12 h-12 rounded-xl bg-primary-900/20 flex items-center justify-center">
                                    <MessageSquare className="w-6 h-6 text-primary-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-white">{t('contact.chat')}</h4>
                                <p className="text-gray-400 text-sm">{t('contact.chat_desc')}</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-12 h-12 rounded-xl bg-primary-900/20 flex items-center justify-center">
                                    <Phone className="w-6 h-6 text-primary-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-white">{t('contact.ent_line')}</h4>
                                <p className="text-gray-400 text-sm">+1 (888) LUMA-PRO</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-12 h-12 rounded-xl bg-primary-900/20 flex items-center justify-center">
                                    <MapPin className="w-6 h-6 text-primary-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-white">{t('contact.hq')}</h4>
                                <p className="text-gray-400 text-sm">{t('contact.hq_desc')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12 rounded-3xl bg-dark-900 border border-dark-800 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-900/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
                            {t('contact.form_title')} <span className="text-primary-400">{t('contact.form_subtitle')}</span>
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-400">{t('contact.username')}</label>
                                    <input type="text" required placeholder="John Doe" className="w-full px-5 py-3.5 rounded-xl bg-dark-950 border border-dark-800 text-white focus:outline-none focus:border-primary-500 transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-400">{t('contact.email_protocol')}</label>
                                    <input type="email" required placeholder="john@example.com" className="w-full px-5 py-3.5 rounded-xl bg-dark-950 border border-dark-800 text-white focus:outline-none focus:border-primary-500 transition-colors" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-400">{t('contact.inquiry')}</label>
                                <select className="w-full px-5 py-3.5 rounded-xl bg-dark-950 border border-dark-800 text-white focus:outline-none focus:border-primary-500 transition-colors appearance-none text-base cursor-pointer">
                                    <option>{t('contact.inquiry_ent')}</option>
                                    <option>{t('contact.inquiry_tech')}</option>
                                    <option>{t('contact.inquiry_bill')}</option>
                                    <option>{t('contact.inquiry_partner')}</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-400">{t('contact.message')}</label>
                                <textarea rows="4" required placeholder={t("contact.placeholder_msg")} className="w-full px-5 py-3.5 rounded-xl bg-dark-950 border border-dark-800 text-white focus:outline-none focus:border-primary-500 transition-colors resize-none"></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 rounded-xl bg-primary-600 text-white font-semibold text-base hover:bg-primary-500 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {loading ? t('contact.submitting') : <>{t('contact.submit')} <Send className="w-4 h-4" /></>}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
