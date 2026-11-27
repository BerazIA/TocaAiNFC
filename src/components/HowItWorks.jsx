import React from 'react';
import { Smartphone, CheckCircle, Radio, Sparkles, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Aproxime o celular',
      description: 'Basta encostar seu smartphone na plaquinha NFC.',
      detail: 'Sem abrir a câmera, sem escanear QR Code e sem instalar aplicativos.',
      // Ilustração Minimalista SVG 1
      renderVisual: () => (
        <div className="relative w-full h-44 flex items-center justify-center">
          {/* Base / Plaquinha */}
          <div className="relative">
            {/* Placa em perspectiva */}
            <div className="w-24 h-28 bg-[#151515] rounded-xl border border-black/10 shadow-lg flex flex-col items-center justify-between p-3 transform -rotate-3 transition-transform group-hover:rotate-0 duration-300">
              <div className="w-4 h-1 bg-white/20 rounded-full" />
              <div className="w-8 h-8 rounded-full bg-[#B9F227]/20 border border-[#B9F227]/50 flex items-center justify-center text-[#B9F227]">
                <Radio className="w-4 h-4" />
              </div>
              <div className="text-[7px] text-gray-400 font-mono tracking-widest uppercase">
                Toca Aí!
              </div>
            </div>

            {/* Ondas NFC sutis */}
            <div className="absolute -top-3 -right-3 w-10 h-10 border-2 border-[#B9F227] rounded-full animate-ping opacity-40 pointer-events-none" />
          </div>

          {/* Smartphone aproximando */}
          <div className="relative -ml-6 -mt-8 w-20 h-32 bg-white rounded-2xl border-2 border-black/80 shadow-2xl p-2 flex flex-col justify-between transform rotate-12 transition-transform group-hover:rotate-6 duration-300">
            <div className="w-6 h-1 bg-gray-300 rounded-full mx-auto" />
            <div className="text-center">
              <div className="text-[9px] font-bold text-gray-800">NFC Ativo</div>
              <div className="text-[7px] text-[#080808] font-semibold bg-[#B9F227] px-1 py-0.5 rounded mt-1">
                Aproxime
              </div>
            </div>
            <div className="w-3 h-3 rounded-full border border-gray-300 mx-auto" />
          </div>
        </div>
      )
    },
    {
      step: '02',
      title: 'Escolha o que fazer',
      description: 'Acesse o link, perfil, avaliação ou contato desejado.',
      detail: 'Uma notificação nativa surge no topo da tela do cliente imediatamente.',
      // Ilustração Minimalista SVG 2
      renderVisual: () => (
        <div className="relative w-full h-44 flex items-center justify-center">
          {/* Smartphone com tela de ação */}
          <div className="w-28 h-40 bg-[#0d0d0d] rounded-2xl border-2 border-black/90 shadow-2xl p-2.5 flex flex-col justify-between transition-transform group-hover:scale-105 duration-300">
            {/* Topo do celular */}
            <div className="flex items-center justify-between text-[7px] text-gray-400 border-b border-white/10 pb-1">
              <span>12:45</span>
              <div className="w-2 h-1 bg-[#B9F227] rounded-sm" />
            </div>

            {/* Pop-up de Notificação NFC Nativa */}
            <div className="my-auto space-y-1.5">
              <div className="p-1.5 rounded-lg bg-[#1c1c1c] border border-[#B9F227]/40 flex items-center gap-1.5 shadow-sm">
                <div className="w-3.5 h-3.5 rounded bg-[#B9F227] flex items-center justify-center text-[8px] font-bold text-black">
                  ★
                </div>
                <div className="text-[7px] text-white font-medium truncate">
                  Avaliar no Google
                </div>
              </div>

              <div className="p-1.5 rounded-lg bg-[#181818] border border-white/10 flex items-center gap-1.5 opacity-80">
                <div className="w-3.5 h-3.5 rounded bg-white/20 flex items-center justify-center text-[7px] text-white">
                  @
                </div>
                <div className="text-[7px] text-gray-300 font-medium truncate">
                  Instagram Oficial
                </div>
              </div>
            </div>

            {/* Botão Home do celular */}
            <div className="w-8 h-1 bg-white/30 rounded-full mx-auto" />
          </div>
        </div>
      )
    },
    {
      step: '03',
      title: 'Pronto!',
      description: 'Conecte-se em segundos, sem complicação.',
      detail: 'O cliente avalia, segue ou envia mensagem antes de sair do seu balcão.',
      // Ilustração Minimalista SVG 3
      renderVisual: () => (
        <div className="relative w-full h-44 flex items-center justify-center">
          {/* Card de Confirmação com Estrelas */}
          <div className="w-48 p-4 rounded-2xl bg-white border border-gray-200 shadow-xl flex flex-col items-center text-center transition-transform group-hover:scale-105 duration-300">
            <div className="w-10 h-10 rounded-full bg-[#B9F227] flex items-center justify-center text-black mb-2 shadow-sm">
              <CheckCircle className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="text-xs font-display font-bold text-gray-900 mb-0.5">
              Avaliação 5 Estrelas
            </div>
            <div className="flex text-amber-400 text-xs mb-1">
              ★★★★★
            </div>
            <div className="text-[9px] text-gray-500 font-medium">
              Conexão finalizada em 2s
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="como-funciona" className="py-24 sm:py-32 bg-[#F8F9FA] text-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cabeçalho da Seção em Alto Contraste */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 border border-black/10 text-xs font-semibold text-gray-800 uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#080808]" />
            Experiência Sem Atrito
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-[#080808] tracking-tight leading-tight mb-4">
            É simples. E funciona de verdade.
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-normal leading-relaxed max-w-xl mx-auto">
            Sem atrito, sem fricção. Veja como a mágica do NFC acontece no dia a dia do seu estabelecimento.
          </p>
        </div>

        {/* Grade de 3 Etapas com Ilustrações Minimalistas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className="group relative flex flex-col justify-between p-8 rounded-2xl bg-white border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_35px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Ilustração Minimalista */}
                <div className="mb-6 p-4 rounded-xl bg-gray-50/80 border border-gray-100 flex items-center justify-center">
                  {item.renderVisual()}
                </div>

                {/* Número da Etapa */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-mono font-bold text-[#080808] bg-[#B9F227] px-2 py-0.5 rounded">
                    {item.step}
                  </span>
                  <div className="h-px bg-gray-200 flex-1" />
                </div>

                {/* Título */}
                <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>

                {/* Descrição Principal */}
                <p className="text-sm font-medium text-gray-700 leading-relaxed mb-2 font-sans">
                  {item.description}
                </p>

                {/* Detalhe editorial */}
                <p className="text-xs text-gray-500 leading-relaxed">
                  {item.detail}
                </p>
              </div>

              {/* Indicador inferior */}
              <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>Passo {index + 1} de 3</span>
                <span className="w-2 h-2 rounded-full bg-[#B9F227]" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
