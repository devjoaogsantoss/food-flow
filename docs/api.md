# API

A base é `/api`. As rotas abaixo cobrem a jornada principal. A implementação em [server/app.js](../server/app.js) inclui rotas auxiliares e de compatibilidade. Envie JSON nas mutações e `Authorization: Bearer <token>` para as operações autenticadas.

| Operação | Rota | Acesso |
|---|---|---|
| Saúde e cardápio | GET `/health`, `/menu` | Público |
| Disponibilidade | GET `/services/availability` | Público |
| Confirmar reserva | POST `/reservations` | Público ou conta de cliente |
| Consultar reserva e visita | GET `/reservations/:id`, `/reservations/:id/status` | Dono ou recepção |
| Cancelar reserva | POST `/reservations/:id/cancel` | Dono |
| Consultar agenda | GET `/reservations` | Recepção |
| Registrar chegada, definir mesa ou registrar saída | POST `/reservations/:id/check-in`, `/reservations/:id/table`, `/reservations/:id/departure` | Recepção |
| Listar ações do salão | GET `/floor` | Salão |
| Confirmar acomodação | POST `/floor/accommodations/:id` | Salão |
| Enviar pedido | POST `/orders` | Cliente vinculado ou salão |
| Atualizar rodada | PATCH `/rounds/:id` | Cozinha ou salão, conforme a transição |
| Consultar comanda | GET `/checks/:id` | Dono, salão ou cozinha |
| Liquidar conta | POST `/checks/:id/payments` | Dono ou salão, conforme o canal |
| Liberar após limpeza | POST `/floor/tables/:id/ready` | Salão |

## Contratos usados na integração

- **Sessão:** POST `/auth/staff` usa matrícula e senha. POST `/auth/guest` usa o código completo da reserva. GET `/auth/session` consulta a sessão e POST `/auth/logout` a revoga.
- **Disponibilidade:** `date` em AAAA-MM-DD, `service` em HH:mm e `tableCategory` igual a 2, 4 ou 8. A resposta inclui taxa em centavos e disponibilidade.
- **Reserva:** além da escolha de data e serviço, envia `partySize`, `guestName`, `whatsapp`, `email` e `paymentStatus`. A confirmação devolve o código e a sessão da visita. Os estados principais são `reservada → chegou → mesa_definida → acomodada → encerrada`. A reserva pode ir de `reservada` para `cancelada`.
- **Repetição de requisição:** reserva, pedido e fechamento aceitam `Idempotency-Key`. O cliente guarda a chave para uma repetição da mesma operação após falha. O servidor verifica se a chave corresponde ao conteúdo original.
- **Erros:** a API devolve `code` e `message`. Exemplos: 400 para dados inválidos, 401/403 para acesso, 409 para conflito e 422 para transição inválida ou pagamento recusado. Quando a API responde com 500, a mensagem é genérica. O cliente controla timeout e exibe a falha sem repetir mutações automaticamente.

A lista de espera está desativada. A rota `/testing/reservations` retorna 404 em produção.

[Regras de negócio](regras-de-negocio.md) · [Testes HTTP](../tests/team-delivery.test.js)
