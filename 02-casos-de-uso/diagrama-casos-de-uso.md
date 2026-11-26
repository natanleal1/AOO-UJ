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
O diagrama de casos de uso tem como finalidade representar as interações funcionais entre os atores e a Plataforma para Psicólogos, delimitando o escopo do sistema e evidenciando o que ele deve realizar do ponto de vista operacional. Na disciplina de Análise e Projeto Orientado a Objetos, essa visão inicial ajuda a organizar as responsabilidades antes do detalhamento de classes, fluxos e telas. Além de mapear os 21 casos de uso (UC-01 a UC-21), o diagrama destaca pontos sensíveis por meio de marcações visuais (critico e interno), permitindo enxergar onde falhas de acesso, agendamento ou registro impactam mais o funcionamento da plataforma.

## Como ler o diagrama
A leitura do diagrama ocorre da esquerda para a direita, agrupando os casos de uso dentro do subsistema Plataforma para Psicólogos e conectando-os aos atores externos:

• Atores e generalização: Usuário (USR) atua como ator base, do qual herdam Administrador (ADM), Psicólogo (PSI), Atendente (ATD) e Paciente (PAC) por meio de setas de generalização. Isso indica que esses quatro papéis compartilham o papel geral de usuário, mantendo cada um suas próprias associações funcionais. Já Serviço Externo (e-mail) (SEX) representa um ator externo integrado ao sistema para envio de notificações. 

• Associações (---): Ligam os atores aos casos de uso de que participam ou que acionam. Por exemplo, USR associa-se a UC-01 e UC-02; PSI participa de UC-07 e de UC-10 a UC-16; ATD associa-se a UC-08, UC-09, de UC-11 a UC-14 e UC-18; PAC associa-se a UC-13, UC-14, UC-17 e UC-18; e SEX liga-se a UC-19.

• Inclusões («include»): Indicam comportamentos obrigatórios incorporados a outros casos de uso. UC-20 é incluído em UC-01, UC-03, UC-04, UC-11 e UC-13, enquanto UC-21 é incluído em UC-11. 

• Extensões («extend»): Representam comportamentos opcionais ou condicionais que ampliam outro caso de uso: UC-18 estende UC-11, e UC-19 estende UC-13. 

• Estilos visuais: Os nós marcados como critico (UC-01, UC-03, UC-04, UC-11, UC-13, UC-15 e UC-19) sinalizam funcionalidades de maior criticidade no diagrama, enquanto os nós interno (UC-20 e UC-21) identificam casos de uso internos de apoio ao processamento.


## Relação com o sistema
- Casos de uso relacionados: UC-01, UC-02, UC-03, UC-04, UC-05, UC-06, UC-07, UC-08, UC-09, UC-10, UC-11, UC-12, UC-13, UC-14, UC-15, UC-16, UC-17, UC-18, UC-19, UC-20, UC-21
- Classes/componentes envolvidos: `Atores: USR, ADM, PSI, ATD, PAC, SEX`
- Requisitos (RF/RNF/RN): O diagrama reúne 21 casos de uso (UC-01 a UC-21) e seis atores (USR, ADM, PSI, ATD, PAC e SEX). Como o artefato apresenta apenas os nomes dos casos de uso, os atores e os relacionamentos sem detalhar regras internas ou métricas técnicas , os requisitos abaixo partem do que está explícito no diagrama e avançam para interpretações e propostas coerentes com o domínio modelado.


 Requisitos Funcionais (RF)

• RF-01 — Autenticação e alteração de senha: O sistema deve permitir que o USR realize autenticação (UC-01) e altere sua senha (UC-02). (Explícito no diagrama: UC-01 e UC-02 associados a USR.)

 • RF-02 — Gestão administrativa e auditoria: O sistema deve permitir que o ADM gerencie usuários (UC-03), gerencie perfis e permissões (UC-04) e consulte a auditoria (UC-05). (Explícito: UC-03, UC-04 e UC-05 associados a ADM.) 

• RF-03 — Gestão de profissionais e pacientes: O sistema deve permitir gerenciar psicólogos e áreas de atuação (UC-06 por ADM), gerenciar perfil profissional (UC-07 por PSI), gerenciar pacientes (UC-08 por ADM e ATD) e vincular paciente a psicólogo (UC-09 por ADM e ATD). (Explícito no diagrama.) 

