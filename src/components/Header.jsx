import React from 'react';
import { Radio } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080808]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="#/" className="flex items-center gap-3" aria-label="TocaAi NFC Kit, página inicial">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#B9F227] text-[#080808]">
            <Radio size={22} aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold">TocaAi NFC Kit</span>
        </a>

        <nav className="flex items-center gap-2 text-sm" aria-label="Navegação principal">
          <a className="hidden rounded-full px-4 py-2 text-white/75 transition hover:bg-white/10 hover:text-white sm:block" href="#como-usar">
            Como usar
          </a>
          <a className="hidden rounded-full px-4 py-2 text-white/75 transition hover:bg-white/10 hover:text-white sm:block" href="#exemplos">
            Exemplos
          </a>
          <a
            className="rounded-full bg-white px-4 py-2 font-semibold text-[#080808] transition hover:bg-[#B9F227]"
            href="#/negocio"
          >
            Ver exemplo
          </a>
        </nav>
      </div>
    </header>
  );
}
