# UC-02 - Alterar senha
| Campo | Valor |
|---|---|
| ID | UC-02 |
| Módulo | Identidade e acesso |
| Ator principal | USR (Usuário) |
| Atores secundários | - |
| Prioridade | Normal |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-01, RN-01 |

## Objetivo
Permitir que um usuário autenticado substitua sua senha atual por uma nova senha válida.
## Pré-condições
- O usuário está autenticado na plataforma (UC-01) e acessa opção de alteração de senha.
## Pós-condições
- A senha do Usuario é atualizada no RepositorioUsuario e passa a valer para futuras autenticações.
## Fluxo principal
1. O usuário acessa a funcionalidade de alteração de senha.
2. O sistema solicita a senha atual, a nova senha e a confirmação da nova senha.
3. O usuário preenche os campos e confirma a solicitação.
4. O sistema (ServicoAutenticacao) valida a senha atual, confere a confirmação e verifica se a nova senha atende aos critérios definidos.
5. O sistema atualiza a senha no objeto Usuario e persiste a alteração via RepositorioUsuario.
6. O sistema exibe confirmação de que a senha foi alterada.

## Fluxos alternativos
- Não há fluxos alternativos adicionais além da validação padrão dos campos.
## Fluxos de exceção
- FE-01 (Senha atual incorreta): Se a senha atual informada não corresponder à cadastrada, o sistema rejeita a alteração e exibe mensagem de erro.
- FE-02 (Confirmação divergente ou nova senha inválida): Se a nova senha e a confirmação não coincidirem, forem iguais à anterior ou não cumprirem os critérios exigidos, o sistema informa o ajuste necessário sem salvar.
- FE-03 (Falha na persistência): Se ocorrer erro em ServicoAutenticacao ou RepositorioUsuario, o sistema notifica falha na operação e mantém a senha anterior.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
## Classes envolvidas
- `Usuario`
- `ServicoAutenticacao`
- `RepositorioUsuario`
