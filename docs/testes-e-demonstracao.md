# Testes e demonstração

## Executar verificações

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run test:browser
```

O roteiro de navegador usa Chrome instalado. Para apontar a outro executável Chromium, defina `CHROME_PATH`. O [workflow](../.github/workflows/ci.yml) executa as verificações no GitHub Actions.

## Cobertura

| Área | Casos exercitados |
|---|---|
| Reserva | Data e horário, limite de capacidade, disputa pela última vaga e cancelamento |
| Operação | Permissões, acomodação sem duplicar comanda, rodadas, entrega e liberação de mesa |
| Fechamento | Crédito aplicado uma vez, itens pendentes, recusa, disputa entre canais e rollback |
| Produção | Inicialização de contas e persistência quando o arquivo SQLite é preservado |
| Navegador | Jornada da reserva à liberação da mesa, acesso por código e layouts em 390, 1024 e 1440 px |

As [capturas no README](../README.md#demonstração-em-dois-computadores) foram geradas em uma execução local com dados fictícios. Os testes técnicos foram executados com assistência de IA. Para confirmar o ambiente da apresentação, faça o ensaio no link público com os dois computadores.

## Ensaio em dois PCs

Siga o [roteiro do README](../README.md#demonstração-em-dois-computadores). Acesse os três perfis da equipe antes de começar. Registre o ambiente, o cenário, o que era esperado, o que apareceu em cada tela e a evidência. Se uma etapa falhar, reproduza com os mesmos dados antes de testar a correção.

Para uma rodada extra, teste uma recusa de pagamento, duas rodadas na mesma comanda e uma tentativa de pagar com item pendente. O teste de falhas HTTP deve rodar localmente com uma resposta simulada.
