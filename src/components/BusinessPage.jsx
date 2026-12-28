import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Clock, MapPin, MessageCircle, Share2, Star } from 'lucide-react';

import { business } from '../business.config.js';
import { buildActions, validateBusinessConfig } from '../lib/links.js';
import ContactModal from './ContactModal.jsx';
import { InstagramIcon } from './SocialIcons.jsx';

const actionIcons = {
  google: Star,
  whatsapp: MessageCircle,
  instagram: InstagramIcon,
  maps: MapPin,
};

export default function BusinessPage() {
  const [copied, setCopied] = useState(false);
  const [showProblems, setShowProblems] = useState(false);
  const actions = useMemo(() => buildActions(business), []);
  const problems = useMemo(() => validateBusinessConfig(business), []);
  const colors = business.colors;

  async function sharePage() {
    const shareData = {
      title: business.name,
      text: business.tagline,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // A pessoa pode fechar a janela de compartilhamento sem compartilhar.
    }
  }

  return (
    <main
      className="min-h-screen px-5 py-8"
      style={{ backgroundColor: colors.background, color: colors.text }}
    >
      <div className="mx-auto w-full max-w-md">
        <a
          href="#/"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Voltar para o kit
        </a>

        <section
          className="mt-6 rounded-[2rem] border border-white/10 px-6 py-9 text-center shadow-2xl"
          style={{ backgroundColor: colors.surface }}
          aria-labelledby="business-name"
        >
          <div
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full font-display text-2xl font-bold text-[#080808]"
            style={{ backgroundColor: colors.primary }}
            aria-hidden="true"
          >
            {business.logoText}
          </div>

          <h1 id="business-name" className="mt-5 font-display text-3xl font-bold">
            {business.name}
          </h1>
          <p className="mt-2 leading-relaxed" style={{ color: colors.muted }}>
            {business.tagline}
          </p>

          <div className="mt-5 grid gap-2 text-sm" style={{ color: colors.muted }}>
            {business.city && (
              <p className="inline-flex items-center justify-center gap-2">
                <MapPin size={16} aria-hidden="true" />
                {business.city}
              </p>
            )}
            {business.hours && (
              <p className="inline-flex items-center justify-center gap-2">
                <Clock size={16} aria-hidden="true" />
                {business.hours}
              </p>
            )}
          </div>

          <nav className="mt-8 grid gap-3 text-left" aria-label="Links do negócio">
            {actions.map((action) => {
              const Icon = actionIcons[action.id] ?? Star;
              return (
                <a
                  key={action.id}
                  href={action.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-full px-5 py-4 transition hover:brightness-110"
                  style={
                    action.primary
                      ? { backgroundColor: colors.primary, color: '#080808' }
                      : { backgroundColor: 'rgba(255,255,255,0.07)', color: colors.text }
                  }
                >
                  <Icon size={22} className="h-[22px] w-[22px] shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">{action.label}</span>
                    <span
                      className="mt-0.5 block text-sm leading-snug"
                      style={{ color: action.primary ? 'rgba(8,8,8,0.72)' : colors.muted }}
                    >
                      {action.description}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={sharePage}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
          >
            {copied ? <Check size={17} aria-hidden="true" /> : <Share2 size={17} aria-hidden="true" />}
            {copied ? 'Link copiado' : 'Compartilhar esta página'}
          </button>
        </section>

        {business.example && (
          <p className="mt-5 rounded-3xl border border-[#B9F227]/30 bg-[#B9F227]/10 px-5 py-4 text-center text-sm leading-relaxed text-[#E4FF9A]">
            Esta é uma página de exemplo, com dados fictícios. Troque os dados em{' '}
            <code>src/business.config.js</code> antes de gravar a plaquinha.
          </p>
        )}

        {problems.length > 0 && (
          <button
            type="button"
            onClick={() => setShowProblems(true)}
            className="mt-4 w-full rounded-full border border-red-300/40 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-100"
          >
            Ver {problems.length} problema{problems.length > 1 ? 's' : ''} de configuração
          </button>
        )}

        <p className="mt-6 text-center text-xs text-white/40">
          Página feita com o TocaAi NFC Kit, um projeto open source em português.
        </p>
      </div>

      <ContactModal
        isOpen={showProblems}
        problems={problems}
        onClose={() => setShowProblems(false)}
      />
    </main>
  );
}
