# UC-18 - Gerenciar lista de espera
| Campo | Valor |
|---|---|
| ID | UC-18 |
| Módulo | Inovação |
| Ator principal | ATD (Atendente) |
| Atores secundários | PAC (Paciente) |
| Prioridade | Normal |
| Responsável | Mateus Fiuza |
| Requisitos rastreados (RF/RN) | RF06, RN01, RN02, RN05 |

## Objetivo
Permitir que o atendente inclua, consulte, atualize e encerre entradas na lista de espera de um psicólogo quando não há horário disponível, mantendo a ordem de chegada e o status de cada paciente. É a base da inovação da Psicodata: reaproveitar as vagas liberadas por cancelamentos.

## Pré-condições
- Atendente autenticado no sistema e com permissão para gerenciar a lista de espera.
- Paciente cadastrado, com status `ATIVO` e com vínculo ativo com o psicólogo.

## Pós-condições
- Entrada de `ListaEspera` criada com status `AGUARDANDO` e data de criação, ou atualizada, ou encerrada como `ATENDIDO` ou `EXPIRADO`.
- Operação registrada na auditoria (UC-20).

## Fluxo principal
1. O atendente acessa a lista de espera de um psicólogo, ou é encaminhado a ela pelo UC-11 quando não há horário livre.
2. O sistema exibe as entradas em ordem de chegada, com paciente, período preferido e status.
3. O atendente escolhe "Incluir paciente", seleciona o paciente e informa o período preferido (por exemplo, "segundas à tarde").
4. O sistema verifica se o paciente já não está aguardando uma vaga com o mesmo psicólogo.
5. O sistema cria a entrada com status `AGUARDANDO`.
6. O sistema registra a operação na auditoria.
7. O sistema exibe a lista atualizada.

## Fluxos alternativos
- A1 - Alterar o período preferido: no passo 3, o atendente seleciona uma entrada existente e atualiza o período.
- A2 - Encerrar a espera: o atendente seleciona uma entrada e a encerra, por desistência do paciente ou fim do prazo. O sistema chama `expirar()` e a entrada passa a `EXPIRADO`.
- A3 - Paciente atendido: quando um paciente notificado consegue agendar (UC-11), o sistema chama `atender(agendamento)` e a entrada passa a `ATENDIDO`.
- A4 - Pedido do paciente: o paciente pede a inclusão na lista durante o atendimento ou pelo contato da clínica, e o atendente registra seguindo o fluxo principal.

## Fluxos de exceção
- E1 - Paciente já está na lista do psicólogo: no passo 4, o sistema informa e mostra a entrada existente.
- E2 - Paciente sem vínculo ativo com o psicólogo: o sistema impede a inclusão.
- E3 - Falha ao gravar: o sistema exibe erro e não altera a lista.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Sequência UC-11](../../04-comportamento/sequencia-UC-11-agendar-consulta.md)
- [Atividades - agendamento](../../04-comportamento/atividades-agendamento.md)
## Classes envolvidas
- `ListaEspera`
- `Paciente`
- `Psicologo`
- `ServicoListaEspera`
- `RepositorioListaEspera`
