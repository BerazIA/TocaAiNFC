import React, { useState } from 'react';
import { ArrowRight, MessageCircle, Wifi, Star, Check, Zap, Smartphone, Sparkles, Layers } from 'lucide-react';

export default function Hero({ onOpenContact }) {
  // Tabs interativas para alternar entre as 3 plaquinhas reais
  const [activePlaque, setActivePlaque] = useState('google'); // 'google', 'whatsapp', 'instagram'

  const plaqueData = {
    google: {
      id: 'google',
      name: 'Google Avaliações',
      badge: 'Principal • Mais Vendida',
      image: '/images/plaquinha-google-real.jpg',
      desc: 'Plaquinha de impressão 3D com logo do Google em relevo colorido e sensor NFC integrado.',
      tagColor: 'text-[#B9F227]',
      rating: '★★★★★ 5.0'
    },
    whatsapp: {
      id: 'whatsapp',
      name: 'WhatsApp Direto',
      badge: 'Atendimento Rápido',
      image: '/images/funcionamento-whatsapp-real.jpg',
      desc: 'Inicia conversas e agendamentos instantaneamente sem precisar digitar o número.',
      tagColor: 'text-[#25D366]',
      rating: '1 Toque = Conversa aberta'
    },
    instagram: {
      id: 'instagram',
      name: 'Instagram Oficial',
      badge: 'Engajamento no Balcão',
      image: '/images/plaquinha-instagram-real.jpg',
      desc: 'Conecte seus clientes diretamente ao seu perfil para ganhar seguidores na hora.',
      tagColor: 'text-pink-400',
      rating: 'Novos seguidores no balcão'
    }
  };

  const current = plaqueData[activePlaque];

  return (
    <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-28 overflow-hidden bg-[#080808]">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* LADO ESQUERDO: TEXTOS */}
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
              Plaquinhas NFC inteligentes em <strong className="text-white font-semibold">impressão 3D premium</strong>. Conecte pessoas, fortaleça seu negócio e descubra um novo jeito de interagir com clientes no seu balcão.
            </p>

            {/* Botões de Ação */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#modelos"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#B9F227] text-[#080808] font-display font-bold text-sm tracking-wide transition-all duration-300 hover:bg-[#a3db1d] hover:shadow-[0_0_30px_rgba(185,242,39,0.35)] active:scale-[0.98]"
              >
                <span>Conheça os modelos 3D</span>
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

            {/* Micro Destaques Técnicos das Plaquinhas */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-white/10 w-full max-w-lg">
              <div>
                <div className="text-xs font-semibold text-white flex items-center gap-1.5 mb-0.5">
                  <Layers className="w-3.5 h-3.5 text-[#B9F227]" />
                  Impressão 3D
                </div>
                <p className="text-[11px] text-gray-400">Textura PEI premium</p>
              </div>

              <div>
                <div className="text-xs font-semibold text-white flex items-center gap-1.5 mb-0.5">
                  <Zap className="w-3.5 h-3.5 text-[#B9F227]" />
                  Sem Aplicativo
                </div>
                <p className="text-[11px] text-gray-400">Leitura instantânea</p>
              </div>

              <div>
                <div className="text-xs font-semibold text-white flex items-center gap-1.5 mb-0.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#B9F227]" />
                  iOS & Android
                </div>
                <p className="text-[11px] text-gray-400">Universal em celulares</p>
              </div>
            </div>

          </div>

          {/* LADO DIREITO: FOTOS REAIS DAS PLAQUINHAS 3D COM SELETOR */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            
            {/* Seletor de Plaquinhas Reais */}
            <div className="flex items-center gap-2 mb-3 bg-[#121212] p-1.5 rounded-xl border border-white/10 w-full overflow-x-auto">
              <button
                onClick={() => setActivePlaque('google')}
                className={`flex-1 min-w-[100px] py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  activePlaque === 'google'
                    ? 'bg-[#B9F227] text-[#080808] shadow-md font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>Google</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-black/20">Top</span>
              </button>

              <button
                onClick={() => setActivePlaque('whatsapp')}
                className={`flex-1 min-w-[100px] py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  activePlaque === 'whatsapp'
                    ? 'bg-[#B9F227] text-[#080808] shadow-md font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>WhatsApp</span>
              </button>

              <button
                onClick={() => setActivePlaque('instagram')}
                className={`flex-1 min-w-[100px] py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  activePlaque === 'instagram'
                    ? 'bg-[#B9F227] text-[#080808] shadow-md font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>Instagram</span>
              </button>
            </div>

            {/* Ondas NFC decorativas */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-[#B9F227]/20 animate-nfc-wave-1 pointer-events-none" />

            {/* Card Principal com a Foto Real da Plaquinha 3D */}
            <div className="group relative rounded-2xl overflow-hidden bg-[#111111] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-500 hover:border-[#B9F227]/50">
              
              <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden bg-[#0d0d0d]">
                <img 
                  key={current.image}
                  src={current.image} 
                  alt={current.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradiente sutil para acabamento */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-black/20" />

                {/* Badge Superior */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#080808]/85 text-[#B9F227] border border-[#B9F227]/30 backdrop-blur-md">
                    <Sparkles className="w-3 h-3" />
                    {current.badge}
                  </span>
                </div>

                {/* Badge Flutuante Inferior */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#080808]/85 backdrop-blur-md border border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span>Plaquinha 3D {current.name}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B9F227]" />
                      </div>
                      <p className="text-[11px] text-gray-300 mt-0.5">
                        {current.desc}
                      </p>
                    </div>

                    <span className="text-[10px] font-mono uppercase px-2 py-1 rounded bg-[#B9F227] text-black font-bold whitespace-nowrap ml-2">
                      NFC 3D
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Legenda Informativa */}
            <div className="mt-3 flex items-center justify-between text-[11px] text-gray-400 px-2 font-sans">
              <span>Disponível em <strong className="text-white">Preto Texturizado</strong> &amp; <strong className="text-white">Branco Fosco</strong></span>
              <span className="text-[#B9F227] font-medium">100% Impressão 3D</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
