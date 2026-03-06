import { useTranslation } from 'react-i18next';
import { Twitter, Linkedin } from 'lucide-react';

export default function TeamPage() {
    const { t } = useTranslation();

    const teamMembers = [
        { name: "John Wick", role: "Neuro-Architect", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
        { name: "Sarah Connor", role: "AI Security Protocol", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
        { name: "Tony Stark", role: "Cloud Mesh Engineer", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
        { name: "Elena Gilbert", role: "Creative Ops Direct", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400" }
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative">
            <div className="max-w-6xl mx-auto space-y-16">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">{t('about.team_title')}</h1>
                    <p className="text-dark-400 text-lg leading-relaxed">{t('about.team_desc')}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((m, i) => (
                        <div key={i} className="group space-y-4">
                            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-dark-900 border border-dark-800 relative">
                                <img src={m.img} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 gap-3">
                                    <div className="p-2 rounded-lg bg-dark-800/80 text-white hover:bg-primary-600 transition-colors cursor-pointer backdrop-blur"><Twitter className="w-4 h-4" /></div>
                                    <div className="p-2 rounded-lg bg-dark-800/80 text-white hover:bg-primary-600 transition-colors cursor-pointer backdrop-blur"><Linkedin className="w-4 h-4" /></div>
                                </div>
                            </div>
                            <div className="text-center">
                                <h4 className="text-lg font-bold text-white">{m.name}</h4>
                                <p className="text-sm text-primary-500 mt-1">{m.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
