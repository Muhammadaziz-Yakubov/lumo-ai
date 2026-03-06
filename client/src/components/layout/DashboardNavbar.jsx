import { Menu, Bell, Search, User as UserIcon, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function DashboardNavbar({ onMenuClick }) {
    const { user, logout } = useAuth();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="sticky top-0 z-30 bg-dark-950/80 backdrop-blur-xl border-b border-dark-800/50">
            <div className="flex items-center justify-between px-5 sm:px-6 md:px-8 lg:px-10 h-16">
                {/* Left side */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={onMenuClick}
                        className="lg:hidden p-2 rounded-lg text-dark-400 hover:text-white hover:bg-dark-800 transition-colors"
                    >
                        <Menu className="w-5 h-5" />
                    </button>

                    {/* Global Search */}
                    <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-900 border border-dark-800 w-72 focus-within:border-dark-600 transition-colors">
                        <Search className="w-4 h-4 text-dark-500" />
                        <input
                            type="text"
                            placeholder="Loyihalarni qidirish..."
                            className="bg-transparent text-sm text-dark-200 placeholder-dark-500 outline-none w-full"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    navigate(`/dashboard/projects?search=${e.target.value}`);
                                }
                            }}
                        />
                    </div>
                </div>

                {/* Right side */}
                <div className="flex items-center gap-3">
                    {/* Credits Display */}
                    <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 mr-2">
                        <span className="text-xs font-semibold text-primary-400">{user?.credits || 0} kredit</span>
                    </div>

                    <button className="relative p-2 rounded-lg text-dark-400 hover:text-white hover:bg-dark-800 transition-colors">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full ring-2 ring-dark-950" />
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => setShowProfileMenu(!showProfileMenu)}
                            className="flex items-center gap-3 ml-1 pl-4 border-l border-dark-800/50 hover:opacity-80 transition-opacity"
                        >
                            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-sm font-semibold text-white overflow-hidden">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    user?.name?.charAt(0)?.toUpperCase() || 'U'
                                )}
                            </div>
                            <div className="hidden sm:block text-left">
                                <p className="text-sm font-medium text-dark-100 leading-tight">{user?.name || 'Foydalanuvchi'}</p>
                                <p className="text-xs text-dark-500 leading-tight font-semibold capitalize">{user?.plan || 'Free'}</p>
                            </div>
                        </button>

                        {/* Profile Dropdown */}
                        {showProfileMenu && (
                            <>
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setShowProfileMenu(false)}
                                />
                                <div className="absolute right-0 mt-3 w-56 rounded-2xl bg-dark-900 border border-dark-800 shadow-2xl z-20 overflow-hidden animate-fade-in">
                                    <div className="p-4 border-b border-dark-800 bg-dark-800/30">
                                        <p className="text-sm font-semibold text-white">{user?.name}</p>
                                        <p className="text-xs text-dark-500 truncate">{user?.email}</p>
                                    </div>
                                    <div className="p-2">
                                        <Link
                                            to="/dashboard/settings"
                                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors"
                                            onClick={() => setShowProfileMenu(false)}
                                        >
                                            <UserIcon className="w-4 h-4" />
                                            Profil
                                        </Link>
                                        <Link
                                            to="/dashboard/billing"
                                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors"
                                            onClick={() => setShowProfileMenu(false)}
                                        >
                                            <SettingsIcon className="w-4 h-4" />
                                            Plan va To'lovlar
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-500/10 transition-colors text-left"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Chiqish
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
