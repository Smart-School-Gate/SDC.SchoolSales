
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AppLayout } from './components/layout/AppLayout';

const LoginPage = lazy(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const SchoolsPage = lazy(() => import('./pages/SchoolsPage').then(m => ({ default: m.SchoolsPage })));
const SchoolWorkspacePage = lazy(() => import('./pages/SchoolWorkspacePage').then(m => ({ default: m.SchoolWorkspacePage })));
const AssignmentsPage = lazy(() => import('./pages/AssignmentsPage').then(m => ({ default: m.AssignmentsPage })));
const VisitsPage = lazy(() => import('./pages/VisitsPage').then(m => ({ default: m.VisitsPage })));
const SalesTargetsPage = lazy(() => import('./pages/SalesTargetsPage').then(m => ({ default: m.SalesTargetsPage })));
const PresentationsPage = lazy(() => import('./pages/PresentationsPage').then(m => ({ default: m.PresentationsPage })));
const DiscoveryBankPage = lazy(() => import('./pages/DiscoveryBankPage').then(m => ({ default: m.DiscoveryBankPage })));
const KnowledgeBasePage = lazy(() => import('./pages/KnowledgeBasePage').then(m => ({ default: m.KnowledgeBasePage })));
const SalesTeamPage = lazy(() => import('./pages/SalesTeamPage').then(m => ({ default: m.SalesTeamPage })));
const ReportsPage = lazy(() => import('./pages/ReportsPage').then(m => ({ default: m.ReportsPage })));
const PublicPresentationPage = lazy(() => import('./pages/PublicPresentationPage').then(m => ({ default: m.PublicPresentationPage })));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      <span className="text-xs text-slate-500 font-medium">Loading...</span>
    </div>
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode; requiresManager?: boolean }> = ({
  children,
  requiresManager
}) => {
  const { isAuthenticated, isLoading, isSuperAdmin, isSalesManager } = useAuth();
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-slate-500 font-medium">{t('common.loading')}</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (requiresManager && !isSuperAdmin && !isSalesManager) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/p/:token" element={<PublicPresentationPage />} />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<DashboardPage />} />
                <Route path="schools" element={<SchoolsPage />} />
                <Route path="schools/:id" element={<SchoolWorkspacePage />} />

                <Route
                  path="assignments"
                  element={
                    <ProtectedRoute requiresManager>
                      <AssignmentsPage />
                    </ProtectedRoute>
                  }
                />

                <Route path="visits" element={<VisitsPage />} />
                <Route path="targets" element={<SalesTargetsPage />} />
                <Route path="presentations" element={<PresentationsPage />} />
                <Route path="discovery" element={<DiscoveryBankPage />} />
                <Route path="knowledge-base" element={<KnowledgeBasePage />} />

                <Route
                  path="team"
                  element={
                    <ProtectedRoute requiresManager>
                      <SalesTeamPage />
                    </ProtectedRoute>
                  }
                />

                <Route path="reports" element={<ReportsPage />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
