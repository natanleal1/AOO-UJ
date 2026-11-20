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
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-11, UC-12, UC-13, UC-18, UC-20, UC-21
- Classes/componentes envolvidos: `Vinculo`, `Agendamento`, `ListaEspera`, `Notificacao`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
