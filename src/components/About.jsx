import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-[#111] p-7 sm:p-10 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <h2 className="font-display text-3xl font-bold">Por que ele existe</h2>
          <div className="mt-4 space-y-4 leading-relaxed text-white/65">
            <p>
              O kit nasceu de uma operação real de plaquinhas NFC para pequenos negócios no
              interior de São Paulo. No balcão, o problema quase nunca é a tecnologia: é o cliente
              não saber onde tocar, o dono não ter uma página simples para divulgar e cada
              fornecedor entregar um link fechado, difícil de trocar depois.
            </p>
            <p>
              Aqui a página é sua. Se mudar o WhatsApp, o Instagram ou o link do Google, você edita
              a configuração e publica de novo, sem precisar trocar a plaquinha.
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-[#0B0B0B] p-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-[#B9F227]" size={24} aria-hidden="true" />
            <h3 className="font-display text-lg font-bold">Cuidados importantes</h3>
          </div>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-white/65">
            <li>Teste a plaquinha em Android e iPhone antes de travar a tag. Travar costuma ser irreversível.</li>
            <li>Confira cada botão na página publicada, não só no seu computador.</li>
            <li>Não coloque senha, documento ou dado sensível na página. Ela é pública.</li>
            <li>Peça avaliações com honestidade, sem comprar, trocar ou pressionar o cliente.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
