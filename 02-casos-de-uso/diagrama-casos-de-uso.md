# Diagrama de casos de uso
Notação: UML - Diagrama de casos de uso (convenção flowchart)

## Diagrama
```mermaid
flowchart LR
  USR[["«ator» Usuário"]]
  ADM[["«ator» Administrador"]]
  PSI[["«ator» Psicólogo"]]
  ATD[["«ator» Atendente"]]
  PAC[["«ator» Paciente"]]
  SEX[["«ator» Serviço Externo (e-mail)"]]

  ADM -->|generalização| USR
  PSI -->|generalização| USR
  ATD -->|generalização| USR
  PAC -->|generalização| USR

  subgraph SIS["Plataforma para Psicólogos"]
    direction TB
    UC01(["UC-01 Autenticar usuário"])
    UC02(["UC-02 Alterar senha"])
    UC03(["UC-03 Gerenciar usuários"])
    UC04(["UC-04 Gerenciar perfis e permissões"])
    UC05(["UC-05 Consultar auditoria"])
    UC06(["UC-06 Gerenciar psicólogos e áreas de atuação"])
    UC07(["UC-07 Gerenciar perfil profissional"])
    UC08(["UC-08 Gerenciar pacientes"])
    UC09(["UC-09 Vincular paciente a psicólogo"])
    UC10(["UC-10 Definir disponibilidade"])
    UC11(["UC-11 Agendar consulta"])
    UC12(["UC-12 Confirmar agendamento"])
    UC13(["UC-13 Cancelar agendamento"])
    UC14(["UC-14 Consultar agenda"])
    UC15(["UC-15 Registrar atendimento"])
    UC16(["UC-16 Consultar histórico de atendimentos"])
    UC17(["UC-17 Consultar informações próprias"])
    UC18(["UC-18 Gerenciar lista de espera"])
    UC19(["UC-19 Enviar notificação"])
    UC20(["UC-20 Registrar auditoria (interno)"])
    UC21(["UC-21 Verificar disponibilidade e conflitos (interno)"])
  end

  USR --- UC01
  USR --- UC02
  ADM --- UC03
  ADM --- UC04
  ADM --- UC05
  ADM --- UC06
  ADM --- UC08
  ADM --- UC09
  ADM --- UC11
  PSI --- UC07
  PSI --- UC10
  PSI --- UC11
  PSI --- UC12
  PSI --- UC13
  PSI --- UC14
  PSI --- UC15
  PSI --- UC16
  ATD --- UC08
  ATD --- UC09
  ATD --- UC11
  ATD --- UC12
  ATD --- UC13
  ATD --- UC14
  ATD --- UC18
  PAC --- UC13
  PAC --- UC14
  PAC --- UC17
  PAC --- UC18
  UC19 --- SEX

  UC01 -.->|«include»| UC20
  UC03 -.->|«include»| UC20
  UC04 -.->|«include»| UC20
  UC11 -.->|«include»| UC20
  UC13 -.->|«include»| UC20
  UC11 -.->|«include»| UC21
  UC18 -.->|«extend»| UC11
  UC19 -.->|«extend»| UC13

  classDef critico fill:#fde2e2,stroke:#c0392b,stroke-width:2px
  classDef interno fill:#eeeeee,stroke:#777777,stroke-dasharray:4 3
  class UC01,UC03,UC04,UC11,UC13,UC15,UC19 critico
  class UC20,UC21 interno
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-01, UC-02, UC-03, UC-04, UC-05, UC-06, UC-07, UC-08, UC-09, UC-10, UC-11, UC-12, UC-13, UC-14, UC-15, UC-16, UC-17, UC-18, UC-19, UC-20, UC-21
- Classes/componentes envolvidos: `Atores: USR, ADM, PSI, ATD, PAC, SEX`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
