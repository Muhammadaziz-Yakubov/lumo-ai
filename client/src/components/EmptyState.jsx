import { FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EmptyState({
    icon: Icon = FolderOpen,
    title = "Ma'lumot topilmadi",
    desc = "Hozircha hech narsa yo'q",
    action
}) {
    return (
        <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
            <div className="w-20 h-20 rounded-2xl bg-dark-800/50 border border-dark-700/50 flex items-center justify-center mb-6">
                <Icon className="w-10 h-10 text-dark-500" />
            </div>
            <h3 className="text-lg font-semibold text-dark-200 mb-2">{title}</h3>
            <p className="text-dark-400 text-sm mb-6 text-center max-w-sm">{desc}</p>

            {action && (
                typeof action === 'object' && action.to ? (
                    <Link
                        to={action.to}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-500 transition-all shadow-lg shadow-primary-500/20"
                    >
                        {action.icon && <action.icon className="w-4 h-4" />}
                        {action.label}
                    </Link>
                ) : action
            )}
        </div>
    );
}
