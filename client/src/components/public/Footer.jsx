import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // New
import { Sparkles, Twitter, Github, Linkedin, ArrowRight } from 'lucide-react';

export default function Footer() {
    const { t } = useTranslation(); // New

    return (
        <footer className="py-32 px-6 border-t border-dark-900 bg-dark-950 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 relative z-10">
                {/* Brand Column */}
                <div className="lg:col-span-5 space-y-10">
                    <Link to="/" className="flex items-center gap-3 w-fit group">
                        <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center shadow-lg shadow-primary-600/20 group-hover:scale-110 transition-transform">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-3xl font-black text-white tracking-tighter uppercase italic">LUMA <span className="text-primary-500">AI</span></span>
                    </Link>

                    <h3 className="text-2xl md:text-3xl font-black text-white leading-tight max-w-sm uppercase italic">
                        {t('footer.tagline')}
                    </h3>

                    <div className="flex gap-4">
                        {[
                            { icon: Twitter, href: 'https://twitter.com' },
                            { icon: Github, href: 'https://github.com' },
                            { icon: Linkedin, href: 'https://linkedin.com' }
                        ].map((social, i) => (
                            <a
                                key={i}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-xl bg-dark-900 border border-dark-800 flex items-center justify-center text-dark-400 hover:text-white hover:border-dark-600 hover:bg-dark-800 transition-all active:scale-95 group"
                            >
                                <social.icon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Links Grid */}
                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12">
                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black text-dark-500 uppercase tracking-[0.4em] ml-1">{t('footer.platform')}</h4>
                        <ul className="space-y-4">
                            {[
                                { name: t('nav.features'), href: '/features' },
                                { name: t('nav.solutions'), href: '/solutions' },
                                { name: t('nav.pricing'), href: '/pricing' },
                                { name: 'Enterprise', href: '/enterprise' },
                                { name: 'Integrations', href: '/integrations' }
                            ].map(link => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-sm font-bold text-dark-400 hover:text-primary-500 transition-all flex items-center group gap-2 uppercase tracking-widest italic">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500/0 group-hover:bg-primary-500 transition-all" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black text-dark-500 uppercase tracking-[0.4em] ml-1">{t('footer.company')}</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'About', href: '/about' },
                                { name: 'Blog', href: '/blog' },
                                { name: 'Careers', href: '/careers' },
                                { name: 'Customers', href: '/customers' },
                                { name: 'Security', href: '/security' }
                            ].map(link => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-sm font-bold text-dark-400 hover:text-primary-500 transition-all flex items-center group gap-2 uppercase tracking-widest italic">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500/0 group-hover:bg-primary-500 transition-all" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black text-dark-500 uppercase tracking-[0.4em] ml-1">{t('footer.support')}</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Docs', href: '/docs' },
                                { name: 'Help', href: '/help' },
                                { name: 'Status', href: '/status' },
                                { name: 'Contact', href: '/contact' },
                                { name: 'Privacy', href: '/privacy' }
                            ].map(link => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-sm font-bold text-dark-400 hover:text-primary-500 transition-all flex items-center group gap-2 uppercase tracking-widest italic">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500/0 group-hover:bg-primary-500 transition-all" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-dark-900 flex flex-col lg:flex-row justify-between items-center gap-10">
                <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black text-dark-600 uppercase tracking-[0.2em] italic">
                    <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link to="/security" className="hover:text-white transition-colors">Security protocol</Link>
                    <span>© 2026 LUMA AI. {t('footer.rights')}</span>
                </div>

                <div className="flex items-center gap-4 py-2 px-4 rounded-full bg-dark-900/50 border border-dark-800">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest italic italic">{t('status.operational')}</span>
                </div>
            </div>
        </footer>
    );
}
