# UC-12 - Confirmar agendamento
| Campo | Valor |
|---|---|
| ID | UC-12 |
| Módulo | Agenda |
| Ator principal | PSI (Psicólogo) |
| Atores secundários | ATD (Atendente) |
| Prioridade | Normal |
| Responsável | Davi Luis |
| Requisitos rastreados (RF/RN) | RF03, RF05, RF09, RN01, RN06 |

## Objetivo
Permitir que o psicólogo confirme os agendamentos pendentes de sua agenda, notificando o atendente para que o paciente seja informado.
## Pré-condições
•	Psicólogo autenticado no sistema.
•	Agendamento existente com status “Pendente de confirmação”.
•	Agendamento pertencente à agenda do psicólogo.

## Pós-condições
•	Agendamento com status “Confirmado”.
•	Notificação de confirmação enviada ao atendente.
•	Horário mantido bloqueado na agenda.

## Fluxo principal
1.	O psicólogo acessa sua agenda e lista os agendamentos pendentes.
2.	O psicólogo seleciona um agendamento.
3.	O sistema exibe os detalhes (paciente, data e horário).
4.	O psicólogo seleciona “Confirmar”.
5.	O sistema altera o status para “Confirmado”.
6.	O sistema gera a notificação para o atendente.
7.	O sistema exibe mensagem de sucesso.

## Fluxos alternativos
•	A1 – Confirmação em lote: o psicólogo seleciona vários agendamentos pendentes e confirma todos de uma vez.
•	A2 – Não confirmar: o psicólogo opta por não confirmar e aciona o cancelamento (ver UC-13).

## Fluxos de exceção
•	E1 – Agendamento já alterado ou cancelado: o sistema informa e atualiza a lista.
•	E2 – Falha no envio da notificação: o agendamento é confirmado e a notificação fica pendente para novo envio.
•	E3 – Falha ao gravar: o sistema exibe erro e mantém o status anterior.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Atividades - agendamento](../../04-comportamento/atividades-agendamento.md)
- [Estados - Agendamento](../../03-estrutura/estados-agendamento.md)
- [Objetos - agendamento confirmado](../../03-estrutura/diagrama-objetos.md)
## Classes envolvidas
- `Agendamento`
- `Notificacao`
- `ServicoNotificacao`
- `ServicoAgenda`
- `RepositorioAgenda`
- `RepositorioNotificacao`
