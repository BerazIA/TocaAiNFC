import React from 'react';
import { Scissors, Dumbbell, UtensilsCrossed, ShoppingBag, ArrowUpRight } from 'lucide-react';

export default function Applications({ onOpenContact }) {
  const applications = [
    {
      title: 'Barbearias',
      subtitle: 'Agendamentos & Avaliações',
      description: 'Facilite a avaliação no Google ao final do corte e conecte o cliente ao agendamento online instantaneamente.',
      image: '/images/app-barbearia.jpg',
      icon: Scissors,
      metric: '+75% em avaliações Google no balcão'
    },
    {
      title: 'Academias',
      subtitle: 'Check-in & Redes Sociais',
      description: 'Direcione alunos para o aplicativo de treino, perfil do Instagram para marcar a academia ou avaliação na recepção.',
      image: '/images/app-academia.jpg',
      icon: Dumbbell,
      metric: 'Fidelização e engajamento comunitário'
    },
    {
      title: 'Restaurantes',
      subtitle: 'Cardápios & Reputação',
      description: 'Substitua QR codes desgastados por plaquinhas NFC elegantes em cada mesa para cardápio digital ou avaliação do prato.',
      image: '/images/app-restaurante.jpg',
      icon: UtensilsCrossed,
      metric: 'Cardápio em 1 toque sem baixar PDF'
    },
    {
      title: 'Lojas',
      subtitle: 'Catálogos & Atendimento',
      description: 'Apresente coleções exclusivas, canal direto de pós-venda no WhatsApp e ganhe novos seguidores no ponto de venda.',
      image: '/images/app-loja.jpg',
      icon: ShoppingBag,
      metric: 'Conversão física para canal digital'
    }
  ];

  return (
    <section id="aplicacoes" className="py-24 sm:py-32 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold text-[#B9F227] uppercase tracking-wider mb-4">
              Versatilidade Comercial
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight">
              Uma solução. Diversas possibilidades.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-gray-400 max-w-md font-normal leading-relaxed">
            Seja no balcão, nas mesas ou na recepção, a Toca Aí! valoriza o espaço físico e potencializa sua presença digital.
          </p>
        </div>

        {/* Grade de 4 Cards Fotográficos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {applications.map((app) => {
            const Icon = app.icon;
            return (
              <div
                key={app.title}
                onClick={onOpenContact}
                className="group relative h-[420px] rounded-2xl overflow-hidden border border-white/10 hover:border-[#B9F227]/50 transition-all duration-500 cursor-pointer shadow-xl"
              >
                {/* Imagem de Fundo com Zoom Sutil no Hover */}
                <img
                  src={app.image}
                  alt={app.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Overlays Cinematográficos */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-black/30" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#080808] opacity-90" />

                {/* Conteúdo Sobreposto */}
                <div className="relative h-full flex flex-col justify-between p-6 sm:p-7 z-10">
                  
                  {/* Topo do Card: Badge do Segmento */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-[#B9F227] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowUpRight className="w-4 h-4 text-[#B9F227]" />
                    </div>
                  </div>

                  {/* Base do Card: Informações */}
                  <div>
                    <div className="text-[11px] font-mono text-[#B9F227] uppercase tracking-wider mb-1 font-semibold">
                      {app.subtitle}
                    </div>

                    <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-[#B9F227] transition-colors duration-200">
                      {app.title}
                    </h3>

                    <p className="text-xs text-gray-300 line-clamp-3 leading-relaxed mb-4">
                      {app.description}
                    </p>

                    <div className="pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B9F227]" />
                      <span>{app.metric}</span>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
