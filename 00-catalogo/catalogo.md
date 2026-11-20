# Catálogo de elementos — Plataforma para Psicólogos

Este catálogo é o contrato de nomes do projeto. Todo ator, caso de uso, classe, enumeração, serviço, repositório e tabela citado nos demais artefatos deve existir aqui e ser escrito de forma idêntica.
Fonte da verdade do modelo de domínio: [`03-estrutura/classes-dominio.md`](../03-estrutura/classes-dominio.md) (cópia de `classes-dominios.mmd`, na raiz).

## 1. Atores

| Sigla | Ator | Tipo | Observação |
|---|---|---|---|
| USR | Usuário | Humano (abstrato) | Generalização de ADM, PSI, ATD e PAC |
| ADM | Administrador | Humano | Perfil `ADMINISTRADOR` de `Usuario` |
| PSI | Psicólogo | Humano | Instância de `Psicologo` (subclasse de `Usuario`) |
| ATD | Atendente | Humano | Perfil `ATENDENTE` de `Usuario` |
| PAC | Paciente | Humano | `Paciente` com acesso próprio (`Usuario` associado, 0..1) |
| SEX | Serviço Externo (e-mail) | Sistema externo | Acessado via interface `ServicoNotificacao` |

## 2. Casos de uso

| ID | Nome | Módulo | Ator principal | Atores secundários | Prioridade |
|---|---|---|---|---|---|
| UC-01 | Autenticar usuário | Identidade e acesso | USR | — | Crítico |
| UC-02 | Alterar senha | Identidade e acesso | USR | — | Normal |
| UC-03 | Gerenciar usuários | Administração | ADM | — | Crítico |
| UC-04 | Gerenciar perfis e permissões | Administração | ADM | — | Crítico |
| UC-05 | Consultar auditoria | Administração | ADM | — | Normal |
| UC-06 | Gerenciar psicólogos e áreas de atuação | Psicólogos | ADM | — | Normal |
| UC-07 | Gerenciar perfil profissional | Psicólogos | PSI | — | Normal |
| UC-08 | Gerenciar pacientes | Pacientes | ADM | ATD | Normal |
| UC-09 | Vincular paciente a psicólogo | Pacientes | ADM | ATD | Normal |
| UC-10 | Definir disponibilidade | Agenda | PSI | — | Normal |
| UC-11 | Agendar consulta | Agenda | ATD | PSI, ADM | Crítico |
| UC-12 | Confirmar agendamento | Agenda | PSI | ATD | Normal |
| UC-13 | Cancelar agendamento | Agenda | PSI | ATD, PAC | Crítico |
| UC-14 | Consultar agenda | Agenda | PSI | ATD, PAC | Normal |
| UC-15 | Registrar atendimento | Atendimento | PSI | — | Crítico |
| UC-16 | Consultar histórico de atendimentos | Atendimento | PSI | — | Normal |
| UC-17 | Consultar informações próprias | Pacientes | PAC | — | Normal |
| UC-18 | Gerenciar lista de espera | Inovação | ATD | PAC | Normal |
| UC-19 | Enviar notificação | Inovação | SEX | — | Crítico |
| UC-20 | Registrar auditoria (interno) | Administração | — | — | Normal |
| UC-21 | Verificar disponibilidade e conflitos (interno) | Agenda | — | — | Normal |

### 2.1 Relações entre casos de uso

| Base | Relação | Alvo | Condição |
|---|---|---|---|
| UC-01 | «include» | UC-20 | Sempre |
| UC-03 | «include» | UC-20 | Sempre |
| UC-04 | «include» | UC-20 | Sempre |
| UC-11 | «include» | UC-20 | Sempre |
| UC-13 | «include» | UC-20 | Sempre |
| UC-11 | «include» | UC-21 | Sempre |
| UC-18 | «extend» | UC-11 | Não há horário livre |
| UC-19 | «extend» | UC-13 | Vaga liberada → notifica lista de espera |

## 3. Classes

