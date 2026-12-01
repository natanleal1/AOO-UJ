# Atividades - agendar consulta
Notação: UML - Diagrama de atividades com raias (convenção flowchart)

## Diagrama
```mermaid
flowchart TD
  subgraph LATD["Atendente"]
    direction TB
    INI((" "))
    A1["Selecionar paciente e psicólogo"]
    A2["Informar data e horário desejados"]
    A3["Oferecer lista de espera ao paciente"]
    D3{"Paciente aceita?"}
  end

  subgraph LSIS["Sistema"]
    direction TB
    S1["Verificar Vinculo ATIVO"]
    D1{"Vinculo ATIVO?"}
    S2["Exibir erro: paciente sem vínculo ativo"]
    S3["Verificar disponibilidade e conflitos (UC-21)"]
    D2{"Horário livre?"}
    S4["Incluir paciente em ListaEspera como AGUARDANDO (UC-18)"]
    S5["Criar Agendamento como SOLICITADO"]
    S6["Registrar auditoria (UC-20)"]
    S7["Agendamento.confirmar() e status CONFIRMADO"]
    FORK[" "]
    S8["Enviar Notificacao CONFIRMACAO ao paciente"]
    S9["Registrar auditoria (UC-20)"]
    JOIN[" "]
    S10["Agendamento.cancelar(motivo) e status CANCELADO (UC-13)"]
    FIM1(((" ")))
    FIM2(((" ")))
    FIM3(((" ")))
    FIM4(((" ")))
  end

  subgraph LPSI["Psicólogo"]
    direction TB
    P1["Analisar solicitação de agendamento"]
    D4{"Confirma?"}
  end

  INI --> A1 --> A2 --> S1 --> D1
  D1 -- "não" --> S2 --> FIM1
  D1 -- "sim" --> S3 --> D2
  D2 -- "não" --> A3 --> D3
  D3 -- "sim" --> S4 --> FIM2
  D3 -- "não, escolher outro horário" --> A2
  D2 -- "sim" --> S5 --> S6 --> P1 --> D4
  D4 -- "sim" --> S7 --> FORK
  FORK --> S8 --> JOIN
  FORK --> S9 --> JOIN
  JOIN --> FIM3
  D4 -- "não" --> S10 --> FIM4

  classDef inicial fill:#000000,stroke:#000000,color:#000000
  classDef final fill:#000000,stroke:#000000,color:#000000
  classDef barra fill:#000000,stroke:#000000,color:#000000,font-size:2px
  class INI inicial
  class FIM1,FIM2,FIM3,FIM4 final
  class FORK,JOIN barra
```

## Objetivo
Mostrar o fluxo completo de uma consulta, do pedido do atendente até a confirmação ou o cancelamento pelo psicólogo, deixando claro quem faz cada etapa. O diagrama junta em uma só visão o agendamento (UC-11), a verificação de horário (UC-21), a lista de espera (UC-18), a confirmação (UC-12), o cancelamento (UC-13) e a auditoria (UC-20).

## Como ler o diagrama
O diagrama é dividido em três raias: **Atendente**, **Sistema** e **Psicólogo**. Cada atividade fica na raia de quem a executa. O círculo preto é o início e os círculos com anel são os finais (há quatro, um para cada desfecho). Os retângulos são ações, os losangos são decisões (o texto nas setas mostra cada saída) e as barras pretas abrem e fecham trechos que acontecem em paralelo.

Fluxo:
1. O atendente seleciona paciente e psicólogo e informa data e horário.
2. O sistema verifica o vínculo. **Sem vínculo `ATIVO`:** exibe erro e o fluxo termina (primeiro final).
3. Com vínculo, o sistema verifica disponibilidade e conflitos (UC-21).
4. **Horário ocupado:** o atendente oferece a lista de espera. Se o paciente aceitar, o sistema o inclui como `AGUARDANDO` (UC-18) e o fluxo termina (segundo final). Se não aceitar, o atendente volta e escolhe outro horário.
5. **Horário livre:** o sistema cria o agendamento como `SOLICITADO` e registra a auditoria. O pedido passa para a raia do psicólogo, que o analisa.
6. **O psicólogo confirma:** o sistema chama `Agendamento.confirmar()` e o status passa a `CONFIRMADO`. Em paralelo, envia a notificação de confirmação ao paciente e registra a auditoria. Quando as duas terminam, o fluxo acaba (terceiro final).
7. **O psicólogo não confirma:** o sistema cancela com motivo e o status passa a `CANCELADO` (UC-13), o que encerra o fluxo (quarto final).

## Relação com o sistema
- Casos de uso relacionados: UC-11, UC-12, UC-13, UC-18, UC-20, UC-21
- Classes/componentes envolvidos: `Vinculo`, `Agendamento`, `ListaEspera`, `Notificacao`
- Requisitos (RF/RNF/RN): RF03 (agendamentos), RF05 (confirmação e cancelamento), RF06 (lista de espera), RF09 (notificações), RF10 (auditoria), RNF04 (confiabilidade), RN03 (disponibilidade profissional), RN04 (conflitos de agenda), RN05 (lista de espera), RN06 (notificações). Códigos do [diagrama de contexto](../01-requisitos/diagrama-contexto.md).

## Decisões e justificativas
- **Raias por responsável:** separar Atendente, Sistema e Psicólogo mostra quais passos dependem de pessoas e quais são automáticos, o que ajuda a definir telas e permissões.
- **Verificações concentradas no Sistema:** vínculo, disponibilidade e conflitos são checados pela aplicação, e não deixados ao atendente, porque são regras de negócio (RN03 e RN04).
- **Volta para escolher outro horário:** quando o paciente recusa a lista de espera, o fluxo retorna à escolha de horário em vez de terminar, que é o que acontece no atendimento real.
- **Notificação e auditoria em paralelo:** as duas atividades são independentes. Uma falha no envio do e-mail não impede o registro da auditoria nem desfaz a confirmação (ver UC-19).
- **Recusa vira cancelamento:** quando o psicólogo não confirma, o agendamento é cancelado com motivo, em vez de ganhar um estado "recusado". Assim o diagrama segue a [máquina de estados do agendamento](../03-estrutura/estados-agendamento.md), que tem só `SOLICITADO`, `CONFIRMADO`, `CANCELADO`, `CONCLUIDO` e `FALTOU`.
- **Quatro finais distintos:** cada final corresponde a um desfecho diferente (erro, lista de espera, confirmado e cancelado), o que facilita derivar casos de teste.
