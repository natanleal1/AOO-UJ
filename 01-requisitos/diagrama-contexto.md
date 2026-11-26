# Diagrama de contexto
Notação: Diagrama de contexto (flowchart)

## Diagrama
```mermaid
flowchart LR
  ADM[["«ator» Administrador"]]
  ATD[["«ator» Atendente"]]
  PSI[["«ator» Psicólogo"]]
  PAC[["«ator» Paciente"]]
  SEX[["«ator» Serviço Externo (e-mail)"]]
  SIS(("Plataforma para Psicólogos"))

  ADM -- "usuários, perfis, permissões, cadastros" --> SIS
  SIS -- "painel, listagens, registros de auditoria" --> ADM
  ATD -- "pacientes, vínculos, agendamentos, lista de espera" --> SIS
  SIS -- "agenda, disponibilidade, conflitos" --> ATD
  PSI -- "disponibilidade, confirmações, cancelamentos, atendimentos" --> SIS
  SIS -- "agenda, pacientes vinculados, histórico" --> PSI
  PAC -- "login, cancelamento, consulta de dados próprios" --> SIS
  SIS -- "agenda e informações próprias" --> PAC
  SIS -- "Notificacao (CONFIRMACAO, VAGA_DISPONIVEL, LEMBRETE_CONSULTA)" --> SEX
  SEX -- "status de entrega" --> SIS
  SEX -. "e-mail" .-> PAC

  classDef sistema fill:#e8f1fb,stroke:#1f5f99,stroke-width:2px
  classDef externo fill:#fff4e0,stroke:#b9770e
  class SIS sistema
  class SEX externo
```

## Objetivo
O diagrama de contexto tem como objetivo apresentar uma visão geral da Plataforma para Psicólogos, demonstrando como o sistema se relaciona com os diferentes usuários e serviços externos que participam do seu funcionamento.
A plataforma busca centralizar e facilitar atividades relacionadas à gestão de pacientes, agendamentos, disponibilidade dos profissionais, confirmações e cancelamentos de consultas. Além disso, permite que cada usuário tenha acesso ás funcionalidades correspondentes ao seu papel no sistema, como administrador, atendente, psicólogo ou paciente.
Dessa forma, o diagrama ajuda a compreender os limites do sistema, suas principais responsabilidades e a troca de informações entre a plataforma e os elementos externos.


## Como ler o diagrama
A leitura do diagrama começa pelo elemento central, identificado como Plataforma para psicólogos. Ele representa o sistema que está sendo desenvolvido e concentra as principais operações da aplicação.
Ao redor dele estão os atores, que representam as pessoas e os serviços externos que interagem com a plataforma. Cada ator possui uma função específica e troca informações com o sistema de acordo com suas responsabilidades.
As setas indicam o fluxo de informações. Quando a seta parte de um ator em direção à plataforma, significa que ele está enviando dados ou realizando alguma operação. Quando parte da plataforma em direção ao ator, representa informações que o sistema disponibiliza com reposta.

Os principais atores são:
Administrador: responsável pelo gerenciamento de usuários, perfis, permissões e cadastros. Também possui acesso a painéis, listagens e registros de auditoria.

Atendente: realiza atividades relacionadas ao cadastro de pacientes, vínculos, agendamentos e gerenciamento da lista de espera. Recebe informações sobre a agenda, disponibilidade dos profissionais e possíveis conflitos.

Psicólogo: informa sua disponibilidade, confirma ou cancela consultas e registra atendimentos. Também pode consultar sua agenda, os pacientes vinculados e o histórico.

Paciente: pode realizar login, cancelar consultas e consultar seus próprios dados. A plataforma disponibiliza informações relacionadas à sua agenda e aos seus registros.

Serviço Externo (e-mail): recebe as notificações geradas pela plataforma e retorna o status de entrega. Também participa do envio de e-mails aos pacientes.


## Relação com o sistema
- Casos de uso relacionados: UC-01, UC-03, UC-11, UC-13, UC-17, UC-19
- Classes/componentes envolvidos: `Notificacao`, `ServicoNotificacao`
- Requisitos (RF/RNF/RN): 

Relação com o sistema (Requisitos):
O diagrama de contexto está diretamente relacionado aos requisitos do sistema, pois apresenta as principais interações que precisam ser consideradas durante o desenvolvimento da plataforma. A partir dessas interações, é possível identificar funcionalidades, características de qualidade e regras que devem orientar o funcionamento da aplicação.

 Requisitos Funcionais (RF):	
Os requisitos funcionais representam aquilo que o sistema deve ser capaz de fazer. Com base nas interações apresentadas no diagrama, podemos identificar os seguintes:

•	RF01 – Gerenciamento de usuários: permitir que o administrador cadastre e gerencie usuários, perfis e permissões de acesso.

