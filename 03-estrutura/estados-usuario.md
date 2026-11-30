# Máquina de estados - Usuario
Notação: UML - Diagrama de máquina de estados

## Diagrama
```mermaid
stateDiagram-v2
  direction LR
  [*] --> PENDENTE : ServicoUsuarios.criar() / tentativasFalhas = 0
  PENDENTE --> ATIVO : ativar() [e-mail confirmado ou ação do ADM]
  ATIVO --> ATIVO : autenticar(senha) [senha válida] / tentativasFalhas = 0 e ultimoLoginEm = agora
  ATIVO --> ATIVO : autenticar(senha) [senha inválida e tentativasFalhas + 1 menor que N] / tentativasFalhas = tentativasFalhas + 1
  ATIVO --> BLOQUEADO : autenticar(senha) [senha inválida e tentativasFalhas + 1 igual a N] / bloquear()
  ATIVO --> BLOQUEADO : bloquear() [ação do ADM]
  BLOQUEADO --> ATIVO : ativar() [ação do ADM] / tentativasFalhas = 0
  PENDENTE --> INATIVO : inativar()
  ATIVO --> INATIVO : inativar()
  BLOQUEADO --> INATIVO : inativar()
  INATIVO --> ATIVO : ativar() [reativação pelo ADM]
  note right of INATIVO : exclusão lógica, o registro é mantido
```

## Objetivo
Descrever o ciclo de vida da conta de um usuário do sistema, desde a criação até a inativação, incluindo o bloqueio por tentativas de login malsucedidas. O diagrama deixa claro quando o usuário pode acessar o sistema e o que é necessário para recuperar o acesso.

## Como ler o diagrama
A leitura segue a mesma convenção da máquina de estados anterior: círculo preto como início, retângulos arredondados como estados e setas no formato evento [guarda] / ação.
Fluxo principal: ServicoUsuarios.criar() coloca o usuário em PENDENTE, com tentativasFalhas = 0. Com ativar(), após o primeiro acesso ser concluído ou por ação do administrador, ele passa a ATIVO. Em ATIVO, cada autenticar(erro) incrementa tentativasFalhas enquanto o total ainda estiver abaixo do limite; ao atingir o limite, o usuário vai para BLOQUEADO. O administrador pode desbloquear(), zerando as tentativas e devolvendo o usuário a ATIVO. A conta pode ser levada a INATIVO por inativar(), e as transições de saída a partir do estado final de inatividade são tratadas como reativação por ação do administrador.

## Relação com o sistema
- Casos de uso relacionados: UC-01, UC-03, UC-06
- Classes/componentes envolvidos: `Usuario`, `StatusUsuario`, `ServicoUsuarios`
•	Requisitos funcionais: criação de usuário, ativação da conta, autenticação, bloqueio automático, desbloqueio e inativação por administrador.
•	Requisitos não funcionais: segurança contra ataques de tentativa e erro (força bruta).
•	Regras de negócio: a conta só fica ATIVA após o primeiro acesso concluído ou ação do administrador; ao atingir o limite de tentativas falhas, a conta é bloqueada; o desbloqueio zera o contador de tentativas.


## Decisões e justificativas
•	O estado PENDENTE evita que uma conta recém-criada acesse o sistema antes de concluir o primeiro acesso.
•	O bloqueio por número de tentativas é feito pelo próprio ciclo de vida do usuário, o que protege contra ataques de força bruta sem depender de componentes externos.
•	O desbloqueio é uma ação do administrador (e não automática por tempo), garantindo que uma conta suspeita seja revisada por uma pessoa.
•	BLOQUEADO e INATIVO são estados separados: o primeiro é temporário e motivado por segurança, o segundo é uma decisão administrativa.
•	O contador tentativasFalhas é zerado na criação, no desbloqueio e na autenticação bem-sucedida, mantendo o valor sempre coerente com o estado.

