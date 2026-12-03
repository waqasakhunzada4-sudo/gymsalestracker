import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {LightboxModal} from './components/LightboxModal';
import {EASE_SMOOTH} from './components/MotionPrimitives';
import {Navbar} from './components/Navbar';
import {ALL_SCREENSHOTS, AppRoute, ScreenshotAsset} from './data/siteConfig';
import {AppPreviewPage} from './pages/AppPreviewPage';
import {ContactPage} from './pages/ContactPage';
import {DownloadPage} from './pages/DownloadPage';
import {FaqPage} from './pages/FaqPage';
import {FeaturesPage} from './pages/FeaturesPage';
import {HomePage} from './pages/HomePage';
import {HowItWorksPage} from './pages/HowItWorksPage';
import {PricingPage} from './pages/PricingPage';

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Gym Sales Tracker – Smart Gym Management Software (GST)',
  '/features': 'Features – Gym Sales Tracker (GST)',
  '/how-it-works': 'How It Works – Gym Sales Tracker (GST)',
  '/app-preview': 'App Preview – Gym Sales Tracker (GST)',
  '/pricing': 'Pricing – Gym Sales Tracker (GST)',
  '/download': 'Download App – Gym Sales Tracker (GST)',
  '/contact': 'Contact – Gym Sales Tracker (GST)',
  '/faq': 'FAQ – Gym Sales Tracker (GST)',
};

function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean in ROUTE_TITLES) {
    return clean as AppRoute;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeRoute(typeof window !== 'undefined' ? window.location.pathname : '/'),
  );
  const [lightboxShot, setLightboxShot] = useState<ScreenshotAsset | null>(null);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#050B18] text-slate-100">
        <Navbar currentRoute={route} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.24, ease: EASE_SMOOTH}}
            >
              {route === '/' && <HomePage onNavigate={navigate} onInspect={setLightboxShot} />}
              {route === '/features' && (
                <FeaturesPage onNavigate={navigate} onInspect={setLightboxShot} />
              )}
              {route === '/how-it-works' && (
                <HowItWorksPage onNavigate={navigate} onInspect={setLightboxShot} />
              )}
              {route === '/app-preview' && (
                <AppPreviewPage onNavigate={navigate} onInspect={setLightboxShot} />
              )}
              {route === '/pricing' && <PricingPage onNavigate={navigate} />}
              {route === '/download' && (
                <DownloadPage onNavigate={navigate} onInspect={setLightboxShot} />
              )}
              {route === '/contact' && <ContactPage />}
              {route === '/faq' && <FaqPage onNavigate={navigate} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />

        <LightboxModal
          active={lightboxShot}
          all={ALL_SCREENSHOTS}
          onClose={() => setLightboxShot(null)}
          onSelect={setLightboxShot}
        />
      </div>
    </MotionConfig>
  );
}
