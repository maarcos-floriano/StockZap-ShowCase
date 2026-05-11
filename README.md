# StockZap AI

![StockZap AI dashboard preview](docs/screenshots/dashboard-preview.svg)

StockZap AI é uma plataforma SaaS de automação operacional integrada ao WhatsApp, criada para ajudar empresas a controlar estoque, registrar movimentações e automatizar processos usando linguagem natural e workflows inteligentes.

A plataforma combina dashboard web, automações, integração WhatsApp, IA aplicada, workflows operacionais, APIs e gestão operacional em tempo real.

Este repositório é um showcase público do produto. Ele apresenta a experiência de uso, a landing page, o dashboard, a estrutura SaaS e APIs mockadas sem expor backend real, dados de clientes, credenciais, webhooks privados ou a implementação completa da IA.

## Problema

Empresas pequenas e médias operam no WhatsApp, mas tentam controlar estoque em planilhas, anotações ou sistemas que a equipe não atualiza.

Isso cria um ciclo caro:

- estoque fica desatualizado;
- vendas acontecem sem baixa correta;
- compras e reposições dependem da memória;
- alertas chegam tarde;
- o dono perde visibilidade da operação;
- suporte vira rotina em vez de exceção.

## Solução

O StockZap AI transforma mensagens e rotinas operacionais em ações rastreáveis dentro de um sistema SaaS.

O cliente pode usar o painel para administrar produtos, usuários, alertas, pedidos e recorrências, enquanto o WhatsApp funciona como interface rápida para consultar estoque e registrar movimentações com IA.

## Funcionalidades

- Dashboard operacional em tempo real.
- Catálogo de produtos.
- Entrada, saída e ajuste de estoque.
- Bloqueio de estoque negativo.
- Histórico persistente de movimentações.
- Alertas automáticos de estoque baixo e zerado.
- Exportação de catálogo comercial.
- Pedidos para fornecedores ou clientes.
- Recorrências de reposição.
- Usuários por empresa.
- Planos, assinatura e limite de mensagens IA.
- Área administrativa SaaS.
- Chamados de suporte.
- Conversas e contexto operacional via WhatsApp.

## Automações

O produto foi desenhado para reduzir trabalho manual e suporte recorrente.

Fluxos previstos:

- captura de leads por landing page;
- envio automático para WhatsApp;
- qualificação inicial;
- prévia/demonstração do produto;
- agendamento de reunião;
- registro de objeções e contexto;
- criação de cliente após venda;
- envio de acesso;
- alertas e rotinas operacionais via n8n.

## IA Aplicada

A IA no StockZap não é apenas chat.

Ela atua como camada operacional capaz de:

- entender mensagens em linguagem natural;
- identificar empresa pelo telefone;
- consultar contexto curto da conversa;
- localizar produtos;
- consultar estoque;
- registrar entradas e saídas;
- respeitar regras de negócio;
- responder de forma objetiva no WhatsApp.

No produto real, o agente usa tools seguras da API. Neste showcase, tudo é mockado no navegador.

## Stack

Stack de produto:

- React
- Node.js
- PostgreSQL
- Supabase
- OpenAI API
- n8n
- WhatsApp API

Stack deste showcase:

- React
- Vite
- TypeScript
- APIs mockadas em memória
- CSS customizado

## Arquitetura

Fluxo de produção previsto:

```mermaid
flowchart LR
  A["Lead / Cliente"] --> B["WhatsApp"]
  B --> C["n8n"]
  C --> D["Agente de IA"]
  D --> E["StockZap API"]
  E --> F["PostgreSQL / Supabase"]
  F --> E
  E --> C
  C --> B
```

Fluxo comercial:

```mermaid
flowchart LR
  A["Tráfego"] --> B["Landing page"]
  B --> C["Captação: nome, telefone, e-mail"]
  C --> D["Abordagem WhatsApp"]
  D --> E["Qualificação"]
  E --> F["Reunião"]
  F --> G["Contrato de prestação de serviço"]
```

Mais detalhes em [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Screenshots

Preview visual:

![StockZap AI dashboard preview](docs/screenshots/dashboard-preview.svg)

Landing page usa um asset em `public/stockzap-hero.png` para posicionar o produto como oferta comercial, não apenas como projeto técnico.

## Demo

Rodando localmente, a primeira tela é a landing page de venda.

Rotas principais:

- `/` landing page comercial;
- `/dashboard` demo navegável do painel;
- `/products` catálogo;
- `/movements` movimentações;
- `/admin` visão administrativa mockada.

Logins mockados:

- Cliente: `demo@stockzap.ai`
- Admin: `admin@stockzap.ai`

Qualquer senha funciona no showcase.

## Como Rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
```

Auditoria:

```bash
npm audit
```

## Variáveis de Ambiente

Este repositório não precisa de credenciais reais.

```bash
cp .env.example .env
```

Não coloque chaves de API, banco, WhatsApp, OpenAI, n8n ou provedores de pagamento neste repositório público.

## O Que Fica Público

- Landing page.
- Frontend.
- Dashboard.
- Componentes.
- Estrutura SaaS.
- APIs mockadas.
- Screenshots.
- README.
- Documentação.
- Demonstração navegável.

## O Que Fica Privado

- Backend completo.
- Banco real.
- Migrations reais.
- IA completa.
- Prompts privados.
- Webhooks de pagamento.
- Workflows com credenciais.
- Tokens.
- Dados de clientes.
- Estratégia interna de operação.

## Posicionamento Comercial

O StockZap AI deve ser vendido como melhoria operacional com implantação consultiva.

Modelo recomendado:

1. Captar via tráfego, outbound ou conteúdo.
2. Coletar nome, WhatsApp e e-mail.
3. Fazer abordagem automática pelo WhatsApp.
4. Qualificar a operação e mapear dor real.
5. Mostrar prévia do produto.
6. Agendar reunião.
7. Validar objeções.
8. Fechar contrato com setup, recorrência e acompanhamento.

O objetivo não é vender apenas "controle de estoque". O objetivo é vender automação operacional para empresas que já trabalham pelo WhatsApp.

Plano comercial detalhado em [`docs/GO-TO-MARKET.md`](docs/GO-TO-MARKET.md).

## Segurança

Veja [`docs/SECURITY.md`](docs/SECURITY.md).

## Licença

Este repositório público existe para demonstração, validação comercial e portfólio. A implementação de produção permanece privada.
