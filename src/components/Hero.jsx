import React from 'react';
import { ArrowRight, Camera, MapPin, MessageCircle, Radio, Star } from 'lucide-react';

const previewActions = [
  { icon: Star, label: 'Avaliar no Google', primary: true },
  { icon: MessageCircle, label: 'Chamar no WhatsApp' },
  { icon: Camera, label: 'Ver o Instagram' },
  { icon: MapPin, label: 'Como chegar' },
];

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20">
      <div>
        <p className="mb-5 inline-flex rounded-full border border-[#B9F227]/40 bg-[#B9F227]/10 px-4 py-2 text-sm font-medium text-[#D8FF7A]">
          Kit open source em português
        </p>
        <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Uma plaquinha NFC, uma página pronta para o seu negócio.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
          O cliente encosta o celular na plaquinha e cai numa página simples com avaliação no
          Google, WhatsApp, Instagram e rota até a loja. Você troca os dados em um único arquivo
          de configuração e publica.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#/negocio"
            className="inline-flex items-center gap-2 rounded-full bg-[#B9F227] px-6 py-3 font-semibold text-[#080808] transition hover:bg-[#CDFB63]"
          >
            Abrir página de exemplo
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a
            href="#como-usar"
            className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
          >
            Como usar o kit
          </a>
        </div>

        <ul className="mt-10 grid max-w-xl gap-3 text-sm text-white/65 sm:grid-cols-3">
          <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">Sem banco de dados</li>
          <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">Feito para celular</li>
          <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">Licença MIT</li>
        </ul>
      </div>

      <div className="relative mx-auto w-full max-w-md" aria-label="Prévia da página de exemplo">
        <div className="absolute -left-4 top-10 hidden rotate-[-8deg] rounded-[2rem] border border-white/15 bg-[#111] p-5 shadow-2xl sm:block">
          <Radio className="text-[#B9F227]" size={34} aria-hidden="true" />
          <p className="mt-8 font-display text-xl font-bold">Encoste o celular</p>
          <p className="mt-1 text-sm text-white/55">Avalie a gente no Google</p>
        </div>

        <div className="ml-auto w-[78%] rounded-[2.5rem] border border-white/15 bg-[#101010] p-4 shadow-2xl">
          <div className="rounded-[2rem] bg-[#171717] px-5 py-7 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#B9F227] font-display text-xl font-bold text-[#080808]">
              BE
            </div>
            <p className="mt-4 font-display text-2xl font-bold">Barbearia Exemplo</p>
            <p className="mt-1 text-sm text-white/60">Corte, barba e atendimento sem pressa.</p>

            <div className="mt-6 grid gap-3 text-left">
              {previewActions.map(({ icon: Icon, label, primary }) => (
                <div
                  key={label}
                  className={`flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold ${
                    primary ? 'bg-[#B9F227] text-[#080808]' : 'bg-white/[0.07] text-white'
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
