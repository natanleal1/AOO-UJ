# DER lógico
Notação: Diagrama entidade-relacionamento (pé de galinha)

## Diagrama
```mermaid
erDiagram
  usuario {
    CHAR_36 id PK
    VARCHAR_120 nome
    VARCHAR_160 email UK
    VARCHAR_255 senha_hash
    VARCHAR_10 status
    INT tentativas_falhas
    DATETIME ultimo_login_em
    DATETIME criado_em
  }
  perfil {
    INT id PK
    VARCHAR_60 nome UK
    VARCHAR_255 descricao
  }
  permissao {
    INT id PK
    VARCHAR_80 codigo UK
    VARCHAR_60 recurso
    VARCHAR_30 acao
    VARCHAR_255 descricao
  }
  usuario_perfil {
    CHAR_36 usuario_id PK, FK
    INT perfil_id PK, FK
  }
  perfil_permissao {
    INT perfil_id PK, FK
    INT permissao_id PK, FK
  }
  psicologo {
    CHAR_36 usuario_id PK, FK
    VARCHAR_30 registro_profissional UK
    VARCHAR_2000 apresentacao
  }
  area_atuacao {
    INT id PK
    VARCHAR_80 nome UK
    VARCHAR_255 descricao
  }
  psicologo_area_atuacao {
    CHAR_36 psicologo_id PK, FK
    INT area_atuacao_id PK, FK
  }
  paciente {
    CHAR_36 id PK
    VARCHAR_120 nome
    VARCHAR_160 email
    VARCHAR_20 telefone
    DATE data_nascimento
    VARCHAR_10 status
    CHAR_36 usuario_id FK, UK
  }
  vinculo {
    CHAR_36 id PK
    CHAR_36 psicologo_id FK
    CHAR_36 paciente_id FK
    DATE data_inicio
    DATE data_fim
    VARCHAR_10 status
  }
  disponibilidade {
    INT id PK
    CHAR_36 psicologo_id FK
    VARCHAR_3 dia_semana
    TIME hora_inicio
    TIME hora_fim
    DATE vigente_de
    DATE vigente_ate
  }
  agendamento {
    CHAR_36 id PK
    CHAR_36 psicologo_id FK
    CHAR_36 paciente_id FK
    DATETIME inicio
    DATETIME fim
    VARCHAR_10 status
    VARCHAR_255 motivo_cancelamento
    DATETIME criado_em
  }
  atendimento {
    CHAR_36 id PK
    CHAR_36 agendamento_id FK, UK
    DATETIME realizado_em
    INT duracao_min
    VARCHAR_1000 resumo_conceitual
  }
  anotacao_atendimento {
    CHAR_36 id PK
    CHAR_36 atendimento_id FK
    CHAR_36 psicologo_id FK
    TEXT texto
    BOOLEAN sigilosa
    DATETIME criada_em
  }
  registro_auditoria {
    CHAR_36 id PK
    CHAR_36 usuario_id FK
    VARCHAR_60 acao
    VARCHAR_60 entidade
    VARCHAR_64 entidade_id
    VARCHAR_1000 detalhe
    VARCHAR_45 origem_ip
    DATETIME ocorrido_em
  }
  lista_espera {
    CHAR_36 id PK
    CHAR_36 paciente_id FK
    CHAR_36 psicologo_id FK
    VARCHAR_60 periodo_preferido
    VARCHAR_10 status
    DATETIME criada_em
  }
  notificacao {
    CHAR_36 id PK
    CHAR_36 paciente_id FK
    CHAR_36 agendamento_id FK
    VARCHAR_20 tipo
    VARCHAR_10 canal
    VARCHAR_1000 mensagem
    DATETIME enviada_em
    BOOLEAN entregue
  }
  usuario ||--o{ usuario_perfil : "possui"
  perfil ||--o{ usuario_perfil : "atribuido a"
  perfil ||--o{ perfil_permissao : "concede"
  permissao ||--o{ perfil_permissao : "concedida em"
  usuario ||--o| psicologo : "especializa"
  psicologo ||--o{ psicologo_area_atuacao : "atua em"
  area_atuacao ||--o{ psicologo_area_atuacao : "agrupa"
  usuario |o--o| paciente : "acesso proprio"
  psicologo ||--o{ vinculo : "atende"
  paciente ||--o{ vinculo : "e atendido"
  psicologo ||--o{ disponibilidade : "define"
  psicologo ||--o{ agendamento : "atende"
  paciente ||--o{ agendamento : "participa"
  agendamento ||--o| atendimento : "gera"
  atendimento ||--o{ anotacao_atendimento : "historico"
  psicologo ||--o{ anotacao_atendimento : "escreve"
  usuario |o--o{ registro_auditoria : "executa"
  paciente ||--o{ lista_espera : "aguarda"
  psicologo ||--o{ lista_espera : "vaga com"
  paciente ||--o{ notificacao : "destinatario"
  agendamento |o--o{ notificacao : "dispara"
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: - (transversal)
- Classes/componentes envolvidos: `usuario`, `perfil`, `permissao`, `usuario_perfil`, `perfil_permissao`, `psicologo`, `area_atuacao`, `psicologo_area_atuacao`, `paciente`, `vinculo`, `disponibilidade`, `agendamento`, `atendimento`, `anotacao_atendimento`, `registro_auditoria`, `lista_espera`, `notificacao`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
