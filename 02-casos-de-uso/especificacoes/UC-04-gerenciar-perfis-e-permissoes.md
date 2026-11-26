# UC-04 - Gerenciar perfis e permissões
| Campo | Valor |
|---|---|
| ID | UC-04 |
| Módulo | Administração |
| Ator principal | ADM (Administrador) |
| Atores secundários | - |
| Prioridade | Crítico |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-02, RN-03 |

## Objetivo
Permitir ao administrador criar, editar e configurar perfis de acesso e suas permissões associadas, registrando essas mudanças na auditoria.
## Pré-condições
- O administrador está autenticado (UC-01) e possui permissão administrativa para gerenciar perfis e permissões.
## Pós-condições
- As definições de Perfil e Permissao são salvas nos respectivos repositórios e o evento é registrado em RegistroAuditoria (UC-20).
## Fluxo principal
1. O administrador acessa a gestão de perfis e permissões.
2. O sistema carrega perfis e permissões por meio de RepositorioPerfil e RepositorioPermissao.
3. O administrador cria um novo perfil ou seleciona um perfil existente para ajustar suas permissões.
4. O sistema (ServicoPermissoes) valida a consistência do perfil e das permissões selecionadas.
5. O sistema persiste as alterações via RepositorioPerfil e RepositorioPermissao.
6. O sistema (ServicoAuditoria) registra a alteração em RegistroAuditoria (UC-20) e exibe confirmação.

## Fluxos alternativos
- FA-01 (Consulta de permissões por usuário ou perfil): O administrador visualiza as permissões atribuídas a um perfil ou a um Usuario consultado via RepositorioUsuario antes de efetuar alterações.
## Fluxos de exceção
- FE-01 (Nome de perfil duplicado ou inválido): Se o perfil já existir ou não atender às regras de cadastro, o sistema rejeita a criação ou edição e informa o motivo.
- FE-02 (Permissão inválida ou inexistente): Se alguma Permissao referenciada não for encontrada em RepositorioPermissao, o sistema cancela a atualização.
- FE-03 (Falha em serviço, repositório ou auditoria): Se ocorrer erro em ServicoPermissoes, nos repositórios ou em ServicoAuditoria, o sistema notifica a falha e impede alteração parcial.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Sequência UC-04](../../04-comportamento/sequencia-UC-04-gerenciar-permissoes.md)
## Classes envolvidas
- `Perfil`
- `Permissao`
- `Usuario`
- `RegistroAuditoria`
- `ServicoPermissoes`
- `ServicoAuditoria`
- `RepositorioPerfil`
- `RepositorioPermissao`
- `RepositorioUsuario`
