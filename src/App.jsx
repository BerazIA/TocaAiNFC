import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProductCatalog from './components/ProductCatalog.jsx';
import Solutions from './components/Solutions.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Applications from './components/Applications.jsx';
import About from './components/About.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';
import ContactModal from './components/ContactModal.jsx';

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const openContact = () => setIsContactModalOpen(true);
  const closeContact = () => setIsContactModalOpen(false);

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans selection:bg-[#B9F227] selection:text-[#080808]">
      {/* Header Fixo */}
      <Header onOpenContact={openContact} />

      {/* Conteúdo Principal da Landing Page */}
      <main className="flex-grow">
        {/* Seção 02: Hero com as Plaquinhas 3D e seletor */}
        <Hero onOpenContact={openContact} />

        {/* Seção Catálogo das Plaquinhas 3D (Google, WhatsApp, Instagram e Dimensões) */}
        <ProductCatalog onOpenContact={openContact} />

        {/* Seção 03: Soluções */}
        <Solutions onOpenContact={openContact} />

        {/* Seção 04: Como Funciona (com comparativo Antes vs Depois real) */}
        <HowItWorks />

        {/* Seção 05: Aplicações nos Negócios */}
        <Applications onOpenContact={openContact} />

        {/* Seção 06: Sobre a Toca Aí! */}
        <About />

        {/* Seção 07: CTA Final */}
        <FinalCTA onOpenContact={openContact} />
      </main>

      {/* Seção 08: Footer */}
      <Footer onOpenContact={openContact} />

      {/* Modal de Contato / WhatsApp */}
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={closeContact} 
      />
    </div>
  );
}
