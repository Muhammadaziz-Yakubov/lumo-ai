import { Outlet } from 'react-router-dom';
import Navbar from '../layout/Navbar';
import Footer from '../public/Footer';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function PublicLayout() {
    const { pathname } = useLocation();

    // Scroll to top on route change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="bg-dark-950 min-h-screen text-white selection:bg-primary-500 selection:text-white">
            <Navbar />
            <main className="relative overflow-hidden">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
