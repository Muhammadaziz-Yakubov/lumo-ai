import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

// Layouts
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import PublicLayout from './components/layout/PublicLayout'; // Yangi

// Public Pages
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import AdminLoginPage from './pages/AdminLoginPage';

// New Public Pages
import FeaturesPage from './pages/public/FeaturesPage';
import SolutionsPage from './pages/public/SolutionsPage';
import PricingPage from './pages/public/PricingPage';
import AboutPage from './pages/public/AboutPage';
import TeamPage from './pages/public/TeamPage';
import HistoryPage from './pages/public/HistoryPage';
import BlogPage from './pages/public/BlogPage';
import CareersPage from './pages/public/CareersPage';
import DocumentationPage from './pages/public/DocumentationPage';
import HelpCenterPage from './pages/public/HelpCenterPage';
import StatusPage from './pages/public/StatusPage';
import SecurityPage from './pages/public/SecurityPage';
import PrivacyPage from './pages/public/PrivacyPage';
import TermsPage from './pages/public/TermsPage';
import ContactPage from './pages/public/ContactPage';
import EnterprisePage from './pages/public/EnterprisePage';
import CaseStudiesPage from './pages/public/CaseStudiesPage';
import IntegrationsPage from './pages/public/IntegrationsPage';

// Dashboard Pages
import DashboardOverview from './pages/dashboard/DashboardOverview';
import ProjectsPage from './pages/dashboard/ProjectsPage';
import ProjectDetailsPage from './pages/dashboard/ProjectDetailsPage';
import CreateProjectPage from './pages/dashboard/CreateProjectPage';
import AnalyticsPage from './pages/dashboard/AnalyticsPage';
import BillingPage from './pages/dashboard/BillingPage';
import SettingsPage from './pages/dashboard/SettingsPage';
import ActivityLogPage from './pages/dashboard/ActivityLogPage';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import AdminUsersPage from './pages/dashboard/AdminUsersPage';
import AdminProjectsPage from './pages/dashboard/AdminProjectsPage';
import AdminActivitiesPage from './pages/dashboard/AdminActivitiesPage';
import AdminBillingPage from './pages/dashboard/AdminBillingPage';
import AdminSettingsPage from './pages/dashboard/AdminSettingsPage';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="bg-dark-950 min-h-screen">
          <Routes>
            {/* Public Brand Routes with Layout */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/docs" element={<DocumentationPage />} />
              <Route path="/help" element={<HelpCenterPage />} />
              <Route path="/status" element={<StatusPage />} />
              <Route path="/security" element={<SecurityPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/enterprise" element={<EnterprisePage />} />
              <Route path="/customers" element={<CaseStudiesPage />} />
              <Route path="/integrations" element={<IntegrationsPage />} />
            </Route>

            {/* Auth Routes (No Footer/Nav usually) */}
            <Route path="/login" element={<AuthPage />} />
            <Route path="/register" element={<AuthPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Dashboard Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardOverview />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/:id" element={<ProjectDetailsPage />} />
              <Route path="create" element={<CreateProjectPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="billing" element={<BillingPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="activities" element={<ActivityLogPage />} />
            </Route>

            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="projects" element={<AdminProjectsPage />} />
              <Route path="activities" element={<AdminActivitiesPage />} />
              <Route path="billing" element={<AdminBillingPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#0f172a',
                color: '#f1f5f9',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                borderRadius: '12px',
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}
