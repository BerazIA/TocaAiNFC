import React, { useState } from 'react';
import { ArrowRight, MessageCircle, Sparkles, Wifi, Star, Check, Zap, Smartphone } from 'lucide-react';

export default function Hero({ onOpenContact }) {
  const [interacted, setInteracted] = useState(false);

  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 overflow-hidden bg-[#080808]">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B9F227]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

      {/* Grid pattern sutil tech */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LADO ESQUERDO */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Tag / Badge Superior */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#B9F227] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-gray-300 font-sans">
                TECNOLOGIA QUE CONECTA
              </span>
            </div>

            {/* Título Principal */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight leading-[1.06] mb-6">
              Um toque.<br />
              <span className="text-[#B9F227] relative inline-block">
                Novas possibilidades.
              </span>
            </h1>

            {/* Texto de Apoio */}
            <p className="text-base sm:text-lg text-gray-300 max-w-xl font-normal leading-relaxed mb-8">
              Conecte pessoas, fortaleça seu negócio e descubra um novo jeito de interagir com soluções NFC inteligentes.
            </p>

            {/* Botões de Ação */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#solucoes"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#B9F227] text-[#080808] font-display font-bold text-sm tracking-wide transition-all duration-300 hover:bg-[#a3db1d] hover:shadow-[0_0_30px_rgba(185,242,39,0.35)] active:scale-[0.98]"
              >
                <span>Conheça nossas soluções</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                onClick={onOpenContact}
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#141414] hover:bg-[#1c1c1c] text-white border border-white/10 hover:border-white/20 font-display font-semibold text-sm tracking-wide transition-all duration-300 active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 text-[#B9F227]" />
                <span>Fale com a gente</span>
              </button>
            </div>

            {/* Micro Provas / Destaques Técnicos */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 w-full max-w-lg">
              <div>
                <div className="text-xs font-semibold text-white flex items-center gap-1.5 mb-0.5">
                  <Zap className="w-3.5 h-3.5 text-[#B9F227]" />
                  Sem Aplicativo
                </div>
                <p className="text-[11px] text-gray-400">Leitura nativa e direta</p>
              </div>

              <div>
                <div className="text-xs font-semibold text-white flex items-center gap-1.5 mb-0.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#B9F227]" />
                  iOS & Android
                </div>
                <p className="text-[11px] text-gray-400">Universal em smartphones</p>
              </div>

              <div>
                <div className="text-xs font-semibold text-white flex items-center gap-1.5 mb-0.5">
                  <Wifi className="w-3.5 h-3.5 text-[#B9F227]" />
                  NFC High-Speed
                </div>
                <p className="text-[11px] text-gray-400">Resposta em &lt; 1 segundo</p>
              </div>
            </div>

          </div>

          {/* LADO DIREITO: COMPOSIÇÃO VISUAL DA PLAQUINHA NFC */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            
            {/* Anel de Ondas NFC decorativo animado ao fundo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-[#B9F227]/20 animate-nfc-wave-1 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-[#B9F227]/15 animate-nfc-wave-2 pointer-events-none" />
            
            {/* Card Principal de Fotografia Realista */}
            <div 
              onClick={() => setInteracted(true)}
              className="group relative rounded-2xl overflow-hidden bg-[#111111] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-500 hover:border-[#B9F227]/40 cursor-pointer"
            >
              {/* Fotografia cinematográfica de produto */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src="/images/hero-nfc-plaque.jpg" 
                  alt="Plaquinha NFC Toca Aí! em Acrílico Preto com smartphone aproximando" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradiente sutil para acabamento */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-black/20" />

                {/* Badge Flutuante de Simulação de Toque */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3.5 rounded-xl bg-[#080808]/85 backdrop-blur-md border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#B9F227]/15 border border-[#B9F227]/30 flex items-center justify-center text-[#B9F227]">
                      <Wifi className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                        <span>Aproximação NFC Instantânea</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B9F227]" />
                      </div>
                      <p className="text-[11px] text-gray-400">
                        {interacted ? 'Conexão simulada com sucesso!' : 'Clique para simular a aproximação'}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono uppercase px-2 py-1 rounded bg-[#B9F227] text-black font-bold">
                    {interacted ? 'Ativo' : 'Toque'}
                  </span>
                </div>
              </div>

              {/* Tooltip de Feedback Interativo ao Clicar */}
              {interacted && (
                <div className="p-3 bg-[#B9F227] text-[#080808] flex items-center justify-between text-xs font-semibold animate-in fade-in slide-in-from-bottom duration-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Página de Avaliação Google aberta no celular!</span>
                  </div>
                  <div className="flex text-amber-950">
                    {'★★★★★'}
                  </div>
                </div>
              )}
            </div>

            {/* Legenda sutil de produto */}
            <div className="mt-3 flex items-center justify-between text-[11px] text-gray-400 px-2 font-sans">
              <span>Display de Acrílico Black Piano</span>
              <span className="text-[#B9F227] font-medium">Acabamento Premium</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
