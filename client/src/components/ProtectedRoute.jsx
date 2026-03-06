import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, adminOnly = false }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen bg-dark-950 flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-primary-500/20 border-t-primary-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!user) {
        // Auth bo'lmagan foydalanuvchini login sahifasiga yo'naltirish
        const redirectPath = adminOnly ? "/admin/login" : "/login";
        return <Navigate to={redirectPath} state={{ from: location }} replace />;
    }

    if (adminOnly && user.role !== 'admin') {
        // Admin huquqi yo'q foydalanuvchini dashboardga yo'naltirish
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}
