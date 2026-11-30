# Mapeamento classe ↔ tabela

## Classes e associações

| Classe / associação | Tabela | Estratégia |
|---|---|---|
| Usuario | usuario | Entidade → tabela |
| Perfil | perfil | Entidade → tabela |
| Permissao | permissao | Entidade → tabela |
| associação Usuario-Perfil (possui) | usuario_perfil | Associação N:N → tabela associativa |
| associação Perfil-Permissao (concede) | perfil_permissao | Associação N:N → tabela associativa |
| Psicologo | psicologo | Subclasse → tabela por subclasse (PK = FK para usuario) |
| AreaAtuacao | area_atuacao | Entidade → tabela |
| associação Psicologo-AreaAtuacao (atua em) | psicologo_area_atuacao | Associação N:N → tabela associativa |
| Paciente | paciente | Entidade → tabela |
| Vinculo | vinculo | Classe de associação → tabela associativa com atributos |
| Disponibilidade | disponibilidade | Parte de composição → tabela com FK CASCADE |
| Agendamento | agendamento | Entidade → tabela |
| Atendimento | atendimento | Parte de composição → tabela com FK UK CASCADE |
| AnotacaoAtendimento | anotacao_atendimento | Parte de composição → tabela com FK CASCADE |
| RegistroAuditoria | registro_auditoria | Entidade imutável → tabela somente inserção |
| ListaEspera | lista_espera | Entidade → tabela |
| Notificacao | notificacao | Entidade → tabela |

### Elementos sem tabela

| Elemento | Motivo |
|---|---|
| ServicoNotificacao | Interface (comportamento, sem estado persistente) |
| NotificacaoEmail | Implementação de integração (sem estado persistente) |
| StatusUsuario | Enumeração → `VARCHAR` + `CHECK` na coluna que a usa |
| StatusPaciente | Enumeração → `VARCHAR` + `CHECK` na coluna que a usa |
| StatusVinculo | Enumeração → `VARCHAR` + `CHECK` na coluna que a usa |
| StatusAgendamento | Enumeração → `VARCHAR` + `CHECK` na coluna que a usa |
| StatusListaEspera | Enumeração → `VARCHAR` + `CHECK` na coluna que a usa |
| TipoNotificacao | Enumeração → `VARCHAR` + `CHECK` na coluna que a usa |
| CanalNotificacao | Enumeração → `VARCHAR` + `CHECK` na coluna que a usa |
| DiaSemana | Enumeração → `VARCHAR` + `CHECK` na coluna que a usa |

## Atributos e colunas

