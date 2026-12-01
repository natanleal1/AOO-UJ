# Sequência - UC-01 Autenticar usuário
Notação: UML - Diagrama de sequência

## Diagrama
```mermaid
sequenceDiagram
  autonumber
  actor USR as Usuário
  participant UI as InterfaceWeb
  participant SA as ServicoAutenticacao
  participant RU as RepositorioUsuario
  participant U as u:Usuario
  participant AUD as ServicoAuditoria
  participant RA as RepositorioAuditoria

  USR->>UI: informa e-mail e senha
  UI->>SA: autenticar(email, senha)
  SA->>RU: buscarPorEmail(email)
  RU-->>SA: usuario ou nulo
  alt e-mail não cadastrado
    SA->>AUD: registrar(LOGIN_FALHO, Usuario, email)
    AUD->>RA: inserir(registro)
    SA-->>UI: credenciais inválidas
  else usuário encontrado
    SA->>U: autenticar(senha)
    Note right of U: compara o hash da senha informada com senhaHash e verifica status ATIVO
    alt senha válida e status ATIVO
      U-->>SA: true
      SA->>RU: salvar(usuario)
      SA->>AUD: registrar(LOGIN_OK, Usuario, usuarioId)
      AUD->>RA: inserir(registro)
      SA-->>UI: sessão criada
      UI-->>USR: painel inicial
    else senha inválida
      U-->>SA: false
      Note right of U: tentativasFalhas = tentativasFalhas + 1
      opt tentativasFalhas atingiu o limite N
        U->>U: bloquear()
        SA->>AUD: registrar(USUARIO_BLOQUEADO, Usuario, usuarioId)
        AUD->>RA: inserir(registro)
      end
      SA->>RU: salvar(usuario)
      SA->>AUD: registrar(LOGIN_FALHO, Usuario, usuarioId)
      AUD->>RA: inserir(registro)
      SA-->>UI: credenciais inválidas ou conta bloqueada
      UI-->>USR: mensagem genérica de erro
    end
  end
```

## Objetivo
Mostrar, mensagem a mensagem, como a Psicodata autentica um usuário: a troca entre a interface, o `ServicoAutenticacao`, o `RepositorioUsuario`, o próprio objeto `Usuario` e a auditoria. O diagrama cobre o login bem-sucedido e as três situações de falha: e-mail não cadastrado, senha errada e bloqueio da conta após várias tentativas.

## Como ler o diagrama
Os participantes ficam no topo e o tempo corre de cima para baixo. As mensagens são numeradas na ordem em que acontecem. Seta cheia é uma chamada e seta tracejada é o retorno. O bloco `alt` mostra caminhos alternativos (só um deles acontece), `opt` é um trecho que só acontece se a condição for verdadeira, `loop` se repete e as notas explicam o que ocorre dentro de um objeto.

Fluxo:
1. O usuário informa e-mail e senha, e a `InterfaceWeb` chama `autenticar(email, senha)` no `ServicoAutenticacao` (mensagens 1 e 2).
2. O serviço procura o usuário pelo e-mail no `RepositorioUsuario` (3 e 4).
3. **Primeiro `alt` - e-mail não cadastrado:** a tentativa é registrada como `LOGIN_FALHO` na auditoria e a interface recebe "credenciais inválidas".
4. **Usuário encontrado:** o serviço pede ao objeto `u:Usuario` que valide a senha. A nota mostra que ele compara o hash da senha informada com `senhaHash` e verifica se o status é `ATIVO`.
5. **Segundo `alt` - senha válida e conta ativa:** o usuário é salvo, a auditoria registra `LOGIN_OK`, a sessão é criada e o usuário vê o painel inicial.
6. **Senha inválida:** `tentativasFalhas` aumenta. Se atingir o limite N (bloco `opt`), o usuário se bloqueia (`bloquear()`) e a auditoria registra `USUARIO_BLOQUEADO`. Em seguida o usuário é salvo, a falha é registrada como `LOGIN_FALHO` e a interface mostra uma mensagem genérica de erro.

## Relação com o sistema
- Casos de uso relacionados: UC-01, UC-20
- Classes/componentes envolvidos: `InterfaceWeb`, `ServicoAutenticacao`, `RepositorioUsuario`, `Usuario`, `ServicoAuditoria`, `RepositorioAuditoria`
- Requisitos (RF/RNF/RN): RF01 (gerenciamento de usuários e acesso), RF10 (auditoria), RNF01 (segurança), RNF02 (privacidade), RN01 (controle de permissões). Códigos do [diagrama de contexto](../01-requisitos/diagrama-contexto.md).

## Decisões e justificativas
- **A senha é conferida dentro de `Usuario`** (`autenticar(senha)`), e não no serviço. Assim, a regra de comparação do hash e de status `ATIVO` fica encapsulada na entidade, e a senha em texto puro nunca é gravada nem comparada fora dela.
- **A mensagem de erro é genérica** ("credenciais inválidas ou conta bloqueada") nos dois tipos de falha. Isso impede que alguém descubra quais e-mails estão cadastrados testando o login.
- **Bloqueio após N tentativas:** o contador `tentativasFalhas` e a chamada `bloquear()` protegem contra ataques de força bruta. O valor de N fica como parâmetro de configuração.
- **Toda tentativa vai para a auditoria**, inclusive as que falham. É isso que permite ao administrador investigar acessos suspeitos (UC-05) e atende ao UC-20 (registrar auditoria).
- **Repositórios separados da lógica:** `RepositorioUsuario` e `RepositorioAuditoria` cuidam só da persistência, o que mantém o serviço independente do banco de dados.
