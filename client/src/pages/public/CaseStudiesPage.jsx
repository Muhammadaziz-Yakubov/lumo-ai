import { Link } from 'react-router-dom';
import { Sparkles, Zap, TrendingUp, Users, Target, Shield, ArrowRight, Globe } from 'lucide-react';

export default function CaseStudiesPage() {
    const cases = [
        { id: 1, title: "How TechFlow scaled creative ops by 1200% using LUMA AI Neural Core.", client: "TechFlow Pro", results: "+1200% Efficiency", category: "Enterprise" },
        { id: 2, title: "Case Study: Automating mid-journey asset generation for Global Media Labs.", client: "Media Labs", results: "-80% Latency", category: "Automation" },
        { id: 3, title: "ScaleProtocol: Scaling to 2M concurrent neural requests in under 3 months.", client: "ScaleProtocol", results: "2M Requests", category: "System Architecture" },
        { id: 4, title: "LUMA AI: The secret weapon for CreativeAgencia's 2026 campaign cycle.", client: "Agencia Creative", results: "30 Projects/Day", category: "Ads Tech" }
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-7xl mx-auto space-y-24 relative z-10">
                {/* Hero */}
                <div className="text-center space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                        Validated Protocol
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                        PROVEN <br /> <span className="text-primary-400">CASE DATA</span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Leading companies and high-growth startups are <span className="text-white">re-engineering their creative future</span> with LUMA AI.
                    </p>
                </div>

                {/* Case Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {cases.map((cs) => (
                        <div key={cs.id} className="group flex flex-col gap-8 p-10 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-primary-900/10 rounded-full -mr-24 -mt-24 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="flex justify-between items-start relative z-10">
                                <div className="px-4 py-1.5 rounded-lg bg-dark-800 border border-dark-700 text-xs font-semibold uppercase tracking-wider text-primary-400">{cs.category}</div>
                                <TrendingUp className="w-6 h-6 text-primary-400 group-hover:scale-110 transition-transform" />
                            </div>
                            <div className="space-y-6 relative z-10 flex-1">
                                <h2 className="text-2xl md:text-3xl font-bold text-white leading-snug group-hover:text-primary-400 transition-colors">{cs.title}</h2>
                                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-dark-800">
                                    <div className="space-y-2">
                                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Client Protocol</div>
                                        <div className="text-base font-bold text-white">{cs.client}</div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Validated Results</div>
                                        <div className="text-base font-bold text-emerald-400">{cs.results}</div>
                                    </div>
                                </div>
                            </div>
                            <button className="w-fit flex items-center gap-2 text-white font-semibold text-sm hover:text-primary-400 transition-colors group-hover:translate-x-1">
                                Review Full Audit <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Stat Box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: Zap, val: "1.2B", lab: "Neural Requests" },
                        { icon: Users, val: "500k+", lab: "Architects" },
                        { icon: Globe, val: "280+", lab: "Edge Nodes" },
                        { icon: Shield, val: "99.9%", lab: "Stability" }
                    ].map((st, i) => (
                        <div key={i} className="p-8 rounded-3xl bg-dark-900 border border-dark-800 text-center space-y-4 hover:border-dark-700 transition-colors group">
                            <div className="w-12 h-12 rounded-xl bg-primary-900/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-900/40 transition-colors">
                                <st.icon className="w-6 h-6 text-primary-400" />
                            </div>
                            <div className="text-4xl font-bold text-white">{st.val}</div>
                            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{st.lab}</div>
                        </div>
                    ))}
                </div>

                {/* Final Quote */}
                <div className="relative overflow-hidden flex items-center justify-center rounded-3xl group py-24 md:py-32 border border-dark-800">
                    <img src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&q=80&w=1200" alt="Futuristic" className="absolute inset-0 w-full h-full object-cover opacity-20" />
                    <div className="absolute inset-0 bg-dark-950/80" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950 to-transparent" />
                    <div className="relative z-10 space-y-8 max-w-4xl px-6 text-center">
                        <p className="text-2xl md:text-4xl font-bold text-white leading-tight">"BY FAR THE MOST STABLE NEURAL ARCHITECTURE WE HAVE EVER DEPLOYED IN PRODUCTION PROTOCOLS."</p>
                        <div className="flex items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary-600 border-2 border-primary-500/50" />
                            <div className="text-left">
                                <div className="text-base font-bold text-white">Zuckerberg-Clone</div>
                                <div className="text-xs font-semibold text-primary-400 uppercase tracking-wider">Meta-AI Director</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
