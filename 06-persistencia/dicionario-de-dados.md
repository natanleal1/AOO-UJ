# Dicionário de dados

Banco: MySQL 8 · Charset `utf8mb4` · DDL em [`schema.sql`](schema.sql). Somente dados fictícios.

## usuario

Origem: `Usuario`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | CHAR(36) | sim | PK | UUID | - | Usuario.id |
| nome | VARCHAR(120) | sim | - | texto | - | Usuario.nome |
| email | VARCHAR(160) | sim | UK | e-mail | Único no sistema | Usuario.email |
| senha_hash | VARCHAR(255) | sim | - | hash bcrypt/Argon2 | Nunca armazenar senha em texto puro | Usuario.senhaHash |
| status | VARCHAR(10) | sim | - | StatusUsuario: PENDENTE, ATIVO, BLOQUEADO, INATIVO | - | Usuario.status |
| tentativas_falhas | INT | sim | - | >= 0 | Ao atingir N tentativas, status = BLOQUEADO | Usuario.tentativasFalhas |
| ultimo_login_em | DATETIME | não | - | data/hora | - | Usuario.ultimoLoginEm |
| criado_em | DATETIME | sim | - | data/hora | - | Usuario.criadoEm |

## perfil

Origem: `Perfil`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | INT | sim | PK | inteiro | - | Perfil.id |
| nome | VARCHAR(60) | sim | UK | texto | - | Perfil.nome |
| descricao | VARCHAR(255) | não | - | texto | - | Perfil.descricao |

## permissao

Origem: `Permissao`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | INT | sim | PK | inteiro | - | Permissao.id |
| codigo | VARCHAR(80) | sim | UK | texto (ex.: AGENDA_CONFIRMAR) | - | Permissao.codigo |
| recurso | VARCHAR(60) | sim | - | texto | - | Permissao.recurso |
| acao | VARCHAR(30) | sim | - | texto | - | Permissao.acao |
| descricao | VARCHAR(255) | não | - | texto | - | Permissao.descricao |

## usuario_perfil

Origem: `associação Usuario-Perfil (possui)`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| usuario_id | CHAR(36) | sim | PK, FK | UUID | Todo usuário tem ao menos 1 perfil (regra de serviço) | Usuario "0..*" -- "1..*" Perfil |
| perfil_id | INT | sim | PK, FK | inteiro | - | Usuario "0..*" -- "1..*" Perfil |

## perfil_permissao

Origem: `associação Perfil-Permissao (concede)`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| perfil_id | INT | sim | PK, FK | inteiro | - | Perfil "0..*" -- "0..*" Permissao |
| permissao_id | INT | sim | PK, FK | inteiro | - | Perfil "0..*" -- "0..*" Permissao |

## psicologo

Origem: `Psicologo`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| usuario_id | CHAR(36) | sim | PK, FK | UUID | Herança Usuario <|-- Psicologo (tabela por subclasse); exclusão lógica via usuario.status | Usuario <\|-- Psicologo |
| registro_profissional | VARCHAR(30) | sim | UK | texto (CRP fictício) | - | Psicologo.registroProfissional |
| apresentacao | VARCHAR(2000) | não | - | texto | - | Psicologo.apresentacao |

## area_atuacao

Origem: `AreaAtuacao`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | INT | sim | PK | inteiro | - | AreaAtuacao.id |
| nome | VARCHAR(80) | sim | UK | texto | - | AreaAtuacao.nome |
| descricao | VARCHAR(255) | não | - | texto | - | AreaAtuacao.descricao |

## psicologo_area_atuacao

Origem: `associação Psicologo-AreaAtuacao (atua em)`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| psicologo_id | CHAR(36) | sim | PK, FK | UUID | Todo psicólogo tem ao menos 1 área (regra de serviço) | Psicologo "0..*" -- "1..*" AreaAtuacao |
| area_atuacao_id | INT | sim | PK, FK | inteiro | - | Psicologo "0..*" -- "1..*" AreaAtuacao |

## paciente

