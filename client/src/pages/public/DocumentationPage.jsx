import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, Book, Code, Terminal, Zap, Cpu, Globe, ArrowRight, Layout } from 'lucide-react';

export default function DocumentationPage() {
    const { t } = useTranslation();

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
                {/* Sidemenu */}
                <div className="lg:col-span-3 space-y-12 lg:sticky lg:top-32 lg:h-fit">
                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t('docs.getting_started')}</h4>
                        <ul className="space-y-2">
                            {[t('docs.item_intro'), t('docs.item_quick'), t('docs.item_install'), t('docs.item_arch')].map(i => (
                                <li key={i} className={`text-sm font-medium cursor-pointer transition-colors px-3 py-2 rounded-lg ${i === t('docs.item_intro') ? 'text-primary-400 bg-primary-900/20' : 'text-gray-400 hover:text-white hover:bg-dark-800'}`}>{i}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t('docs.api_ref')}</h4>
                        <ul className="space-y-2">
                            {[t('docs.api_auth'), t('docs.api_endpoints'), t('docs.api_mesh'), t('docs.api_rates'), t('docs.api_hooks')].map(i => (
                                <li key={i} className="text-sm font-medium cursor-pointer transition-colors px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-800">{i}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t('docs.sdk_repos')}</h4>
                        <div className="flex flex-col gap-3">
                            {['JavaScript SDK', 'Python Wrapper', 'Rust Crate'].map(i => (
                                <div key={i} className="px-4 py-3 rounded-xl bg-dark-900 border border-dark-800 text-sm font-medium text-gray-300 hover:text-white hover:border-dark-700 transition-colors cursor-pointer flex items-center justify-between group">
                                    {i} <div className="w-1.5 h-1.5 rounded-full bg-primary-500/0 group-hover:bg-primary-500 transition-colors" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-9 space-y-20">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                            {t('docs.tag')}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                            {t('docs.title1')} <br /> <span className="text-primary-400">{t('docs.title2')}</span>
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed">
                            {t('docs.desc')}
                        </p>
                    </div>

                    {/* Quick Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-900/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                            <Terminal className="w-8 h-8 text-primary-400 mb-6" />
                            <h3 className="text-xl font-semibold text-white mb-3">{t('docs.quick_install')}</h3>
                            <code className="block p-4 rounded-xl bg-dark-950 border border-dark-800 text-primary-400 font-mono text-sm shadow-inner overflow-x-auto whitespace-nowrap">npm install @luma/neural-core</code>
                            <p className="mt-6 text-gray-400 text-sm leading-relaxed">{t('docs.install_desc')}</p>
                        </div>

                        <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-900/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                            <Code className="w-8 h-8 text-indigo-400 mb-6" />
                            <h3 className="text-xl font-semibold text-white mb-3">{t('docs.api_access')}</h3>
                            <code className="block p-4 rounded-xl bg-dark-950 border border-dark-800 text-indigo-400 font-mono text-sm shadow-inner overflow-x-auto whitespace-nowrap">GET /v2/neural/mesh</code>
                            <p className="mt-6 text-gray-400 text-sm leading-relaxed">{t('docs.api_desc')}</p>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-12">
                        <div className="p-10 md:p-12 rounded-3xl bg-dark-900 border border-dark-800 space-y-10 relative overflow-hidden">
                            <h2 className="text-3xl font-bold text-white">{t('docs.summary_title')}</h2>
                            <div className="prose prose-invert max-w-none">
                                <p className="text-gray-300 text-base leading-relaxed mb-8">{t('docs.summary_desc')}</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <h4 className="text-lg font-semibold text-white">{t('docs.proc_title')}</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">{t('docs.proc_desc')}</p>
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-lg font-semibold text-white">{t('docs.enc_title')}</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">{t('docs.enc_desc')}</p>
                                    </div>
                                </div>
                            </div>
                            <button className="px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-500 transition-colors flex items-center gap-2">
                                {t('docs.open_ref')} <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
