import React from 'react';
import { Scissors, ShoppingBag, UtensilsCrossed, Wrench } from 'lucide-react';

const examples = [
  {
    icon: Scissors,
    title: 'Barbearia e salão',
    text: 'Avaliação depois do corte, WhatsApp para agendar e Instagram com os trabalhos.',
    file: 'examples/barbearia.config.js',
  },
  {
    icon: ShoppingBag,
    title: 'Loja de bairro',
    text: 'WhatsApp para perguntar preço, Instagram com novidades e rota até a loja.',
    file: 'examples/loja.config.js',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurante e lanchonete',
    text: 'Avaliação na mesa, WhatsApp para pedido e endereço fácil de compartilhar.',
    file: 'examples/restaurante.config.js',
  },
  {
    icon: Wrench,
    title: 'Prestador de serviço',
    text: 'Contato rápido, prova social no Google e perfil com serviços realizados.',
    file: 'examples/prestador.config.js',
  },
];

export default function Applications() {
  return (
    <section id="exemplos" className="scroll-mt-24 border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Exemplos para começar</h2>
        <p className="mt-3 max-w-2xl text-white/65">
          A pasta <code className="text-[#D8FF7A]">examples</code> traz configurações fictícias de
          segmentos comuns. Copie a mais parecida com o seu negócio e troque os dados.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {examples.map(({ icon: Icon, title, text, file }) => (
            <article key={title} className="rounded-3xl border border-white/10 bg-[#111] p-6">
              <Icon className="text-[#B9F227]" size={26} aria-hidden="true" />
              <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
              <p className="mt-4 break-all text-xs text-white/40">{file}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