Origem: `Paciente`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | CHAR(36) | sim | PK | UUID | - | Paciente.id |
| nome | VARCHAR(120) | sim | - | texto (fictício) | - | Paciente.nome |
| email | VARCHAR(160) | não | - | e-mail | - | Paciente.email |
| telefone | VARCHAR(20) | não | - | texto | - | Paciente.telefone |
| data_nascimento | DATE | não | - | data | - | Paciente.dataNascimento |
| status | VARCHAR(10) | sim | - | StatusPaciente: ATIVO, INATIVO | Exclusão lógica | Paciente.status |
| usuario_id | CHAR(36) | não | FK, UK | UUID | Acesso próprio opcional (0..1) | Paciente "0..1" -- "0..1" Usuario |

## vinculo

Origem: `Vinculo`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | CHAR(36) | sim | PK | UUID | - | Vinculo.id |
| psicologo_id | CHAR(36) | sim | FK | UUID | - | Psicologo "1" -- "0..*" Vinculo |
| paciente_id | CHAR(36) | sim | FK | UUID | - | Paciente "1" -- "0..*" Vinculo |
| data_inicio | DATE | sim | - | data | - | Vinculo.dataInicio |
| data_fim | DATE | não | - | data | data_fim >= data_inicio | Vinculo.dataFim |
| status | VARCHAR(10) | sim | - | StatusVinculo: ATIVO, ENCERRADO | No máximo um vínculo ATIVO por par (regra de serviço) | Vinculo.status |

## disponibilidade

Origem: `Disponibilidade`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | INT | sim | PK | inteiro | - | Disponibilidade.id |
| psicologo_id | CHAR(36) | sim | FK | UUID | Composição: ON DELETE CASCADE | Psicologo "1" *-- "0..*" Disponibilidade |
| dia_semana | VARCHAR(3) | sim | - | DiaSemana: SEG, TER, QUA, QUI, SEX, SAB, DOM | - | Disponibilidade.diaSemana |
| hora_inicio | TIME | sim | - | hora | - | Disponibilidade.horaInicio |
| hora_fim | TIME | sim | - | hora | hora_fim > hora_inicio | Disponibilidade.horaFim |
| vigente_de | DATE | sim | - | data | - | Disponibilidade.vigenteDe |
| vigente_ate | DATE | não | - | data | vigente_ate >= vigente_de | Disponibilidade.vigenteAte |

## agendamento

Origem: `Agendamento`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | CHAR(36) | sim | PK | UUID | - | Agendamento.id |
| psicologo_id | CHAR(36) | sim | FK | UUID | Sem conflito de horário para o mesmo psicólogo (regra de serviço) | Psicologo "1" -- "0..*" Agendamento |
| paciente_id | CHAR(36) | sim | FK | UUID | Exige Vinculo ATIVO com o psicólogo (regra de serviço) | Paciente "1" -- "0..*" Agendamento |
| inicio | DATETIME | sim | - | data/hora | Dentro de uma Disponibilidade (regra de serviço) | Agendamento.inicio |
| fim | DATETIME | sim | - | data/hora | fim > inicio | Agendamento.fim |
| status | VARCHAR(10) | sim | - | StatusAgendamento: SOLICITADO, CONFIRMADO, CANCELADO, CONCLUIDO, FALTOU | - | Agendamento.status |
| motivo_cancelamento | VARCHAR(255) | não | - | texto | Obrigatório quando status = CANCELADO | Agendamento.motivoCancelamento |
| criado_em | DATETIME | sim | - | data/hora | - | Agendamento.criadoEm |

## atendimento

Origem: `Atendimento`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | CHAR(36) | sim | PK | UUID | - | Atendimento.id |
| agendamento_id | CHAR(36) | sim | FK, UK | UUID | Composição 1 : 0..1 com Agendamento: ON DELETE CASCADE | Agendamento "1" *-- "0..1" Atendimento |
| realizado_em | DATETIME | sim | - | data/hora | - | Atendimento.realizadoEm |
| duracao_min | INT | sim | - | > 0 | - | Atendimento.duracaoMin |
| resumo_conceitual | VARCHAR(1000) | não | - | texto (sem dado clínico real) | - | Atendimento.resumoConceitual |

