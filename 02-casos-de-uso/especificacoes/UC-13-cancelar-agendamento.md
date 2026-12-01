# UC-13 - Cancelar agendamento
| Campo | Valor |
|---|---|
| ID | UC-13 |
| Módulo | Agenda |
| Ator principal | PSI (Psicólogo) |
| Atores secundários | ATD (Atendente), PAC (Paciente) |
| Prioridade | Crítico |
| Responsável | Davi Luis |
| Requisitos rastreados (RF/RN) | RF03, RF05, RF06, RF09, RF10, RN01, RN02, RN05, RN06 |

## Objetivo
Permitir o cancelamento de um agendamento, liberando o horário, comunicando os envolvidos e oferecendo o horário aos pacientes da lista de espera.
## Pré-condições
•	Usuário autenticado no sistema.
•	Agendamento existente com status “Pendente” ou “Confirmado”.
•	Agendamento ainda não realizado.

## Pós-condições
•	Agendamento com status “Cancelado”.
•	Horário liberado na agenda.
•	Paciente e demais envolvidos notificados.
•	Lista de espera consultada para reaproveitar o horário.
•	Cancelamento registrado na auditoria com motivo.

## Fluxo principal
1.	O ator acessa a agenda e seleciona o agendamento.
2.	O ator escolhe “Cancelar agendamento”.
3.	O sistema solicita o motivo do cancelamento.
4.	O ator informa o motivo e confirma.
5.	O sistema altera o status para “Cancelado” e libera o horário.
6.	O sistema notifica o paciente e os demais envolvidos.
7.	O sistema consulta a lista de espera e sinaliza pacientes interessados no horário.
8.	O sistema registra a operação na auditoria e exibe mensagem de sucesso.

## Fluxos alternativos
•	A1 – Cancelamento solicitado pelo paciente: o atendente registra a solicitação e executa o fluxo principal.
•	A2 – Lista de espera vazia: o passo 7 é ignorado e o horário permanece livre.
•	A3 – Desistir: o ator volta atrás e o agendamento permanece inalterado.

## Fluxos de exceção
•	E1 – Motivo não informado: o sistema exige o preenchimento.
•	E2 – Agendamento já cancelado ou realizado: o sistema informa e impede a operação.
•	E3 – Falha na notificação: o cancelamento é mantido e o envio fica pendente.
•	E4 – Falha ao gravar: o sistema exibe erro e mantém o estado anterior.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Contexto](../../01-requisitos/diagrama-contexto.md)
- [Sequência UC-13](../../04-comportamento/sequencia-UC-13-cancelar-e-notificar.md)
- [Comunicação - cancelamento](../../04-comportamento/comunicacao-cancelamento-lista-espera.md)
- [Atividades - agendamento](../../04-comportamento/atividades-agendamento.md)
- [Estados - Agendamento](../../03-estrutura/estados-agendamento.md)
## Classes envolvidas
- `Agendamento`
- `ListaEspera`
- `Notificacao`
- `ServicoNotificacao`
- `RegistroAuditoria`
- `ServicoAgenda`
- `ServicoListaEspera`
- `ServicoAuditoria`
- `RepositorioAgenda`
- `RepositorioListaEspera`
- `RepositorioNotificacao`