| Classe | Estereótipo | Módulo | Pacote | Persistente | Responsabilidade |
|---|---|---|---|---|---|
| Usuario | entidade | Identidade e acesso | dominio.identidade_acesso | sim | Representa quem acessa o sistema, autentica-se por hash de senha e controla o próprio status. |
| Perfil | entidade | Identidade e acesso | dominio.identidade_acesso | sim | Agrupa permissões atribuíveis a usuários (RBAC). |
| Permissao | entidade | Identidade e acesso | dominio.identidade_acesso | sim | Define um direito de executar uma ação sobre um recurso. |
| Psicologo | entidade (subclasse de Usuario) | Psicólogos | dominio.pessoas | sim | Profissional que atua em áreas, define disponibilidade e atende pacientes vinculados. |
| AreaAtuacao | entidade | Psicólogos | dominio.pessoas | sim | Área de atuação da Psicologia (clínica, organizacional, escolar etc.). |
| Paciente | entidade | Pacientes | dominio.pessoas | sim | Mantém os dados administrativos (fictícios) da pessoa atendida e seu status. |
| Vinculo | classe de associação | Pacientes | dominio.pessoas | sim | Registra o período e o status da relação de atendimento entre psicólogo e paciente. |
| Disponibilidade | entidade (parte de Psicologo) | Agenda | dominio.pessoas | sim | Faixa semanal de horário em que o psicólogo aceita agendamentos. |
| Agendamento | entidade | Agenda | dominio.agenda | sim | Reserva de horário entre psicólogo e paciente, com ciclo de vida por status. |
| Atendimento | entidade (parte de Agendamento) | Atendimento | dominio.atendimento | sim | Registro conceitual da sessão realizada a partir de um agendamento. |
| AnotacaoAtendimento | entidade (parte de Atendimento) | Atendimento | dominio.atendimento | sim | Anotação datada, possivelmente sigilosa, que compõe o histórico do atendimento. |
| RegistroAuditoria | entidade (imutável) | Administração | dominio.auditoria | sim | Registra de forma imutável quem fez o quê, em qual entidade e quando. |
| ListaEspera | entidade | Inovação | dominio.inovacao | sim | Entrada de paciente aguardando vaga com um psicólogo, notificada quando surge horário. |
| Notificacao | entidade | Inovação | dominio.inovacao | sim | Mensagem enviada a um paciente por um canal, com controle de entrega. |
| ServicoNotificacao | «interface» | Inovação | dominio.inovacao | não | Contrato de envio de notificações independente do provedor. |
| NotificacaoEmail | implementação | Inovação | infraestrutura.integracao | não | Implementa `ServicoNotificacao` enviando e-mail pelo serviço externo (SMTP). |

## 4. Enumerações

| Enumeração | Valores | Usada em |
|---|---|---|
| StatusUsuario | PENDENTE, ATIVO, BLOQUEADO, INATIVO | Usuario.status |
| StatusPaciente | ATIVO, INATIVO | Paciente.status |
| StatusVinculo | ATIVO, ENCERRADO | Vinculo.status |
| StatusAgendamento | SOLICITADO, CONFIRMADO, CANCELADO, CONCLUIDO, FALTOU | Agendamento.status |
| StatusListaEspera | AGUARDANDO, NOTIFICADO, ATENDIDO, EXPIRADO | ListaEspera.status |
| TipoNotificacao | LEMBRETE_CONSULTA, CONFIRMACAO, VAGA_DISPONIVEL | Notificacao.tipo |
| CanalNotificacao | EMAIL | Notificacao.canal |
| DiaSemana | SEG, TER, QUA, QUI, SEX, SAB, DOM | Disponibilidade.diaSemana |

## 5. Serviços de aplicação, repositórios e interfaces técnicas

Cada mensagem dos diagramas de sequência e de comunicação deve ser (a) operação de uma classe de `classes-dominio.md`, (b) operação de serviço desta tabela ou (c) operação de repositório desta tabela.

### 5.1 Serviços de aplicação (pacote `aplicacao`)

| Serviço | Operações | Casos de uso |
|---|---|---|
| ServicoAutenticacao | autenticar(email, senha), alterarSenha(usuarioId, atual, nova) | UC-01, UC-02 |
| ServicoUsuarios | criar(dados), atualizar(usuarioId, dados), ativar(usuarioId), bloquear(usuarioId), inativar(usuarioId), atribuirPerfil(usuarioId, perfilId), listar(filtro) | UC-03, UC-06 |
| ServicoPermissoes | criarPerfil(nome, descricao), concederPermissao(perfilId, codigo), revogarPermissao(perfilId, codigo), verificarAcesso(usuarioId, codigo) | UC-04 |
| ServicoCadastros | cadastrarPsicologo(dados), atualizarPsicologo(psicologoId, dados), cadastrarAreaAtuacao(nome, descricao), associarArea(psicologoId, areaId), atualizarPerfilProfissional(psicologoId, apresentacao), cadastrarPaciente(dados), atualizarPaciente(pacienteId, dados), inativarPaciente(pacienteId), reativarPaciente(pacienteId), vincular(psicologoId, pacienteId, dataInicio), encerrarVinculo(vinculoId, data), consultarDadosProprios(usuarioId) | UC-06, UC-07, UC-08, UC-09, UC-17 |
| ServicoAgenda | definirDisponibilidade(psicologoId, disponibilidade), agendar(psicologoId, pacienteId, inicio, fim), verificarDisponibilidade(psicologoId, inicio, fim), confirmar(agendamentoId), cancelar(agendamentoId, motivo), consultarAgenda(psicologoId, periodo) | UC-10, UC-11, UC-12, UC-13, UC-14, UC-21 |
| ServicoAtendimento | registrarAtendimento(agendamentoId, dados), registrarAnotacao(atendimentoId, texto, sigilosa), consultarHistorico(pacienteId) | UC-15, UC-16 |
| ServicoListaEspera | entrar(pacienteId, psicologoId, periodoPreferido), atender(entradaId, agendamento), notificarVagas(vaga), expirar(entradaId) | UC-18, UC-19 |
| ServicoAuditoria | registrar(acao, entidade, entidadeId), consultar(filtro) | UC-05, UC-20 |

