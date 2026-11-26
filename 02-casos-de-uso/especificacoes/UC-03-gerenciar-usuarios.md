# UC-03 - Gerenciar usuários
| Campo | Valor |
|---|---|
| ID | UC-03 |
| Módulo | Administração |
| Ator principal | ADM (Administrador) |
| Atores secundários | - |
| Prioridade | Crítico |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-02, RN-03 |

## Objetivo
Permitir ao administrador cadastrar, consultar, editar, ativar ou inativar contas de Usuario e associar perfis, registrando as alterações na auditoria.
## Pré-condições
- O administrador está autenticado (UC-01) com permissão para gerenciar usuários.
## Pós-condições
- Os dados ou estados do Usuario são atualizados no RepositorioUsuario e a ação é registrada em RegistroAuditoria (UC-20).
## Fluxo principal
1. O administrador acessa o módulo de gerenciamento de usuários.
2. O sistema consulta os registros existentes via RepositorioUsuario e RepositorioPerfil e exibe a listagem.
3. O administrador opta por cadastrar um novo usuário ou selecionar um existente para editar dados, perfil ou estado.
4. O sistema (ServicoUsuarios) valida os dados informados e o vínculo com Perfil.
5. O sistema atualiza o Usuario no RepositorioUsuario.
6. O sistema (ServicoAuditoria) registra a operação em RegistroAuditoria (UC-20) e confirma a ação ao administrador.

## Fluxos alternativos
- FA-01 (Alteração de estado do usuário): O administrador ativa, bloqueia ou inativa uma conta existente, atualizando o ciclo de vida do Usuario e gerando registro de auditoria.
## Fluxos de exceção
- FE-01 (Dados inválidos ou duplicados): Se houver campos obrigatórios ausentes, formato inválido ou identificador já cadastrado, o sistema bloqueia o salvamento e indica os campos a corrigir.
- FE-02 (Perfil inexistente ou inválido): Se o Perfil selecionado não estiver disponível via RepositorioPerfil, o sistema impede a operação e exibe mensagem de erro.
- FE-03 (Falha no serviço ou auditoria): Se ocorrer falha em ServicoUsuarios, RepositorioUsuario ou ServicoAuditoria, o sistema informa o erro e não conclui a alteração sem consistência.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Estados - Usuario](../../03-estrutura/estados-usuario.md)
## Classes envolvidas
- `Usuario`
- `Perfil`
- `RegistroAuditoria`
- `ServicoUsuarios`
- `ServicoAuditoria`
- `RepositorioUsuario`
- `RepositorioPerfil`
