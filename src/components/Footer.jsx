import React from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { InstagramIcon, TikTokIcon } from './SocialIcons.jsx';

export default function Footer({ onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080808] text-white pt-16 pb-12 border-t border-white/8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Topo do Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/8">
          
          {/* Coluna da Marca */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="inline-block focus:outline-none">
              <img 
                src="/logo-white.png" 
                alt="Toca Aí! - Tecnologia que aproxima" 
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-[#B9F227] font-mono tracking-wide font-medium">
              Tecnologia que aproxima.
            </p>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              Transformando tecnologias em soluções simples, acessíveis e práticas para pessoas e negócios em todo o Brasil.
            </p>
          </div>

          {/* Coluna de Links Rápidos */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Navegação
            </div>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <a href="#modelos" className="hover:text-[#B9F227] transition-colors">
                  Modelos 3D (Google, WhatsApp, Instagram)
                </a>
              </li>
              <li>
                <a href="#solucoes" className="hover:text-[#B9F227] transition-colors">
                  Soluções NFC
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-[#B9F227] transition-colors">
                  Como funciona
                </a>
              </li>
              <li>
                <a href="#aplicacoes" className="hover:text-[#B9F227] transition-colors">
                  Aplicações e Segmentos
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-[#B9F227] transition-colors">
                  Sobre a Toca Aí!
                </a>
              </li>
              <li>
                <button 
                  onClick={onOpenContact}
                  className="hover:text-[#B9F227] transition-colors text-left"
                >
                  Fale com a gente
                </button>
              </li>
            </ul>
          </div>

          {/* Coluna de Redes Sociais */}
          <div className="md:col-span-3 space-y-4">
            <div className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Conecte-se
            </div>
            <div className="flex items-center gap-3">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#141414] border border-white/10 hover:border-[#B9F227] hover:text-[#B9F227] flex items-center justify-center transition-all text-gray-300"
                aria-label="Instagram Toca Aí!"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#141414] border border-white/10 hover:border-[#B9F227] hover:text-[#B9F227] flex items-center justify-center transition-all text-gray-300"
                aria-label="TikTok Toca Aí!"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>

              {/* WhatsApp */}
              <button
                onClick={onOpenContact}
                className="w-10 h-10 rounded-xl bg-[#141414] border border-white/10 hover:border-[#B9F227] hover:text-[#B9F227] flex items-center justify-center transition-all text-gray-300"
                aria-label="WhatsApp Toca Aí!"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[10px] font-mono text-gray-400 bg-white/5 border border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9F227]" />
                Soluções NFC ativas
              </span>
            </div>
          </div>

        </div>

        {/* Base do Footer / Direitos Reservados */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            © {new Date().getFullYear()} Toca Aí!. Todos os direitos reservados.
          </p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#B9F227] transition-colors"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
