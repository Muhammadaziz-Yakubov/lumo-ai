import { Check, Sparkles, CreditCard, Clock, Zap, Crown, Rocket, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import toast from 'react-hot-toast';

const plans = [
    {
        id: 'free',
        name: "Trial (Free)",
        price: '$0',
        period: '/muddatsiz',
        credits: 100,
        features: ['100 ta kredit', 'Asosiy AI modellari', '3 ta gacha loyiha', 'Jamoaviy kirish (yo\'q)'],
        color: 'text-dark-400',
        icon: Sparkles
    },
    {
        id: 'pro',
        name: 'Professional',
        price: '$12',
        period: '/oy',
        credits: 1000,
        features: ['1000 ta kredit', 'Barcha AI modellar', 'Cheksiz loyihalar', 'Priority qo\'llab-quvvatlash'],
        recommended: true,
        color: 'text-primary-400',
        icon: Rocket
    },
    {
        id: 'business',
        name: 'Enterprise',
        price: '$39',
        period: '/oy',
        credits: 5000,
        features: ['5000 ta kredit', 'Eksklyuziv modellar', 'API integratsiya', 'Shaxsiy menejer'],
        color: 'text-yellow-500',
        icon: Crown
    },
];

export default function BillingPage() {
    const { user, upgradePlan } = useAuth();
    const [loading, setLoading] = useState(null);

    const handleUpgrade = async (planId) => {
        if (user.plan === planId) return;

        setLoading(planId);
        try {
            await upgradePlan(planId);
            toast.success(`Muvaffaqiyatli ${planId} rejasiga o'tildi!`);
        } catch (error) {
            toast.error("To'lovda xatolik yuz berdi");
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">
            <div className="text-center space-y-3">
                <h1 className="text-4xl font-bold text-white tracking-tight">Kreditlar va Obuna</h1>
                <p className="text-dark-400 max-w-xl mx-auto">Loyihalaringiz uchun kreditlar sotib oling yoki rejangizni yangilang.</p>
            </div>

            {/* User Current Usage Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-[0.03] scale-150 rotate-12">
                        <CreditCard className="w-32 h-32" />
                    </div>
                    <h3 className="text-sm font-bold text-dark-500 uppercase tracking-widest">Joriy balans</h3>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-white">{user?.credits || 0}</span>
                        <span className="text-dark-500 text-sm font-medium">kredit</span>
                    </div>
                    <div className="pt-4">
                        <div className="h-2 w-full bg-dark-800 rounded-full overflow-hidden">
                            <div className="h-full bg-primary-500 rounded-full" style={{ width: `${Math.min((user?.credits / 1000) * 100, 100)}%` }} />
                        </div>
                        <p className="text-[10px] text-dark-600 mt-2 font-bold uppercase tracking-widest">Oylik limitdan foydalanish</p>
                    </div>
                </div>

                <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 space-y-4">
                    <h3 className="text-sm font-bold text-dark-500 uppercase tracking-widest">Joriy reja</h3>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400">
                            <Zap className="w-5 h-5 fill-primary-400" />
                        </div>
                        <span className="text-2xl font-bold text-white uppercase tracking-tight">{user?.plan || 'Free'}</span>
                    </div>
                    <p className="text-xs text-dark-500 leading-relaxed">Sizning obunangiz faol holatda. Keyingi yangilanish avtomatik amalga oshiriladi.</p>
                </div>

                <div className="p-8 rounded-3xl bg-gradient-to-br from-primary-600/10 to-transparent border border-primary-500/20 flex flex-col justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-primary-400 uppercase tracking-widest mb-2">Referral bonus</h3>
                        <p className="text-xs text-dark-400 leading-relaxed">
                            Do'stlaringizga taklif yuboring va har biriga <span className="text-white font-bold">50 kredit</span> oling!
                        </p>
                    </div>
                    <div className="pt-4">
                        <div className="p-3 rounded-xl bg-dark-950 border border-dark-800 flex items-center justify-between">
                            <span className="text-xs font-mono text-dark-400 md:truncate">{user?.referralCode || 'CODE'}</span>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(user?.referralCode);
                                    toast.success("Nusxa olindi!");
                                }}
                                className="text-[10px] font-bold text-primary-400 hover:text-primary-300"
                            >
                                NUSXA OLISH
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Plan Selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {plans.map((plan, i) => (
                    <div
                        key={i}
                        className={`p-10 rounded-3xl border flex flex-col transition-all duration-300 hover:scale-[1.02] ${plan.recommended
                            ? 'bg-gradient-to-b from-primary-600/20 via-dark-950 to-dark-950 border-primary-500/30'
                            : 'bg-dark-900 border-dark-800'
                            } ${user?.plan === plan.id ? 'ring-2 ring-primary-500 shadow-2xl shadow-primary-500/10' : ''}`}
                    >
                        {plan.recommended && (
                            <div className="w-fit px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
                                <span className="text-[10px] font-black text-primary-400 uppercase tracking-widest italic">Tavsiya etiladi</span>
                            </div>
                        )}

                        <div className="mb-8">
                            <div className={`w-14 h-14 rounded-2xl bg-dark-800 flex items-center justify-center mb-6 ${plan.color}`}>
                                <plan.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-black text-white">{plan.price}</span>
                                <span className="text-dark-500 text-sm font-medium">{plan.period}</span>
                            </div>
                            <p className="text-xs text-primary-400 font-bold mt-4 uppercase tracking-widest">{plan.credits} ta kredit</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-1">
                            {plan.features.map((f, j) => (
                                <li key={j} className="flex items-center gap-3 text-sm text-dark-300">
                                    <Check className={`w-4 h-4 flex-shrink-0 ${plan.id === 'free' ? 'text-dark-600' : 'text-primary-500'}`} />
                                    {f}
                                </li>
                            ))}
                        </ul>

                        <button
                            onClick={() => handleUpgrade(plan.id)}
                            disabled={user?.plan === plan.id || loading === plan.id}
                            className={`w-full py-4 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${user?.plan === plan.id
                                ? 'bg-dark-800 text-dark-500 cursor-default cursor-not-allowed'
                                : plan.recommended
                                    ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:shadow-xl hover:shadow-primary-500/25'
                                    : 'bg-dark-800 text-white hover:bg-dark-700'
                                }`}
                        >
                            {loading === plan.id ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : user?.plan === plan.id ? (
                                'Joriy reja'
                            ) : (
                                "Hoziroq boshlash"
                            )}
                        </button>
                    </div>
                ))}
            </div>

            {/* History Table */}
            <div className="p-8 rounded-3xl bg-dark-900 border border-dark-800 overflow-hidden">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-dark-800 flex items-center justify-center text-dark-400">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">To'lovlar tarixi</h2>
                        <p className="text-sm text-dark-500">Hisob-fakturalar va tranzaksiyalarni ko'rib chiqing</p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-dark-800">
                                <th className="py-4 px-6 text-xs font-bold text-dark-500 uppercase tracking-widest">Tranzaksiya</th>
                                <th className="py-4 px-6 text-xs font-bold text-dark-500 uppercase tracking-widest text-center">Plan</th>
                                <th className="py-4 px-6 text-xs font-bold text-dark-500 uppercase tracking-widest text-center">Summa</th>
                                <th className="py-4 px-6 text-xs font-bold text-dark-500 uppercase tracking-widest text-right">Holat</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-dark-800">
                            <tr className="group hover:bg-dark-800/30 transition-colors">
                                <td className="py-5 px-6">
                                    <p className="text-sm font-bold text-white uppercase tracking-tight">Kreditlarni to'ldirish</p>
                                    <p className="text-xs text-dark-500 mt-1">ID: TX-92841M • Bugun</p>
                                </td>
                                <td className="py-5 px-6 text-center">
                                    <span className="px-3 py-1 rounded-lg bg-primary-500/10 text-primary-400 text-[10px] font-black uppercase">PRO PLAN</span>
                                </td>
                                <td className="py-5 px-6 text-center text-sm font-bold text-white">$12.00</td>
                                <td className="py-5 px-6 text-right">
                                    <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest">MUVAFFAQYATLI</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
