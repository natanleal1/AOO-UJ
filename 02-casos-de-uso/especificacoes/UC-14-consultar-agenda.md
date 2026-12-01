# UC-14 - Consultar agenda
| Campo | Valor |
|---|---|
| ID | UC-14 |
| Módulo | Agenda |
| Ator principal | PSI (Psicólogo) |
| Atores secundários | ATD (Atendente), PAC (Paciente) |
| Prioridade | Normal |
| Responsável | Davi Luis |
| Requisitos rastreados (RF/RN) | RF03, RF04, RF07, RN01, RN02 |

## Objetivo
Permitir a visualização da agenda e das disponibilidades do psicólogo, com filtros por período e status dos agendamentos.
## Pré-condições
•	Usuário autenticado no sistema.
•	Psicólogo com agenda cadastrada.

## Pós-condições
•	Agenda exibida conforme os filtros e o perfil do usuário.
•	Nenhum dado alterado no sistema.

## Fluxo principal
1.	O usuário acessa o módulo Agenda.
2.	O sistema exibe a agenda do período atual.
3.	O usuário seleciona o psicólogo (quando aplicável) e o período.
4.	O sistema carrega agendamentos e disponibilidades.
5.	O sistema exibe os horários com seus status (livre, pendente, confirmado, cancelado).
6.	O usuário pode abrir os detalhes de um agendamento.

## Fluxos alternativos
•	A1 – Filtrar por status: o usuário aplica filtro e o sistema atualiza a visualização.
•	A2 – Alterar visualização: o usuário alterna entre dia, semana e mês.

## Fluxos de exceção
•	E1 – Sem agendamentos no período: o sistema exibe mensagem informativa.
•	E2 – Acesso não autorizado: o sistema oculta dados de outros profissionais conforme o perfil.
•	E3 – Falha ao carregar: o sistema exibe erro e permite tentar novamente.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
## Classes envolvidas
- `Agendamento`
- `Disponibilidade`
- `Psicologo`
- `ServicoAgenda`
- `RepositorioAgenda`
