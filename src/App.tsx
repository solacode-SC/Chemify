import React, { useState, useEffect, useCallback } from 'react';
import { Navbar, AppView } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HomeView } from './components/home/HomeView';
import { ExplorerView } from './components/explorer/ExplorerView';
import { LabView } from './components/lab/LabView';
import { ToolsView } from './components/tools/ToolsView';
import { AboutSection } from './components/home/AboutSection';
import { useLanguage } from './i18n/LanguageContext';
import { buildLocalizedPath, syncDocumentSeo } from './utils/seoManager';

function resolveViewFromLocation(): AppView {
  if (typeof window === 'undefined') return 'home';

  // 1. Check clean History API pathname (e.g., /elements, /fr/lab, /ar/tools)
  const cleanPath = window.location.pathname
    .replace(/^\/(en|fr|ar)(?=\/|$)/i, '')
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();

  if (cleanPath === 'elements' || cleanPath === 'periodic-table') return 'elements';
  if (cleanPath === 'lab' || cleanPath === 'reactions') return 'lab';
  if (cleanPath === 'tools' || cleanPath === 'calculators') return 'tools';
  if (cleanPath === 'about') return 'about';

  // 2. Backwards compatibility with legacy hash routes (#elements, #lab, #tools, #about)
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'elements') return 'elements';
  if (hash === 'lab' || hash === 'reactions') return 'lab';
  if (hash === 'tools') return 'tools';
  if (hash === 'about') return 'about';

  return 'home';
}

export const App: React.FC = () => {
  const { language } = useLanguage();
  const [currentView, setCurrentView] = useState<AppView>(() => resolveViewFromLocation());

  // Sync browser Back / Forward & legacy hash changes
  useEffect(() => {
    const handleRouteSync = () => {
      setCurrentView(resolveViewFromLocation());
    };

    window.addEventListener('popstate', handleRouteSync);
    window.addEventListener('hashchange', handleRouteSync);
    return () => {
      window.removeEventListener('popstate', handleRouteSync);
      window.removeEventListener('hashchange', handleRouteSync);
    };
  }, []);

  // Sync SEO metadata, canonical, hreflang, Open Graph, and JSON-LD whenever view or language changes
  useEffect(() => {
    syncDocumentSeo(currentView, language);

    // Keep browser URL path aligned with current localized view
    const targetPath = buildLocalizedPath(currentView, language);
    if (window.location.pathname !== targetPath) {
      try {
        window.history.replaceState({ view: currentView, lang: language }, '', targetPath);
      } catch {
        // ignore history API restriction in sandboxed environments
      }
    }
  }, [currentView, language]);

  const handleNavigate = useCallback(
    (view: AppView) => {
      setCurrentView(view);
      const targetPath = buildLocalizedPath(view, language);
      try {
        if (window.location.pathname !== targetPath) {
          window.history.pushState({ view, lang: language }, '', targetPath);
        }
      } catch {
        window.location.hash = view === 'home' ? '' : view;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [language]
  );

  return (
    <div
      className={`app-container ${currentView === 'home' || currentView === 'about' ? 'theme-botanical-enhanced' : ''}`}
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
    >
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      <main style={{ flex: 1 }}>
        {currentView === 'home' && <HomeView onNavigate={handleNavigate} />}
        {currentView === 'elements' && <ExplorerView />}
        {currentView === 'lab' && <LabView />}
        {currentView === 'tools' && <ToolsView />}
        {currentView === 'about' && (
          <div className="about-standalone-view">
            <AboutSection onNavigate={handleNavigate} />
          </div>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
