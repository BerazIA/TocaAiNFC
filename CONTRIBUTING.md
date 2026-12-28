# Contribuindo com o TocaAi NFC Kit

Obrigado por querer ajudar. Este projeto é mantido por uma pessoa só, então contribuições pequenas e bem explicadas ajudam muito.

## Antes de começar

- Procure nas issues se alguém já relatou o mesmo problema ou ideia.
- Para mudança grande, abra uma issue antes e explique o problema que ela resolve.
- Não envie dados reais de clientes, números pessoais, endereços particulares ou links de um negócio sem autorização do dono. Use exemplos fictícios.

## Rodando o projeto

Pré-requisitos: Node.js 20 ou mais novo.

```bash
git clone https://github.com/BerazIA/TocaAiNFC.git
cd TocaAiNFC
npm install
npm run dev
```

Antes de abrir um pull request, rode:

```bash
npm test
npm run check
npm run build
```

## O que é bem-vindo

- Correção de texto em português claro e simples.
- Novo exemplo de segmento na pasta `examples`, sempre com dados fictícios.
- Melhoria de acessibilidade, leitura no celular ou desempenho.
- Documentação de publicação e de gravação de tag NFC.
- Correção de erro com passo a passo para reproduzir.

## Como escrever

O público do projeto inclui donos de pequenos negócios que não programam. Prefira frases curtas, palavras do dia a dia e exemplos concretos. Evite promessas de resultado, como garantir avaliações, clientes ou posição no Google.

## Pull requests

Explique em poucas linhas:

1. qual problema a mudança resolve;
2. o que foi alterado;
3. como você testou.

Se a mudança alterar a página do negócio, inclua uma captura de tela no celular, sem dados reais.
