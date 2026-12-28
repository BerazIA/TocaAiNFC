import React from 'react';
import { Check, Code, Globe, ShieldCheck, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: 'Um arquivo de configuração',
    text: 'Nome, cores e links ficam em src/business.config.js, comentado em português.',
  },
  {
    icon: Smartphone,
    title: 'Pensado para o balcão',
    text: 'Botões grandes, leitura rápida e página leve para abrir no celular do cliente.',
  },
  {
    icon: Globe,
    title: 'Publica em qualquer lugar',
    text: 'É um site estático em React e Vite. Sem banco de dados e sem servidor próprio.',
  },
  {
    icon: ShieldCheck,
    title: 'Conferência antes de publicar',
    text: 'O comando npm run check avisa se WhatsApp ou Instagram de exemplo ficaram na página.',
  },
];

export default function Solutions() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">O que vem no kit</h2>
      <p className="mt-3 max-w-2xl text-white/65">
        A ideia é simples: uma base pronta para quem vende, instala ou usa plaquinha NFC em negócio
        local, sem depender de uma plataforma fechada.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {features.map(({ icon: Icon, title, text }) => (
          <article key={title} className="flex gap-4 rounded-3xl border border-white/10 bg-[#111] p-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B9F227]/15 text-[#B9F227]">
              <Icon size={21} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/60">{text}</p>
            </div>
          </article>
        ))}
      </div>

      <ul className="mt-8 flex flex-wrap gap-3 text-sm text-white/70">
        {['React 19', 'Vite', 'Tailwind CSS', 'Testes com Node', 'Guia de gravação NFC'].map((item) => (
          <li key={item} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2">
            <Check size={15} className="text-[#B9F227]" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
