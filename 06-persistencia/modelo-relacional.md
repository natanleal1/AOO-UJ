# Modelo relacional

Derivado de [`classes-dominio.md`](../03-estrutura/classes-dominio.md) e implementado em [`schema.sql`](schema.sql). Notação: **sublinhado** = PK, *itálico* = FK, `UK` = chave única.

## Esquemas

- **usuario** (<u>id</u>, nome, email (UK), senha_hash, status, tentativas_falhas, ultimo_login_em, criado_em)
- **perfil** (<u>id</u>, nome (UK), descricao)
- **permissao** (<u>id</u>, codigo (UK), recurso, acao, descricao)
- **usuario_perfil** (<u>*usuario_id*</u>, <u>*perfil_id*</u>)
  - usuario_id → usuario(id) ON DELETE RESTRICT
  - perfil_id → perfil(id) ON DELETE RESTRICT
- **perfil_permissao** (<u>*perfil_id*</u>, <u>*permissao_id*</u>)
  - perfil_id → perfil(id) ON DELETE RESTRICT
  - permissao_id → permissao(id) ON DELETE RESTRICT
- **psicologo** (<u>*usuario_id*</u>, registro_profissional (UK), apresentacao)
  - usuario_id → usuario(id) ON DELETE RESTRICT
- **area_atuacao** (<u>id</u>, nome (UK), descricao)
- **psicologo_area_atuacao** (<u>*psicologo_id*</u>, <u>*area_atuacao_id*</u>)
  - psicologo_id → psicologo(usuario_id) ON DELETE RESTRICT
  - area_atuacao_id → area_atuacao(id) ON DELETE RESTRICT
- **paciente** (<u>id</u>, nome, email, telefone, data_nascimento, status, *usuario_id* (UK))
  - usuario_id → usuario(id) ON DELETE RESTRICT
- **vinculo** (<u>id</u>, *psicologo_id*, *paciente_id*, data_inicio, data_fim, status)
  - psicologo_id → psicologo(usuario_id) ON DELETE RESTRICT
  - paciente_id → paciente(id) ON DELETE RESTRICT
- **disponibilidade** (<u>id</u>, *psicologo_id*, dia_semana, hora_inicio, hora_fim, vigente_de, vigente_ate)
  - psicologo_id → psicologo(usuario_id) ON DELETE CASCADE
- **agendamento** (<u>id</u>, *psicologo_id*, *paciente_id*, inicio, fim, status, motivo_cancelamento, criado_em)
  - psicologo_id → psicologo(usuario_id) ON DELETE RESTRICT
  - paciente_id → paciente(id) ON DELETE RESTRICT
- **atendimento** (<u>id</u>, *agendamento_id* (UK), realizado_em, duracao_min, resumo_conceitual)
  - agendamento_id → agendamento(id) ON DELETE CASCADE
- **anotacao_atendimento** (<u>id</u>, *atendimento_id*, *psicologo_id*, texto, sigilosa, criada_em)
  - atendimento_id → atendimento(id) ON DELETE CASCADE
  - psicologo_id → psicologo(usuario_id) ON DELETE RESTRICT
- **registro_auditoria** (<u>id</u>, *usuario_id*, acao, entidade, entidade_id, detalhe, origem_ip, ocorrido_em)
  - usuario_id → usuario(id) ON DELETE RESTRICT
- **lista_espera** (<u>id</u>, *paciente_id*, *psicologo_id*, periodo_preferido, status, criada_em)
  - paciente_id → paciente(id) ON DELETE RESTRICT
  - psicologo_id → psicologo(usuario_id) ON DELETE RESTRICT
- **notificacao** (<u>id</u>, *paciente_id*, *agendamento_id*, tipo, canal, mensagem, enviada_em, entregue)
  - paciente_id → paciente(id) ON DELETE RESTRICT
  - agendamento_id → agendamento(id) ON DELETE RESTRICT

## Restrições e observações

| Item | Decisão |
|---|---|
| Herança `Usuario <|-- Psicologo` | Tabela por subclasse: `psicologo.usuario_id` é PK e FK para `usuario.id`. |
| Muitos-para-muitos | `usuario_perfil`, `perfil_permissao`, `psicologo_area_atuacao` com PK composta. |
| Classe de associação `Vinculo` | Tabela `vinculo` com FKs para `psicologo` e `paciente` e atributos próprios. |
| Composições | `disponibilidade`, `atendimento` e `anotacao_atendimento` usam `ON DELETE CASCADE`; demais FKs usam `RESTRICT`. |
| Exclusão lógica | `usuario.status` e `paciente.status`; `psicologo` não tem status próprio e usa o de `usuario` (herança). |
| Auditoria imutável | `registro_auditoria` só recebe INSERT; triggers bloqueiam UPDATE e DELETE; FK `usuario_id` aceita nulo. |
| Enumerações | `VARCHAR` + `CHECK` (MySQL 8.0.16+). |
| Senha | Apenas `usuario.senha_hash`; não existe coluna de senha em texto. |
| Um vínculo ATIVO por par | MySQL não tem índice único parcial (`WHERE status = 'ATIVO'`). A regra é garantida em `ServicoCadastros.vincular()` com consulta `RepositorioVinculo.buscarAtivo()` dentro de transação; o índice `ix_vinculo_par_status` apoia a verificação. |
| Conflito de agendamento | Garantido por `ServicoAgenda.verificarDisponibilidade()` (UC-21) com apoio do índice `ix_agend_psicologo_inicio`. |

## Decisões e justificativas
- 1NF: Todos os atributos do modelo contêm apenas valores atômicos e indivisíveis. Nenhuma tabela possui grupos repetitivos, matrizes ou listas em suas colunas. Atributos multivalorados do domínio conceitual (como os papéis de um usuário, permissões de um perfil, áreas de atuação de um psicólogo e horários de disponibilidade) foram rigorosamente segregados em tabelas associativas e independentes (usuario_perfil, perfil_permissao, psicologo_area_atuacao, disponibilidade), garantindo a atomicidade estrita dos dados.

- 2NF: O modelo atende à 1NF e todas as colunas que não compõem a chave primária dependem funcionalmente de toda a chave primária, eliminando dependências parciais. Nas tabelas associativas e compostas, a chave primária é formada exclusivamente pelas chaves estrangeiras que identificam as entidades relacionadas, assegurando que nenhum atributo dependa apenas de uma fração da chave primária.

- 3NF: O modelo atende à 2NF e não possui dependências transitivas, ou seja, nenhum atributo não-chave depende de outro atributo não-chave. Informações cadastrais de autenticação (usuario), perfis específicos (psicologo, paciente), vínculos terapêuticos e transações (agendamento, atendimento, registro_auditoria) estão isolados em suas respectivas entidades, evitando redundâncias e garantindo que alterações de atributos descritivos afetem apenas o registro correspondente, preservando a integridade transacional da plataforma.

## Estratégia de herança
- Divisão de Responsabilidades: A tabela principal usuario concentra todos os atributos comuns de autenticação, identidade e controle de acesso como id, nome, email, senha_hash, status e tentativas_falhas. E a tabela específica psicologo armazena exclusivamente os dados privativos da profissão em registro_profissional e apresentacao.

- Relacionamento PK/FK: A coluna usuario_id na tabela psicologo atua simultaneamente como Chave Primária (PK) e Chave Estrangeira (FK) fazendo referência a usuario(id) com restrição ON DELETE RESTRICT.

- Herança de Comportamento e Estado: O psicólogo não possui uma regra de status isolada, herdando diretamente o controle de ciclo de vida como ATIVO e BLOQUEADO da tabela de usuário.
