import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';

export default function FinalCTA({ onOpenContact }) {
  return (
    <section className="relative py-20 sm:py-28 bg-[#B9F227] text-[#080808] overflow-hidden">
      {/* Elementos geométricos decorativos em preto sutil */}
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border-[30px] border-black/[0.06] pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-96 h-96 rounded-full border-[40px] border-black/[0.04] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Título Preto */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-[#080808] tracking-tight leading-[1.08] mb-6">
            Seu negócio merece essa conexão.
          </h2>

          {/* Texto */}
          <p className="text-base sm:text-xl text-[#080808]/85 font-medium max-w-2xl mx-auto leading-relaxed mb-10">
            Descubra como a tecnologia NFC pode transformar a experiência dos seus clientes.
          </p>

          {/* Botão Preto */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenContact}
              className="group inline-flex items-center justify-center gap-3 px-9 py-5 rounded-2xl bg-[#080808] text-white hover:bg-[#1a1a1a] font-display font-bold text-base tracking-wide transition-all duration-300 shadow-2xl hover:shadow-black/30 active:scale-[0.98]"
            >
              <MessageCircle className="w-5 h-5 text-[#B9F227]" />
              <span>Fale com a Toca Aí!</span>
              <ArrowUpRight className="w-5 h-5 text-[#B9F227] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>

          <p className="mt-4 text-xs font-medium text-[#080808]/70">
            Atendimento imediato • Sem taxa de mensalidade • Envio para todo o Brasil
          </p>

        </div>
      </div>
    </section>
  );
}
