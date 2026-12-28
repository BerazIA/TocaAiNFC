import React from 'react';

const steps = [
  {
    title: '1. Configure o negócio',
    text: 'Edite src/business.config.js com nome, cores, WhatsApp, Instagram e o link de avaliação do Google.',
  },
  {
    title: '2. Publique a página',
    text: 'Rode o build e publique em qualquer hospedagem de site estático, como Netlify, Vercel ou GitHub Pages.',
  },
  {
    title: '3. Grave a tag NFC',
    text: 'Grave na plaquinha a URL publicada, terminando em #/negocio. Teste em Android e iPhone antes de travar a tag.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-usar" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Como usar</h2>
          <p className="mt-3 text-white/65">
            O kit foi pensado para quem atende pequeno negócio local e precisa colocar a página no
            ar sem montar um sistema inteiro.
          </p>

          <ol className="mt-8 grid gap-4">
            {steps.map((step) => (
              <li key={step.title} className="rounded-3xl border border-white/10 bg-[#111] p-6">
                <h3 className="font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0D0D0D]">
          <div className="border-b border-white/10 px-6 py-4 text-sm text-white/60">
            src/business.config.js
          </div>
          <pre className="overflow-x-auto p-6 text-sm leading-relaxed text-white/80">
            <code>{`export const business = {
  example: false,
  name: 'Nome do seu negócio',
  tagline: 'Uma frase curta sobre a loja.',
  city: 'Sua cidade, UF',
  hours: 'Segunda a sábado, das 9h às 18h',
  logoText: 'NS',
  links: {
    googleReview: 'https://...',
    whatsapp: '5519999999999',
    whatsappMessage: 'Olá! Vim pela plaquinha NFC.',
    instagram: 'seu.instagram',
    mapsQuery: 'Nome do negócio, Sua cidade, UF',
  },
};`}</code>
          </pre>
          <p className="border-t border-white/10 px-6 py-4 text-sm text-white/55">
            Antes de publicar, rode <code className="text-[#D8FF7A]">npm run check</code> para
            conferir se algum dado de exemplo ficou para trás.
          </p>
        </div>
      </div>
    </section>
  );
}
