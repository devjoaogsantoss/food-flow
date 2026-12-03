# Registro de uso de IA

O registro identifica o pedido, as decisões da equipe e o que foi verificado. Os exemplos abaixo resumem as interações documentadas no histórico.

| Trabalho | Pedido e contexto | Decisão da equipe | Verificação |
|---|---|---|---|
| Interface inicial | Montar o site do Santo Garfo com a identidade fornecida, cardápio e reserva | Manter as marcas do restaurante e do produto, com navegações separadas | Conferência da estrutura inicial e integração no [PR #1](https://github.com/devjoaogsantoss/food-flow/pull/1) |
| Recepção, B07 e B08 | Criar busca, chegada, passagem para o salão e uma comanda por acomodação. O protótipo usava dados locais | Separar chegada, atribuição e acomodação e preservar o vínculo com a reserva. A integração passou a usar a API e o banco compartilhado | Testes de chegada, mesa, acomodação e duplicidade. Consulte [reception.test.js](../../tests/reception.test.js) e o [PR de integração](https://github.com/devjoaogsantoss/food-flow/pull/4) |
| Cardápio | Usar a planilha para apresentar à la carte e três menus degustação, com filtros e imagens | Calcular serviço e couvert sobre o subtotal à la carte e cobrar estacionamento uma vez por mesa. Preservar os dados da planilha ao ajustar os filtros | [Testes de cardápio e taxas](../../tests/menu.test.js), build e revisão das telas |
| Fechamento | Usar assistência de IA para integrar conta, pagamento simulado, saída e limpeza | Aplicar o crédito uma vez e bloquear a liquidação quando houver itens pendentes ou diferença de crédito sem regra definida | [Testes de fechamento](../../tests/checkout.test.js) e [PR #8](https://github.com/devjoaogsantoss/food-flow/pull/8) |
| Revisão para apresentação | Simplificar a navegação e preparar a publicação sem reduzir a jornada | Priorizar o acesso por código, manter o histórico opcional e validar a aplicação em dois papéis | Lint, build e [roteiro de navegador](../../scripts/browser-product-flow.mjs) no [commit da apresentação](https://github.com/devjoaogsantoss/food-flow/commit/6637f70) |

Na revisão de conteúdo, a equipe forneceu as descrições de pratos e manteve os textos existentes das bebidas. Os textos ficam em [product-descriptions.json](../../src/data/product-descriptions.json). O [registro de imagens](../../public/images/menu/README.md) guarda os prompts usados nas ilustrações. Ao adicionar um registro, inclua a tarefa, o prompt relevante, o ajuste ou decisão tomada e o teste ou revisão que sustenta o resultado.
