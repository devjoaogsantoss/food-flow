# Food Flow

O Food Flow é um projeto acadêmico de Análise e Desenvolvimento de Sistemas que simula uma noite de atendimento no restaurante fictício **Santo Garfo**. O cliente reserva uma mesa, faz pedidos e acompanha a visita. Recepção, salão e cozinha usam o mesmo sistema para coordenar a chegada, o preparo, a entrega e a liberação da mesa. Os pagamentos são simulados.

**[Abrir a demonstração pública](https://food-flow-demo.onrender.com/)** · [Verificar a API](https://food-flow-demo.onrender.com/api/health) · [Testes no GitHub Actions](https://github.com/devjoaogsantoss/food-flow/actions)

## Demonstração em dois computadores

| Computador | Telas |
|---|---|
| Cliente | [Reservar mesa](https://food-flow-demo.onrender.com/cliente/reservar) e [Minha visita](https://food-flow-demo.onrender.com/cliente/visita) |
| Equipe | [Recepção](https://food-flow-demo.onrender.com/admin/recepcao), [Salão](https://food-flow-demo.onrender.com/admin/salao) e [Cozinha](https://food-flow-demo.onrender.com/admin/cozinha) |

1. **Cliente:** crie uma reserva fictícia de duas pessoas para um serviço futuro, simule a aprovação do crédito de R$ 50 e abra a visita pelo código.
2. **Recepção e salão:** selecione a data da reserva na recepção, registre a chegada e defina a mesa. No salão, confirme a acomodação para abrir a comanda.
3. **Cliente, cozinha e salão:** peça um Frango Piccata de R$ 89,90. Na cozinha, inicie o preparo e marque o pedido como pronto. No salão, confirme a entrega.
4. **Cliente e equipe:** abra a conta, confira o crédito e simule o pagamento via Pix. Na recepção, registre a saída. No salão, confirme a limpeza e confira se a mesa voltou a **Pronta** no mapa da recepção.

O acesso da equipe usa matrícula e senha. As senhas da demonstração ficam no painel do Render. Abra o link antes do ensaio para aguardar a inicialização do serviço. [Guia de publicação e acesso](docs/deploy.md)

| Cliente · acompanhamento da visita | Equipe · mapa de mesas |
|---|---|
| ![Acompanhamento da visita pelo cliente](docs/capturas/cliente.png) | ![Mapa de mesas na recepção](docs/capturas/recepcao.png) |

## Arquitetura e responsabilidades

```mermaid
flowchart LR
    UI["React<br/>Exibe estados e recebe ações"]
    HTTP["Cliente HTTP<br/>Envia requisições e trata falhas"]
    API["Express<br/>Valida entrada, sessão e acesso"]
    RULES["Regras de negócio<br/>Calculam e validam operações"]
    DATA[("SQLite<br/>Persiste dados com transações e restrições")]
    UI --> HTTP --> API --> RULES --> DATA
```

| Camada | Stack e responsabilidade |
|---|---|
| Interface | React, JavaScript e CSS. Vite serve a interface no desenvolvimento e gera o build. |
| Comunicação | `createHttpClient` centraliza requisições, timeout e erros HTTP. |
| Regras | `calculateBill` calcula consumo e adicionais em centavos. `checkoutSummary` usa esse resultado para calcular crédito e saldo e identificar bloqueios. |
| Servidor e dados | Node.js e Express entregam o frontend e a API na mesma origem. SQLite guarda reservas, mesas, comandas e liquidações. |
| Entrega | Git e GitHub registram versões e revisões. GitHub Actions verifica mudanças. O Render publica a branch da apresentação. |

O cálculo da conta pode mudar e ser testado independentemente da tela e da gravação no banco. Esse é um exemplo do **Princípio da Responsabilidade Única (SRP)**. O servidor aplica o fechamento em transação e as telas consultam a mesma API para acompanhar as mudanças entre os computadores. [Arquitetura](docs/arquitetura.md) · [API](docs/api.md) · [Cálculo da conta](src/lib/billing.js)

## Executar localmente

**Requisitos:** Git e Node.js 22.19 ou superior. Os comandos abaixo usam PowerShell. Em Linux e macOS, substitua `npm.cmd` por `npm`.

```powershell
git clone --branch feat/revisao-apresentacao https://github.com/devjoaogsantoss/food-flow.git
cd food-flow
npm.cmd ci
npm.cmd run db:setup
npm.cmd run dev
```

Abra `http://localhost:5173` no computador servidor. Para usar dois PCs, abra em ambos o endereço de rede exibido pelo Vite e mantenha os computadores na mesma rede. O comando de setup cria o banco local e registra o acesso inicial da equipe em `data/initial-access.txt`. [Execu??o e deploy](docs/deploy.md)

## Qualidade, versionamento e publicação

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run test:browser
```

O roteiro de navegador usa o Chrome instalado. Defina `CHROME_PATH` caso o executável esteja em outro caminho. O GitHub Actions executa lint, testes, build e roteiro de navegador. O planejamento usa branches por tarefa, commits semânticos e PRs com contexto e evidências de validação. [Workflow](.github/workflows/ci.yml) · [Testes e evidências](docs/testes-e-demonstracao.md) · [Fluxo de contribuição](docs/equipe.md)

A versão pública usa um Web Service gratuito com HTTPS e SQLite temporário. O serviço entra em suspensão após 15 minutos sem tráfego, e reservas e sessões são perdidas quando ele suspende, reinicia ou recebe um novo deploy. Use dados fictícios e crie a reserva da apresentação já com o serviço ativo. [Configuração do Render](render.yaml) · [Guia de deploy](docs/deploy.md) · [Limites do plano gratuito](https://render.com/docs/free)

## Planejamento e uso de IA

O trabalho é dividido por módulo e revisado por PR. Os registros de IA guardam o objetivo, o contexto do pedido, as decisões da equipe e as verificações realizadas. No exemplo do cardápio, a IA auxiliou a prototipação dos caminhos à la carte e degustação. A equipe definiu as regras de cálculo e solicitou ajustes nos filtros, com verificações documentadas no próprio registro. [Equipe e fluxo de trabalho](docs/equipe.md) · [Registro de prompts](docs/prompts/README.md)

## Equipe

| Integrante | Frente na divisão de tarefas |
|---|---|
| [João Guilherme Santos](https://github.com/devjoaogsantoss) | Coordenação, cardápio, integração, CI e publicação |
| [Manasses Emanuel](https://github.com/ManassesEmanuel) | Reservas, disponibilidade e cancelamento |
| [Matheus Joaquim](https://github.com/matheusjoaquim730-alt) | Recepção, chegada e atribuição de mesas |
| [Luiz Henrique](https://github.com/Luizhstech) | Pedidos, comandas, rodadas e atendimento no salão |
| [Israel Thiago](https://github.com/IsraelThiagoOficial) | Cozinha, conta e fechamento simulado |
| [Vinicius Guedes Fagundes](https://github.com/Vinicius-Guedes-Fagundes) | API, autenticação, SQLite e persistência |
| [Eduardo José Vera Cruz de Souza (Dudu)](https://github.com/ejose28dudu-boop) | Qualidade, roteiros de teste, evidências e ensaio |

## Referências de produto

- [Regras de negócio](docs/regras-de-negocio.md)
- [Identidade visual](docs/identidade-visual.md)
- [Pendências](docs/equipe.md#pontos-em-aberto)
