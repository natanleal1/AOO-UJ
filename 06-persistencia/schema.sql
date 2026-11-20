-- Plataforma para Psicólogos - DDL MySQL 8 (8.0.16+ por causa dos CHECK)
-- Derivado de 03-estrutura/classes-dominio.md. Somente dados fictícios.
-- Senhas: apenas senha_hash. Exclusão lógica por status (usuario, paciente; psicologo via usuario.status).

CREATE DATABASE IF NOT EXISTS plataforma_psicologos CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE plataforma_psicologos;

-- Usuario
CREATE TABLE usuario (
  id CHAR(36) NOT NULL,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  senha_hash VARCHAR(255) NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'PENDENTE',
  tentativas_falhas INT NOT NULL DEFAULT 0,
  ultimo_login_em DATETIME NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_usuario PRIMARY KEY (id),
  CONSTRAINT uk_usuario_email UNIQUE (email),
  CONSTRAINT ck_usuario_status CHECK (status IN ('PENDENTE', 'ATIVO', 'BLOQUEADO', 'INATIVO')),
  CONSTRAINT ck_usuario_tentativas CHECK (tentativas_falhas >= 0)
) ENGINE=InnoDB;

-- Perfil
CREATE TABLE perfil (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(60) NOT NULL,
  descricao VARCHAR(255) NULL,
  CONSTRAINT pk_perfil PRIMARY KEY (id),
  CONSTRAINT uk_perfil_nome UNIQUE (nome)
) ENGINE=InnoDB;

-- Permissao
CREATE TABLE permissao (
  id INT NOT NULL AUTO_INCREMENT,
  codigo VARCHAR(80) NOT NULL,
  recurso VARCHAR(60) NOT NULL,
  acao VARCHAR(30) NOT NULL,
  descricao VARCHAR(255) NULL,
  CONSTRAINT pk_permissao PRIMARY KEY (id),
  CONSTRAINT uk_permissao_codigo UNIQUE (codigo)
) ENGINE=InnoDB;

