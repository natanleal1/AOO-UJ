# Diagrama de classes de domínio
Notação: UML — Diagrama de classes

## Diagrama
```mermaid
classDiagram
direction TB

%% ================= ENUMERAÇÕES =================
class StatusUsuario {
  <<enumeration>>
  PENDENTE
  ATIVO
  BLOQUEADO
  INATIVO
}
class StatusPaciente {
  <<enumeration>>
  ATIVO
  INATIVO
}
class StatusVinculo {
  <<enumeration>>
  ATIVO
  ENCERRADO
}
class StatusAgendamento {
  <<enumeration>>
  SOLICITADO
  CONFIRMADO
  CANCELADO
  CONCLUIDO
  FALTOU
}
class StatusListaEspera {
  <<enumeration>>
  AGUARDANDO
  NOTIFICADO
  ATENDIDO
  EXPIRADO
}
class TipoNotificacao {
  <<enumeration>>
  LEMBRETE_CONSULTA
  CONFIRMACAO
  VAGA_DISPONIVEL
}
class CanalNotificacao {
  <<enumeration>>
  EMAIL
}
class DiaSemana {
  <<enumeration>>
  SEG
  TER
  QUA
  QUI
  SEX
  SAB
  DOM
}

%% ================= IDENTIDADE E ACESSO =================
class Usuario {
  -id: UUID
  -nome: String
  -email: String
  -senhaHash: String
  -status: StatusUsuario
  -tentativasFalhas: int
  -ultimoLoginEm: DateTime
  -criadoEm: DateTime
  +autenticar(senha: String) boolean
  +alterarSenha(atual: String, nova: String) void
  +ativar() void
  +bloquear() void
  +inativar() void
  +possuiPermissao(codigo: String) boolean
}
class Perfil {
  -id: int
  -nome: String
  -descricao: String
  +adicionarPermissao(p: Permissao) void
  +removerPermissao(p: Permissao) void
}
class Permissao {
  -id: int
  -codigo: String
  -recurso: String
  -acao: String
  -descricao: String
}
Usuario "0..*" -- "1..*" Perfil : possui
Perfil "0..*" -- "0..*" Permissao : concede

note for Usuario "Senha nunca em texto puro: apenas hash com salt (bcrypt ou Argon2), sem getter.\nAdministrador e Atendente sao Perfis, nao subclasses: nao tem atributos ou comportamento proprios que justifiquem heranca."

%% ================= PROFISSIONAIS E CLIENTES =================
class Psicologo {
  -registroProfissional: String
  -apresentacao: String
  +adicionarArea(a: AreaAtuacao) void
  +definirDisponibilidade(d: Disponibilidade) void
  +estaDisponivel(inicio: DateTime, fim: DateTime) boolean
  +listarPacientesVinculados() List~Paciente~
}
class AreaAtuacao {
  -id: int
  -nome: String
  -descricao: String
}
class Paciente {
  -id: UUID
  -nome: String
  -email: String
  -telefone: String
  -dataNascimento: Date
  -status: StatusPaciente
  +inativar() void
  +reativar() void
  +possuiVinculoAtivoCom(p: Psicologo) boolean
}
class Vinculo {
  -id: UUID
  -dataInicio: Date
  -dataFim: Date
  -status: StatusVinculo
  +encerrar(data: Date) void
}
Usuario <|-- Psicologo
Psicologo "0..*" -- "1..*" AreaAtuacao : atua em
Psicologo "1" -- "0..*" Vinculo : atende
Paciente "1" -- "0..*" Vinculo : e atendido
Paciente "0..1" -- "0..1" Usuario : acesso proprio

note for Vinculo "Classe de associacao entre Psicologo e Paciente (N:N). Vira tabela associativa no DER."
note for Paciente "Somente dados administrativos ficticios. Nenhum dado real de paciente."

%% ================= AGENDA =================
class Disponibilidade {
  -id: int
  -diaSemana: DiaSemana
  -horaInicio: Time
  -horaFim: Time
  -vigenteDe: Date
  -vigenteAte: Date
  +cobre(inicio: DateTime, fim: DateTime) boolean
}
class Agendamento {
  -id: UUID
  -inicio: DateTime
  -fim: DateTime
  -status: StatusAgendamento
  -motivoCancelamento: String
  -criadoEm: DateTime
  +confirmar() void
  +cancelar(motivo: String) void
  +concluir() void
  +marcarFalta() void
  +conflitaCom(outro: Agendamento) boolean
}
Psicologo "1" *-- "0..*" Disponibilidade : define
Psicologo "1" -- "0..*" Agendamento : atende
Paciente "1" -- "0..*" Agendamento : participa

note for Agendamento "Regras (numerar como RN-xxx no catalogo):\n- exige Vinculo ATIVO entre Psicologo e Paciente\n- nao pode conflitar com outro agendamento do mesmo Psicologo\n- deve estar dentro de uma Disponibilidade"

%% ================= ATENDIMENTO =================
class Atendimento {
  -id: UUID
  -realizadoEm: DateTime
  -duracaoMin: int
  -resumoConceitual: String
  +registrarAnotacao(texto: String, sigilosa: boolean) AnotacaoAtendimento
  +encerrar() void
}
class AnotacaoAtendimento {
  -id: UUID
  -texto: String
  -sigilosa: boolean
  -criadaEm: DateTime
}
Agendamento "1" *-- "0..1" Atendimento : gera
Atendimento "1" *-- "0..*" AnotacaoAtendimento : historico
AnotacaoAtendimento "0..*" --> "1" Psicologo : escrita por

%% ================= AUDITORIA =================
class RegistroAuditoria {
  -id: UUID
  -acao: String
  -entidade: String
  -entidadeId: String
  -detalhe: String
  -origemIp: String
  -ocorridoEm: DateTime
}
Usuario "0..1" -- "0..*" RegistroAuditoria : executa

note for RegistroAuditoria "Somente insercao (imutavel): sem operacoes de alteracao ou exclusao.\nUsuario 0..1 pois ha eventos sem usuario identificado (ex.: login falho com e-mail inexistente)."

%% ================= INOVAÇÃO: LISTA DE ESPERA + NOTIFICAÇÃO =================
class ListaEspera {
  -id: UUID
  -periodoPreferido: String
  -status: StatusListaEspera
  -criadaEm: DateTime
  +notificarVaga(vaga: Agendamento) void
  +atender(a: Agendamento) void
  +expirar() void
}
class Notificacao {
  -id: UUID
  -tipo: TipoNotificacao
  -canal: CanalNotificacao
  -mensagem: String
  -enviadaEm: DateTime
  -entregue: boolean
  +marcarEntregue() void
}
class ServicoNotificacao {
  <<interface>>
  +enviar(n: Notificacao) boolean
}
class NotificacaoEmail {
  +enviar(n: Notificacao) boolean
}
Paciente "1" -- "0..*" ListaEspera : aguarda
Psicologo "1" -- "0..*" ListaEspera : vaga com
Notificacao "0..*" --> "1" Paciente : destinatario
Agendamento "0..1" -- "0..*" Notificacao : dispara
ServicoNotificacao <|.. NotificacaoEmail
ListaEspera ..> ServicoNotificacao : usa

note for ServicoNotificacao "Ator externo: Servico externo (e-mail).\nPolimorfismo + inversao de dependencia (D do SOLID): o dominio depende da interface, nao do provedor."
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-01, UC-02, UC-03, UC-04, UC-05, UC-06, UC-07, UC-08, UC-09, UC-10, UC-11, UC-12, UC-13, UC-14, UC-15, UC-16, UC-17, UC-18, UC-19, UC-20, UC-21
- Classes/componentes envolvidos: `Usuario`, `Perfil`, `Permissao`, `Psicologo`, `AreaAtuacao`, `Paciente`, `Vinculo`, `Disponibilidade`, `Agendamento`, `Atendimento`, `AnotacaoAtendimento`, `RegistroAuditoria`, `ListaEspera`, `Notificacao`, `ServicoNotificacao`, `NotificacaoEmail`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
