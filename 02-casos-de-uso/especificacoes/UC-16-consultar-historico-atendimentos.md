# UC-16 - Consultar histórico de atendimentos
| Campo | Valor |
|---|---|
| ID | UC-16 |
| Módulo | Atendimento |
| Ator principal | PSI (Psicólogo) |
| Atores secundários | - |
| Prioridade | Normal |
| Responsável | Davi Luis |
| Requisitos rastreados (RF/RN) | RF07, RF08, RN01 |

## Objetivo
Permitir que o psicólogo consulte o histórico de atendimentos de seus pacientes, incluindo as anotações registradas.
## Pré-condições
•	Psicólogo autenticado no sistema.
•	Paciente com vínculo com o psicólogo.
•	Ao menos um atendimento registrado.

## Pós-condições
•	Histórico exibido ao psicólogo.
•	Nenhum dado alterado no sistema.

## Fluxo principal
1.	O psicólogo acessa o módulo Atendimento e seleciona “Histórico”.
2.	O psicólogo busca e seleciona o paciente.
3.	O sistema lista os atendimentos em ordem cronológica decrescente.
4.	O psicólogo seleciona um atendimento.
5.	O sistema exibe os detalhes e as anotações.

## Fluxos alternativos
•	A1 – Filtrar por período: o psicólogo informa um intervalo de datas e o sistema atualiza a lista.
•	A2 – Buscar nas anotações: o psicólogo pesquisa por termo e o sistema destaca os resultados.

## Fluxos de exceção
•	E1 – Paciente sem atendimentos: o sistema exibe mensagem informativa.
•	E2 – Paciente sem vínculo com o psicólogo: o sistema nega o acesso.
•	E3 – Falha ao carregar: o sistema exibe erro e permite tentar novamente.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
## Classes envolvidas
- `Atendimento`
- `AnotacaoAtendimento`
- `Paciente`
- `ServicoAtendimento`
- `RepositorioAtendimento`
