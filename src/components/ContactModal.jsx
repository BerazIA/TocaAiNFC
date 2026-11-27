import React, { useState } from 'react';
import { X, Send, MessageCircle, CheckCircle2, Sparkles } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [segmento, setSegmento] = useState('Google');
  const [nome, setNome] = useState('');
  const [negocio, setNegocio] = useState('');
  const [mensagemEnviada, setMensagemEnviada] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Preparar mensagem estruturada para WhatsApp
    const saudacao = nome ? `Olá! Me chamo ${nome}` : 'Olá!';
    const detalheNegocio = negocio ? ` da empresa ${negocio}` : '';
    const textoMsg = `${saudacao}${detalheNegocio}. Gostaria de mais informações sobre as plaquinhas NFC da Toca Aí! para ${segmento}.`;
    
    const url = `https://wa.me/?text=${encodeURIComponent(textoMsg)}`;
    window.open(url, '_blank');
    setMensagemEnviada(true);
  };

  const resetAndClose = () => {
    setMensagemEnviada(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={resetAndClose}
      />

      {/* Modal Dialog */}
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-[#111111] border border-white/10 shadow-2xl z-10 transition-all p-6 sm:p-8"
      >
        {/* Glow decorativo */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#B9F227]/10 rounded-full blur-3xl pointer-events-none" />
        
        {/* Close Button */}
        <button 
          onClick={resetAndClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5"
          aria-label="Fechar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!mensagemEnviada ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#B9F227]/10 text-[#B9F227] border border-[#B9F227]/20">
                <Sparkles className="w-3 h-3" />
                Atendimento Rápido
              </span>
            </div>
            
            <h3 id="modal-title" className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mb-2">
              Fale com a Toca Aí!
            </h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Conte-nos sobre o seu negócio e descubra como implementar soluções NFC inteligentes.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 uppercase tracking-wider mb-1.5">
                  Qual o seu principal objetivo?
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { id: 'Google', label: 'Avaliações no Google' },
                    { id: 'Redes Sociais', label: 'Instagram e Redes' },
                    { id: 'WhatsApp', label: 'Contato WhatsApp' },
                    { id: 'Cardápio e Links', label: 'Cardápio / Catálogo' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSegmento(item.label)}
                      className={`py-2 px-3 rounded-lg border text-left transition-all ${
                        segmento === item.label
                          ? 'bg-[#B9F227]/15 border-[#B9F227] text-white font-medium shadow-sm'
                          : 'bg-[#181818] border-white/5 text-gray-400 hover:border-white/20'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 uppercase tracking-wider mb-1.5">
                  Seu Nome
                </label>
                <input
                  type="text"
                  required
                  placeholder="Como podemos te chamar?"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#B9F227] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 uppercase tracking-wider mb-1.5">
                  Nome da sua Empresa ou Negócio (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Barbearia Estilo, Studio Fitness, etc."
                  value={negocio}
                  onChange={(e) => setNegocio(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#B9F227] transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#B9F227] hover:bg-[#a6dc20] text-[#080808] font-display font-bold text-sm tracking-wide transition-all shadow-lg hover:shadow-[#B9F227]/20 active:scale-[0.99]"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  Iniciar Conversa no WhatsApp
                </button>
              </div>

              <p className="text-[11px] text-center text-gray-500">
                Sem cadastros demorados. Conexão direta com nossa equipe comercial.
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#B9F227]/20 border border-[#B9F227]/40 flex items-center justify-center text-[#B9F227]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-display font-bold text-white mb-2">
              Conversa iniciada!
            </h4>
            <p className="text-sm text-gray-400 mb-6">
              Sua mensagem foi direcionada para o WhatsApp. Estamos prontos para conectar o seu negócio.
            </p>
            <button
              onClick={resetAndClose}
              className="py-2.5 px-6 rounded-lg bg-[#181818] hover:bg-[#222222] text-white border border-white/10 text-xs font-medium transition-all"
            >
              Fechar janela
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
