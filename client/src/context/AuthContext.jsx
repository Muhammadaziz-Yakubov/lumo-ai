import { createContext, useContext, useState, useEffect } from 'react';
import api from '../lib/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    // Profil ma'lumotlarini yuklash
    const loadProfile = async () => {
        try {
            const { data } = await api.get('/auth/profile');
            setUser(data.user);
            setStats(data.stats);
        } catch (error) {
            localStorage.removeItem('luma_token');
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('luma_token');
        if (token) {
            loadProfile();
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password });
        localStorage.setItem('luma_token', data.token);
        setUser(data.user);
        loadProfile();
    };

    const adminLogin = async (username, password) => {
        const { data } = await api.post('/auth/admin-login', { username, password });
        localStorage.setItem('luma_token', data.token);
        setUser(data.user);
        loadProfile();
    };

    const googleLogin = async (payload) => {
        // payload can be string (credential) or object { access_token }
        const body = typeof payload === 'string' ? { credential: payload } : payload;
        const { data } = await api.post('/auth/google', body);
        localStorage.setItem('luma_token', data.token);
        setUser(data.user);
        loadProfile();
    };

    const githubLogin = async (code) => {
        const { data } = await api.post('/auth/github', { code });
        localStorage.setItem('luma_token', data.token);
        setUser(data.user);
        loadProfile();
    };

    const register = async (name, email, password, referralCode) => {
        const { data } = await api.post('/auth/register', { name, email, password, referralCode });
        localStorage.setItem('luma_token', data.token);
        setUser(data.user);
        loadProfile();
    };

    const logout = () => {
        localStorage.removeItem('luma_token');
        setUser(null);
        setStats(null);
    };

    const upgradePlan = async (plan) => {
        const { data } = await api.put('/auth/upgrade-plan', { plan });
        setUser(data.user);
        loadProfile();
    };

    const value = {
        user,
        stats,
        loading,
        login,
        adminLogin,
        googleLogin,
        githubLogin,
        register,
        logout,
        loadProfile,
        upgradePlan
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
