# Diagrama de pacotes
Notação: UML - Diagrama de pacotes (convenção flowchart)

## Diagrama
```mermaid
flowchart TB
  subgraph apresentacao["«package» apresentacao"]
    direction LR
    ui["InterfaceWeb"]
    api["API REST (controladores)"]
  end

  subgraph aplicacao["«package» aplicacao"]
    direction LR
    sa["ServicoAutenticacao"]
    su["ServicoUsuarios"]
    sp["ServicoPermissoes"]
    sc["ServicoCadastros"]
    sag["ServicoAgenda"]
    sat["ServicoAtendimento"]
    sle["ServicoListaEspera"]
    saud["ServicoAuditoria"]
  end

  subgraph dominio["«package» dominio"]
    direction TB
    subgraph identidade_acesso["«package» identidade_acesso"]
      ia["Usuario, Perfil, Permissao, StatusUsuario<br/>«interface» HashSenha<br/>«interface» RepositorioUsuario, RepositorioPerfil, RepositorioPermissao"]
    end
    subgraph pessoas["«package» pessoas"]
      pe["Psicologo, AreaAtuacao, Paciente, Vinculo, Disponibilidade<br/>StatusPaciente, StatusVinculo, DiaSemana<br/>«interface» RepositorioPsicologo, RepositorioAreaAtuacao, RepositorioPaciente, RepositorioVinculo"]
    end
    subgraph agenda["«package» agenda"]
      ag["Agendamento, StatusAgendamento<br/>«interface» RepositorioAgenda"]
    end
    subgraph atendimento["«package» atendimento"]
      at["Atendimento, AnotacaoAtendimento<br/>«interface» RepositorioAtendimento"]
    end
    subgraph auditoria["«package» auditoria"]
      au["RegistroAuditoria<br/>«interface» RepositorioAuditoria"]
    end
    subgraph inovacao["«package» inovacao"]
      ino["ListaEspera, Notificacao, StatusListaEspera, TipoNotificacao, CanalNotificacao<br/>«interface» ServicoNotificacao<br/>«interface» RepositorioListaEspera, RepositorioNotificacao"]
    end
  end

  subgraph infraestrutura["«package» infraestrutura"]
    direction LR
    subgraph persistencia["«package» persistencia"]
      ip["Implementações MySQL de Repositorio*"]
    end
    subgraph seguranca["«package» seguranca"]
      iseg["Implementação de HashSenha (bcrypt ou Argon2)"]
    end
    subgraph integracao["«package» integracao"]
      ii["NotificacaoEmail"]
    end
  end

  apresentacao -.->|«uses»| aplicacao
  aplicacao -.->|«uses»| dominio
  infraestrutura -.->|«uses» implementa interfaces de repositório, HashSenha e ServicoNotificacao| dominio

  pessoas -.->|«uses»| identidade_acesso
  auditoria -.->|«uses»| identidade_acesso
  atendimento -.->|«uses»| pessoas
  agenda -.->|«uses»| pessoas
  agenda -.->|«uses»| atendimento
  inovacao -.->|«uses»| agenda
  inovacao -.->|«uses»| pessoas
```

## Objetivo
Este
diagrama de pacotes tem por finalidade estabelecer a divisão lógica e a
modularização macro da plataforma de Psicologia. Ele agrupa classes
conceitualmente correlatas em namespaces
e pacotes hierárquicos, garantindo a separação estrita de responsabilidades,
alta coesão interna e o controle de dependências estáticas entre os módulos do
sistema.

## Como ler o diagrama
- Cada
classe do sistema foi posicionada em seu respectivo pacote para garantir alta
coesão interna e baixo acoplamento:

- A partir do Pacote apresentacao
são a
camada externa que concentram exclusivamente as portas de entrada e a interface
com o usuário externo ficam isolados aqui para que detalhes visuais ou rotas
HTTP não se misturem com as regras de negócio do sistema responsável assim por
cuidar da interação com administradores, psicólogos e pacientes, sem conter
nenhuma regra de negócio, se comunicando apenas com aplicações.

- O Pacote aplicação
requerido
inicialmente pela apresentação para a interação com o usuário, mas a importância
dele está em funcionar como a ponte entre partes externas o domínio, sem esse
pacote, a interface teria que falar diretamente com as regras de negócio, e os
dois ficariam misturados. A responsabilidade dele é coordenar os fluxos de
ações da plataforma, sendo um intermediador que impede o contato com camadas a
baixo e acionando o domínio quando mexer com as regras de négocio, sem
implementar regras de negócio e sem acessar o banco de dados diretamente.

- O Pacote dominio tem a responsabilidade dele é guardar as regras de negócio e definir os contratos que
as demais camadas devem seguir, mantendo-se independente de framework, banco de
dados ou tecnologia web. Isso garante que as regras continuem corretas mesmo
que as tecnologias ao redor mudem. É o maior pacote e
o núcleo do sistema não depende de nenhum outro pacote, sendo usado pela
aplicação e pela infraestrutura. Tem como fundamento ser a parte mais valiosa e
mais invariáveisda
plataforma, pois representa o funcionamento real do negócio de psicologia, e todo
o restante do sistema funciona a partir dele como base.

- Por fim, o Pacote
infraestrutura
é a interligação onde o sistema se conecta ao banco
de dados, a proteção de senhas e o envio de e-mails. A responsabilidade dele é
concentrar todos os detalhes técnicos e de comunicação externa, cumprindo os
contratos definidos pelo domínio. Dessa forma, se for necessário trocar o banco
de dados ou uma biblioteca, a alteração fica restrita a esse pacote e o domínio
permanece intacto. Agrupa os pacotes de suporte externo, contendo as
implementações concretas dos repositórios relacionais, os mecanismos de
segurança criptográfica hash de senhas e os adaptadores de integração com
serviços externos. Depende principalmente do domínio e

