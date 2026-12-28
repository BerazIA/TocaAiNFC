import React, { useEffect } from 'react';
import { X } from 'lucide-react';

/**
 * Janela simples para mostrar problemas encontrados na configuração.
 * O nome do arquivo foi mantido da versão anterior do projeto.
 */
export default function ContactModal({ isOpen, problems = [], onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
      <button
        type="button"
        className="absolute inset-0 bg-black/80"
        onClick={onClose}
        aria-label="Fechar aviso de configuração"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="config-problems-title"
        className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#141414] p-6 text-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="config-problems-title" className="font-display text-xl font-bold">
            Confira a configuração
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
            aria-label="Fechar"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/70">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>

        <p className="mt-4 text-sm text-white/55">
          Corrija em <code className="text-[#D8FF7A]">src/business.config.js</code> e rode{' '}
          <code className="text-[#D8FF7A]">npm run check</code> antes de publicar.
        </p>
      </div>
    </div>
  );
}