• RF-04 — Gestão de agenda, consultas e lista de espera: O sistema deve permitir definir disponibilidade (UC-10 por PSI), agendar consulta (UC-11 por ADM, PSI e ATD), confirmar agendamento (UC-12 por PSI e ATD), cancelar agendamento (UC-13 por PSI, ATD e PAC), consultar agenda (UC-14 por PSI, ATD e PAC) e gerenciar lista de espera (UC-18 por ATD e PAC, estendendo UC-11). (Explícito no diagrama; a associação de PAC a UC-11 não consta no diagrama.) 

• RF-05 — Atendimento, histórico e consulta própria: O sistema deve permitir ao PSI registrar atendimento (UC-15) e consultar histórico de atendimentos (UC-16), além de permitir ao PAC consultar informações próprias (UC-17). (Explícito no diagrama.)

 • RF-06 — Envio de notificações: O sistema deve enviar notificações (UC-19) integrando-se ao Serviço Externo (e-mail) (SEX), como extensão de UC-13. (Explícito no diagrama.)

 • RF-07 — Processos internos de auditoria e verificação: O sistema deve executar o registro de auditoria (UC-20) e a verificação de disponibilidade e conflitos (UC-21) como casos de uso internos. (Explícito no diagrama.)







Requisitos Não Funcionais (RNF) 

• RNF-01 — Controle de acesso e segregação de funções: A plataforma deve restringir o acesso a cada caso de uso conforme o papel do ator (ADM, PSI, ATD, PAC), protegendo operações administrativas e dados clínicos. 

• RNF-02 — Rastreabilidade de operações: Os registros gerados em UC-20 devem ser armazenados de forma íntegra para suportar a consulta de auditoria em UC-05. 

• RNF-03 — Confiabilidade na verificação de conflitos: A checagem de disponibilidade e conflitos (UC-21) deve ser executada de modo consistente durante o agendamento (UC-11) para evitar sobreposição de horários.

 • RNF-04 — Integração externa com e-mail: A comunicação com SEX em UC-19 deve ser tratada de forma a não comprometer a estabilidade das demais operações da plataforma.







3.3 Regras de Negócio (RN)

• RN-01 — Herança do papel de usuário: Todo ADM, PSI, ATD e PAC especializa USR, herdando a relação com esse ator base no diagrama. (Explícito.)

 • RN-02 — Verificação obrigatória no agendamento: A execução de UC-11 inclui obrigatoriamente UC-21 («include»), condicionando o agendamento à verificação de disponibilidade e conflitos. (Explícito.) 

• RN-03 — Auditoria obrigatória nos casos incluídos: UC-20 é obrigatoriamente incluído («include») em UC-01, UC-03, UC-04, UC-11 e UC-13. (Explícito; UC-15 e UC-16 não possuem «include» para UC-20 no diagrama.) 

• RN-04 — Extensões de lista de espera e notificação: UC-18 estende UC-11 e UC-19 estende UC-13 («extend»), indicando fluxos complementares a esses casos de uso. (Explícito.) 

• RN-05 — Separação de responsabilidades entre atores: Apenas PSI está associado a UC-15 e UC-16, enquanto PAC acessa UC-17 e não possui associação direta com UC-11 ou UC-15 no diagrama. (Explícito.)


## Decisões e justificativas
A estrutura do diagrama reflete escolhas de modelagem voltadas à clareza de responsabilidades e à organização das dependências entre funcionalidades:

• Generalização a partir de USR: Agrupar ADM, PSI, ATD e PAC como especializações de USR evita repetir ligações comuns na base do modelo e representa a hierarquia de papéis de forma direta.

• Separação entre perfis operacionais, clínicos, administrativos e pacientes: Distribuir as associações entre ADM, PSI, ATD e PAC delimita o que cada ator faz no sistema — por exemplo, mantendo o registro e o histórico de atendimentos (UC-15 e UC-16) exclusivos do PSI e o gerenciamento de usuários e permissões (UC-03 e UC-04) com o ADM. 

• Uso de «include» para UC-20 e UC-21 e marcação interno: Tratar o registro de auditoria (UC-20) e a verificação de disponibilidade e conflitos (UC-21) como casos de uso internos incluídos evita duplicar essas etapas em vários fluxos e deixa explícito que são dependências obrigatórias dos casos de uso aos quais se ligam.

• Uso de «extend» em UC-18 e UC-19: Modelar a lista de espera (UC-18) como extensão de UC-11 e o envio de notificação (UC-19) como extensão de UC-13 separa comportamentos complementares do fluxo principal desses casos de uso.

• Classificação critico em sete casos de uso: Destacar UC-01, UC-03, UC-04, UC-11, UC-13, UC-15 e UC-19 ajuda a identificar, já na modelagem, os pontos de maior sensibilidade do sistema para priorização de análise e testes.

