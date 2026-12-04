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

## Guia para localizar um trecho na apresentação

| Se o trecho estiver em… | O que ele faz no projeto |
|---|---|
| `src/pages/` | Reúne a interface e as ações de uma tela inteira, como recepção ou cozinha. |
| `src/components/` | Renderiza partes de uma tela, como formulário de login, itens do pedido e resumo da conta. |
| `src/lib/` | Guarda cálculos, validações e constantes que podem ser usados sem renderizar uma tela. |
| `src/services/` | Implementa operações de reserva, recepção, pedidos e pagamento. Também contém os adaptadores que conectam a interface à API. |
| `src/styles/` ou `public/` | Define a aparência ou fornece arquivos estáticos, como as fotos do cardápio. |
| `server/` | Inicia o Express, registra as rotas, valida sessões e grava no SQLite. `presentation-seed.js` prepara as duas mesas de ensaio. |
| `scripts/` ou `tests/` | Executa verificações e cenários auxiliares. Os comandos de entrada estão em `package.json`. |
| `.github/workflows/` ou `render.yaml` | Configura as verificações do GitHub e o serviço de demonstração no Render. |

Para explicar uma linha sorteada, localize primeiro a função ou componente que a contém. Em seguida, diga de onde vem o dado, o que acontece naquela linha e qual parte do sistema recebe o resultado. Por exemplo, `checkoutSummary` em `src/lib/billing.js` recebe uma comanda, calcula o saldo após o crédito da reserva e indica se o pagamento pode ser liberado. A gravação do pagamento acontece no serviço de checkout.

## Persistência e sincronização

O SQLite mantém um snapshot JSON versionado e projeções relacionais de reservas, mesas, comandas, rodadas, itens e liquidações. As gravações coordenam snapshot e projeções na mesma transação. A aplicação usa WAL, chaves estrangeiras e `BEGIN IMMEDIATE`. Restrições no banco protegem capacidade, comanda única, aplicação do crédito e liquidação. A estratégia atende uma instância com disco local. Uma implantação com múltiplos servidores exigiria rever o armazenamento.

As telas consultam atualizações aproximadamente a cada dois segundos e ao retomar o foco. O modo `dev:local` usa armazenamento no navegador para demonstrações isoladas. O modo padrão continua dependendo da API quando há erro de conexão.

## Acesso

A equipe usa matrícula e senha, com escopo por função. O código da reserva gera uma sessão restrita àquela visita. O cliente também pode criar conta e vincular reservas ao histórico. Senhas usam scrypt com salt. O servidor armazena hashes de tokens e verifica sessão e permissão nas rotas. A sessão expira em 12 horas. Tokens da equipe ficam em `sessionStorage`, e tokens do cliente ficam em `localStorage`.

[Regras de negócio](regras-de-negocio.md) · [Contratos HTTP](api.md) · [Execução e deploy](deploy.md)
