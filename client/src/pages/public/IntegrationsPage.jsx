import { Link } from 'react-router-dom';
import { Terminal, ArrowRight } from 'lucide-react';

export default function IntegrationsPage() {
    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-6xl mx-auto space-y-24 relative z-10">
                {/* Hero */}
                <div className="text-center space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                        LUMA Ecosystem
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                        CONNECT <br /> <span className="text-primary-400">EVERYTHING</span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        LUMA AI isn't an island. It's an API-first <span className="text-white">neural hub</span> that connects to your existing creative protocol.
                    </p>
                </div>

                {/* Integration Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {[
                        { name: "Figma", color: "#F24E1E", desc: "Sync design assets directly to neural storage." },
                        { name: "Slack", color: "#4A154B", desc: "Get real-time neural alerts and progress." },
                        { name: "Adobe CC", color: "#FF0000", desc: "High-speed asset bridge for PS, AE, and PR." },
                        { name: "GitHub", color: "#181717", desc: "Automate CI/CD pipelines with neural assets." },
                        { name: "Blender", color: "#F5792A", desc: "Render neural 3D assets in milliseconds." },
                        { name: "Okta", color: "#007DC1", desc: "Enterprise-grade SSO & Scim provisioning." },
                        { name: "AWS S3", color: "#FF9900", desc: "Mirror your neural storage to global buckets." },
                        { name: "Discord", color: "#5865F2", desc: "Collaborate via neural webhooks and bots." },
                        { name: "Stripe", color: "#008CDD", desc: "Manage billing architecture protocols." },
                        { name: "Zapier", color: "#FF4A00", desc: "Chain neural operations with 5000+ apps." }
                    ].map((int, i) => (
                        <div key={i} className="group p-6 md:p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors relative overflow-hidden flex flex-col items-center text-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-dark-950 border border-dark-800 flex items-center justify-center p-4 group-hover:scale-105 transition-transform duration-500 shadow-md group-hover:shadow-lg" style={{ boxShadow: `0 4px 20px ${int.color}15` }}>
                                <div className="absolute font-bold text-xs text-white/50 group-hover:text-white transition-colors">{int.name.substring(0, 2).toUpperCase()}</div>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-lg font-bold text-white">{int.name}</h3>
                                <p className="text-gray-400 text-xs leading-relaxed">{int.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Developer Hub */}
                <div className="p-8 md:p-16 rounded-3xl bg-dark-900 border border-dark-800 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-900/10 rounded-full -mr-48 -mt-48 blur-3xl opacity-50" />
                    <div className="space-y-8 relative z-10">
                        <Terminal className="w-10 h-10 text-primary-400" />
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">Build your <br /> own <span className="text-primary-400">integration</span></h2>
                            <p className="text-gray-400 text-base leading-relaxed">Our SDK protocol allows you to build custom bridges in minutes. Python, Node.js, and Go support.</p>
                        </div>
                        <ul className="space-y-3 pb-2">
                            {['Zero-latency API endpoints', 'GraphQL Federated Mesh', 'Custom Webhook Protocols'].map(p => (
                                <li key={p} className="flex items-center gap-3 text-sm font-semibold text-gray-300">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                                    {p}
                                </li>
                            ))}
                        </ul>
                        <Link to="/docs" className="w-fit px-8 py-3.5 rounded-xl bg-white text-dark-950 font-semibold text-sm hover:bg-gray-100 transition-colors flex items-center gap-2 shadow-xl">
                            Developer Documentation <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-dark-800 bg-dark-950 p-6 sm:p-8 flex flex-col justify-between group shadow-2xl">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/50" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                            <div className="w-3 h-3 rounded-full bg-green-500/50" />
                        </div>
                        <code className="text-primary-300 font-mono text-sm block space-y-3 p-4 group-hover:translate-x-2 transition-transform duration-500 overflow-x-auto whitespace-nowrap">
                            <span className="text-indigo-400">import</span> {`{`} LUMA {`}`} <span className="text-indigo-400">from</span> '@luma/neural-core';<br /><br />
                            <span className="text-cyan-400">const</span> config = &#123; <br />
                            &nbsp;&nbsp; protocol: 'hyper-speed', <br />
                            &nbsp;&nbsp; nodes: 280, <br />
                            &nbsp;&nbsp; encryption: 'AES-256' <br />
                            &#125;; <br /><br />
                            LUMA.<span className="text-emerald-400">init</span>(config);
                        </code>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 text-6xl font-black uppercase tracking-widest select-none pointer-events-none">LUMA API</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
