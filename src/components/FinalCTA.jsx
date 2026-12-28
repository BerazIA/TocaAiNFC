import React from 'react';
import { ArrowRight, Code } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <div className="rounded-[2rem] bg-[#B9F227] px-7 py-12 text-center text-[#080808] sm:px-10">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold sm:text-4xl">
          Veja a página que o cliente abre ao encostar o celular.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[#080808]/75">
          O exemplo usa um negócio fictício. No seu uso, basta trocar a configuração pelos dados
          reais da loja.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#/negocio"
            className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 font-semibold text-white transition hover:bg-[#1C1C1C]"
          >
            Abrir exemplo
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a
            href="https://github.com/BerazIA/TocaAiNFC"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#080808]/30 px-6 py-3 font-semibold transition hover:bg-[#080808]/10"
          >
            <Code size={18} aria-hidden="true" />
            Ver no GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