### 5.2 Repositórios (interfaces em `dominio`, implementações em `infraestrutura.persistencia`)

| Repositório | Operações | Tabelas |
|---|---|---|
| RepositorioUsuario | buscarPorId(id), buscarPorEmail(email), salvar(usuario), listar(filtro) | usuario, usuario_perfil |
| RepositorioPerfil | buscarPorId(id), salvar(perfil), listar() | perfil, perfil_permissao |
| RepositorioPermissao | buscarPorCodigo(codigo), listar() | permissao |
| RepositorioPsicologo | buscarPorId(id), salvar(psicologo), listar(filtro) | psicologo, psicologo_area_atuacao |
| RepositorioAreaAtuacao | buscarPorId(id), salvar(area), listar() | area_atuacao |
| RepositorioPaciente | buscarPorId(id), buscarPorUsuario(usuarioId), salvar(paciente), listar(filtro) | paciente |
| RepositorioVinculo | buscarAtivo(psicologoId, pacienteId), salvar(vinculo), listarPorPsicologo(psicologoId) | vinculo |
| RepositorioAgenda | buscarAgendamento(id), salvarAgendamento(agendamento), listarAgendamentos(psicologoId, inicio, fim), listarDisponibilidades(psicologoId), salvarDisponibilidade(disponibilidade) | agendamento, disponibilidade |
| RepositorioAtendimento | buscarPorId(id), salvar(atendimento), listarPorPaciente(pacienteId) | atendimento, anotacao_atendimento |
| RepositorioListaEspera | listarAguardando(psicologoId), salvar(entrada) | lista_espera |
| RepositorioNotificacao | salvar(notificacao) | notificacao |
| RepositorioAuditoria | inserir(registro), consultar(filtro) | registro_auditoria |

### 5.3 Interfaces técnicas e elementos de apresentação

| Elemento | Tipo | Operações | Observação |
|---|---|---|---|
| InterfaceWeb | apresentação | — | Telas acessadas no navegador; recebe ações dos atores e chama a API REST / serviços. |
| HashSenha | «interface» (pendência) | gerarHash(senha), verificar(senha, hash) | Não existe em `classes-dominio.md`; usada apenas nos diagramas de pacotes e componentes. Implementada por `infraestrutura.seguranca`. |

## 6. Tabelas

| Tabela | Classe de origem |
|---|---|
| usuario | Usuario |
| perfil | Perfil |
| permissao | Permissao |
| usuario_perfil | associação Usuario–Perfil |
| perfil_permissao | associação Perfil–Permissao |
| psicologo | Psicologo |
| area_atuacao | AreaAtuacao |
| psicologo_area_atuacao | associação Psicologo–AreaAtuacao |
| paciente | Paciente |
| vinculo | Vinculo |
| disponibilidade | Disponibilidade |
| agendamento | Agendamento |
| atendimento | Atendimento |
| anotacao_atendimento | AnotacaoAtendimento |
| registro_auditoria | RegistroAuditoria |
| lista_espera | ListaEspera |
| notificacao | Notificacao |

## 7. Convenções

| Item | Convenção | Exemplo |
|---|---|---|
| Caso de uso | `UC-` + 2 dígitos | UC-01 |
| Requisito funcional | `RF-` + 3 dígitos | RF-001 |
| Requisito não funcional | `RNF-` + 3 dígitos | RNF-001 |
| Regra de negócio | `RN-` + 3 dígitos | RN-001 |
| Classes, serviços, repositórios | PascalCase sem acento, idêntico a este catálogo | ListaEspera |
| Operações e atributos | camelCase sem acento | notificarVaga |
| Tabelas e colunas | snake_case sem acento, singular | lista_espera.periodo_preferido |
| Diagramas | um único `nome.md` com o bloco ```` ```mermaid ```` editado diretamente + seções de texto | estados-agendamento.md |
| Especificação de UC | `02-casos-de-uso/especificacoes/UC-XX-slug.md` | UC-11-agendar-consulta.md |
| Texto pendente | exatamente `A fazer...` | — |
| Sequência/comunicação | mensagens do ator para `InterfaceWeb` são interações de tela (texto livre); as demais são operações deste catálogo; retornos usam seta tracejada | — |

### Pastas

| Pasta | Conteúdo |
|---|---|
| 00-catalogo | Este catálogo |
| 01-requisitos | Diagrama de contexto |
| 02-casos-de-uso | Diagrama de casos de uso e especificações |
| 03-estrutura | Classes, objetos e máquinas de estados |
| 04-comportamento | Sequência, comunicação e atividades |
| 05-arquitetura | Pacotes, componentes e implantação |
| 06-persistencia | DER, modelo relacional, mapeamento, dicionário e DDL |
| 08-rastreabilidade | Matriz de rastreabilidade |
| scripts | `verificar-consistencia.py` |
