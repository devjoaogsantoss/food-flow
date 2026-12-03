# Food Flow

Reservas, recepção, pedidos e cozinha integrados por API Express e SQLite compartilhado. Veja [como executar o servidor, criar senhas e conectar dispositivos](docs/servidor-e-banco.md). Veja [contrato, valores aprovados e pendências](docs/contrato-reserva.md).

[Resumo da entrega e créditos de Manasses, Matheus, Henrique, Vinicius, Israel e Dudu](docs/resumo-integracao-reservas.md).

Food Flow é o projeto acadêmico da AV2 de Coding para simular o atendimento do restaurante fictício Santo Garfo. O cliente reserva e pede pelo site. A equipe acompanha chegada, preparo, entrega, fechamento e liberação da mesa. Os pagamentos são simulados.

O repositório contém aplicação React/Vite, API Express autenticada, banco SQLite e testes automatizados. A redução de carga e tempo ainda são hipóteses a validar. Consulte a [lista única de pendências atuais](docs/pendencias-atuais.md).

Produção: configuração Docker/Compose, HTTPS, volume SQLite, contas iniciais e variáveis em [preparação de deploy](docs/deploy.md). A configuração está preparada; publicação e certificado público ainda dependem do servidor de destino.

## Documentação

- [Visão geral](docs/visao-geral.md)
- [Regras de negócio](docs/regras-de-negocio.md)
- [Jornada do cliente — da reserva ao pagamento](docs/jornada-do-cliente.md)
- [Arquitetura](docs/arquitetura.md)
- [Banco de dados](docs/banco-de-dados.md)
- [API](docs/api.md)
- [Planejamento](docs/planejamento.md)
- [Planejamento e divisão de tarefas](docs/planejamento-e-divisao-de-tarefas.md)
- [Contribuição](docs/contribuicao.md)
- [Testes e demonstração](docs/testes-e-demonstracao.md)
- [Registro de prompts](docs/prompts/README.md)

## Execução e integração local

Use Node 22.19+ e execute no PowerShell do computador que vai hospedar a demonstração:

```powershell
npm.cmd ci
npm.cmd run db:setup
npm.cmd run dev
```

Abra o endereço de rede exibido pelo Vite nos dois PCs. No PC do cliente, use `/cliente/reservar` e acompanhe em `/cliente/visita` com o código recebido. No PC da equipe, prepare três abas: `/admin/recepcao`, `/admin/salao` e `/admin/cozinha`. As matrículas e senhas iniciais da equipe ficam em `data/initial-access.txt`.

### Roteiro da apresentação

1. Crie uma reserva fictícia para duas pessoas e simule a aprovação do crédito de R$ 50. Use a mesma data na recepção.
2. Registre a chegada na recepção, defina a mesa e confirme a acomodação no salão.
3. No cliente, peça um Frango Piccata de R$ 89,90. Na cozinha, inicie o preparo e marque o pedido como pronto. No salão, confirme a entrega.
4. No cliente, abra a conta, confira o crédito e simule o Pix. Registre a saída na recepção e confirme a limpeza no salão. A mesa deve aparecer como **Pronta** na recepção.

Validação local: `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build` e `npm.cmd run test:browser`. O modo `dev:local` mantém os dados no navegador e deve ser usado somente para demonstrações isoladas.

### Capturas da demonstração

**Cliente** · acompanhamento da visita

![Tela do cliente acompanhando a visita](docs/capturas/cliente.png)

**Equipe** · mapa de mesas na recepção

![Tela administrativa com o mapa de mesas](docs/capturas/recepcao.png)

O [cardápio e roteiro dos dois caminhos](docs/cardapio-e-pedidos.md) descreve a planilha integrada, preços, estacionamento e matrículas de teste. Para atualizar o catálogo a partir de `src/data/cardapio.csv`, execute `node scripts/import-menu.mjs`.

## Equipe

João, Manasses, Vinicius, Matheus, Dudu, Israel e Henrique.
