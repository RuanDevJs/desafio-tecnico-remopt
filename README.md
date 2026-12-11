### Por que escolhi o Vitest?

Escolhi o Vitest principalmente por já ter mais familiaridade com a ferramenta. Já tinha estudado e utilizado em outros cursos e projetos, então me sinto mais seguro para configurar, desenvolver e resolver possíveis problemas.

Outro motivo foi minha preocupação em evitar que novas alterações acabassem quebrando funcionalidades que já estavam prontas. Por isso, procurei criar os testes junto com as rotas, controllers e casos de uso, validando cada funcionalidade conforme ia desenvolvendo.

Também pensei um pouco mais pra frente e decidi implementar o CI/CD, mesmo não sendo uma exigência do desafio. Aproveitei para configurar um `prebuild`, que executa todos os testes automaticamente antes de gerar o build.

A ideia é simples: evitar esquecer de rodar os testes manualmente e ter mais segurança de que a aplicação está funcionando antes de gerar uma nova versão.

### Por que escolhi o Zod?

Escolhi o Zod principalmente pela facilidade de validar os dados que a API recebe e também pela integração com TypeScript.

Antigamente, fazer essas validações manualmente acabava gerando muito código repetitivo, tendo que verificar campo por campo. Com o Zod, consigo centralizar essas regras em schemas e reutilizá-los em diferentes partes do projeto.

Outro ponto que pesou bastante na minha escolha foi poder criar as validações e depois extrair os tipos automaticamente com `z.infer`, sem precisar ficar criando tudo duas vezes.

No final, minha intenção foi deixar a API mais segura e previsível, garantindo que os JSONs recebidos nas requisições estejam de acordo com o que a aplicação realmente espera, evitando que dados inválidos cheguem até os controllers e casos de uso.

### Por que escolhi o padrão Use Case?

Escolhi o padrão Use Case principalmente pelo encapsulamento e pela organização das regras de negócio. Com ele, consigo deixar cada responsabilidade isolada em sua própria classe, facilitando a manutenção e os testes.

Também consigo trabalhar com interfaces para tipar e injetar dependências, reduzindo o acoplamento entre as implementações. Isso deixa o projeto mais flexível, porque futuramente posso substituir alguma implementação ou integrar outros sistemas sem precisar alterar toda a estrutura da aplicação.

No geral, a ideia foi deixar o código mais organizado, reutilizável e fácil de testar e evoluir.

### Por que implementei CI/CD no projeto?

Principalmente para ganhar mais experiência, já que é um assunto que venho estudando há algum tempo e que também já tive contato no mercado de trabalho.

Quis deixar o projeto o mais profissional possível, então utilizei meus conhecimentos de CI/CD junto com a ajuda da IA, implementando aquilo que estava ao meu alcance.

Além disso, também coloquei o backend em produção utilizando o Railway, para ter uma API realmente hospedada e acessível, colocando em prática conceitos de automação e deploy.

### Por que escolhi o React Query?

Escolhi o React Query principalmente por ser uma biblioteca bastante utilizada no mercado e também para ganhar mais experiência com a ferramenta.

Além disso, ela facilita muito o trabalho com APIs, principalmente no gerenciamento de requisições, cache e armazenamento temporário dos dados. Com isso, consigo evitar requisições desnecessárias, melhorar a performance e deixar a aplicação mais eficiente.

### Por que escolhi o Zustand?

Escolhi o Zustand principalmente pela simplicidade e facilidade de gerenciar os estados da aplicação. Com ele, consigo organizar melhor o compartilhamento de dados entre os componentes, sem precisar de muita complexidade.

Também consigo ganhar produtividade, além de facilitar a manutenção, documentação e os testes. Outro ponto é que, utilizando seletores, consigo evitar renderizações desnecessárias e melhorar a performance da aplicação.

### O que poderia ter melhorado no projeto?

Acredito que poderia ter explorado melhor o uso do RabbitMQ, principalmente no backend. Vejo que ele teria agregado bastante valor ao fluxo de produtos e pedidos, permitindo trabalhar com processamento assíncrono e desacoplar algumas operações.

Com isso, conseguiria organizar melhor a comunicação entre os processos, melhorar o controle das operações e deixar a aplicação mais preparada para crescer futuramente.

Além disso, no frontend, poderia ter utilizado o React Hook Form para organizar melhor o gerenciamento dos formulários, principalmente nas funcionalidades de criação, edição e exclusão de produtos.

Com ele, teria mais controle sobre os valores, validações e estados dos formulários, deixando os componentes mais organizados e facilitando a manutenção do projeto.

### Por que não implementei testes no frontend?

Inicialmente, tentei utilizar o Cypress, mas acabei enfrentando alguns conflitos. Cheguei a considerar o Playwright, mas, pelo tempo disponível e considerando que o backend já estava bem testado, optei por priorizar a conclusão das funcionalidades.

Também tive pouco tempo para desenvolver o projeto, principalmente por conciliar com o trabalho. Acabei deixando algumas ideias de lado para conseguir entregar tudo.

Mas acredito que os testes no frontend teriam agregado bastante, principalmente nos componentes da Home, criação de usuários e nos estados gerenciados pelo Zustand.

### Como utilizei a IA durante o desenvolvimento?

Utilizei principalmente o Cursor IA como uma ferramenta de apoio ao desenvolvimento. Antes de começar, planejei a estrutura do projeto, as funcionalidades e o que poderia ou não ser implementado. Também fiz revisões de ponta a ponta para identificar possíveis melhorias.

Durante o desenvolvimento, fui trabalhando feature por feature, sempre consultando a IA, revisando o código, testando e fazendo commits e Pull Requests no GitHub. Não deixei a IA desenvolver tudo de uma vez. Preferi construir aos poucos, validando cada etapa antes de avançar.

Para mim, a IA foi muito mais uma ferramenta de aprendizado e produtividade do que simplesmente uma forma de gerar código. Inclusive, me ajudou a conhecer bibliotecas e tecnologias que ainda não dominava, principalmente na configuração do CI/CD e no deploy utilizando Railway.
