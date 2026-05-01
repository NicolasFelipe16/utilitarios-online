# Utilitarios Online

Hub de ferramentas online criado com `Next.js`, `Tailwind CSS` e foco em:

- SEO organico
- monetizacao com Google AdSense
- ferramentas simples e rapidas
- zero login
- zero backend complexo no MVP

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4

## Como rodar

```bash
npm install
npm run dev
```

Aplicacao local:

- `http://localhost:3000`

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Estrutura principal

```text
app/
components/
lib/
```

- `app/`: rotas, metadados, sitemap e robots
- `components/calculators/`: ferramentas e calculadoras
- `components/site/`: casca de navegacao e layout
- `components/ui/`: componentes reutilizaveis como anuncios, resultados e linkagem interna
- `lib/`: configuracoes e funcoes auxiliares

## Ferramentas atuais

### Calculadoras

- Financiamento de veiculo
- Juros compostos
- Simulador de investimento
- Margem de lucro

### Precificacao

- Preco para freelancer
- Preco de produto
- Preco de servico

### Dev tools

- JSON Formatter
- SQL Formatter
- Base64 Encoder and Decoder
- Unix Timestamp Converter

### Conversores

- Conversor de unidades CSS
- Conversor de bases numericas
- Conversor de unidades fisicas

### Tools

- Contador de palavras
- Sorteador de numeros e nomes
- Gerador de CPF e CNPJ

## SEO tecnico

O projeto ja inclui:

- `metadata` por pagina
- `canonical`
- `sitemap.xml`
- `robots.txt`
- linkagem interna contextual

## Monetizacao

Os espacos de anuncio estao preparados para integracao futura com AdSense e hoje seguem uma distribuicao adaptada por tipo de pagina para reduzir poluicao visual.

## Objetivo do projeto

Construir um site escalavel de utilitarios online com foco em paginas de alta intencao, crescimento por volume e manutencao simples.
