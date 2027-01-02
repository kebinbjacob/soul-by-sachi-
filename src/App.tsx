import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SignatureSplash } from './components/SignatureSplash';
import { HomePage } from './pages/HomePage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SignatureSplash />
      <div className="gallery-atmosphere" aria-hidden="true" />
      <div className="gallery-veil" aria-hidden="true">
        <img
          src="/photos/P1500816-2.jpg"
          alt=""
          draggable={false}
          className="gallery-veil__image"
        />
      </div>
      <div className="gallery-grain" aria-hidden="true" />
      <div className="gallery-shell">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/story/:slug" element={<StoryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
