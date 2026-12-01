# UC-11 - Agendar consulta
| Campo | Valor |
|---|---|
| ID | UC-11 |
| Módulo | Agenda |
| Ator principal | ATD (Atendente) |
| Atores secundários | PSI (Psicólogo), ADM (Administrador) |
| Prioridade | Crítico |
| Responsável | Davi Luis |
| Requisitos rastreados (RF/RN) | RF03, RF06, RF10, RN01, RN03, RN04 |

## Objetivo
Permitir que o atendente agende uma consulta entre um paciente e um psicólogo, respeitando o vínculo existente e a disponibilidade do profissional, e encaminhando o paciente para a lista de espera quando não houver horário livre.
## Pré-condições
•	Atendente autenticado no sistema.
•	Paciente cadastrado.
•	Vínculo ativo entre o paciente e o psicólogo.
•	Psicólogo com disponibilidade cadastrada.

## Pós-condições
•	Agendamento criado com status “Pendente de confirmação”.
•	Horário bloqueado na agenda do psicólogo.
•	Operação registrada na auditoria.
•	Em caso de falta de horário, paciente incluído na lista de espera.

## Fluxo principal
1.	O atendente acessa o módulo Agenda e seleciona “Agendar consulta”.
2.	O atendente busca e seleciona o paciente.
3.	O sistema verifica o vínculo ativo entre paciente e psicólogo.
4.	O atendente seleciona o psicólogo (ou o psicólogo vinculado é sugerido).
5.	O sistema exibe as disponibilidades livres do psicólogo.
6.	O atendente escolhe data e horário.
7.	O sistema valida que não há conflito de horário.
8.	O atendente confirma os dados do agendamento.
9.	O sistema grava o agendamento com status “Pendente de confirmação”.
10.	O sistema registra a operação na auditoria e exibe mensagem de sucesso.

## Fluxos alternativos
•	A1 – Sem horário disponível: no passo 5, o sistema oferece incluir o paciente na lista de espera; o atendente confirma e o caso termina.
•	A2 – Alterar psicólogo: no passo 4, o atendente escolhe outro psicólogo com vínculo ativo e o fluxo retorna ao passo 5.
•	A3 – Cancelar operação: o atendente cancela a qualquer momento e nenhum dado é gravado.

## Fluxos de exceção
•	E1 – Paciente sem vínculo ativo: o sistema informa o problema e impede o agendamento.
•	E2 – Conflito de horário (horário ocupado por outro atendente): o sistema informa e retorna ao passo 5.
•	E3 – Falha ao gravar: o sistema exibe erro, não grava o agendamento e registra a falha.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Contexto](../../01-requisitos/diagrama-contexto.md)
- [Sequência UC-11](../../04-comportamento/sequencia-UC-11-agendar-consulta.md)
- [Atividades - agendamento](../../04-comportamento/atividades-agendamento.md)
- [Estados - Agendamento](../../03-estrutura/estados-agendamento.md)
- [Objetos - agendamento confirmado](../../03-estrutura/diagrama-objetos.md)
## Classes envolvidas
- `Agendamento`
- `Psicologo`
- `Paciente`
- `Vinculo`
- `Disponibilidade`
- `ListaEspera`
- `RegistroAuditoria`
- `ServicoAgenda`
- `ServicoListaEspera`
- `ServicoAuditoria`
- `RepositorioVinculo`
- `RepositorioPsicologo`
- `RepositorioAgenda`
- `RepositorioListaEspera`