## anotacao_atendimento

Origem: `AnotacaoAtendimento`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | CHAR(36) | sim | PK | UUID | - | AnotacaoAtendimento.id |
| atendimento_id | CHAR(36) | sim | FK | UUID | Composição: ON DELETE CASCADE | Atendimento "1" *-- "0..*" AnotacaoAtendimento |
| psicologo_id | CHAR(36) | sim | FK | UUID | - | AnotacaoAtendimento "0..*" --> "1" Psicologo |
| texto | TEXT | sim | - | texto | - | AnotacaoAtendimento.texto |
| sigilosa | BOOLEAN | sim | - | verdadeiro/falso | Sigilosa: visível apenas ao psicólogo autor | AnotacaoAtendimento.sigilosa |
| criada_em | DATETIME | sim | - | data/hora | - | AnotacaoAtendimento.criadaEm |

## registro_auditoria

Origem: `RegistroAuditoria`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | CHAR(36) | sim | PK | UUID | - | RegistroAuditoria.id |
| usuario_id | CHAR(36) | não | FK | UUID | Nulo quando não há usuário identificado | Usuario "0..1" -- "0..*" RegistroAuditoria |
| acao | VARCHAR(60) | sim | - | texto (ex.: LOGIN_FALHO) | - | RegistroAuditoria.acao |
| entidade | VARCHAR(60) | sim | - | nome de classe | - | RegistroAuditoria.entidade |
| entidade_id | VARCHAR(64) | não | - | texto | - | RegistroAuditoria.entidadeId |
| detalhe | VARCHAR(1000) | não | - | texto | Nunca conter senha ou dado sigiloso | RegistroAuditoria.detalhe |
| origem_ip | VARCHAR(45) | não | - | IPv4/IPv6 | - | RegistroAuditoria.origemIp |
| ocorrido_em | DATETIME | sim | - | data/hora | Registro imutável (somente INSERT) | RegistroAuditoria.ocorridoEm |

## lista_espera

Origem: `ListaEspera`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | CHAR(36) | sim | PK | UUID | - | ListaEspera.id |
| paciente_id | CHAR(36) | sim | FK | UUID | - | Paciente "1" -- "0..*" ListaEspera |
| psicologo_id | CHAR(36) | sim | FK | UUID | - | Psicologo "1" -- "0..*" ListaEspera |
| periodo_preferido | VARCHAR(60) | não | - | texto (ex.: SEG tarde) | - | ListaEspera.periodoPreferido |
| status | VARCHAR(10) | sim | - | StatusListaEspera: AGUARDANDO, NOTIFICADO, ATENDIDO, EXPIRADO | - | ListaEspera.status |
| criada_em | DATETIME | sim | - | data/hora | Ordem de atendimento da fila | ListaEspera.criadaEm |

## notificacao

Origem: `Notificacao`

| Atributo | Tipo | Obrigatório | Chave | Domínio | Regra | Origem (classe/atributo) |
|---|---|---|---|---|---|---|
| id | CHAR(36) | sim | PK | UUID | - | Notificacao.id |
| paciente_id | CHAR(36) | sim | FK | UUID | - | Notificacao "0..*" --> "1" Paciente (destinatario) |
| agendamento_id | CHAR(36) | não | FK | UUID | - | Agendamento "0..1" -- "0..*" Notificacao |
| tipo | VARCHAR(20) | sim | - | TipoNotificacao: LEMBRETE_CONSULTA, CONFIRMACAO, VAGA_DISPONIVEL | - | Notificacao.tipo |
| canal | VARCHAR(10) | sim | - | CanalNotificacao: EMAIL | - | Notificacao.canal |
| mensagem | VARCHAR(1000) | sim | - | texto | - | Notificacao.mensagem |
| enviada_em | DATETIME | não | - | data/hora | - | Notificacao.enviadaEm |
| entregue | BOOLEAN | sim | - | verdadeiro/falso | - | Notificacao.entregue |