## Relação com o sistema
- Casos de uso relacionados: - (transversal)
- Classes/componentes envolvidos: `apresentacao`, `aplicacao`, `dominio`, `infraestrutura`, `HashSenha`, `ServicoNotificacao`, `NotificacaoEmail`
- Requisitos (RF/RNF/RN): A fazer...

Requisitos Funcionais (RF):
Definem de forma clara o que o sistema deve ser capaz de fazer, estabelecendo
as funcionalidades essenciais e os comportamentos esperados da plataforma para
atender às necessidades dos usuários.
- RF01 – Gerenciamento de usuários: Distribuído entre o pacote apresentacao, o pacote aplicacao em ServicoUsuarios e o pacote dominio com identidade_acesso.
- RF02 – Gerenciamento de pacientes: Organizado nos pacotes de aplicacao a partir de ServicoCadastros e dominio pessoas.
- RF03 – Gerenciamento de agendamentos: Tratado no pacote aplicacao no ServicoAgenda e no pacote de dominio com agenda.
- RF04 – Controle de disponibilidade: Coordenado pelo ServicoAgenda na aplicação e estruturado no subpacote agenda do domínio.
- RF05 – Confirmação e cancelamento: Executado pelos fluxos de aplicação e regras do domínio para gerenciar
os estados de agendamento e vínculos.
- RF06 – Lista de espera:
Distribuído entre o ServicoListaEspera na aplicação e o subpacote de inovacao no domínio.
- RF07 – Consulta de informações:
Suportado pelas portas de entrada do pacote apresentacao da InterfaceWeb e API REST em conjunto com os serviços de
consulta.
- RF08 – Registro de atendimentos:
Estruturado no pacote aplicacao no ServicoAtendimento e nos subpacotes de atendimento no domínio.
- RF09 – Envio de notificações:
Integrado através da camada de aplicação e implementado concretamente no
subpacote de integracao
dentro do pacote de infraestrutura.
- RF10 – Auditoria: Gerenciado
pelo ServicoAuditoria na aplicação e persistido de forma estruturada no subpacote auditoria do domínio e persistência.

Requisitos Não Funcionais (RNF):
Estabelecem as características de qualidade, desempenho, segurança,
confiabilidade e restrições operacionais sob as quais a plataforma deve operar
em seu ambiente tecnológico.
- RNF01 – Segurança: Atendido
pelo isolamento estrito dos pacotes de seguranca e pelo subpacote identidade_acesso do domínio implementando hash de
senha e controle RBAC.
- RNF02 – Privacidade: Garantido
pela divisão estrita de responsabilidades, impedindo que pacotes externos acessem
diretamente as classes do núcleo de negócio.
- RNF03 – Usabilidade: Refletido
no pacote apresentacao,
que isola toda a interface com o usuário das regras internas do sistema.
- RNF04 – Confiabilidade:
Sustentado pela alta coesão interna e pelo controle estrito de dependências
estáticas entre os namespaces.
- RNF05 – Manutenibilidade e Baixo Acoplamento: Assegurado pelo princípio de que o pacote dominio não depende de nenhum outro pacote,
permitindo alterações tecnológicas restritas exclusivamente ao pacote infraestrutura.

Regras de Negócio (RN):
Determinam as condições,
restrições e lógicas específicas do domínio clínico e
administrativo que devem ser rigorosamente respeitadas durante o funcionamento
e processamento do sistema.
- RN01 – Controle de permissões:
Aplicada pelas classes contidas nos pacotes de segurança e identidade de
acesso.
- RN02 – Acesso do paciente:
Restringida pelas fronteiras lógicas entre os pacotes de apresentação,
aplicação e domínio.
- RN03 – Disponibilidade profissional: Validada internamente pelas regras conceituais do subpacote agenda no domínio.
- RN04 – Conflitos de agenda:
Processada em conformidade com as regras de negócio centralizadas no núcleo do
domínio.
- RN05 – Lista de espera:
Coordenada entre os subsistemas de inovação e notificação definidos nos pacotes
lógicos.
- RN06 – Notificações:
Implementada através dos adaptadores técnicos localizados no pacote de infraestrutura integracao).

## Decisões e justificativas
- Domínio protegido e independente: O domínio não depende de nenhum
outro pacote pois as regras de negócio da plataforma de psicologia ficam
protegidas de mudanças na interface, no banco de dados e nos serviços externos,
e continuam válidas mesmo que as tecnologias ao redor sejam substituídas. A
estruturação em pacotes impede que o domínio conheça detalhes da interface web
ou da tecnologia de banco de dados utilizada.

- Alta Coesão: Separadamente cada pacote reúne apenas o que
pertence à sua responsabilidade. A apresentação cuida da interação com o
usuário, a aplicação coordena os casos de uso, o domínio guarda as regras e a
infraestrutura trata dos detalhes técnicos. Isso deixa cada parte mais simples
de entender e de manter.

- Isolamento
de Acoplamentos: Cada
tipo de mudança tem um lugar certo para acontecer. Alterações visuais ficam na
apresentação, novos fluxos na aplicação, novas regras no domínio e novas
integrações na infraestrutura. Isso facilita a evolução da plataforma e o
trabalho de equipes diferentes em paralelo.
