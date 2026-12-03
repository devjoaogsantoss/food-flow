# Regras de negócio

## Reserva e cancelamento

- O cardápio é público. O restaurante atende de terça a sábado às 17h45, 20h00 e 22h15, no horário de São Paulo.
- Há 10 mesas de 2 lugares, 6 de 4 e 2 de 8. A taxa simulada por mesa é de R$ 50, R$ 100 e R$ 200, respectivamente. O número de pessoas deve caber na categoria selecionada.
- A confirmação exige contato válido, serviço futuro, vaga disponível e aprovação do pagamento simulado. O servidor calcula a taxa. Quando não há vaga, oferece outras datas. A lista de espera está desativada.
- A disponibilidade é calculada por data, serviço e categoria. Cancelar libera a vaga do serviço. Encerrar a visita libera a mesa física depois da limpeza.
- O responsável pode cancelar antes do check-in. Quando faltam pelo menos 12 horas, incluindo o limite exato, o sistema registra reembolso integral simulado.
- Atraso é informativo. Ausência é tratada pela equipe. Esses casos não disparam cancelamento, estorno, multa ou liberação automática.

A reserva pode ser consultada com o código completo. O código funciona como credencial da visita. A conta de cliente é opcional e permite reunir reservas no histórico.

## Atendimento

| Etapa | Responsável | Resultado |
|---|---|---|
| Chegada | Recepção | Registra check-in e uso de estacionamento |
| Mesa definida | Recepção | Atribui mesa pronta da categoria reservada e encaminha ao salão |
| Acomodação | Salão | Confirma que o grupo sentou, abre uma única comanda e libera pedidos |
| Pedido | Cliente responsável ou salão | Envia rodada para a mesma comanda |
| Preparo | Cozinha | Inicia preparo e informa quando a rodada está pronta |
| Entrega | Salão | Confirma entrega após o aviso da cozinha. Pode registrar que o cliente está em refeição |
| Saída | Recepção | Registra saída após quitação e encaminha a mesa para limpeza |
| Liberação | Salão | Confirma a limpeza e devolve a mesa ao estado **Pronta** |

Cada rodada mantém seu próprio andamento. Uma nova rodada remove a indicação de refeição e pode bloquear novamente a conta. O cliente pode chamar o garçom para atendimento ou ajuda com pagamento. A recepção controla os 20 lugares do bar. O aplicativo não abre comandas para o bar.

## Cardápio e conta

À la carte e degustação podem coexistir na mesma comanda. Há três menus degustação por pessoa: Mar (R$ 226,96), Terra (R$ 217,96) e Vegano (R$ 215,35). Cada um inclui entrada, principal, sobremesa e uma bebida dentre as opções do menu.

- **À la carte:** itens × quantidades, mais 10% de serviço e 10% de couvert. Cada percentual incide sobre o subtotal à la carte.
- **Degustação:** valor do menu × pessoas. Serviço e couvert incidem apenas sobre itens à la carte.
- **Estacionamento:** R$ 7,90 uma vez por mesa, quando utilizado, inclusive na degustação.

O servidor lê preços do catálogo e registra os valores em centavos no pedido. O catálogo vem de [cardapio.csv](../src/data/cardapio.csv). Para atualizar o JSON gerado, execute `node scripts/import-menu.mjs`.

## Fechamento

Rodadas ou itens pendentes e estacionamento sem definição bloqueiam o fechamento. O servidor recalcula a conta e aplica o crédito aprovado da reserva uma única vez. Se a prévia enviada estiver desatualizada, é necessário consultar o resumo novamente.

| Situação | Tratamento |
|---|---|
| Saldo positivo | Pix ou cartão simulados no cliente, ou fechamento presencial pelo salão |
| Saldo zero com consumo | Quitação pelo crédito |
| Consumo positivo abaixo do crédito | Exibe o valor excedente e permite pedir atendimento. Digital e presencial aguardam definição da regra antes de liquidar |
| Sem consumo | Encerramento presencial com retenção da taxa da reserva |
| Pagamento recusado | Mantém a comanda aberta sem aplicar o crédito |

Uma comanda fechada rejeita novos pedidos e alterações financeiras. A mesa volta a **Pronta** após saída e confirmação da limpeza.

[Cálculo e regras em código](../src/lib/billing.js) · [API](api.md) · [Testes e demonstração](testes-e-demonstracao.md)
