import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    FolderKanban,
    Settings,
    LogOut,
    X,
    ShieldCheck,
    Crown,
    Activity,
    CreditCard
} from 'lucide-react';

const adminNavItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Stats Overview', end: true },
    { to: '/admin/users', icon: Users, label: 'User Management' },
    { to: '/admin/projects', icon: FolderKanban, label: 'All Projects' },
    { to: '/admin/activities', icon: Activity, label: 'Global Activities' },
    { to: '/admin/billing', icon: CreditCard, label: 'Kreditlar va Obuna' },
    { to: '/admin/settings', icon: Settings, label: 'System Settings' },
];

export default function AdminSidebar({ isOpen, onClose }) {
    const { user, logout } = useAuth();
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
            {/* Logo area with Admin theme */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-dark-800 bg-dark-900/50">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-yellow-500/20 text-yellow-500 flex items-center justify-center">
                        <Crown className="w-4 h-4" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white tracking-tight">LUMA <span className="text-yellow-500">PRO</span></h1>
                        <p className="text-[10px] text-yellow-500/70 font-semibold tracking-wider">ADMIN CONTROL</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="lg:hidden p-1.5 rounded-md text-dark-400 hover:text-white hover:bg-dark-800 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Admin Info */}
            <div className="px-6 py-4 border-b border-dark-800 bg-dark-950">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full border border-yellow-500/30 flex items-center justify-center bg-dark-800 text-yellow-500 font-bold text-xs">
                        {user?.name?.charAt(0) || 'A'}
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-white truncate max-w-[130px]">{user?.name || 'Admin'}</p>
                        <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded text-yellow-500 font-semibold">
                            <ShieldCheck className="w-3 h-3" />
                            System Admin
                        </span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
                {adminNavItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? 'bg-yellow-500/10 text-yellow-500'
                                : 'text-dark-300 hover:text-white hover:bg-dark-800'
                            }`
                        }
                    >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Back to User Dashboard */}
            <div className="p-4 border-t border-dark-800">
                <Link
                    to="/dashboard"
                    className="flex items-center justify-center gap-2 w-full py-2 mb-2 rounded-lg bg-dark-900 border border-dark-800 text-sm font-semibold text-dark-300 hover:text-white transition-colors"
                >
                    <LayoutDashboard className="w-4 h-4" />
                    User Mode
                </Link>
            </div>

            {/* Logout */}
            <div className="px-4 pb-4">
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
