# UC-06 - Gerenciar psicólogos e áreas de atuação
| Campo | Valor |
|---|---|
| ID | UC-06 |
| Módulo | Psicólogos |
| Ator principal | ADM (Administrador) |
| Atores secundários | - |
| Prioridade | Normal |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-03, RN-01 |

## Objetivo
Permitir ao administrador cadastrar, atualizar e gerenciar psicólogos e áreas de atuação na plataforma.
## Pré-condições
- O administrador está autenticado (UC-01) com permissão para gerenciar psicólogos e áreas de atuação.
## Pós-condições
- Os dados de Psicologo, AreaAtuacao e do Usuario associado são persistidos nos respectivos repositórios.
## Fluxo principal
1. O administrador acessa o gerenciamento de psicólogos e áreas de atuação.
2. O sistema carrega psicólogos e áreas de atuação via RepositorioPsicologo e RepositorioAreaAtuacao.
3. O administrador cadastra ou edita uma AreaAtuacao, ou cadastra/atualiza um Psicologo associando-o a um Usuario e às áreas de atuação correspondentes.
4. O sistema (ServicoCadastros e ServicoUsuarios) valida os dados obrigatórios, o vínculo de usuário e as áreas selecionadas.
5. O sistema salva as informações em RepositorioPsicologo e RepositorioAreaAtuacao.
6. O sistema exibe confirmação da operação.

## Fluxos alternativos
- FA-01 (Gerenciamento exclusivo de áreas de atuação): O administrador cria, edita ou atualiza o status de uma AreaAtuacao sem alterar o cadastro de um psicólogo específico.
## Fluxos de exceção
- FE-01 (Dados incompletos ou registro profissional inválido): Se campos obrigatórios estiverem ausentes ou inválidos, o sistema bloqueia o salvamento e aponta os erros.
- FE-02 (Usuário inexistente ou já vinculado indevidamente): Se o Usuario associado não for válido ou estiver em estado incompatível via ServicoUsuarios, o sistema interrompe o fluxo e informa o problema.
- FE-03 (Falha nos serviços ou repositórios): Se ocorrer erro em ServicoCadastros, ServicoUsuarios, RepositorioPsicologo ou RepositorioAreaAtuacao, o sistema notifica a falha sem gravar dados inconsistentes.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Estados - Usuario](../../03-estrutura/estados-usuario.md)
## Classes envolvidas
- `Psicologo`
- `AreaAtuacao`
- `Usuario`
- `ServicoCadastros`
- `ServicoUsuarios`
- `RepositorioPsicologo`
- `RepositorioAreaAtuacao`
