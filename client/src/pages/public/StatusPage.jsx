import { CheckCircle2, AlertCircle, Clock, Zap, Globe, ArrowRight, BarChart3, Activity } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

export default function StatusPage() {
    const systems = [
        { name: "Neural Processing Engine", status: "Operational", uptime: "100%", latency: "18ms" },
        { name: "Asset Mesh Network", status: "Operational", uptime: "99.99%", latency: "42ms" },
        { name: "Core API Protocol", status: "Operational", uptime: "100%", latency: "12ms" },
        { name: "Global Edge Clusters", status: "Operational", uptime: "99.95%", latency: "24ms" },
        { name: "Billing Architecture", status: "Operational", uptime: "100%", latency: "8ms" },
        { name: "Developer SDK Mesh", status: "Operational", uptime: "99.99%", latency: "15ms" }
    ];

    const data = [
        { name: '00:00', val: 18 }, { name: '04:00', val: 22 }, { name: '08:00', val: 16 },
        { name: '12:00', val: 20 }, { name: '16:00', val: 14 }, { name: '20:00', val: 19 },
        { name: '00:00', val: 18 }
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-emerald-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-6xl mx-auto space-y-24 relative z-10">
                {/* Hero Status */}
                <div className="text-center space-y-8">
                    <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-emerald-900/20 border border-emerald-500/20 text-emerald-400 text-sm font-semibold uppercase tracking-wider backdrop-blur-sm">
                        <div className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </div>
                        All Systems Operational
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                        PROTOCOL <br /> <span className="text-emerald-400">VITALS</span>
                    </h1>
                </div>

                {/* System Table */}
                <div className="space-y-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-dark-800 pb-6">
                        <h2 className="text-3xl font-bold text-white">Live Monitor</h2>
                        <div className="flex gap-8">
                            <div className="space-y-1 md:text-right">
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Global Uptime</div>
                                <div className="text-2xl font-bold text-white">99.99%</div>
                            </div>
                            <div className="space-y-1 md:text-right">
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Avg Latency</div>
                                <div className="text-2xl font-bold text-emerald-400">18.4ms</div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {systems.map((sys, i) => (
                            <div key={i} className="p-8 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors group relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-900/5 rounded-full -mr-16 -mt-16 blur-2xl transition-opacity" />
                                <div className="mb-8 flex justify-between items-start gap-4">
                                    <h3 className="text-lg font-bold text-white leading-snug">{sys.name}</h3>
                                    <div className="px-3 py-1 rounded bg-emerald-900/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">{sys.status}</div>
                                </div>
                                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-dark-800/50">
                                    <div className="space-y-1">
                                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Uptime</div>
                                        <div className="text-base font-bold text-white">{sys.uptime}</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Latency</div>
                                        <div className="text-base font-bold text-emerald-400">{sys.latency}</div>
                                    </div>
                                </div>
                                <div className="mt-8 flex gap-1 h-1.5 opacity-30 group-hover:opacity-100 transition-opacity">
                                    {[...Array(15)].map((_, idx) => (
                                        <div key={idx} className="flex-1 rounded-sm bg-emerald-500" />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Graph Box */}
                <div className="p-8 md:p-12 rounded-3xl bg-dark-900 border border-dark-800 space-y-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-900/10 rounded-full -mr-48 -mt-48 blur-3xl opacity-50" />
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 relative z-10">
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold text-white leading-tight">Global Latency <br /> <span className="text-emerald-400">Mesh Analysis</span></h2>
                            <p className="text-gray-400 text-base max-w-sm">Real-time performance metrics across 280+ global edge nodes.</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {['24H', '7D', '30D', '90D'].map(p => (
                                <button key={p} className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${p === '24H' ? 'bg-emerald-600 text-white' : 'bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700'}`}>{p}</button>
                            ))}
                        </div>
                    </div>

                    <div className="h-[300px] w-full relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Area type="monotone" dataKey="val" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                                <XAxis dataKey="name" hide />
                                <YAxis hide />
                                <Tooltip
                                    cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '4 4' }}
                                    contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px', color: '#10b981', fontWeight: 'bold' }}
                                    itemStyle={{ color: '#10b981' }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* History */}
                <div className="max-w-4xl mx-auto space-y-12 pb-12">
                    <h2 className="text-center text-3xl font-bold text-white">System <span className="text-emerald-400">Events</span> Registry</h2>
                    <div className="space-y-8">
                        {[
                            { date: "MAR 02, 2026", event: "Neural processing mesh auto-scaled in response to global load surge. Zero impact.", type: "Info" },
                            { date: "FEB 26, 2026", event: "Security HSM update deployed across all edge clusters. Protocol version 2.4.1 stable.", type: "Upgrade" },
                            { date: "FEB 20, 2026", event: "Scheduled maintenance on AWS S3 mirroring protocol. Completed in 82 seconds.", type: "Maintenance" }
                        ].map((ev, i) => (
                            <div key={i} className="flex gap-6 items-start border-l-2 border-dark-800 pl-8 hover:border-emerald-500/50 transition-colors group py-2">
                                <div className="space-y-3 flex-1">
                                    <div className="flex flex-wrap gap-3 items-center">
                                        <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider">{ev.date}</div>
                                        <div className="px-2.5 py-1 rounded bg-dark-800 text-[10px] font-bold text-gray-300 uppercase tracking-widest">{ev.type}</div>
                                    </div>
                                    <p className="text-gray-300 text-base leading-relaxed group-hover:text-white transition-colors">{ev.event}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
