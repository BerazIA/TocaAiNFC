import React from 'react';
import { Camera, MapPin, MessageCircle, Star } from 'lucide-react';

const actions = [
  {
    icon: Star,
    title: 'Avaliação no Google',
    text: 'O botão principal leva direto para a tela de avaliar o negócio, sem o cliente precisar procurar.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp com mensagem pronta',
    text: 'Abre a conversa já com um texto inicial, para o cliente só apertar enviar.',
  },
  {
    icon: Camera,
    title: 'Instagram',
    text: 'Mostra fotos, novidades e bastidores para quem acabou de conhecer a loja.',
  },
  {
    icon: MapPin,
    title: 'Como chegar',
    text: 'Abre a rota no Google Maps a partir do nome ou do endereço configurado.',
  },
];

export default function ProductCatalog() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">O que a plaquinha abre</h2>
        <p className="mt-3 max-w-2xl text-white/65">
          Uma página só, com os caminhos que um cliente realmente usa. Se algum link não fizer
          sentido para o seu negócio, é só deixar o campo vazio na configuração.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-white/10 bg-[#111] p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B9F227]/15 text-[#B9F227]">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
