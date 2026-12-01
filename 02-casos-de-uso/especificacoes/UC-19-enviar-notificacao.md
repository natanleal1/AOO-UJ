# UC-19 - Enviar notificação
| Campo | Valor |
|---|---|
| ID | UC-19 |
| Módulo | Inovação |
| Ator principal | SEX (Serviço Externo (e-mail)) |
| Atores secundários | - |
| Prioridade | Crítico |
| Responsável | Mateus Fiuza |
| Requisitos rastreados (RF/RN) | RF09, RN05, RN06 |

## Objetivo
Enviar ao paciente, por e-mail, as notificações geradas pela Psicodata (confirmação de consulta, vaga disponível e lembrete de consulta) por meio do serviço externo de e-mail, registrando se o envio foi aceito.

## Pré-condições
- Uma operação gerou uma notificação: confirmação de agendamento (UC-12, tipo `CONFIRMACAO`), vaga liberada por cancelamento (UC-13, tipo `VAGA_DISPONIVEL`) ou proximidade da consulta (tipo `LEMBRETE_CONSULTA`).
- Paciente com e-mail cadastrado.
- Serviço externo de e-mail (SMTP) configurado.

## Pós-condições
- `Notificacao` gravada com data de envio e marcada como entregue.
- Quando o tipo é `VAGA_DISPONIVEL`, a entrada da lista de espera passa a `NOTIFICADO`.
- Em caso de falha, a notificação fica gravada como não entregue, para novo envio.

## Fluxo principal
1. O sistema cria a `Notificacao` com tipo, canal `EMAIL`, mensagem e paciente destinatário.
2. O sistema chama `enviar(notificacao)` no `ServicoNotificacao`.
3. A implementação `NotificacaoEmail` monta o e-mail e o entrega ao servidor SMTP do serviço externo.
4. O serviço externo aceita a mensagem.
5. O sistema chama `marcarEntregue()` e registra a data de envio.
6. O sistema grava a notificação no `RepositorioNotificacao`.
7. Se a notificação for do tipo `VAGA_DISPONIVEL`, a entrada da lista de espera passa a `NOTIFICADO` e é gravada.

## Fluxos alternativos
- A1 - Vários pacientes aguardando: quando uma vaga é liberada, os passos 1 a 7 se repetem para cada entrada `AGUARDANDO` do psicólogo, como no loop da [sequência UC-13](../../04-comportamento/sequencia-UC-13-cancelar-e-notificar.md).
- A2 - Lembrete de consulta: para agendamentos `CONFIRMADO`, o sistema gera uma notificação `LEMBRETE_CONSULTA` antes do horário da consulta e segue o fluxo principal.

## Fluxos de exceção
- E1 - Serviço externo indisponível ou mensagem recusada: `enviar` retorna falso e a notificação é gravada como não entregue, para novo envio. A operação que gerou a notificação (confirmação ou cancelamento) não é desfeita.
- E2 - Paciente sem e-mail válido: a notificação não é enviada e fica registrada como não entregue, para que o atendente atualize o cadastro.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Contexto](../../01-requisitos/diagrama-contexto.md)
- [Sequência UC-13](../../04-comportamento/sequencia-UC-13-cancelar-e-notificar.md)
- [Comunicação - cancelamento](../../04-comportamento/comunicacao-cancelamento-lista-espera.md)
## Classes envolvidas
- `Notificacao`
- `ServicoNotificacao`
- `NotificacaoEmail`
- `ListaEspera`
- `ServicoListaEspera`
- `RepositorioNotificacao`
