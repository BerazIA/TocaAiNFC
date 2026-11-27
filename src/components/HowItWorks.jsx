import React from 'react';
import { Smartphone, CheckCircle, Radio, Sparkles, ArrowRight, Zap, Search, Touchpad } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Aproxime o celular',
      description: 'Basta encostar seu smartphone na plaquinha NFC.',
      detail: 'Sem abrir câmera, sem escanear QR Code e sem instalar aplicativos.',
      // Ilustração Minimalista SVG 1
      renderVisual: () => (
        <div className="relative w-full h-40 flex items-center justify-center">
          {/* Base / Plaquinha 3D */}
          <div className="relative">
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
        <div className="relative w-full h-40 flex items-center justify-center">
          <div className="w-28 h-36 bg-[#0d0d0d] rounded-2xl border-2 border-black/90 shadow-2xl p-2.5 flex flex-col justify-between transition-transform group-hover:scale-105 duration-300">
            <div className="flex items-center justify-between text-[7px] text-gray-400 border-b border-white/10 pb-1">
              <span>12:45</span>
              <div className="w-2 h-1 bg-[#B9F227] rounded-sm" />
            </div>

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
        <div className="relative w-full h-40 flex items-center justify-center">
          <div className="w-44 p-3.5 rounded-2xl bg-white border border-gray-200 shadow-xl flex flex-col items-center text-center transition-transform group-hover:scale-105 duration-300">
            <div className="w-9 h-9 rounded-full bg-[#B9F227] flex items-center justify-center text-black mb-1.5 shadow-sm">
              <CheckCircle className="w-5 h-5 stroke-[2.5]" />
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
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

        {/* DEMONSTRAÇÃO REAL: ANTES VS DEPOIS COM FOTO REAL */}
        <div className="rounded-3xl bg-white border border-gray-200 shadow-xl p-8 sm:p-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Imagem Real de Demonstração */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 max-w-md w-full">
                <img
                  src="/images/funcionamento-google-antes-depois.jpg"
                  alt="Demonstração prática: Antes vs Depois com a Plaquinha NFC Google"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Explicação da Solução Prática */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B9F227]/30 text-gray-900 text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 fill-black" />
                Comparativo Prático
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 tracking-tight leading-tight">
                A Diferença Entre Perder uma Avaliação e Ganhar 5 Estrelas
              </h3>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-red-50 border border-red-200">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-red-700 tracking-wider mb-1">
                    <Search className="w-3.5 h-3.5" />
                    Como era Antes (Sem NFC)
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700">
                    O cliente precisava abrir o navegador, digitar o nome da sua empresa no Google, achar a localização certa e encontrar o botão de avaliar. Resultado: 90% desistiam no caminho.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#B9F227]/20 border border-[#B9F227]">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-gray-900 tracking-wider mb-1">
                    <Touchpad className="w-3.5 h-3.5" />
                    Como é Agora (Com a Plaquinha Toca Aí!)
                  </div>
                  <p className="text-xs sm:text-sm text-gray-900 font-medium">
                    Basta aproximar o celular da plaquinha no balcão e a página de avaliação 5 estrelas é aberta automaticamente na tela do cliente. Rápido, profissional e sem atrito!
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