| Classe | Atributo / associação | Tabela | Coluna | Tipo SQL |
|---|---|---|---|---|
| Usuario | id | usuario | id | CHAR(36) |
| Usuario | nome | usuario | nome | VARCHAR(120) |
| Usuario | email | usuario | email | VARCHAR(160) |
| Usuario | senhaHash | usuario | senha_hash | VARCHAR(255) |
| Usuario | status | usuario | status | VARCHAR(10) |
| Usuario | tentativasFalhas | usuario | tentativas_falhas | INT |
| Usuario | ultimoLoginEm | usuario | ultimo_login_em | DATETIME |
| Usuario | criadoEm | usuario | criado_em | DATETIME |
| Perfil | id | perfil | id | INT |
| Perfil | nome | perfil | nome | VARCHAR(60) |
| Perfil | descricao | perfil | descricao | VARCHAR(255) |
| Permissao | id | permissao | id | INT |
| Permissao | codigo | permissao | codigo | VARCHAR(80) |
| Permissao | recurso | permissao | recurso | VARCHAR(60) |
| Permissao | acao | permissao | acao | VARCHAR(30) |
| Permissao | descricao | permissao | descricao | VARCHAR(255) |
| associação Usuario-Perfil (possui) | Usuario "0..*" -- "1..*" Perfil | usuario_perfil | usuario_id | CHAR(36) |
| associação Usuario-Perfil (possui) | Usuario "0..*" -- "1..*" Perfil | usuario_perfil | perfil_id | INT |
| associação Perfil-Permissao (concede) | Perfil "0..*" -- "0..*" Permissao | perfil_permissao | perfil_id | INT |
| associação Perfil-Permissao (concede) | Perfil "0..*" -- "0..*" Permissao | perfil_permissao | permissao_id | INT |
| Psicologo | Usuario <\|-- Psicologo | psicologo | usuario_id | CHAR(36) |
| Psicologo | registroProfissional | psicologo | registro_profissional | VARCHAR(30) |
| Psicologo | apresentacao | psicologo | apresentacao | VARCHAR(2000) |
| AreaAtuacao | id | area_atuacao | id | INT |
| AreaAtuacao | nome | area_atuacao | nome | VARCHAR(80) |
| AreaAtuacao | descricao | area_atuacao | descricao | VARCHAR(255) |
| associação Psicologo-AreaAtuacao (atua em) | Psicologo "0..*" -- "1..*" AreaAtuacao | psicologo_area_atuacao | psicologo_id | CHAR(36) |
| associação Psicologo-AreaAtuacao (atua em) | Psicologo "0..*" -- "1..*" AreaAtuacao | psicologo_area_atuacao | area_atuacao_id | INT |
| Paciente | id | paciente | id | CHAR(36) |
| Paciente | nome | paciente | nome | VARCHAR(120) |
| Paciente | email | paciente | email | VARCHAR(160) |
| Paciente | telefone | paciente | telefone | VARCHAR(20) |
| Paciente | dataNascimento | paciente | data_nascimento | DATE |
| Paciente | status | paciente | status | VARCHAR(10) |
| Paciente | Paciente "0..1" -- "0..1" Usuario | paciente | usuario_id | CHAR(36) |
| Vinculo | id | vinculo | id | CHAR(36) |
| Vinculo | Psicologo "1" -- "0..*" Vinculo | vinculo | psicologo_id | CHAR(36) |
| Vinculo | Paciente "1" -- "0..*" Vinculo | vinculo | paciente_id | CHAR(36) |
| Vinculo | dataInicio | vinculo | data_inicio | DATE |
| Vinculo | dataFim | vinculo | data_fim | DATE |
| Vinculo | status | vinculo | status | VARCHAR(10) |
| Disponibilidade | id | disponibilidade | id | INT |
| Disponibilidade | Psicologo "1" *-- "0..*" Disponibilidade | disponibilidade | psicologo_id | CHAR(36) |
| Disponibilidade | diaSemana | disponibilidade | dia_semana | VARCHAR(3) |
| Disponibilidade | horaInicio | disponibilidade | hora_inicio | TIME |
| Disponibilidade | horaFim | disponibilidade | hora_fim | TIME |
| Disponibilidade | vigenteDe | disponibilidade | vigente_de | DATE |
| Disponibilidade | vigenteAte | disponibilidade | vigente_ate | DATE |
| Agendamento | id | agendamento | id | CHAR(36) |
| Agendamento | Psicologo "1" -- "0..*" Agendamento | agendamento | psicologo_id | CHAR(36) |
| Agendamento | Paciente "1" -- "0..*" Agendamento | agendamento | paciente_id | CHAR(36) |
| Agendamento | inicio | agendamento | inicio | DATETIME |
| Agendamento | fim | agendamento | fim | DATETIME |
| Agendamento | status | agendamento | status | VARCHAR(10) |
| Agendamento | motivoCancelamento | agendamento | motivo_cancelamento | VARCHAR(255) |
| Agendamento | criadoEm | agendamento | criado_em | DATETIME |
| Atendimento | id | atendimento | id | CHAR(36) |
| Atendimento | Agendamento "1" *-- "0..1" Atendimento | atendimento | agendamento_id | CHAR(36) |
| Atendimento | realizadoEm | atendimento | realizado_em | DATETIME |
| Atendimento | duracaoMin | atendimento | duracao_min | INT |
| Atendimento | resumoConceitual | atendimento | resumo_conceitual | VARCHAR(1000) |
| AnotacaoAtendimento | id | anotacao_atendimento | id | CHAR(36) |
| AnotacaoAtendimento | Atendimento "1" *-- "0..*" AnotacaoAtendimento | anotacao_atendimento | atendimento_id | CHAR(36) |
| AnotacaoAtendimento | AnotacaoAtendimento "0..*" --> "1" Psicologo | anotacao_atendimento | psicologo_id | CHAR(36) |
| AnotacaoAtendimento | texto | anotacao_atendimento | texto | TEXT |
| AnotacaoAtendimento | sigilosa | anotacao_atendimento | sigilosa | BOOLEAN |
| AnotacaoAtendimento | criadaEm | anotacao_atendimento | criada_em | DATETIME |
| RegistroAuditoria | id | registro_auditoria | id | CHAR(36) |
| RegistroAuditoria | Usuario "0..1" -- "0..*" RegistroAuditoria | registro_auditoria | usuario_id | CHAR(36) |
| RegistroAuditoria | acao | registro_auditoria | acao | VARCHAR(60) |
| RegistroAuditoria | entidade | registro_auditoria | entidade | VARCHAR(60) |
| RegistroAuditoria | entidadeId | registro_auditoria | entidade_id | VARCHAR(64) |
| RegistroAuditoria | detalhe | registro_auditoria | detalhe | VARCHAR(1000) |
| RegistroAuditoria | origemIp | registro_auditoria | origem_ip | VARCHAR(45) |
| RegistroAuditoria | ocorridoEm | registro_auditoria | ocorrido_em | DATETIME |
| ListaEspera | id | lista_espera | id | CHAR(36) |
| ListaEspera | Paciente "1" -- "0..*" ListaEspera | lista_espera | paciente_id | CHAR(36) |
| ListaEspera | Psicologo "1" -- "0..*" ListaEspera | lista_espera | psicologo_id | CHAR(36) |
| ListaEspera | periodoPreferido | lista_espera | periodo_preferido | VARCHAR(60) |
| ListaEspera | status | lista_espera | status | VARCHAR(10) |
| ListaEspera | criadaEm | lista_espera | criada_em | DATETIME |
| Notificacao | id | notificacao | id | CHAR(36) |
| Notificacao | Notificacao "0..*" --> "1" Paciente (destinatario) | notificacao | paciente_id | CHAR(36) |
| Notificacao | Agendamento "0..1" -- "0..*" Notificacao | notificacao | agendamento_id | CHAR(36) |
| Notificacao | tipo | notificacao | tipo | VARCHAR(20) |
| Notificacao | canal | notificacao | canal | VARCHAR(10) |
| Notificacao | mensagem | notificacao | mensagem | VARCHAR(1000) |
| Notificacao | enviadaEm | notificacao | enviada_em | DATETIME |
| Notificacao | entregue | notificacao | entregue | BOOLEAN |

