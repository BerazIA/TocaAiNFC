import React, { useEffect, useState } from 'react';

import About from './components/About.jsx';
import Applications from './components/Applications.jsx';
import BusinessPage from './components/BusinessPage.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import ProductCatalog from './components/ProductCatalog.jsx';
import Solutions from './components/Solutions.jsx';

function isBusinessRoute() {
  return window.location.hash === '#/negocio' || window.location.hash === '#/exemplo';
}

export default function App() {
  const [showBusinessPage, setShowBusinessPage] = useState(isBusinessRoute);

  useEffect(() => {
    function handleHashChange() {
      const nextIsBusinessPage = isBusinessRoute();
      setShowBusinessPage(nextIsBusinessPage);

      if (nextIsBusinessPage || window.location.hash === '#/' || window.location.hash === '') {
        window.scrollTo({ top: 0 });
      }
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (showBusinessPage) {
    return <BusinessPage />;
  }

  return (
    <div className="min-h-screen bg-[#080808] font-sans text-white">
      <Header />
      <main>
        <Hero />
        <ProductCatalog />
        <Solutions />
        <HowItWorks />
        <Applications />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
