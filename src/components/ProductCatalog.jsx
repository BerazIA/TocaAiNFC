import React, { useState } from 'react';
import { Star, MessageCircle, Sparkles, Check, Ruler, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { InstagramIcon } from './SocialIcons.jsx';

export default function ProductCatalog({ onOpenContact }) {
  const [selectedColor, setSelectedColor] = useState('black'); // 'black' ou 'white'

  const products = [
    {
      id: 'google',
      name: 'Plaquinha Google Avaliações',
      isPrimary: true,
      badge: 'Modelo Principal ⭐ Mais Vendido',
      tag: 'Reputação & Google Meu Negócio',
      description: 'Facilite a avaliação 5 estrelas dos seus clientes com apenas 1 toque. Indispensável para restaurantes, lojas, barbearias, clínicas e academias que desejam dominar o Google Maps.',
      image: '/images/plaquinha-google-real.jpg',
      icon: Star,
      accent: '#B9F227',
      benefits: [
        'Logo oficial do Google em relevo 3D colorido',
        'Abre direto a tela de 5 estrelas no celular',
        'Aumenta o ranqueamento e visibilidade local',
        'Disponível nas bases Preta Texturizada e Branca'
      ]
    },
    {
      id: 'instagram',
      name: 'Plaquinha Instagram',
      isPrimary: false,
      badge: 'Engajamento no Ponto de Venda',
      tag: 'Seguidores & Prova Social',
      description: 'Conecte seus clientes diretamente ao seu perfil oficial no Instagram. Ideal para ganhar seguidores reais enquanto o cliente aguarda o atendimento ou no caixa.',
      image: '/images/plaquinha-instagram-real.jpg',
      icon: InstagramIcon,
      accent: '#E1306C',
      benefits: [
        'Ícone oficial do Instagram em alto relevo 3D',
        'Direciona para o perfil sem precisar digitar @',
        'Incentiva fotos e marcações no seu espaço',
        'Acabamento premium texturizado para balcão'
      ]
    },
    {
      id: 'whatsapp',
      name: 'Plaquinha WhatsApp',
      isPrimary: false,
      badge: 'Contato Instantâneo',
      tag: 'Atendimento & Vendas',
      description: 'Inicie conversas no WhatsApp Business do seu negócio instantaneamente. Perfeito para agendamentos, orçamentos rápidos, suporte ou pedidos no balcão.',
      image: '/images/plaquinha-whatsapp-real.jpg',
      icon: MessageCircle,
      accent: '#25D366',
      benefits: [
        'Símbolo do WhatsApp em relevo 3D verde vibrante',
        'Cliente não precisa salvar o número na agenda',
        'Agiliza o atendimento e reduz filas no caixa',
        'Integração direta com WhatsApp comercial'
      ]
    }
  ];

  return (
    <section id="modelos" className="py-24 sm:py-32 bg-[#0c0c0c] relative border-t border-white/5">
      {/* Luz ambiente de fundo */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#B9F227]/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cabeçalho do Catálogo */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold text-[#B9F227] uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Catálogo Oficial • Impressão 3D
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-4">
            Conheça Nossas Plaquinhas NFC
          </h2>
          <p className="text-base sm:text-lg text-gray-300 font-normal leading-relaxed max-w-2xl mx-auto">
            Desenvolvidas em tecnologia de impressão 3D de alta precisão com textura premium. Três modelos pensados para as necessidades reais do seu negócio.
          </p>
        </div>

        {/* Grade dos 3 Modelos Principais */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {products.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`group relative flex flex-col justify-between rounded-3xl bg-[#141414] border transition-all duration-300 hover:-translate-y-1.5 shadow-2xl overflow-hidden ${
                  item.isPrimary
                    ? 'border-[#B9F227]/40 ring-1 ring-[#B9F227]/30 shadow-[0_15px_40px_rgba(185,242,39,0.08)]'
                    : 'border-white/10 hover:border-white/25'
                }`}
              >
                {/* Imagem Real do Produto */}
                <div className="relative aspect-square overflow-hidden bg-[#0a0a0a]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/20" />

                  {/* Badge de Destaque */}
                  <div className="absolute top-4 left-4">
                    <span 
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md ${
                        item.isPrimary
                          ? 'bg-[#B9F227] text-[#080808]'
                          : 'bg-[#080808]/85 text-white border border-white/10'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                </div>

                {/* Conteúdo Informativo */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-mono text-[#B9F227] uppercase tracking-wider mb-2 font-semibold">
                      {item.tag}
                    </div>

                    <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-[#B9F227] transition-colors">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-300 leading-relaxed mb-6 font-sans">
                      {item.description}
                    </p>

                    {/* Lista de Benefícios */}
                    <ul className="space-y-2.5 mb-8">
                      {item.benefits.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                          <Check className="w-4 h-4 text-[#B9F227] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Botão de Solicitação do Modelo */}
                  <button
                    onClick={onOpenContact}
                    className={`w-full py-3.5 px-5 rounded-xl font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                      item.isPrimary
                        ? 'bg-[#B9F227] hover:bg-[#a3db1d] text-[#080808] shadow-lg hover:shadow-[#B9F227]/25'
                        : 'bg-[#202020] hover:bg-[#282828] text-white border border-white/10 hover:border-white/20'
                    }`}
                  >
                    <span>Quero este modelo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bloco de Especificações Técnicas e Dimensões 3D */}
        <div className="rounded-3xl bg-[#111111] border border-white/10 p-8 sm:p-12 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Imagem das Dimensões Reais */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-white max-w-xs sm:max-w-sm">
                <img
                  src="/images/dimensoes-plaquinha-3d.jpg"
                  alt="Dimensões da Plaquinha NFC 3D Toca Aí!"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            {/* Informações de Engenharia e Acabamento */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#B9F227] uppercase tracking-wider">
                <Ruler className="w-3.5 h-3.5" />
                Dimensões &amp; Fabricação
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Design Compacto, Estável e Ergonômico para Balcões
              </h3>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                As plaquinhas da <strong className="text-white">Toca Aí!</strong> são produzidas em impressão 3D de alta densidade com ângulo de inclinação perfeito para leitura de smartphones e visualização pelo cliente.
              </p>

              {/* Grid de Medidas e Detalhes */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                <div className="p-4 rounded-xl bg-[#181818] border border-white/5 text-center">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-[#B9F227] mb-1">
                    12,5 cm
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium">Altura Total</div>
                </div>

                <div className="p-4 rounded-xl bg-[#181818] border border-white/5 text-center">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-[#B9F227] mb-1">
                    8,0 cm
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium">Largura</div>
                </div>

                <div className="p-4 rounded-xl bg-[#181818] border border-white/5 text-center">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-[#B9F227] mb-1">
                    4,6 cm
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium">Base Estável</div>
                </div>
              </div>

              {/* Destaques Técnicos */}
              <div className="flex flex-wrap gap-4 pt-2 text-xs text-gray-300">
                <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                  <Cpu className="w-3.5 h-3.5 text-[#B9F227]" /> Chip NFC Embutido
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B9F227]" /> Textura PEI Anti-Risco
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                  <Sparkles className="w-3.5 h-3.5 text-[#B9F227]" /> Não precisa de bateria ou fonte
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