•	RF02 – Gerenciamento de pacientes: permitir que o atendente realize cadastros de pacientes e estabeleça vínculos com os profissionais.

•	RF03 – Gerenciamento de agendamentos: permitir o cadastro, a consulta e o gerenciamento de agendamentos.

•	RF04 – Controle de disponibilidade: permitir que os psicólogos informem seus horários disponíveis para atendimento.

•	RF05 – Confirmação e cancelamento: permitir que os psicólogos confirmem ou cancelem atendimentos e que os pacientes realizem cancelamentos.

•	RF06 – Lista de espera: permitir que o atendente gerencie pacientes que aguardam a disponibilidade de horários.

•	RF07 – Consulta de informações: permitir que psicólogos visualizem suas agendas, pacientes vinculados e históricos, enquanto pacientes consultam seus próprios dados.

•	RF08 – Registro de atendimentos: permitir que os psicólogos registrem informações relacionadas aos atendimentos realizados.

•	RF09 – Envio de notificações: integrar a plataforma a um serviço externo de e-mail para enviar confirmações, avisos de vagas disponíveis e lembretes de consultas.

•	RF10 – Auditoria: disponibilizar ao administrador registros de auditoria das operações realizadas no sistema.



 Requisitos Não Funcionais (RNF):
Os requisitos não funcionais estão relacionados à qualidade e às condições de funcionamento da plataforma. Embora não estejam representados diretamente no diagrama de contexto, algumas características são importantes para esse tipo de sistema.

•	RNF01 – Segurança: garantir que cada usuário tenha acesso somente às funcionalidades e informações permitidas pelo seu perfil.

•	RNF02 – Privacidade: proteger os dados pessoais dos pacientes e as informações relacionadas aos atendimentos.

•	RNF03 – Usabilidade: oferecer uma interface simples e organizada, facilitando a utilização por administradores, atendentes, psicólogos e pacientes.

•	RNF04 – Confiabilidade: garantir que as operações de agendamento, confirmação e cancelamento sejam processadas corretamente.

•	RNF05 – Disponibilidade: manter a plataforma acessível para que os usuários possam realizar suas atividades sempre que necessário.



 Regras de Negócio (RN):
As regras de negócio definem condições e restrições que devem ser respeitadas durante a utilização da plataforma. Considerando os papéis dos atores e as informações apresentadas no diagrama, destacam-se:

•	RN01 – Controle de permissões: cada usuário deve possuir permissões compatíveis com sua função dentro da plataforma.

•	RN02 – Acesso do paciente: o paciente deve consultar somente seus próprios dados e informações.

•	RN03 – Disponibilidade profissional: os agendamentos devem respeitar os horários de disponibilidade informados pelos psicólogos.

•	RN04 – Conflitos de agenda: o sistema deve identificar possíveis conflitos de horários antes de permitir um agendamento.

•	RN05 – Lista de espera: quando uma vaga estiver disponível, os pacientes que aguardam atendimento poderão ser notificados.

•	RN06 – Notificações: o sistema deve gerar notificações para confirmação de consultas, disponibilidade de vagas e lembretes de atendimento.



## Decisões e justificativas
Durante a elaboração do diagrama, foram consideradas as responsabilidades de cada participante e a necessidade de manter uma separação clara entre as funções disponíveis na plataforma.
Uma das principais decisões foi dividir os usuários em quatro atores: administrador, atendente, psicólogo e paciente.
Essa separação foi realizada porque cada um possui responsabilidades diferentes e necessita de acessos específicos. Dessa maneira, evita-se que todos os usuários tenham acesso às mesmas funcionalidades e informações.
Outra decisão foi representar o serviço de e-mail como um elemento externo ao sistema. Isso acontece porque o envio das mensagens é realizado por um serviço independente, integrado à plataforma para encaminhar notificações aos pacientes. Além disso, o retorno do status de entrega permite que o sistema receba informações sobre o processamento dessas mensagens.
Também foi considerada a importância de separar as atividades administrativas das atividades profissionais.
O administrador fica responsável pelo gerenciamento geral da plataforma, enquanto o atendente cuida das operações relacionadas aos pacientes e agendamentos. Já o psicólogo concentra suas atividades na disponibilidade, nos atendimentos e no acompanhamento dos pacientes.
Por fim, a participação do paciente foi limitada às operações relacionadas ao próprio acesso, consulta de informações e cancelamento de consultas. Essa decisão ajuda a manter a organização do sistema e reforça a necessidade de proteger os dados dos usuários.
Essas escolhas contribuem para uma estrutura mais organizada, na qual cada participante conhece suas responsabilidades e o sistema consegue controlar melhor a circulação das informações.

