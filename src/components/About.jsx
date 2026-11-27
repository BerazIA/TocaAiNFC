import React from 'react';
import { Wifi, ShieldCheck, Cpu, Layers, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="py-24 sm:py-32 bg-[#080808] relative overflow-hidden border-t border-white/5">
      {/* Luz ambiente de fundo */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#B9F227]/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Composição Assimétrica: Grid 12 colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LADO TEXTUAL (7 colunas) */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold text-[#B9F227] uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Manifesto Institucional
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-8">
              Conectando o físico ao digital.
            </h2>

            {/* Texto Oficial Obrigatório */}
            <div className="space-y-6 text-base sm:text-lg text-gray-300 font-normal leading-relaxed max-w-2xl">
              <p>
                A <strong className="text-white font-semibold">Toca Aí!</strong> nasceu com o propósito de tornar a tecnologia mais acessível e transformar pequenas interações em grandes possibilidades.
              </p>
              <p>
                Acreditamos que inovação não precisa ser complicada. Por isso, desenvolvemos soluções práticas que aproximam pessoas, negócios e experiências.
              </p>
            </div>

            {/* Pilares Institucionais em Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 mt-10 border-t border-white/10">
              <div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-[#B9F227] mb-1">
                  100%
                </div>
                <div className="text-xs font-semibold text-white uppercase tracking-wider mb-1">
                  Sem Baterias
                </div>
                <p className="text-[11px] text-gray-400">
                  Indução magnética passiva, dura anos sem precisar de recarga.
                </p>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-[#B9F227] mb-1">
                  &lt; 0.5s
                </div>
                <div className="text-xs font-semibold text-white uppercase tracking-wider mb-1">
                  Latência Mínima
                </div>
                <p className="text-[11px] text-gray-400">
                  Aproximou, leu. Sem esperas, sem digitação e sem atrito.
                </p>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-[#B9F227] mb-1">
                  Ultra
                </div>
                <div className="text-xs font-semibold text-white uppercase tracking-wider mb-1">
                  Resistente
                </div>
                <p className="text-[11px] text-gray-400">
                  Polímero técnico em impressão 3D projetado para balcões de alto fluxo.
                </p>
              </div>
            </div>

          </div>

          {/* LADO GRÁFICO ASSIMÉTRICO (5 colunas) */}
          <div className="lg:col-span-5 relative">
            
            {/* Composição Geométrica com Ondas NFC */}
            <div className="relative p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 shadow-2xl overflow-hidden">
              
              {/* Círculos Concêntricos de Ondas NFC */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-[#B9F227]/10 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[#B9F227]/20 pointer-events-none" />
              
              <div className="relative z-10 space-y-6">
                
                {/* Cabeçalho do Card Conceitual */}
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#B9F227]/10 border border-[#B9F227]/30 flex items-center justify-center text-[#B9F227]">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-semibold text-white">
                        TECNOLOGIA NFC
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Near Field Communication
                      </div>
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-[#B9F227] animate-ping" />
                </div>

                {/* Camadas Técnicas */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-[#181818] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Layers className="w-4 h-4 text-[#B9F227]" />
                      <span className="text-xs font-medium text-white">Impressão 3D Texturizada PEI</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400">Estrutura</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#181818] border border-[#B9F227]/30 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-3">
                      <Wifi className="w-4 h-4 text-[#B9F227]" />
                      <span className="text-xs font-medium text-white">Sensor NFC Embutido</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#B9F227] font-semibold">13.56 MHz</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#181818] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="w-4 h-4 text-[#B9F227]" />
                      <span className="text-xs font-medium text-white">Gravação Criptografada</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400">Seguro</span>
                  </div>
                </div>

                {/* Slogan Embutido */}
                <div className="pt-4 border-t border-white/10 text-center">
                  <p className="text-xs font-mono tracking-widest uppercase text-gray-400">
                    "Tecnologia que aproxima."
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
