# Diagrama de classes de domínio
Notação: UML - Diagrama de classes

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
Representar a estrutura estática do domínio do sistema de agendamento de atendimentos psicológicos: quais são as principais classes, seus atributos e operações e como elas se relacionam. O diagrama serve de base para a modelagem do banco de dados, para a implementação das entidades e para o alinhamento do vocabulário entre a equipe de análise, desenvolvimento e o cliente.

## Como ler o diagrama
Cada retângulo é uma classe, dividido em três compartimentos: nome, atributos e operações. As linhas entre as classes são associações; os números nas extremidades indicam a multiplicidade (por exemplo, 1, 0..1 ou 0..*) e os rótulos indicam o papel ou o verbo da relação. Setas com ponta vazada indicam generalização (herança) e linhas tracejadas indicam dependência.
Sugestão de leitura: comece por Agendamento, que ocupa a região central do diagrama. Ele conecta Paciente, Psicologo, Vinculo e Disponibilidade e, a partir dele, é possível seguir para Atendimento, AnotacaoAtendimento, ListaEspera e Notificacao. Depois, leia o bloco de acesso (Usuario, Perfil e Permissao) e, por fim, as classes de serviço e de apoio (ServicoNotificacao, NotificacaoEmail e RegistroAuditoria).


## Relação com o sistema
•	Casos de uso relacionados: UC-01 a UC-21 (todos os casos de uso do sistema).
•	Classes/componentes envolvidos: Usuario, Perfil, Permissao, Psicologo, AreaAtuacao, Paciente, Vinculo, Disponibilidade, Agendamento, Atendimento, AnotacaoAtendimento, RegistroAuditoria, ListaEspera, Notificacao, ServicoNotificacao, NotificacaoEmail.
•	Requisitos funcionais: cadastro e autenticação de usuários; gestão de perfis e permissões; cadastro de psicólogos, pacientes e vínculos; gestão de disponibilidade; agendamento, confirmação e cancelamento; registro de atendimento e anotações; lista de espera; notificações por e-mail.
•	Requisitos não funcionais: segurança (senha armazenada apenas como hash, controle de acesso por perfil), rastreabilidade (auditoria das ações relevantes) e sigilo das anotações clínicas.
•	Regras de negócio: só é possível agendar quando existe vínculo ativo entre paciente e psicólogo e o horário está dentro da disponibilidade, sem conflito com outro agendamento.

- Casos de uso relacionados: UC-01, UC-02, UC-03, UC-04, UC-05, UC-06, UC-07, UC-08, UC-09, UC-10, UC-11, UC-12, UC-13, UC-14, UC-15, UC-16, UC-17, UC-18, UC-19, UC-20, UC-21
- Classes/componentes envolvidos: `Usuario`, `Perfil`, `Permissao`, `Psicologo`, `AreaAtuacao`, `Paciente`, `Vinculo`, `Disponibilidade`, `Agendamento`, `Atendimento`, `AnotacaoAtendimento`, `RegistroAuditoria`, `ListaEspera`, `Notificacao`, `ServicoNotificacao`, `NotificacaoEmail`
- Requisitos (RF/RNF/RN): RF01 a RF10, RNF01 (segurança), RNF02 (privacidade), RN01 a RN06. Códigos do [diagrama de contexto](../01-requisitos/diagrama-contexto.md).

## Decisões e justificativas
•	Perfil e Permissao separados de Usuario: o controle de acesso é feito por perfis que concedem permissões (recurso e ação), o que evita regras de acesso fixas no código e facilita criar novos perfis.
•	Vinculo como classe própria: a relação entre paciente e psicólogo tem data de início, data de fim e status, então não cabe como simples associação. Ela é pré-condição para agendar.
•	Disponibilidade separada de Agendamento: a agenda do psicólogo é definida por janelas recorrentes (dia da semana, hora de início e fim, vigência), e os agendamentos ocupam essas janelas.
•	AnotacaoAtendimento separada de Atendimento: as anotações clínicas são sensíveis e têm regras de acesso mais restritas que os dados administrativos do atendimento.
•	RegistroAuditoria como classe independente: permite registrar quem fez o quê e quando sem poluir as classes de negócio.
•	Notificacao com especialização NotificacaoEmail e ServicoNotificacao: o canal de envio fica isolado, permitindo incluir outros canais no futuro sem alterar as regras de negócio.
•	Status modelados como enumerações (StatusAgendamento, StatusUsuario, entre outros), o que deixa explícitos os estados válidos e conecta o diagrama de classes às máquinas de estados.

