# UC-01 - Autenticar usuário
| Campo | Valor |
|---|---|
| ID | UC-01 |
| Módulo | Identidade e acesso |
| Ator principal | USR (Usuário) |
| Atores secundários | - |
| Prioridade | Crítico |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-01, RN-01, RN-03 |

## Objetivo
Permitir que o usuário acesse a plataforma mediante credenciais válidas, gerando sessão autenticada e registrando o evento na trilha de auditoria.
## Pré-condições
- O usuário possui cadastro na plataforma e está na tela de login.
## Pós-condições
- Em caso de sucesso, a sessão do usuário é iniciada conforme se perfil e o evento é registrdo em RegistroAuditoria (UC-20).

- Em caso de falha, o acesso é negado e a tentativa é registrada conforme a política de auditoria.
## Fluxo principal
1. O usuário informa identificador de acesso (e-mail ou login) e senha.
2. O sistema (ServicoAutenticacao) consulta o cadastro via RepositorioUsuario e valida as credenciais.
3. O sistema verifica o estado da conta em Usuario e libera o acesso correspondente ao perfil.
4. O sistema (ServicoAuditoria) registra a autenticação via RepositorioAuditoria (UC-20).
5. O sistema redireciona o usuário para a área inicial do seu perfil.

## Fluxos alternativos
- FA-01 (Primeiro acesso ou troca obrigatória de senha): Caso a conta exija definição ou atualização inicial de senha após a validação, o sistema direciona o usuário para o fluxo de alteração de senha (UC-02).
## Fluxos de exceção
- FE-01 (Credenciais inválidas): Se o identificador ou a senha não conferirem, o sistema exibe mensagem de erro genérica, não inicia sessão e registra o evento de auditoria.
- FE-02 (Usuário inativo ou bloqueado): Se a conta estiver inativa ou bloqueada no estado de Usuario, o sistema bloqueia o acesso, informa o motivo geral e registra o evento na auditoria.
- FE-03 (Falha no serviço ou repositório): Se ocorrer indisponibilidade em ServicoAutenticacao, RepositorioUsuario ou ServicoAuditoria, o sistema informa falha temporária e impede acesso indevido.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Sequência UC-01](../../04-comportamento/sequencia-UC-01-autenticar.md)
- [Estados - Usuario](../../03-estrutura/estados-usuario.md)
## Classes envolvidas
- `Usuario`
- `RegistroAuditoria`
- `ServicoAutenticacao`
- `ServicoAuditoria`
- `RepositorioUsuario`
- `RepositorioAuditoria`
