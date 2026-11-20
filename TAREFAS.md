# Tarefas da equipe - AV3

Cada um lê os diagramas indicados e escreve um texto autoral nas seções marcadas com `A fazer...` (objetivo, como ler, decisões etc.). Não renomeie os títulos das seções: o site depende deles. Use os nomes do [catálogo](00-catalogo/catalogo.md).

| Membro | Componente | Situação |
|---|---|---|
| Natan Leal | Diagramas e site | ✅ Concluído |
| Edson Damasio | Requisitos e casos de uso | ⬜ Pendente |
| Davi Luis | Estrutura e comportamento | ⬜ Pendente |
| Mateus Fiuza | Arquitetura, persistência e rastreabilidade | ⬜ Pendente |

## Edson Damasio - Requisitos e casos de uso

- [ ] Criar `01-requisitos/requisitos.md` (RF, RNF e RN). **Fazer primeiro**: os demais usam esses IDs.
- [ ] Textos de `01-requisitos/` e `02-casos-de-uso/diagrama-casos-de-uso.md`
- [ ] Especificações UC-01 a UC-10 em `02-casos-de-uso/especificacoes/`

**Base:** [catálogo](00-catalogo/catalogo.md), [contexto](01-requisitos/diagrama-contexto.md), [casos de uso](02-casos-de-uso/diagrama-casos-de-uso.md), [sequência UC-01](04-comportamento/sequencia-UC-01-autenticar.md), [sequência UC-04](04-comportamento/sequencia-UC-04-gerenciar-permissoes.md).

## Davi Luis - Estrutura e comportamento

- [ ] Textos dos diagramas de `03-estrutura/` e `04-comportamento/`
- [ ] Especificações UC-11 a UC-16 em `02-casos-de-uso/especificacoes/`

**Base:** [classes](03-estrutura/classes-dominio.md), [objetos](03-estrutura/diagrama-objetos.md), [estados](03-estrutura/estados-agendamento.md), [sequências](04-comportamento/sequencia-UC-11-agendar-consulta.md), [atividades](04-comportamento/atividades-agendamento.md), [comunicação](04-comportamento/comunicacao-cancelamento-lista-espera.md).

## Mateus Fiuza - Arquitetura, persistência e rastreabilidade

- [ ] Textos dos diagramas de `05-arquitetura/` e `06-persistencia/`
- [ ] Matriz de rastreabilidade (`08-rastreabilidade/`), depois dos requisitos do Edson
- [ ] `docs/ISO-15504.md` e `docs/CONTRIBUICOES.md`
- [ ] Especificações UC-17 a UC-21 em `02-casos-de-uso/especificacoes/`

**Base:** [pacotes](05-arquitetura/pacotes.md), [componentes](05-arquitetura/componentes.md), [implantação](05-arquitetura/implantacao.md), [DER](06-persistencia/der-logico.md), [modelo relacional](06-persistencia/modelo-relacional.md), [schema.sql](06-persistencia/schema.sql), [sequência UC-13](04-comportamento/sequencia-UC-13-cancelar-e-notificar.md).
