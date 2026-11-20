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
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-01, UC-20
- Classes/componentes envolvidos: `InterfaceWeb`, `ServicoAutenticacao`, `RepositorioUsuario`, `Usuario`, `ServicoAuditoria`, `RepositorioAuditoria`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
