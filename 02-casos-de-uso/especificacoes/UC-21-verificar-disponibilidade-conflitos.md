# UC-21 - Verificar disponibilidade e conflitos (interno)
| Campo | Valor |
|---|---|
| ID | UC-21 |
| Módulo | Agenda |
| Ator principal | - |
| Atores secundários | - |
| Prioridade | Normal |
| Responsável | Mateus Fiuza |
| Requisitos rastreados (RF/RN) | RF03, RF04, RN03, RN04 |

## Objetivo
Verificar se um horário pedido está dentro da disponibilidade vigente do psicólogo e se não se sobrepõe a outro agendamento dele. É um caso de uso interno, incluído no agendamento (UC-11) e reaproveitado na confirmação (UC-12), para que a regra fique em um só lugar.

## Pré-condições
- Psicólogo cadastrado, com disponibilidade definida (UC-10).
- Horário informado com início e fim.

## Pós-condições
- O resultado da verificação é devolvido ao caso de uso que chamou: horário livre, fora da disponibilidade ou em conflito.
- Nenhum dado é alterado.

## Fluxo principal
1. O `ServicoAgenda` recebe o psicólogo e o horário pedido (início e fim).
2. O sistema busca o psicólogo no `RepositorioPsicologo`.
3. O sistema chama `estaDisponivel(inicio, fim)` no psicólogo, que pergunta a cada `Disponibilidade` se ela cobre o horário: mesmo dia da semana, dentro das horas de início e fim e dentro da vigência.
4. O sistema lista no `RepositorioAgenda` os agendamentos do psicólogo no período.
5. Para cada agendamento ativo (`SOLICITADO` ou `CONFIRMADO`), o sistema chama `conflitaCom(novo)` para verificar sobreposição de horário.
6. Sem nenhuma restrição, o sistema devolve "horário livre".

## Fluxos alternativos
- A1 - Fora da disponibilidade: no passo 3, nenhuma disponibilidade cobre o horário. O sistema devolve "indisponível" e o UC-11 oferece a lista de espera.
- A2 - Conflito de horário: no passo 5, algum agendamento se sobrepõe ao pedido. O sistema devolve "conflito", com o horário ocupado.
- A3 - Agendamentos cancelados, concluídos ou com falta: no passo 5, eles são ignorados, porque não ocupam mais o horário.

## Fluxos de exceção
- E1 - Horário inválido (fim igual ou anterior ao início): o sistema recusa a verificação. O banco também impede essa gravação pela restrição `ck_agend_periodo`.
- E2 - Psicólogo não encontrado ou inativo: o sistema devolve erro ao caso de uso que chamou.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Sequência UC-11](../../04-comportamento/sequencia-UC-11-agendar-consulta.md)
- [Atividades - agendamento](../../04-comportamento/atividades-agendamento.md)
## Classes envolvidas
- `Psicologo`
- `Disponibilidade`
- `Agendamento`
- `ServicoAgenda`
- `RepositorioAgenda`
- `RepositorioPsicologo`
