import React from 'react';
import { Radio } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B9F227] text-[#080808]">
            <Radio size={19} aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-white">TocaAi NFC Kit</p>
            <p>Projeto open source para pequenos negócios locais.</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Links do rodapé">
          <a className="transition hover:text-white" href="#/negocio">
            Página de exemplo
          </a>
          <a
            className="transition hover:text-white"
            href="https://github.com/BerazIA/TocaAiNFC"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="transition hover:text-white"
            href="https://github.com/BerazIA/TocaAiNFC/blob/main/LICENSE"
            target="_blank"
            rel="noreferrer"
          >
            Licença MIT
          </a>
        </nav>
      </div>
    </footer>
  );
}