-- associação Usuario-Perfil (possui)
CREATE TABLE usuario_perfil (
  usuario_id CHAR(36) NOT NULL,
  perfil_id INT NOT NULL,
  CONSTRAINT pk_usuario_perfil PRIMARY KEY (usuario_id, perfil_id),
  CONSTRAINT fk_usuario_perfil_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_usuario_perfil_perfil FOREIGN KEY (perfil_id) REFERENCES perfil (id) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

-- associação Perfil-Permissao (concede)
CREATE TABLE perfil_permissao (
  perfil_id INT NOT NULL,
  permissao_id INT NOT NULL,
  CONSTRAINT pk_perfil_permissao PRIMARY KEY (perfil_id, permissao_id),
  CONSTRAINT fk_perfil_permissao_perfil FOREIGN KEY (perfil_id) REFERENCES perfil (id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_perfil_permissao_permissao FOREIGN KEY (permissao_id) REFERENCES permissao (id) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

-- Psicologo
CREATE TABLE psicologo (
  usuario_id CHAR(36) NOT NULL,
  registro_profissional VARCHAR(30) NOT NULL,
  apresentacao VARCHAR(2000) NULL,
  CONSTRAINT pk_psicologo PRIMARY KEY (usuario_id),
  CONSTRAINT uk_psicologo_registro_profissional UNIQUE (registro_profissional),
  CONSTRAINT fk_psicologo_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

-- AreaAtuacao
CREATE TABLE area_atuacao (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(80) NOT NULL,
  descricao VARCHAR(255) NULL,
  CONSTRAINT pk_area_atuacao PRIMARY KEY (id),
  CONSTRAINT uk_area_atuacao_nome UNIQUE (nome)
) ENGINE=InnoDB;

-- associação Psicologo-AreaAtuacao (atua em)
CREATE TABLE psicologo_area_atuacao (
  psicologo_id CHAR(36) NOT NULL,
  area_atuacao_id INT NOT NULL,
  CONSTRAINT pk_psicologo_area_atuacao PRIMARY KEY (psicologo_id, area_atuacao_id),
  CONSTRAINT fk_psicologo_area_atuacao_psicologo FOREIGN KEY (psicologo_id) REFERENCES psicologo (usuario_id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_psicologo_area_atuacao_area_atuacao FOREIGN KEY (area_atuacao_id) REFERENCES area_atuacao (id) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

-- Paciente
CREATE TABLE paciente (
  id CHAR(36) NOT NULL,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NULL,
  telefone VARCHAR(20) NULL,
  data_nascimento DATE NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'ATIVO',
  usuario_id CHAR(36) NULL,
  CONSTRAINT pk_paciente PRIMARY KEY (id),
  CONSTRAINT uk_paciente_usuario_id UNIQUE (usuario_id),
  CONSTRAINT fk_paciente_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT ck_paciente_status CHECK (status IN ('ATIVO', 'INATIVO'))
) ENGINE=InnoDB;

-- Vinculo
CREATE TABLE vinculo (
  id CHAR(36) NOT NULL,
  psicologo_id CHAR(36) NOT NULL,
  paciente_id CHAR(36) NOT NULL,
  data_inicio DATE NOT NULL,
  data_fim DATE NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'ATIVO',
  CONSTRAINT pk_vinculo PRIMARY KEY (id),
  CONSTRAINT fk_vinculo_psicologo FOREIGN KEY (psicologo_id) REFERENCES psicologo (usuario_id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_vinculo_paciente FOREIGN KEY (paciente_id) REFERENCES paciente (id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT ck_vinculo_status CHECK (status IN ('ATIVO', 'ENCERRADO')),
  CONSTRAINT ck_vinculo_datas CHECK (data_fim IS NULL OR data_fim >= data_inicio)
) ENGINE=InnoDB;

-- Disponibilidade
CREATE TABLE disponibilidade (
  id INT NOT NULL AUTO_INCREMENT,
  psicologo_id CHAR(36) NOT NULL,
  dia_semana VARCHAR(3) NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fim TIME NOT NULL,
  vigente_de DATE NOT NULL,
  vigente_ate DATE NULL,
  CONSTRAINT pk_disponibilidade PRIMARY KEY (id),
  CONSTRAINT fk_disponibilidade_psicologo FOREIGN KEY (psicologo_id) REFERENCES psicologo (usuario_id) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT ck_disp_dia CHECK (dia_semana IN ('SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM')),
  CONSTRAINT ck_disp_horas CHECK (hora_fim > hora_inicio),
  CONSTRAINT ck_disp_vigencia CHECK (vigente_ate IS NULL OR vigente_ate >= vigente_de)
) ENGINE=InnoDB;

-- Agendamento
CREATE TABLE agendamento (
  id CHAR(36) NOT NULL,
  psicologo_id CHAR(36) NOT NULL,
  paciente_id CHAR(36) NOT NULL,
  inicio DATETIME NOT NULL,
  fim DATETIME NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'SOLICITADO',
  motivo_cancelamento VARCHAR(255) NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_agendamento PRIMARY KEY (id),
  CONSTRAINT fk_agendamento_psicologo FOREIGN KEY (psicologo_id) REFERENCES psicologo (usuario_id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_agendamento_paciente FOREIGN KEY (paciente_id) REFERENCES paciente (id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT ck_agend_status CHECK (status IN ('SOLICITADO', 'CONFIRMADO', 'CANCELADO', 'CONCLUIDO', 'FALTOU')),
  CONSTRAINT ck_agend_periodo CHECK (fim > inicio),
  CONSTRAINT ck_agend_motivo CHECK (status <> 'CANCELADO' OR motivo_cancelamento IS NOT NULL)
) ENGINE=InnoDB;

-- Atendimento
CREATE TABLE atendimento (
  id CHAR(36) NOT NULL,
  agendamento_id CHAR(36) NOT NULL,
  realizado_em DATETIME NOT NULL,
  duracao_min INT NOT NULL,
  resumo_conceitual VARCHAR(1000) NULL,
  CONSTRAINT pk_atendimento PRIMARY KEY (id),
  CONSTRAINT uk_atendimento_agendamento_id UNIQUE (agendamento_id),
  CONSTRAINT fk_atendimento_agendamento FOREIGN KEY (agendamento_id) REFERENCES agendamento (id) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT ck_atend_duracao CHECK (duracao_min > 0)
) ENGINE=InnoDB;

-- AnotacaoAtendimento
CREATE TABLE anotacao_atendimento (
  id CHAR(36) NOT NULL,
  atendimento_id CHAR(36) NOT NULL,
  psicologo_id CHAR(36) NOT NULL,
  texto TEXT NOT NULL,
  sigilosa BOOLEAN NOT NULL DEFAULT FALSE,
  criada_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_anotacao_atendimento PRIMARY KEY (id),
  CONSTRAINT fk_anotacao_atendimento_atendimento FOREIGN KEY (atendimento_id) REFERENCES atendimento (id) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT fk_anotacao_atendimento_psicologo FOREIGN KEY (psicologo_id) REFERENCES psicologo (usuario_id) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

-- RegistroAuditoria
CREATE TABLE registro_auditoria (
  id CHAR(36) NOT NULL,
  usuario_id CHAR(36) NULL,
  acao VARCHAR(60) NOT NULL,
  entidade VARCHAR(60) NOT NULL,
  entidade_id VARCHAR(64) NULL,
  detalhe VARCHAR(1000) NULL,
  origem_ip VARCHAR(45) NULL,
  ocorrido_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_registro_auditoria PRIMARY KEY (id),
  CONSTRAINT fk_registro_auditoria_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

-- ListaEspera
CREATE TABLE lista_espera (
  id CHAR(36) NOT NULL,
  paciente_id CHAR(36) NOT NULL,
  psicologo_id CHAR(36) NOT NULL,
  periodo_preferido VARCHAR(60) NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'AGUARDANDO',
  criada_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_lista_espera PRIMARY KEY (id),
  CONSTRAINT fk_lista_espera_paciente FOREIGN KEY (paciente_id) REFERENCES paciente (id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_lista_espera_psicologo FOREIGN KEY (psicologo_id) REFERENCES psicologo (usuario_id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT ck_espera_status CHECK (status IN ('AGUARDANDO', 'NOTIFICADO', 'ATENDIDO', 'EXPIRADO'))
) ENGINE=InnoDB;

-- Notificacao
CREATE TABLE notificacao (
  id CHAR(36) NOT NULL,
  paciente_id CHAR(36) NOT NULL,
  agendamento_id CHAR(36) NULL,
  tipo VARCHAR(20) NOT NULL,
  canal VARCHAR(10) NOT NULL DEFAULT 'EMAIL',
  mensagem VARCHAR(1000) NOT NULL,
  enviada_em DATETIME NULL,
  entregue BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT pk_notificacao PRIMARY KEY (id),
  CONSTRAINT fk_notificacao_paciente FOREIGN KEY (paciente_id) REFERENCES paciente (id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_notificacao_agendamento FOREIGN KEY (agendamento_id) REFERENCES agendamento (id) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT ck_notif_tipo CHECK (tipo IN ('LEMBRETE_CONSULTA', 'CONFIRMACAO', 'VAGA_DISPONIVEL')),
  CONSTRAINT ck_notif_canal CHECK (canal IN ('EMAIL'))
) ENGINE=InnoDB;

-- Índices de apoio às regras de agenda, lista de espera e auditoria
CREATE INDEX ix_vinculo_par_status ON vinculo (psicologo_id, paciente_id, status);
CREATE INDEX ix_agend_psicologo_inicio ON agendamento (psicologo_id, inicio);
CREATE INDEX ix_agend_paciente ON agendamento (paciente_id);
CREATE INDEX ix_disp_psicologo_dia ON disponibilidade (psicologo_id, dia_semana);
CREATE INDEX ix_espera_psicologo_status ON lista_espera (psicologo_id, status, criada_em);
CREATE INDEX ix_auditoria_ocorrido ON registro_auditoria (ocorrido_em);
CREATE INDEX ix_auditoria_entidade ON registro_auditoria (entidade, entidade_id);

-- registro_auditoria é somente inserção: bloqueia UPDATE e DELETE
DELIMITER $$
CREATE TRIGGER trg_auditoria_sem_update BEFORE UPDATE ON registro_auditoria
FOR EACH ROW SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'registro_auditoria e imutavel';$$
CREATE TRIGGER trg_auditoria_sem_delete BEFORE DELETE ON registro_auditoria
FOR EACH ROW SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'registro_auditoria e imutavel';$$
DELIMITER ;
