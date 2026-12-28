# Guia para gravar a plaquinha NFC

Este guia mostra como gravar na tag NFC a página criada com o TocaAi NFC Kit.

## Antes de gravar

1. Publique o site e anote a URL final.
2. Monte a URL da página do negócio, terminando em `#/negocio`.

   ```text
   https://seu-site.example/#/negocio
   ```

3. Abra essa URL no celular e teste todos os botões: Google, WhatsApp, Instagram e rota.
4. Confira se o nome, o horário e a cidade estão certos.
5. Rode `npm run check` no projeto para confirmar que nenhum dado de exemplo ficou na configuração.

Não grave a URL do seu computador, como `localhost`. O celular do cliente não consegue abrir esse endereço.

## Escolhendo a tag

Tags NTAG213 e NTAG215 são comuns em plaquinhas e adesivos NFC. A NTAG215 guarda mais dados e costuma ser mais confortável para URLs longas. Se a URL for curta, a NTAG213 geralmente basta.

Evite colar a tag direto sobre metal sem uma camada de proteção própria para isso. Metal pode atrapalhar a leitura. Se a plaquinha for de acrílico, madeira ou plástico, o uso normal no balcão costuma funcionar bem.

## Gravando com o celular

Você pode usar um aplicativo de gravação NFC, como o NFC Tools, disponível para Android e iPhone.

1. Abra o aplicativo e escolha a opção de gravar ou escrever na tag.
2. Adicione um registro do tipo URL ou link.
3. Cole a URL pública terminando em `#/negocio`.
4. Aproxime a plaquinha da parte de trás do celular e mantenha encostada até o aplicativo confirmar a gravação.
5. Feche o aplicativo, encoste o celular na plaquinha como um cliente faria e confirme que a página abre.

Se a gravação falhar, tire a capinha do celular, mude a posição da plaquinha e tente de novo. A área de leitura NFC muda de lugar conforme o aparelho.

## Testando como cliente

Antes de entregar ou instalar a plaquinha, teste:

- em um Android e em um iPhone, se possível;
- com a tela desbloqueada;
- clicando em cada botão da página;
- conferindo se o WhatsApp abre no número certo;
- conferindo se a avaliação abre no negócio certo, e não em um concorrente com nome parecido.

## Travar ou não travar a tag

Muitos aplicativos oferecem a opção de travar a tag para ninguém regravar. Isso pode ser útil em local público, mas costuma ser **irreversível**: depois de travada, nem você consegue trocar a URL.

Minha recomendação: não trave na primeira instalação. Use a plaquinha por alguns dias, confirme que a URL está certa e só trave se houver um motivo claro. Como a página é configurável, quase toda mudança futura pode ser feita no site, sem trocar a tag.

## Problemas comuns

**O celular não lê a plaquinha.** Confira se o NFC está ligado no Android. No iPhone, a leitura acontece ao encostar a parte de cima do aparelho na tag, com a tela desbloqueada. Tente outra posição e retire capinhas grossas ou com metal.

**Abre a página inicial do kit, e não a do negócio.** A URL gravada provavelmente está sem o trecho `#/negocio`. Regrave a tag com a URL completa.

**O WhatsApp abre no número errado.** Confira o campo `links.whatsapp` em `src/business.config.js`. Ele precisa ter código do país, DDD e número, só com dígitos.

**A avaliação abre em outro negócio.** Troque o campo `links.googleReview` pelo link direto de avaliação do negócio certo e publique de novo. Não precisa regravar a tag se a URL da página continuar a mesma.

## Cuidados com avaliações

Peça a avaliação com educação e deixe o cliente livre para escrever o que achou. Não compre avaliações, não ofereça desconto em troca de cinco estrelas e não pressione ninguém no balcão. Além de ser o certo, isso protege o perfil do negócio no Google.
