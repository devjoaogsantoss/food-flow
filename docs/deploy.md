# Execução e deploy

## Desenvolvimento e ensaio local

Instale Node.js 22.19+ e siga a [instalação no README](../README.md#executar-localmente). O comando `npm run dev` inicia Vite na porta 5173 e Express em `127.0.0.1:3001`. O Vite encaminha `/api` ao Express. Para dois dispositivos, use o mesmo endereço de rede do Vite e permita o acesso à porta 5173 no firewall do computador servidor.

O setup local cria as contas e salva as senhas iniciais em `data/initial-access.txt`. O banco padrão é `data/food-flow.sqlite`.

## Demonstração no Render

A [demonstração pública](https://food-flow-demo.onrender.com/) usa o [Blueprint](../render.yaml) da `main`. O Web Service Free serve o build e a API por HTTPS e usa um SQLite exclusivo da apresentação em `/tmp/food-flow`.

No painel, sincronize o Blueprint com a `main` e valide `/api/health` no endereço gerado. `FOOD_FLOW_PUBLIC_DEMO=1` habilita as credenciais fictícias nas telas de login. `FOOD_FLOW_PRESENTATION_SEED=1` carrega as reservas e os pedidos da apresentação na inicialização. Use esse ambiente apenas com dados fictícios.

| Área | Matrícula | Tela de login |
|---|---|---|
| Recepção | `15152018` | `/admin/recepcao` |
| Salão | `01510041` | `/admin/salao` |
| Cozinha | `00589510` | `/admin/cozinha` |

O plano gratuito suspende o serviço após 15 minutos sem tráfego. O disco temporário perde reservas e sessões após suspensão, reinício ou novo deploy. O bootstrap recupera as contas da equipe usando as mesmas variáveis. Abra o link antes da apresentação e crie a reserva no ensaio. [Limites do Render Free](https://render.com/docs/free)

## Alternativa com persistência

A configuração em [compose.yaml](../compose.yaml) usa Node, SQLite em volume e Caddy como proxy HTTPS. Ela foi preparada para uma VM com Docker e Compose, hostname público e portas 80/443 abertas. A porta 3001 fica na rede interna do Compose.

1. Copie `.env.example` para `.env`. Defina `FOOD_FLOW_DOMAIN` com o hostname e `ACME_EMAIL` com o contato do certificado.
2. Rode `docker compose config --quiet` e `docker compose up -d --build`.
3. Confira `docker compose ps` e `https://SEU_HOST/api/health`. Valide o redirecionamento HTTP para HTTPS.
4. Acesse as senhas iniciais no arquivo `/var/lib/food-flow/initial-access.txt` dentro do volume. Distribua só a senha do perfil correspondente.
5. Execute a jornada com dados fictícios. Reinicie os serviços e confirme que a reserva permanece acessível.

O Compose define o caminho absoluto do banco e configura `FOOD_FLOW_TRUST_PROXY=1` para o proxy Caddy. Para acesso direto sem proxy confiável, use `0`. Preserve os volumes durante atualizações. `docker compose down -v` remove banco e certificados.

## Backup e restauração

`npm run db:backup` gera uma cópia consistente do SQLite em `backups`, ao lado do banco configurado. Para testar restauração, pare a instância, aponte `FOOD_FLOW_DB` para uma cópia em caminho separado e valide o acesso às reservas. Mantenha uma cópia fora do servidor para recuperar perda do disco. Guarde banco, senhas e arquivos `.env` fora do Git.
