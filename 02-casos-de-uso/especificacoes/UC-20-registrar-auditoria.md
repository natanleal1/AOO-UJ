# UC-20 - Registrar auditoria (interno)
| Campo | Valor |
|---|---|
| ID | UC-20 |
| Módulo | Administração |
| Ator principal | - |
| Atores secundários | - |
| Prioridade | Normal |
| Responsável | Mateus Fiuza |
| Requisitos rastreados (RF/RN) | RF10, RN01 |

## Objetivo
Registrar, de forma permanente e sem possibilidade de alteração, quem realizou cada operação importante, quando, sobre qual registro e de onde. Esses registros são consultados pelo administrador no UC-05. É um caso de uso interno: é acionado pelos outros casos de uso, e não diretamente por um ator.

## Pré-condições
- Ocorreu uma operação auditável: login (com sucesso ou falha), bloqueio de conta, alteração de perfis e permissões, criação ou cancelamento de agendamento, acesso negado, entre outras.

## Pós-condições
- `RegistroAuditoria` gravado com ação, entidade, identificador do registro afetado, detalhe, IP de origem, data e hora e, quando houver, o usuário que executou a operação.
- O registro não pode ser alterado nem excluído.

## Fluxo principal
1. Um serviço da aplicação conclui (ou recusa) uma operação auditável.
2. O serviço chama `registrar(acao, entidade, entidadeId)` no `ServicoAuditoria`.
3. O `ServicoAuditoria` completa o registro com o usuário autenticado, o IP de origem e a data e hora.
4. O `RepositorioAuditoria` insere o registro no banco.
5. O controle volta ao serviço que chamou, que segue o seu fluxo.

## Fluxos alternativos
- A1 - Evento sem usuário identificado: em um login com e-mail não cadastrado, o registro é gravado sem usuário associado (a associação com `Usuario` é 0..1).
- A2 - Operação negada: quando um usuário tenta algo sem permissão, a ação registrada é `ACESSO_NEGADO`, com o recurso que ele tentou acessar.

## Fluxos de exceção
- E1 - Tentativa de alterar ou excluir um registro: o banco recusa a operação pelos gatilhos `trg_auditoria_sem_update` e `trg_auditoria_sem_delete` do [schema.sql](../../06-persistencia/schema.sql).
- E2 - Falha ao gravar o registro: a operação principal não é concluída e o erro é informado, para que nenhuma operação crítica fique sem rastro.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Sequência UC-01](../../04-comportamento/sequencia-UC-01-autenticar.md)
- [Sequência UC-04](../../04-comportamento/sequencia-UC-04-gerenciar-permissoes.md)
- [Sequência UC-11](../../04-comportamento/sequencia-UC-11-agendar-consulta.md)
- [Sequência UC-13](../../04-comportamento/sequencia-UC-13-cancelar-e-notificar.md)
- [Comunicação - cancelamento](../../04-comportamento/comunicacao-cancelamento-lista-espera.md)
- [Atividades - agendamento](../../04-comportamento/atividades-agendamento.md)
## Classes envolvidas
- `RegistroAuditoria`
- `Usuario`
- `ServicoAuditoria`
- `RepositorioAuditoria`