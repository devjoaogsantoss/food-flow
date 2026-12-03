# Arquitetura

React e Vite atendem as telas públicas e as áreas de recepção, salão e cozinha. Express entrega a API e, em produção, serve o build na mesma origem. Os dois PCs consultam a mesma instância e o mesmo SQLite.

```mermaid
flowchart LR
  UI["React<br/>Telas e ações"] --> HTTP["Cliente HTTP<br/>Requisições, sessão e erros"]
  HTTP --> API["Express<br/>Rotas, entrada e permissões"]
  API --> Regras["Serviços<br/>Regras e operações"]
  Regras --> Dados[("SQLite<br/>Transações e restrições")]
```

## Onde fazer cada alteração

| Mudança | Referência |
|---|---|
| Tela, navegação ou feedback | [Páginas](../src/pages) e [componentes](../src/components) |
| Prazo, preço ou cálculo | [Regras de reserva](../src/lib/reservations.js) e [cálculo da conta](../src/lib/billing.js) |
| Transporte, timeout e credenciais | [Cliente HTTP](../src/services/httpClient.js) e [integração da API](../src/services/remoteApi.js) |
| Permissões e contratos públicos | [Rotas Express](../server/app.js) |
| Transação, migração ou restrição | [Persistência](../server/database.js) |

A interface apresenta o resumo da conta. As funções de cálculo recebem a comanda e devolvem valores, o que permite testar o resultado sem renderizar a interface. A API valida a autorização e grava a liquidação.

## Persistência e sincronização

O SQLite mantém um snapshot JSON versionado e projeções relacionais de reservas, mesas, comandas, rodadas, itens e liquidações. As gravações coordenam snapshot e projeções na mesma transação. A aplicação usa WAL, chaves estrangeiras e `BEGIN IMMEDIATE`. Restrições no banco protegem capacidade, comanda única, aplicação do crédito e liquidação. A estratégia atende uma instância com disco local. Uma implantação com múltiplos servidores exigiria rever o armazenamento.

As telas consultam atualizações aproximadamente a cada dois segundos e ao retomar o foco. O modo `dev:local` usa armazenamento no navegador para demonstrações isoladas. O modo padrão continua dependendo da API quando há erro de conexão.

## Acesso

A equipe usa matrícula e senha, com escopo por função. O código da reserva gera uma sessão restrita àquela visita. O cliente também pode criar conta e vincular reservas ao histórico. Senhas usam scrypt com salt. O servidor armazena hashes de tokens e verifica sessão e permissão nas rotas. A sessão expira em 12 horas. Tokens da equipe ficam em `sessionStorage`, e tokens do cliente ficam em `localStorage`.

[Regras de negócio](regras-de-negocio.md) · [Contratos HTTP](api.md) · [Execução e deploy](deploy.md)
