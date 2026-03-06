export default function TermsPage() {
    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-4xl mx-auto space-y-16 relative z-10">
                <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                        Legal Protocol
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                        TERMS <br /> <span className="text-primary-400">OF SERVICE</span>
                    </h1>
                    <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Protocol Version: 2026.1.0-STABLE</p>
                </div>

                <div className="prose prose-invert max-w-none space-y-12">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white border-b border-dark-800 pb-2">01. Service License</h2>
                        <p className="text-gray-400 text-base leading-relaxed">By accessing the LUMA AI Neural Core, you are granted a non-exclusive, non-transferable license to utilize our neural processing network. This license remains active as long as your account follows the creative ethics protocol.</p>
                    </section>
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white border-b border-dark-800 pb-2">02. Creative Ownership</h2>
                        <p className="text-gray-400 text-base leading-relaxed">You retain 100% intellectual property rights over any neural assets generated using the LUMA AI Engine. We claim zero rights to your creative works. Your assets, your protocol, your future.</p>
                    </section>
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white border-b border-dark-800 pb-2">03. Network Usage Limits</h2>
                        <p className="text-gray-400 text-base leading-relaxed">System abuse, rate-limit bypassing, or malicious neural injections will result in an immediate protocol ban. We reserve the right to terminate neural access for any entity violating SOC2-grade security compliance.</p>
                    </section>
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white border-b border-dark-800 pb-2">04. Limitation of Liability</h2>
                        <p className="text-gray-400 text-base leading-relaxed">LUMA AI provides high-performance neural compute but does not guarantee success for specific creative projects. Our maximum liability is capped at 12 months of your specific protocol fees.</p>
                    </section>
                </div>
            </div>
        </section>
    );
}
