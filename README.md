# TocaAi NFC Kit

Kit open source em português para criar a página que uma plaquinha NFC abre no celular do cliente de um pequeno negócio local.

**Prévia no ar:** [página inicial do kit](https://berazia.github.io/TocaAiNFC/) · [página da Barbearia Exemplo](https://berazia.github.io/TocaAiNFC/#/negocio)

O cliente encosta o celular na plaquinha e cai numa página simples, feita para celular, com:

- botão para avaliar o negócio no Google;
- WhatsApp com mensagem inicial pronta;
- link para o Instagram;
- rota até o negócio no Google Maps;
- botão para compartilhar a página.

A página de exemplo usa um negócio fictício, a **Barbearia Exemplo**. Nenhum dado de cliente real faz parte deste repositório.

## Por que este projeto existe

O kit nasceu de uma operação real de plaquinhas NFC para pequenos negócios no interior de São Paulo. No balcão, o problema quase nunca é a tecnologia. É o cliente não saber onde tocar, o dono não ter uma página simples para divulgar e cada fornecedor entregar um link fechado, difícil de trocar depois.

Aqui, a página é do negócio. Se o WhatsApp, o Instagram ou o link do Google mudar, basta editar a configuração e publicar de novo. A plaquinha continua a mesma.

## Como funciona

O projeto tem duas telas, sem precisar de servidor ou banco de dados:

- `#/` apresenta o kit e explica como usar;
- `#/negocio` é a página do negócio, que deve ser gravada na tag NFC.

Exemplo de URL para gravar na plaquinha:

```text
https://seu-site.example/#/negocio
```

## Começando

Pré-requisitos: Node.js 20 ou mais novo.

```bash
git clone https://github.com/BerazIA/TocaAiNFC.git
cd TocaAiNFC
npm install
npm run dev
```

Abra o endereço mostrado no terminal e acesse `#/negocio` para ver a página de exemplo.

## Configurando o seu negócio

Edite [`src/business.config.js`](src/business.config.js). É o único arquivo que você precisa mexer para usar o kit.

| Campo | O que colocar |
| --- | --- |
| `example` | `false` quando os dados forem reais |
| `name` | Nome do negócio |
| `tagline` | Frase curta sobre a loja |
| `city` | Cidade e estado, ou o endereço resumido |
| `hours` | Horário de funcionamento |
| `logoText` | Iniciais mostradas no círculo da página |
| `colors` | Cores da página, em hexadecimal |
| `links.googleReview` | Link direto para avaliar no Google |
| `links.whatsapp` | Número com código do país e DDD, só dígitos |
| `links.whatsappMessage` | Mensagem inicial da conversa |
| `links.instagram` | Usuário do Instagram, sem o `@` |
| `links.mapsQuery` | Nome ou endereço usado para abrir a rota |

Se algum link não fizer sentido para o seu negócio, deixe o campo vazio. O botão correspondente some da página.

Na pasta [`examples`](examples) há configurações fictícias para barbearia, loja, restaurante e prestador de serviço. Copie a mais parecida com o seu negócio e troque os dados.

Antes de publicar, confira a configuração:

```bash
npm run check
```

O comando avisa se o WhatsApp ou o Instagram de exemplo continuarem na página.

## Publicando

Gere a versão de produção:

```bash
npm run build
```

A pasta `dist` pode ser publicada em qualquer hospedagem de site estático, como Netlify, Vercel ou GitHub Pages. Depois de publicar, abra a URL final no celular e teste todos os botões antes de gravar a plaquinha.

## Gravando a plaquinha NFC

O passo a passo, com cuidados para não travar a tag antes da hora, está em [`docs/guia-gravar-nfc.md`](docs/guia-gravar-nfc.md).

Resumo: grave na tag a URL pública terminando em `#/negocio`, teste em Android e iPhone, confira cada botão e só trave a tag se tiver certeza de que não vai precisar regravar.

## Testes

```bash
npm test
npm run check
npm run build
```

Os testes cobrem a montagem dos links de WhatsApp, Instagram e Maps, a validação da configuração e a remoção de botões sem link.

## Estrutura do projeto

```text
src/
  business.config.js      dados do negócio exibido na página
  lib/links.js            montagem e validação dos links
  components/
    BusinessPage.jsx      página aberta pela plaquinha
    Hero.jsx              apresentação do kit
    HowItWorks.jsx        passo a passo de uso
examples/                 configurações fictícias por segmento
docs/guia-gravar-nfc.md   guia de gravação da tag NFC
tests/                    testes automatizados
```

## Roadmap

- [ ] Permitir usar uma imagem de logo própria pela configuração
- [ ] Adicionar exemplos de página para clínica, academia e pet shop
- [ ] Criar uma arte simples e imprimível para acompanhar a plaquinha
- [ ] Documentar a publicação passo a passo no Netlify e no GitHub Pages
- [ ] Adicionar opção de link personalizado, como cardápio ou catálogo

Sugestões são bem-vindas nas issues. Se você usa o kit em um negócio real, conte como foi. Esse retorno ajuda a decidir o que construir depois.

## Contribuindo

Leia o [`CONTRIBUTING.md`](CONTRIBUTING.md). Correções de texto, novos exemplos de segmento e melhorias de acessibilidade são ótimos primeiros passos.

Por favor, não envie dados reais de clientes, números pessoais ou links de negócios sem autorização do dono.

## Licença e marcas

O código deste projeto está sob a licença [MIT](LICENSE).

Arquivos antigos de marca e fotografia que ainda existam no histórico ou em pastas de imagens não fazem parte do kit e não estão cobertos pela licença MIT. Veja o [`NOTICE.md`](NOTICE.md).

Google, WhatsApp e Instagram são marcas de seus respectivos donos. Este projeto não é afiliado a essas empresas. Peça avaliações com honestidade, sem comprar, trocar ou pressionar o cliente.
