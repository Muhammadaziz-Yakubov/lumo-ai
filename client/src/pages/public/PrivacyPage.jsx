export default function PrivacyPage() {
    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-4xl mx-auto space-y-16 relative z-10">
                <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                        Ethics Protocol
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                        PRIVACY <br /> <span className="text-primary-400">CHARTER</span>
                    </h1>
                    <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Effective Protocol Version: 2026.01.01</p>
                </div>

                <div className="prose prose-invert max-w-none space-y-12">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white border-b border-dark-800 pb-2">01. Data Collection</h2>
                        <p className="text-gray-400 text-base leading-relaxed">LUMA AI collects minimal neural telemetry required to optimize your creative workflow. We do not sell your neural assets or creative metadata to third-party data brokers. Every byte of data collected is encrypted at the source using your unique protocol key.</p>
                    </section>
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white border-b border-dark-800 pb-2">02. Neural Storage Encryption</h2>
                        <p className="text-gray-400 text-base leading-relaxed">All creative assets stored on our global neural mesh are shard-encrypted. Even LUMA AI engineers cannot access the content of your neural assets without your explicit cryptographic authorization.</p>
                    </section>
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white border-b border-dark-800 pb-2">03. User Rights</h2>
                        <p className="text-gray-400 text-base leading-relaxed">Under the LUMA Privacy Protocol, you have the right to purge your neural profile at any time. This request triggers a global neural wash, deleting all sharded data from our 280+ edge nodes within 24 hours.</p>
                    </section>
                </div>
            </div>
        </section>
    );
}
