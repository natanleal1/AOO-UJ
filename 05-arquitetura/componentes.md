# Diagrama de componentes
Notação: UML - Diagrama de componentes (convenção flowchart)

## Diagrama
```mermaid
flowchart LR
  WEB["«component»<br/>Interface Web"]
  API["«component»<br/>API REST"]

  subgraph APP["«component» Aplicação"]
    direction TB
    sa["ServicoAutenticacao"]
    su["ServicoUsuarios"]
    sp["ServicoPermissoes (RBAC)"]
    sc["ServicoCadastros"]
    sag["ServicoAgenda"]
    sat["ServicoAtendimento"]
    sle["ServicoListaEspera"]
    saud["ServicoAuditoria"]
  end

  DOM["«component»<br/>Domínio"]
  PER["«component»<br/>Persistência"]
  SEG["«component»<br/>Segurança (hash de senha)"]
  NOT["«component»<br/>NotificacaoEmail"]
  DB[("MySQL 8")]
  SMTP[["«external» Servidor SMTP"]]

  iHTTP(("HTTP/JSON"))
  iSRV(("Servico*"))
  iREP(("Repositorio*"))
  iHASH(("HashSenha"))
  iNOT(("ServicoNotificacao"))

  API ---|provê| iHTTP
  WEB -.->|requer| iHTTP
  APP ---|provê| iSRV
  API -.->|requer| iSRV
  PER ---|provê| iREP
  APP -.->|requer| iREP
  SEG ---|provê| iHASH
  DOM -.->|requer| iHASH
  NOT ---|provê| iNOT
  DOM -.->|requer| iNOT
  APP -.->|requer| iNOT

  APP -.->|«uses»| DOM
  PER -.->|«uses»| DOM
  SEG -.->|«uses»| DOM
  NOT -.->|«uses»| DOM

  PER -->|SQL| DB
  NOT -->|SMTP| SMTP
```

## Objetivo
A modelagem de componentes tem por objetivo desenvolver uma arquitetura de componentes de software com comunicação eficiente e segura entre seus módulos e como se relacionam com subsistemas externos, como banco de dados e servidor de e-mail, para garantir a segurança, manutenibilidade e baixo acoplamento da plataforma de Psicologia, evidenciando como a solução está modularizada, quais são as interfaces disponibilizadas e exigidas, e de que forma sua solução deve ser implementada. 

## Como ler o diagrama
- A Camada de Apresentação é responsável pela interação com os atores externos que são os usuários, a partir da interface gráfica na Web. Esta Interface consome uma API REST, utilizando o protocolo HTTP/JSON, que permite a transferência e a comunicação por meio de uma interface requerida para estabelecer uma comunicação, sendo o único ponto de contato entre as pessoas e o sistema.

- O Componente Aplicação é a camada principal que agrupa os serviços de negócio, de forma modularizada, que são chamadas pela maioria dos componentes da plataforma, e inicialmente pela API REST permitindo a interação do sistema com usuário, logo em seguida cada serviço de responsabilidade única separado é separada e tem funções especificas como  gerenciamento da disponibilidade de horários e o registro conceitual dos atendimentos, controlando filas, registram logs de operações administrativas, garantindo a rastreabilidade e segurança exigidas, além de comandarem o controle de acesso e perfis de segurança.

- A Camada de Domínio é onde se encontra as regras, da empresa traduzidos para o código sendo o núcleo isolado de detalhes técnicos onde ficam as regras de negócio, entidades e fluxos reais dos conceitos e os comportamentos essenciais do sistema que se relaciona apenas com componentes de persistência e aplicação, porém só as aplicações manipulam seus dados.

- A Camada de Persistência é composta diretamente pelo intermediário com o banco de dados relacional, que executa, via comandos SQL, acionadas pela camada de domínio, para inserção ou busca de dados no banco, através de interfaces de repositório, disponibilizando registros salvos anteriormente, após a devida autenticação de segurança.

- A Camada de Segurança utiliza Hash de senha para persistência dos dados de autenticação para proteger as credenciais dos usuários sem armazena os dados diretamente. Em conjunto com ServicoAutenticacao, ServicoPermissoes e o ServicoAuditoria, é possível a cobertura da autenticação, autorização, auditoria e proteção de dados, que são as exigências de segurança da plataforma.
Por fim, a Camada de Comunicação Externa provê comunicação com componentes externos da aplicação a partir de NotificacaoEmail que interage com um Servidor SMTP externo para o disparo de avisos e notificações do sistema.


## Relação com o sistema
- Casos de uso relacionados: UC-19
- Classes/componentes envolvidos: `Interface Web`, `API REST`, `Aplicação`, `Domínio`, `Persistência`, `Segurança`, `NotificacaoEmail`, `HashSenha`, `ServicoNotificacao`
- Requisitos (RF/RNF/RN):

