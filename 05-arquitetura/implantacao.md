# Diagrama de implantação
Notação: UML - Diagrama de implantação (convenção flowchart)

## Diagrama
```mermaid
flowchart LR
  subgraph NAV["«device» Navegador do usuário"]
    a1["«artifact» Interface Web (HTML, CSS, JS)"]
  end

  subgraph SRV["«execution environment» Servidor de aplicação"]
    a2["«artifact» plataforma-api<br/>API REST + aplicacao + dominio + infraestrutura"]
  end

  subgraph DBN["«database» MySQL 8"]
    a3["«artifact» schema.sql<br/>17 tabelas"]
  end

  subgraph EXT["«external» Servidor SMTP"]
    a4["provedor de e-mail"]
  end

  NAV ---|HTTPS| SRV
  SRV ---|TCP 3306| DBN
  SRV ---|SMTP| EXT
```

## Objetivo
Esta modelagem de implantação tem por objetivo demonstrar
como a infraestrutura física, os nós de hardware/execução e os artefatos de
software distribuídos da plataforma para psicólogos e seus diferentes elementos
são executados no ambiente operacional, mapeando a comunicação segura entre o
cliente, a camada de aplicação, o banco de dados e os serviços externos,
ratificando suas comunicações seguras e responsabilidade.

## Como ler o diagrama
- A
arquitetura de implantação está dividida em quatro nós principais
interconectados por protocolos específicos de rede diferentes que variam
dependendo da interface chamada.

- O Navegador do Usuário representa o dispositivo cliente
computador ou smartphone. Contém o artefato Interface Web, responsável por
exibir a interface gráfica dos usuários administradores, psicólogos e pacientes.Conectando-se
ao servidor de aplicação por meio de um canal seguro cifrado.

- O Servidor de Aplicação é o nó central de processamento que
hospeda o artefato da plataforma-api, contendo a API REST, regras de domínio e
lógica de infraestrutura. Onde recebe as requisições do navegador por meio de
comunicação segura via protocolo HTTPS.

- O MySQL 8 trata-se do banco de dados relacional
responsável por persistir as informações do sistema através de um schema
estruturado em tabelas. A partir da comunicação com o servidor de aplicação que
ocorre via protocolo TCP na porta 3306.

- O Servidor SMTP representa servidor de terceiros integrado para o
envio de e-mails, notificações e avisos da plataforma, conectado ao servidor de
aplicação através do protocolo SMTP

## Relação com o sistema
- Casos de uso relacionados: UC-19
- Classes/componentes envolvidos: `Navegador do usuário`, `Servidor de aplicação`, `MySQL 8`, `Servidor SMTP`
- Requisitos (RF/RNF/RN): A fazer...

Requisitos Funcionais (RF):
Definem de forma clara o que o sistema deve ser capaz de fazer, estabelecendo
as funcionalidades essenciais e os comportamentos esperados da plataforma para
atender às necessidades dos usuários.
- RF01 – Gerenciamento de usuários:
Processado na plataforma-api
no Servidor de Aplicação e persistido no schema.sql,
acessado via Interface Web
no navegador.
- RF02 – Gerenciamento de pacientes:
Executado no Servidor de Aplicação e armazenado no banco de dados relacional.
- RF03 – Gerenciamento de
agendamentos: Coordenado pela lógica de negócios da API REST no Servidor
de Aplicação.
- RF04 – Controle de disponibilidade:
Processado na camada de domínio/aplicação hospedada no Servidor de Aplicação.
- RF05 – Confirmação e cancelamento:
Realizado através de requisições HTTPS do navegador tratadas pela API REST.
- RF06 – Lista de espera:
Gerenciado internamente pela plataforma-api
com persistência no MySQL 8.
- RF07 – Consulta de informações:
Exibido visualmente no artefato Interface
Web a partir de HTML, CSS, JS no dispositivo cliente.
- RF08 – Registro de atendimentos:
Processado no Servidor de Aplicação e gravado de forma segura nas tabelas de
prontuário do MySQL 8.
- RF09 – Envio de notificações:
Disparado pelo Servidor de Aplicação e encaminhado externamente através da
conexão SMTP com o provedor de e-mail
no Servidor SMTP.
- RF10 – Auditoria: Registrado
pelo núcleo da aplicação e persistido de forma imutável no banco de dados
relacional.

Requisitos Não Funcionais (RNF):
Estabelecem as características de qualidade, desempenho, segurança,
confiabilidade e restrições operacionais sob as quais a plataforma deve operar
em seu ambiente tecnológico.
- RNF01 – Segurança: Garantida
pela separação dos nós e pelo tráfego cifrado via protocolo HTTPS entre o navegador e o Servidor
de Aplicação.
- RNF02 – Privacidade:
Assegurada pelo isolamento do nó de banco de dados (MySQL 8), mantendo o schema.sql separado do ambiente de
processamento da API.
- RNF03 – Usabilidade:
Suportada pelo artefato Interface Web
executado de forma leve no Navegador do
usuário.
- RNF04 – Confiabilidade: Implementada
pela separação de nós independentes (Apresentação, Aplicação, Persistência e
E-mail externo).
- RNF05 – Disponibilidade: Aplicada
pela distribuição eficiente da carga e pelo uso de protocolos de rede
padronizados (HTTPS, TCP 3306 e SMTP).

Regras de Negócio (RN): Determinam as condições,
restrições e lógicas específicas do domínio clínico e administrativo que devem
ser rigorosamente respeitadas durante o funcionamento e processamento do
sistema.
- RN07 – Restrição de Acesso Direto
aos Dados: O Navegador do usuário
(Interface Web) nunca deve acessar diretamente o banco de dados (MySQL 8) ou o Servidor SMTP, comunicando-se
exclusivamente com a plataforma-api
via HTTPS.
- RN08 – Obrigatoriedade de Canal
Cifrado: Qualquer tráfego de dados sensíveis ou credenciais entre o
cliente e o servidor de aplicação deve obrigatoriamente utilizar o protocolo
seguro HTTPS.
- RN09 – Integridade do Banco
Distribuído: O armazenamento transacional deve concentrar-se
exclusivamente no nó dedicado do MySQL 8 através do schema estruturado,
isolando a persistência das regras de negócio.

## Decisões e justificativas
- Segurança
de dados em trânsito: o
cliente fica separado do servidor de aplicação e se comunica apenas por HTTPS,
o que protege a comunicação e as credenciais dos usuários.

- Isolamento
e integridade: o banco
de dados MySQL 8 é um nó distinto do servidor de aplicação, o que mantém a
persistência isolada e sustenta a integridade transacional exigida pelas regras
de negócio. Seu artefato schema.sql concentra a estrutura das 17 tabelas.

- Separação
de responsabilidades: cada nó
tem um papel único: apresentação (navegador), processamento (servidor de
aplicação), persistência (MySQL) e envio de e-mails (SMTP externo). O serviço
de e-mail fica fora da plataforma, em um provedor de terceiros.

- Rastreabilidade: os nós, artefatos e protocolos
mantêm correspondência com os componentes e pacotes das visões arquiteturais
anteriores. A plataforma-api, por exemplo, reflete as camadas de aplicação,
domínio e infraestrutura.