## Decisões e justificativas

- Tratamento de Associações Muitos-para-Muitos (N:N): As associações complexas entre Usuario-Perfil, Perfil-Permissao e Psicologo-AreaAtuacao foram mapeadas por meio de tabelas associativas físicas de usuario_perfil, perfil_permissao e psicologo_area_atuacao. Essa decisão assegura a normalização adequada do banco de dados relacional e permite mapear coleções bidirecionais de forma limpa.

- Classes de Associação com Atributos: O relacionamento entre Psicologo e Paciente carrega informações vitais sobre o histórico e vigência da relação clínica em dataInicio, dataFim, status. Por essa razão, foi modelada como uma tabela de associação independente, permitindo rastrear o ciclo de vida do atendimento terapêutico com atributos próprios.

- Composições e Ciclo de Vida Dependentes: Entidades fortemente dependentes, como Disponibilidade, Atendimento e AnotacaoAtendimento, foram mapeadas com restrições de exclusão em cascata, em ON DELETE CASCADE, ou chaves únicas restritas (UNIQUE). Isso reflete fielmente o conceito de composição orientado a objetos, garantindo que registros dependentes não fiquem órfãos no banco.

- Persistência de Enumerações via VARCHAR e CHECK: Os tipos enumerados do domínio como StatusUsuario, StatusAgendamento, DiaSemana, etc. Assim, foram traduzidos para colunas VARCHAR validadas por restrições CHECK no SGBD. Essa escolha garante performance nas consultas relacionais, legibilidade direta dos dados salvos e rigidez contra estados inválidos.

- Padronização de Identificadores e Colunas: Adotou-se o tipo CHAR(36) para chaves primárias baseadas em identificadores universais nas entidades principais de Usuario, Paciente, Agendamento, etc. Prevenindo assim, colisões em ambientes distribuídos. Além disso, aplicou-se rigorosamente a convenção de nomenclatura em snake_case para tabelas e colunas, preservando o padrão corporativo de bancos relacionais.
