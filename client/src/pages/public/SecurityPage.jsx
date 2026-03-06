import { Shield, Lock, Globe, Zap, Eye, AlertCircle, Key, FileText } from 'lucide-react';

export default function SecurityPage() {
    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-red-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-6xl mx-auto space-y-24 relative z-10">
                {/* Hero */}
                <div className="text-center space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-900/30 text-red-500 text-sm font-semibold uppercase tracking-wider">
                        Trust Protocol
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                        MILITARY <br /> <span className="text-red-500">GRADE TRUST</span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Security isn't a feature at LUMA AI. It's the <span className="text-white">foundation of every neural request</span> we process.
                    </p>
                </div>

                {/* Main Security Blocks */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        { icon: Lock, title: "AES-256 Encryption", desc: "Every asset in our neural mesh is encrypted at-rest using AES-256-GCM. Decryption keys are managed via isolated HSMs." },
                        { icon: Shield, title: "SOC2 Type II", desc: "Our infrastructure and operational processes are audited annually for SOC2 compliance. Gold standard trust." },
                        { icon: Eye, title: "Vulnerability Scanning", desc: "Continuous 24/7 scanning of our entire edge network. Automated patching of neural cluster OS and core SDKs." },
                        { icon: Key, title: "Identity Control", desc: "Granular RBAC, SSO with SAML 2.0, and required MFA for all administrative neural protocols." },
                        { icon: AlertCircle, title: "Incident Protocol", desc: "Sub-10 minute detection and response time. Dedicated security engineering team on standby 24/7/365." },
                        { icon: Globe, title: "GDPR & HIPAA", desc: "Designed for global data sovereignty. Choose your region for neural storage and processing to match local laws." }
                    ].map((sec, i) => (
                        <div key={i} className="group p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors flex flex-col items-center text-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-red-900/10 border border-red-500/20 flex items-center justify-center p-4 group-hover:scale-105 group-hover:bg-red-900/20 transition-all duration-500 shadow-sm">
                                <sec.icon className="w-8 h-8 text-red-500" />
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-white">{sec.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{sec.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Compliance Logos Bar */}
                <div className="p-10 rounded-3xl bg-dark-900 border border-dark-800 flex flex-wrap justify-center items-center gap-12 text-gray-400">
                    {['SOC2 TYPE II', 'GDPR READY', 'HIPAA COMPLIANT', 'AES-256 GCM', 'ISO 27001', 'PCI-DSS'].map(c => (
                        <div key={c} className="text-lg font-bold tracking-widest uppercase">{c}</div>
                    ))}
                </div>

                {/* Security Whitepaper CTA */}
                <div className="p-12 md:p-16 rounded-3xl bg-dark-900 border border-dark-800 text-center flex flex-col items-center gap-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent" />
                    <div className="relative z-10 space-y-4 max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">Review our <br /> <span className="text-red-500">Security Audit</span></h2>
                        <p className="text-gray-400 text-sm">For enterprise-grade trust, download our full 2026 security protocol docs.</p>
                    </div>
                    <button className="relative z-10 px-8 py-4 rounded-xl bg-white text-dark-950 font-bold text-sm hover:bg-gray-100 transition-colors shadow-lg flex items-center gap-3">
                        Download Security Whitepaper <FileText className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}