Requisitos Funcionais (RF):
- RF-01 – Gerenciamento de usuários: Atendido pelo componente ServicoUsuarios, que centraliza as operações de cadastro, perfis e controle de acesso operadas pelo administrador.
- RF-02 – Gerenciamento de pacientes: Utilizada no ServicoCadastros, que gerencia o registro e vínculo dos pacientes na plataforma.
- RF-03 – Gerenciamento de agendamentos: Efetuada em ServicoAgenda, responsável por coordenar o ciclo de vida dos horários e consultas.
- RF-04 – Controle de disponibilidade: Formulado no ServicoAgenda, permitindo que os psicólogos definam seus horários disponíveis.
- RF-05 – Confirmação e cancelamento: Composto no serviço de ServicoAgenda, processando as solicitações de confirmação e cancelamento feitas por psicólogos e pacientes.
- RF-06 – Lista de espera: O ServicoListaEspera desempenha essa função, gerenciando os pacientes que aguardam vagas.
- RF-07 – Consulta de informações: Distribuido pelos serviços de consulta do sistema como ServicoAgenda e ServicoUsuarios expostos via API REST.
- RF-08 – Registro de atendimentos: Concedido pelo ServicoAtendimento, que processa os registros conceituais das sessões.
- RF-09 – Envio de notificações: É realizado no componente isolado NotificacaoEmail, que faz a ponte com o Servidor SMTP externo.
- RF-10 – Auditoria: Arquitetado dentro do ServicoAuditoria, garantindo o registro das operações administrativas.
 

Requisitos Não Funcionais (RNF):
- RNF-01 – Segurança: Garantido pelo componente ServicoPermissoes (RBAC) e pelo módulo de Segurança (hash de senha), que isolam o controle de acesso e protegem as credenciais.
- RNF-02 – Privacidade: Implementado pela separação estrita de camadas, onde o Domínio e a Persistência isolam os dados sensíveis dos pacientes e anotações.
- RNF-03 – Usabilidade: Aplicado pela Interface Web, estruturada como ponto de contato único via API REST (HTTP/JSON).
- RNF-04 – Confiabilidade: Assegurada pelo isolamento da camada de Persistência conectada ao banco relacional MySQL 8 por meio de contratos de repositório.
- RNF-05 – Disponibilidade: Suportada pelo design modular de baixo acoplamento (provides/uses), facilitando manutenções sem derrubar a plataforma inteira.


Regras de Negócio (RN): 
- RN-01 – Controle de permissões: Aplicada pelo componente ServicoPermissoes (RBAC) em conjunto com o ServicoAutenticacao.
- RN-02 – Acesso do paciente: Restringida pelas regras de validação consumidas na API REST e processadas nos serviços de aplicação.
- RN-03 – Disponibilidade profissional: Validada internamente pelas regras operacionais do ServicoAgenda.
- RN-04 – Conflitos de agenda: Verificada pelo ServicoAgenda antes de persistir qualquer alteração no componente de Persistência.
- RN-05 – Lista de espera: Coordenada entre o ServicoListaEspera e o NotificacaoEmail quando uma vaga é liberada.
- RN06 – Notificações: Executada obrigatoriamente através da interface do componente NotificacaoEmail integrando com o Servidor SMTP.


## Decisões e justificativas
- Arquitetura: Em Camadas, organizada em camadas e subsistemas independentes, para destacar e organizar o sistema em níveis horizontais, cada um com uma responsabilidade específica. Ao determina a separação de responsabilidade a interface gráfica garante que o usuário nunca acesse diretamente as regras de negócio nem o banco de dados, o que permite alterar a tela sem afetar o restante da plataforma, de modo que a implementação possa mudar sem alterar os serviços, facilitando futuras manutenções ou substituições tecnológicas.

- Baixo Acoplamento: A utilização de interfaces explícitas, provides e uses assegura que as camadas dependa apenas de contratos de serviços ao manter dependências mínimas e direcionadas, onde cada componente conhece apenas aquilo de que necessita utilizar, isolando as regras, facilitando futuras manutenções ou substituições tecnológicas.

- Segurança:  O controle de acesso baseado em papéis, em RBAC, tem a intenção de garantir que cada perfil acesse somente as informações e funções autorizadas para ele. A auditoria das operações administrativas tem a intenção de garantir a rastreabilidade de quem executou cada operação. Completam essa decisão o hash de senha, que protege as credenciais dos usuários e impede que o Administrador visualize senhas em texto puro, e a autenticação, que confirma a identidade de quem acessa a plataforma. Além disso, o hash em um componente próprio traz uma vantagem de manutenção. Se a forma de proteger as senhas precisar mudar, a alteração fica restrita ao componente Segurança, sem afetar os serviços da Aplicação nem o restante da plataforma. Isso reforça o baixo acoplamento e atende à característica de proteção de dados.

