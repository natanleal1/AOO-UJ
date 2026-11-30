# UC-15 - Registrar atendimento
| Campo | Valor |
|---|---|
| ID | UC-15 |
| Módulo | Atendimento |
| Ator principal | PSI (Psicólogo) |
| Atores secundários | - |
| Prioridade | Crítico |
| Responsável | A fazer... |
| Requisitos rastreados (RF/RN) | A fazer... |

## Objetivo
Permitir que o psicólogo registre a realização de um atendimento e suas anotações clínicas, vinculadas ao agendamento correspondente.
## Pré-condições
•	Psicólogo autenticado no sistema.
•	Agendamento com status “Confirmado” para o psicólogo.
•	Data do atendimento atingida.

## Pós-condições
•	Atendimento registrado e vinculado ao agendamento.
•	Anotações armazenadas com acesso restrito ao psicólogo.
•	Agendamento com status “Realizado”.

## Fluxo principal
1.	O psicólogo acessa a agenda e seleciona o agendamento do dia.
2.	O psicólogo escolhe “Registrar atendimento”.
3.	O sistema exibe o formulário com os dados do paciente e da consulta.
4.	O psicólogo informa data e hora efetivas e a anotação do atendimento.
5.	O psicólogo confirma o registro.
6.	O sistema grava o atendimento e a anotação.
7.	O sistema atualiza o status do agendamento para “Realizado” e exibe mensagem de sucesso.

## Fluxos alternativos
•	A1 – Salvar rascunho: o psicólogo salva a anotação sem finalizar e conclui depois.
•	A2 – Paciente ausente: o psicólogo registra a falta e o agendamento recebe o status correspondente.

## Fluxos de exceção
•	E1 – Agendamento não confirmado: o sistema impede o registro.
•	E2 – Anotação em branco: o sistema solicita o preenchimento dos campos obrigatórios.
•	E3 – Atendimento já registrado: o sistema informa e oferece a consulta do registro.
•	E4 – Falha ao gravar: o sistema exibe erro e preserva o conteúdo digitado.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Estados - Agendamento](../../03-estrutura/estados-agendamento.md)
## Classes envolvidas
- `Atendimento`
- `AnotacaoAtendimento`
- `Agendamento`
- `ServicoAtendimento`
- `RepositorioAtendimento`
