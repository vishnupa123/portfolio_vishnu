import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/hero/Hero';
import Bar from './components/bar/Bar';
import About from './components/about/About';
import Services from './components/services/Services';
import Projects from './components/projects/Projects';
import Contact from './contact/Contact';
import Footer from './components/footer/Footer';
import ErrorPage from './components/error/ErrorPage';
import AuroraBackdrop from './components/ui/AuroraBackdrop';
import ScrollProgress from './components/ui/ScrollProgress';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const Home = () => (
  <>
    <Header />
    <main className="relative z-10">
      <Hero />
      <Bar />
      <About />
      <Services />
      <Projects />
      <Contact />
    </main>
    <Footer />
  </>
);

const App = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AuroraBackdrop />
      <ScrollToTop />
      <ScrollProgress />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </div>
  );
};

export default App;
