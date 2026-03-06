import { BarChart3, TrendingUp, Users, FolderKanban, ArrowUp, ArrowDown } from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
} from 'recharts';

const monthlyData = [
    { name: 'Yan', loyihalar: 4, foydalanish: 240 },
    { name: 'Fev', loyihalar: 7, foydalanish: 390 },
    { name: 'Mar', loyihalar: 5, foydalanish: 320 },
    { name: 'Apr', loyihalar: 12, foydalanish: 480 },
    { name: 'May', loyihalar: 9, foydalanish: 520 },
    { name: 'Iyun', loyihalar: 15, foydalanish: 680 },
    { name: 'Iyul', loyihalar: 18, foydalanish: 750 },
];

const weeklyData = [
    { name: 'Dush', qiymat: 12 },
    { name: 'Sesh', qiymat: 19 },
    { name: 'Chor', qiymat: 8 },
    { name: 'Pay', qiymat: 15 },
    { name: 'Jum', qiymat: 22 },
    { name: 'Shan', qiymat: 5 },
    { name: 'Yak', qiymat: 3 },
];

const stats = [
    {
        label: 'Jami so\'rovlar',
        value: '2,847',
        change: '+12.5%',
        up: true,
        icon: TrendingUp,
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/20',
    },
    {
        label: 'Faol foydalanuvchilar',
        value: '1,234',
        change: '+8.2%',
        up: true,
        icon: Users,
        color: 'text-blue-400',
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/20',
    },
    {
        label: 'Loyihalar soni',
        value: '456',
        change: '-2.4%',
        up: false,
        icon: FolderKanban,
        color: 'text-amber-400',
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/20',
    },
    {
        label: "O'rtacha vaqt",
        value: '2.3s',
        change: '-15.3%',
        up: true,
        icon: BarChart3,
        color: 'text-purple-400',
        bg: 'bg-purple-500/10',
        border: 'border-purple-500/20',
    },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-dark-800 border border-dark-700 rounded-xl p-3 shadow-xl">
                <p className="text-xs text-dark-400 mb-1">{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
                        {entry.name}: {entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function AnalyticsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-white">Analitika</h1>
                <p className="text-dark-400 text-sm mt-1">Foydalanish statistikasi va tahlillar</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <div
                        key={i}
                        className={`p-5 rounded-2xl bg-dark-900/50 border ${stat.border} card-hover`}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                            </div>
                            <span
                                className={`flex items-center gap-1 text-xs font-medium ${stat.up ? 'text-emerald-400' : 'text-red-400'
                                    }`}
                            >
                                {stat.up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                                {stat.change}
                            </span>
                        </div>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                        <p className="text-xs text-dark-400 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Area Chart */}
                <div className="p-6 rounded-2xl bg-dark-900/50 border border-dark-800/50">
                    <h3 className="text-base font-semibold text-white mb-6">Oylik foydalanish</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={monthlyData}>
                            <defs>
                                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                            <YAxis stroke="#64748b" fontSize={12} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="monotone"
                                dataKey="foydalanish"
                                name="Foydalanish"
                                stroke="#6366f1"
                                fill="url(#colorUsage)"
                                strokeWidth={2}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Bar Chart */}
                <div className="p-6 rounded-2xl bg-dark-900/50 border border-dark-800/50">
                    <h3 className="text-base font-semibold text-white mb-6">Haftalik faollik</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={weeklyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                            <YAxis stroke="#64748b" fontSize={12} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar
                                dataKey="qiymat"
                                name="So'rovlar"
                                fill="#6366f1"
                                radius={[6, 6, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
