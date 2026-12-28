// Configuração do negócio que aparece na página aberta pela plaquinha NFC.
//
// Para usar o kit no seu negócio, troque os valores abaixo pelos seus.
// Os dados atuais são fictícios e servem apenas como exemplo.

export const business = {
  // Mude para false quando colocar os dados reais do seu negócio.
  // Enquanto for true, a página mostra um aviso de que é um exemplo.
  example: true,

  name: 'Barbearia Exemplo',
  tagline: 'Corte, barba e atendimento sem pressa.',
  city: 'Sua cidade, UF',
  hours: 'Segunda a sábado, das 9h às 18h',

  // Texto curto usado no lugar da logo. Você pode trocar por uma imagem
  // própria no componente BusinessPage, se preferir.
  logoText: 'BE',

  colors: {
    primary: '#B9F227',
    background: '#080808',
    surface: '#151515',
    text: '#FFFFFF',
    muted: '#B8B8B8',
  },

  links: {
    // Cole aqui o link direto para avaliar o seu negócio no Google.
    googleReview: 'https://www.google.com/maps',

    // WhatsApp com código do país e DDD, só números.
    // Exemplo: 55 (Brasil) + 19 (DDD) + 999999999.
    whatsapp: '5519999999999',
    whatsappMessage: 'Olá! Vim pela plaquinha NFC e quero mais informações.',

    // Usuário do Instagram, sem o @.
    instagram: 'seu.instagram',

    // Texto usado para abrir a rota no Google Maps.
    // Pode ser o nome do negócio com a cidade, ou o endereço completo.
    mapsQuery: 'Barbearia Exemplo, Sua cidade, UF',
  },
};
