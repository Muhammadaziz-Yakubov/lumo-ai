import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    FolderKanban,
    PlusCircle,
    BarChart3,
    CreditCard,
    Settings,
    LogOut,
    X,
    Sparkles,
    History,
    ShieldCheck
} from 'lucide-react';

const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Bosh sahifa', end: true },
    { to: '/dashboard/projects', icon: FolderKanban, label: 'Loyihalar' },
    { to: '/dashboard/create', icon: PlusCircle, label: 'Yangi loyiha' },
    { to: '/dashboard/activities', icon: History, label: 'Harakatlar' },
    { to: '/dashboard/analytics', icon: BarChart3, label: 'Analitika' },
    { to: '/dashboard/billing', icon: CreditCard, label: "To'lovlar" },
    { to: '/dashboard/settings', icon: Settings, label: 'Sozlamalar' },
];

export default function Sidebar({ isOpen, onClose }) {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <aside
            className={`fixed top-0 left-0 z-50 h-full w-64 bg-dark-950 border-r border-dark-800 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
        >
            {/* Logo */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-dark-800">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white tracking-tight">LUMA</h1>
                        <p className="text-[10px] text-dark-500 font-semibold tracking-wider">Platforma</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="lg:hidden p-1.5 rounded-md text-dark-400 hover:text-white hover:bg-dark-800 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? 'bg-primary-900/30 text-primary-400'
                                : 'text-dark-300 hover:text-white hover:bg-dark-800'
                            }`
                        }
                    >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Upgrade card */}
            <div className="px-4 pb-4">
                <div className="rounded-xl bg-dark-900 border border-dark-800 p-4 text-center space-y-3">
                    <div className="flex items-center justify-center gap-2 text-primary-400">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-sm font-semibold tracking-wide">Pro'ga o'ting</span>
                    </div>
                    <p className="text-xs text-dark-400 leading-relaxed">
                        Cheksiz loyihalar va AI modellaridan foydalaning
                    </p>
                    <Link to="/dashboard/billing" className="block w-full py-2 rounded-lg bg-white text-dark-950 text-xs font-semibold hover:bg-gray-100 transition-colors">
                        Yangilash
                    </Link>
                </div>
            </div>

            {/* Logout */}
            <div className="p-4 border-t border-dark-800">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-dark-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                    <LogOut className="w-4 h-4" />
                    Chiqish
                </button>
            </div>
        </aside>
    );
}
