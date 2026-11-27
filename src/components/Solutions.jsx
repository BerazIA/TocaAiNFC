import React from 'react';
import { Star, Share2, MessageSquare, Link2, ArrowRight } from 'lucide-react';

export default function Solutions({ onOpenContact }) {
  const cards = [
    {
      id: '01',
      title: 'Avaliações no Google',
      description: 'Facilite a avaliação dos seus clientes com apenas um toque.',
      highlight: 'Mais estrelas e autoridade local',
      icon: Star,
      tag: 'Google Meu Negócio'
    },
    {
      id: '02',
      title: 'Redes sociais',
      description: 'Conecte seus clientes diretamente ao seu perfil.',
      highlight: 'Ganhe seguidores no ponto físico',
      icon: Share2,
      tag: 'Instagram & TikTok'
    },
    {
      id: '03',
      title: 'WhatsApp',
      description: 'Facilite o contato com sua empresa de maneira instantânea.',
      highlight: 'Conversas imediatas sem salvar número',
      icon: MessageSquare,
      tag: 'WhatsApp Business'
    },
    {
      id: '04',
      title: 'Links personalizados',
      description: 'Compartilhe páginas, catálogos e informações com praticidade.',
      highlight: 'Cardápios, portfólios e landing pages',
      icon: Link2,
      tag: 'Multi-destinos'
    }
  ];

  return (
    <section id="solucoes" className="py-24 sm:py-32 bg-[#080808] relative">
      {/* Luz ambiente sutil */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#B9F227]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cabeçalho da Seção */}
        <div className="max-w-2xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold text-[#B9F227] uppercase tracking-wider mb-4">
            Soluções Inteligentes
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-4">
            Tecnologia que trabalha por você.
          </h2>
          <p className="text-base sm:text-lg text-gray-400 font-normal leading-relaxed">
            Soluções simples para conectar seu negócio ao mundo digital.
          </p>
        </div>

        {/* Grade de 4 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="group relative flex flex-col justify-between p-7 sm:p-8 rounded-2xl bg-[#111111] border border-white/8 hover:border-[#B9F227]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.6)]"
              >
                {/* Glow sutil no hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#B9F227]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Topo do card: Tag & Ícone */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-xl bg-[#181818] border border-white/10 flex items-center justify-center text-[#B9F227] transition-colors duration-300 group-hover:bg-[#B9F227] group-hover:text-[#080808] group-hover:border-[#B9F227]">
                      <Icon className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <span className="text-[11px] font-mono text-gray-500 font-semibold tracking-wider">
                      {card.id}
                    </span>
                  </div>

                  {/* Tag do Segmento */}
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B9F227] mb-2 font-mono">
                    {card.tag}
                  </div>

                  {/* Título do Card */}
                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-[#B9F227] transition-colors duration-200">
                    {card.title}
                  </h3>

                  {/* Descrição */}
                  <p className="text-sm text-gray-400 leading-relaxed mb-6 font-sans">
                    {card.description}
                  </p>
                </div>

                {/* Destaque / Benefício */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                  <span className="font-medium">{card.highlight}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#B9F227] group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Faixa complementar sutil */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#0f0f0f] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="text-base font-display font-semibold text-white mb-1">
              Quer uma solução sob medida com o logotipo da sua marca?
            </h4>
            <p className="text-xs sm:text-sm text-gray-400">
              Personalizamos os links, o design e o direcionamento para a realidade da sua empresa.
            </p>
          </div>
          <button
            onClick={onOpenContact}
            className="whitespace-nowrap px-6 py-2.5 rounded-xl bg-white/5 hover:bg-[#B9F227] text-white hover:text-[#080808] border border-white/10 hover:border-[#B9F227] font-display font-bold text-xs uppercase tracking-wider transition-all"
          >
            Personalizar para minha empresa
          </button>
        </div>

      </div>
    </section>
  );
}
