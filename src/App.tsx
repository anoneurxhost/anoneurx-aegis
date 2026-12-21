import React, { Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import SiteRouter from './lib/SiteRouter';
import { signInUrl } from './lib/authHandoff';
import PageLoader from './components/PageLoader';
import CookieConsent from './components/cookies/CookieConsent';
import { AuthProvider } from './contexts/AuthContext';
import { NavigationProvider } from './contexts/NavigationContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserProvider } from './contexts/UserContext';
import PublicLayout from './layouts/PublicLayout';

const AegisHome = React.lazy(() => import('./pages/aegis/AegisHome'));
const AegisAboutPage = React.lazy(() => import('./pages/aegis/AegisPages').then((m) => ({ default: m.AegisAboutPage })));
const AegisHowItWorksPage = React.lazy(() => import('./pages/aegis/AegisPages').then((m) => ({ default: m.AegisHowItWorksPage })));
const AegisTrustPage = React.lazy(() => import('./pages/aegis/AegisPages').then((m) => ({ default: m.AegisTrustPage })));
const AegisFaqPage = React.lazy(() => import('./pages/aegis/AegisPages').then((m) => ({ default: m.AegisFaqPage })));
const AegisEarlyAccessPage = React.lazy(() => import('./pages/aegis/AegisPages').then((m) => ({ default: m.AegisEarlyAccessPage })));
const NotFound = React.lazy(() => import('./pages/other/NotFound'));

/** /auth, /login and /signup -> auth.anoneurx.com, and back to this site afterwards */
const ToAuth = ({ mode }: { mode?: string }) => {
  const { search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    window.location.replace(signInUrl(mode ?? params.get('mode'), params.get('redirect')));
  }, [mode, search]);
  return <PageLoader />;
};

/** Routes use app paths, which src/lib/site.ts maps to this site's addresses. */
function App() {
  return (
    <SiteRouter>
      <AuthProvider>
        <NavigationProvider>
          <UserProvider>
            <NotificationProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<PublicLayout />}>
                    <Route path="aegis" element={<AegisHome />} />
                    <Route path="aegis/about" element={<AegisAboutPage />} />
                    <Route path="aegis/how-it-works" element={<AegisHowItWorksPage />} />
                    <Route path="aegis/trust" element={<AegisTrustPage />} />
                    <Route path="aegis/faq" element={<AegisFaqPage />} />
                    <Route path="aegis/early-access" element={<AegisEarlyAccessPage />} />
                    <Route path="auth" element={<ToAuth />} />
                    <Route path="login" element={<ToAuth mode="login" />} />
                    <Route path="signup" element={<ToAuth mode="signup" />} />
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              <CookieConsent />
            </NotificationProvider>
          </UserProvider>
        </NavigationProvider>
      </AuthProvider>
    </SiteRouter>
  );
}

export default App;
