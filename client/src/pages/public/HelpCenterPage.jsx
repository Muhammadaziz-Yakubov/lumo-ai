import { Link } from 'react-router-dom';
import { Search, Zap, Code, Terminal, Globe, ArrowRight, Layout, HelpCircle, MessageSquare, Mail, Phone, Book } from 'lucide-react';

export default function HelpCenterPage() {
    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-6xl mx-auto space-y-32 relative z-10">
                {/* Hero */}
                <div className="text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                        Support Protocol
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                        HOW CAN WE <br /> <span className="text-primary-400">RESOLVE</span> IT?
                    </h1>
                    <div className="relative w-full max-w-2xl mx-auto mt-12 group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search docs, articles, or protocols..."
                            className="w-full pl-16 pr-6 py-4 rounded-xl bg-dark-900 border border-dark-800 text-base font-medium text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors shadow-lg"
                        />
                    </div>
                </div>

                {/* Categories */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: Zap, title: "Getting Started", count: "12 Articles", desc: "Basic setup and protocol overview." },
                        { icon: Book, title: "User Manuals", count: "28 Articles", desc: "Detailed guides for every feature." },
                        { icon: Code, title: "System Labs", count: "45 Articles", desc: "Developer API and technical logs." },
                        { icon: MessageSquare, title: "Support Hub", count: "24/7 Access", desc: "Live chat with neural architects." }
                    ].map((cat, i) => (
                        <div key={i} className="group p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors flex flex-col items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-primary-900/20 flex items-center justify-center mb-2">
                                <cat.icon className="w-6 h-6 text-primary-400" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-white">{cat.title}</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-primary-400 text-xs font-bold uppercase tracking-wider">{cat.count}</span>
                                </div>
                                <p className="text-gray-400 text-sm leading-relaxed">{cat.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Topics */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">Top Search <br /> <span className="text-primary-400">Protocols</span></h2>
                        <ul className="space-y-4">
                            {[
                                "Reset Neural Access Keys",
                                "Configure Custom Webhook Mesh",
                                "Change Billing Architecture Mode",
                                "Invite Neural Collaborators",
                                "Export Audit Compliance Logs"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-4 text-gray-300 font-semibold text-sm hover:text-white hover:translate-x-2 transition-all cursor-pointer group p-3 rounded-xl hover:bg-dark-900">
                                    <div className="w-8 h-8 rounded-lg bg-dark-800 text-primary-400 flex items-center justify-center text-xs group-hover:bg-primary-600 group-hover:text-white transition-colors">0{i + 1}</div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="relative aspect-square rounded-3xl overflow-hidden border border-dark-800 bg-dark-900 flex items-center justify-center p-12">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-transparent z-10" />
                        <img src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&q=80&w=1200" alt="Support" className="absolute inset-0 w-full h-full object-cover opacity-50" />
                        <div className="relative z-20 space-y-8 text-center bg-dark-950/80 backdrop-blur-md p-8 rounded-2xl border border-dark-800 w-full">
                            <h3 className="text-2xl font-bold text-white">Live <span className="text-primary-400">Neural Sync</span></h3>
                            <button className="w-full py-3.5 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-500 transition-colors flex items-center justify-center gap-2">
                                Start Session <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* CTA Box */}
                <div className="p-10 md:p-16 rounded-3xl bg-dark-900 border border-dark-800 overflow-hidden relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">Can't resolve <br /> the <span className="text-primary-400">protocol</span>?</h2>
                            <p className="text-gray-400 text-sm">Our team of high-performance architects is standing by.</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/contact" className="px-8 py-4 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-500 transition-colors text-center whitespace-nowrap shadow-lg">Email Protocol</Link>
                            <button className="px-8 py-4 rounded-xl border border-dark-700 bg-dark-800 text-white font-semibold text-sm hover:bg-dark-700 transition-colors text-center whitespace-nowrap">Call Architects</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
