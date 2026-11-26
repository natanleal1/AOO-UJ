# UC-10 - Definir disponibilidade
| Campo | Valor |
|---|---|
| ID | UC-10 |
| Módulo | Agenda |
| Ator principal | PSI (Psicólogo) |
| Atores secundários | - |
| Prioridade | Normal |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-04, RN-05 |

## Objetivo
Permitir que o psicólogo cadastre, ajuste ou remova faixas de Disponibilidade para atendimento na sua agenda.
## Pré-condições
- O psicólogo está autenticado (UC-01) e possui cadastro ativo de Psicologo.
## Pós-condições
- As faixas de Disponibilidade do Psicologo são atualizadas no RepositorioAgenda.
## Fluxo principal
1. O psicólogo acessa a definição de disponibilidade na agenda.
2. O sistema (ServicoAgenda) consulta as disponibilidades atuais do Psicologo via RepositorioAgenda e exibe os horários.
3. O psicólogo informa dias, horários ou intervalos de disponibilidade e confirma.
4. O sistema valida a coerência dos horários e verifica eventual choque com agendamentos já existentes.
5. O sistema salva a Disponibilidade associada ao Psicologo no RepositorioAgenda.
6. O sistema exibe confirmação de que a disponibilidade foi salva.

## Fluxos alternativos
- FA-01 (Alteração ou remoção de horário disponível): O psicólogo ajusta ou remove uma faixa de Disponibilidade que não comprometa agendamentos confirmados, atualizando o RepositorioAgenda.
## Fluxos de exceção
- FE-01 (Intervalo de horário inválido): Se a hora inicial for igual ou posterior à final, ou se o formato/data for inválido, o sistema bloqueia o salvamento e informa o erro.
- FE-02 (Conflito com consultas já agendadas): Se a alteração ou remoção conflitar com agendamentos já existentes, o sistema impede a operação e alerta o psicólogo.
- FE-03 (Falha no serviço ou repositório): Se ocorrer erro em ServicoAgenda ou RepositorioAgenda, o sistema informa a falha e mantém a agenda anterior.

## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Objetos - agendamento confirmado](../../03-estrutura/diagrama-objetos.md)
## Classes envolvidas
- `Disponibilidade`
- `Psicologo`
- `ServicoAgenda`
- `RepositorioAgenda`
