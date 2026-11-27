window.EXTRAS = {
  intro: {
    lead: 'Numa entrevista com Tech Lead para Full Stack Node.js e React, o foco é arquitetura, resolução de problemas e decisões técnicas. Cada lição mostra o problema, a solução em passos com diagrama, o código e o que responder.'
  },
  formula: [
    { t: 'Problema', s: 'O que pode dar errado e em que escala' },
    { t: 'Solução', s: 'A técnica ou arquitetura que resolve' },
    { t: 'Motivo da escolha', s: 'Por que esta e não outra' },
    { t: 'Trade-offs', s: 'Custos, limites e complexidade' }
  ],
  sequence: ['Entender o problema', 'Identificar os riscos', 'Propor a solução', 'Justificar a escolha', 'Explicar os trade-offs'],
  focus: {
    text: 'Estude principalmente os cenários 1, 2 e 4. Eles se encaixam nas suas experiências com checkout, pagamentos e importação de arquivos, então dá para responder com exemplos reais do seu trabalho.',
    ids: ['checkout', 'estoque-limitado', 'upload-arquivos']
  },
  closing: 'Um bom System Design não é aquele que utiliza mais tecnologias. É aquele que resolve o problema com a menor complexidade necessária e consegue evoluir conforme a demanda cresce.',
  questions: [
    { q: 'Como evitar que um cliente seja cobrado duas vezes?', a: 'Idempotência + constraint única + transação.', id: 'idempotencia' },
    { q: 'Como impedir que duas pessoas comprem o último produto do estoque?', a: 'Operação atômica ou lock + transação.', id: 'concorrencia' },
    { q: 'Como processar 100 mil e-mails?', a: 'Filas + workers + processamento em lotes + retry.', id: 'notificacoes' },
    { q: 'Como lidar com uma API externa indisponível?', a: 'Timeout + retry com backoff + Circuit Breaker.', id: 'circuit-breaker' },
    { q: 'Como receber webhooks duplicados?', a: 'Identificador único do evento + processamento idempotente.', id: 'idempotencia' },
    { q: 'Como lidar com um aumento repentino de acessos?', a: 'Cache + Load Balancer + escalabilidade horizontal.', id: 'escalabilidade' },
    { q: 'Como investigar lentidão em produção?', a: 'Métricas, logs, traces, análise de queries e consumo de recursos.', id: 'observabilidade' },
    { q: 'Como evitar que uma requisição antiga sobrescreva uma nova no React?', a: 'AbortController ou controle da ordem das respostas.', id: 'use-effect' },
    { q: 'Como garantir que um evento seja publicado após salvar no banco?', a: 'Transactional Outbox.', id: 'transactional-outbox' }
  ],
  summary: [
    { title: '1. Backend e System Design', icon: 'server', rows: [
      ['Concorrência', 'Utilizar locks, transações, operações atômicas e controle de concorrência otimista ou pessimista para evitar inconsistências.', 'concorrencia'],
      ['Idempotência', 'Garantir que repetir uma operação não gere efeitos duplicados. Utilizar Idempotency-Key, identificadores únicos e constraints no banco.', 'idempotencia'],
      ['Race Condition', 'Quando operações concorrentes acessam um mesmo recurso e o resultado depende da ordem de execução.', 'race-condition'],
      ['Filas e mensageria', 'Desacoplar serviços e processar tarefas de forma assíncrona utilizando SQS, RabbitMQ ou Kafka.', 'filas'],
      ['Retry e Backoff', 'Reexecutar operações que falharam temporariamente, aumentando progressivamente o intervalo entre tentativas.', 'retry-backoff'],
      ['Dead Letter Queue (DLQ)', 'Armazenar mensagens que excederam o limite de tentativas para investigação e reprocessamento.', 'dlq'],
      ['Circuit Breaker', 'Interromper temporariamente chamadas a um serviço instável para evitar falhas em cascata.', 'circuit-breaker'],
      ['Rate Limiting', 'Limitar a quantidade de requisições por usuário, IP ou token para proteger a aplicação.', 'rate-limiting'],
      ['Cache', 'Utilizar Redis, por exemplo, para reduzir consultas ao banco e melhorar o tempo de resposta, considerando TTL e invalidação.', 'cache-redis'],
      ['Escalabilidade horizontal e vertical', 'Horizontal é adicionar instâncias; vertical é aumentar os recursos de uma instância.', 'escalabilidade'],
      ['Load Balancer', 'Distribuir requisições entre múltiplas instâncias da aplicação.', 'load-balancer'],
      ['Microsserviços vs. Monolito', 'Avaliar complexidade, custo operacional, escalabilidade e necessidade de independência entre serviços.', 'microsservicos'],
      ['Consistência eventual', 'Aceitar que sistemas distribuídos possam apresentar divergências temporárias até que os dados sejam sincronizados.', 'consistencia-eventual'],
      ['Transactional Outbox', 'Garantir que uma alteração no banco e o registro de um evento aconteçam na mesma transação, evitando perda de eventos.', 'transactional-outbox']
    ]},
    { title: '2. Node.js e JavaScript', icon: 'cpu', rows: [
      ['Event Loop', 'Permite que o Node.js execute operações de I/O de forma assíncrona sem bloquear a thread principal.', 'event-loop'],
      ['Single Thread', 'O JavaScript executa principalmente em uma thread, mas o Node.js utiliza recursos adicionais para operações assíncronas.', 'worker-threads'],
      ['Worker Threads', 'Utilizadas para tarefas intensivas em CPU que poderiam bloquear o Event Loop.', 'worker-threads'],
      ['Promise.all', 'Executa operações concorrentemente e rejeita caso alguma delas falhe.', 'promises'],
      ['Promise.allSettled', 'Aguarda todas as operações, independentemente de sucesso ou falha.', 'promises'],
      ['Streams', 'Processam dados em partes, evitando carregar arquivos inteiros na memória.', 'streams'],
      ['Memory Leak', 'Retenção desnecessária de objetos na memória, causada, por exemplo, por listeners, referências ou caches sem controle.', 'memory-leak'],
      ['Injeção de dependência', 'Reduz o acoplamento entre componentes e facilita testes e manutenção.', 'injecao-dependencia'],
      ['Tratamento de erros', 'Centralizar exceções, padronizar respostas e separar erros de negócio de erros inesperados.', 'tratamento-erros']
    ]},
    { title: '3. Banco de dados', icon: 'database', rows: [
      ['ACID', 'Atomicidade, consistência, isolamento e durabilidade das transações.', 'transacoes-acid'],
      ['Índices', 'Melhoram a velocidade das consultas, mas possuem custo de armazenamento e escrita.', 'indices'],
      ['Lock otimista', 'Utiliza versionamento para identificar se um registro foi alterado concorrentemente.', 'concorrencia'],
      ['Lock pessimista', 'Bloqueia o recurso durante uma transação para impedir alterações conflitantes.', 'concorrencia'],
      ['Deadlock', 'Quando transações ficam esperando recursos bloqueados umas pelas outras.', 'deadlock'],
      ['N+1 Queries', 'Realizar múltiplas consultas desnecessárias para buscar dados relacionados.', 'n-mais-1'],
      ['SQL vs. NoSQL', 'Escolher conforme relacionamento dos dados, consistência, flexibilidade e padrão de acesso.', 'sql-nosql'],
      ['Connection Pool', 'Reutilizar conexões com o banco, evitando o custo de abrir uma conexão a cada requisição.', 'connection-pool']
    ]},
    { title: '4. React e Frontend', icon: 'code', rows: [
      ['Renderização e re-renderização', 'Entender como mudanças de estado, propriedades e contexto afetam os componentes.', 'renderizacao'],
      ['useMemo', 'Memorizar o resultado de um cálculo entre renderizações.', 'memoizacao'],
      ['useCallback', 'Memorizar a referência de uma função entre renderizações.', 'memoizacao'],
      ['React.memo', 'Evitar renderizações desnecessárias quando as propriedades não mudam.', 'memoizacao'],
      ['useEffect', 'Sincronizar componentes com sistemas externos e realizar cleanup quando necessário.', 'use-effect'],
      ['Server State vs. Client State', 'Diferenciar dados provenientes da API de estados locais da interface. Exemplo: TanStack Query e Zustand.', 'server-client-state'],
      ['CSR, SSR e SSG', 'Entender as estratégias de renderização e seus impactos em SEO, performance e infraestrutura.', 'csr-ssr-ssg'],
      ['Hydration', 'Processo de tornar interativo o HTML previamente renderizado no servidor.', 'hydration'],
      ['Code Splitting e Lazy Loading', 'Carregar recursos sob demanda para reduzir o tamanho inicial do bundle.', 'code-splitting'],
      ['Debounce vs. Throttle', 'Debounce aguarda uma pausa nos eventos; throttle limita a frequência de execução.', 'debounce-throttle'],
      ['Optimistic Update', 'Atualizar a interface antes da confirmação do backend, revertendo caso ocorra um erro.', 'optimistic-update']
    ]},
    { title: '5. Segurança', icon: 'shield', rows: [
      ['Autenticação vs. Autorização', 'Identificar quem é o usuário e verificar o que ele pode acessar.', 'authn-authz'],
      ['JWT e Refresh Token', 'Utilizar tokens de acesso com duração curta e mecanismos seguros de renovação.', 'jwt-refresh'],
      ['XSS', 'Injeção de scripts maliciosos na aplicação.', 'xss-csrf-sqli-cors'],
      ['CSRF', 'Induzir um navegador autenticado a executar uma requisição indesejada.', 'xss-csrf-sqli-cors'],
      ['SQL Injection', 'Prevenir utilizando queries parametrizadas e validação de entradas.', 'xss-csrf-sqli-cors'],
      ['CORS', 'Política do navegador que controla o acesso a recursos entre diferentes origens.', 'xss-csrf-sqli-cors'],
      ['RBAC', 'Controle de acesso baseado em papéis e permissões.', 'rbac-abac']
    ]},
    { title: '6. Arquitetura, testes e DevOps', icon: 'git', rows: [
      ['SOLID', 'Princípios para construir código desacoplado, extensível e de fácil manutenção.', 'solid'],
      ['Clean Architecture', 'Isolar regras de negócio de frameworks e infraestrutura.', 'clean-architecture'],
      ['Testes unitários', 'Validar comportamentos isolados.', 'testes'],
      ['Testes de integração', 'Validar a comunicação entre componentes e dependências.', 'testes'],
      ['Testes E2E', 'Validar fluxos completos da aplicação.', 'testes'],
      ['CI/CD', 'Automatizar testes, builds e deploys.', 'ci-cd'],
      ['Observabilidade', 'Utilizar logs estruturados, métricas e traces para investigar problemas.', 'observabilidade'],
      ['Rollback', 'Restaurar uma versão estável quando um deploy apresenta problemas.', 'deploy-rollback']
    ]}
  ],
  flashcards: [
    { q: 'Duas pessoas tentam comprar o último produto. Como resolver?', a: 'Utilizaria uma atualização atômica condicionada ao estoque disponível, com reserva e criação do pedido na mesma transação. Locks também podem ser utilizados em operações mais complexas.', id: 'concorrencia' },
    { q: 'Como garantir que uma cobrança não seja realizada duas vezes?', a: 'Idempotency Key persistida com constraint única, processamento atômico e propagação da chave para o gateway. Também implementaria reconciliação para resultados incertos.', id: 'idempotencia' },
    { q: 'O Node.js é single thread? Como suporta várias requisições?', a: 'O JavaScript normalmente executa em uma thread principal, mas operações assíncronas são coordenadas pelo Event Loop, sistema operacional e libuv.', id: 'event-loop' },
    { q: 'Como processar um CSV de 2 GB?', a: 'Upload direto para S3, fila de processamento, worker utilizando Streams, backpressure e inserções em lote no banco.', id: 'streams' },
    { q: 'O que fazer quando uma API externa fica indisponível?', a: 'Timeout, retries limitados com exponential backoff e jitter, Circuit Breaker e fallback adequado.', id: 'circuit-breaker' },
    { q: 'Salvei um pedido no banco, mas a publicação na fila falhou. Como resolver?', a: 'Transactional Outbox: persistir pedido e evento na mesma transação, publicar posteriormente e utilizar consumidores idempotentes.', id: 'transactional-outbox' },
    { q: 'Como escalar um backend Node.js?', a: 'Instâncias stateless, Load Balancer, auto scaling, cache, filas e dimensionamento adequado do banco.', id: 'escalabilidade' },
    { q: 'Como evitar que um webhook seja processado duas vezes?', a: 'Registrar o ID único do evento com uma constraint e realizar o registro e a alteração de negócio na mesma transação.', id: 'idempotencia' },
    { q: 'Como investigar uma API lenta em produção?', a: 'Analisar métricas de latência, traces, logs, queries, índices, Connection Pool, dependências externas e utilização de CPU e memória.', id: 'observabilidade' },
    { q: 'Quando escolher microsserviços?', a: 'Quando a necessidade de autonomia, escalabilidade independente ou isolamento justificar os custos de comunicação, observabilidade e operação distribuída.', id: 'microsservicos' },
    { q: 'Como melhorar a performance de uma aplicação React?', a: 'Medir com Profiler, identificar renderizações desnecessárias, dividir bundles, otimizar estados e aplicar memoização quando necessário.', id: 'memoizacao' },
    { q: 'Qual a diferença entre lock otimista e pessimista?', a: 'O otimista detecta conflitos por versionamento; o pessimista bloqueia o recurso antes de alterações conflitantes.', id: 'concorrencia' },
    { q: 'Como fazer rollback de uma transação entre microsserviços?', a: 'Utilizar Saga com operações compensatórias, considerando que não existe um rollback ACID único entre serviços independentes.', id: 'saga' },
    { q: 'Como impedir que um usuário acesse uma rota sem permissão?', a: 'Validar autenticação e autorização no backend. Ocultar a rota no frontend melhora a experiência, mas não substitui segurança.', id: 'authn-authz' },
    { q: 'Por que não utilizar Redis para tudo?', a: 'Redis é excelente para dados de acesso rápido, mas precisamos considerar persistência, consistência, consumo de memória e o papel do banco como fonte da verdade.', id: 'cache-redis' },
    { q: 'Como fazer um autocomplete que não sobrecarregue a API?', a: 'Debounce no campo, cancelar a requisição anterior com AbortController, cache no cliente, índice de busca e cache de prefixos populares no servidor, além de Rate Limiting.', id: 'busca-autocomplete' },
    { q: 'Como renderizar uma lista de 10 mil itens no React Native sem travar?', a: 'FlatList ou FlashList virtualizada, keyExtractor estável, renderItem memoizado, getItemLayout quando a altura é fixa e paginação com onEndReached.', id: 'rn-listas' },
    { q: 'Por que a animação trava quando a JS thread está ocupada?', a: 'Animações que dependem da JS thread param junto com ela. Com useNativeDriver ou Reanimated (worklets), a animação roda na UI thread e continua fluida.', id: 'rn-threads' },
    { q: 'O que muda na Nova Arquitetura do React Native?', a: 'O JavaScript chama o nativo direto via JSI, sem a bridge assíncrona com JSON. Fabric é o novo renderizador e os TurboModules carregam sob demanda, com tipos gerados pelo Codegen.', id: 'rn-arquitetura' },
    { q: 'Onde guardar o token de acesso num app React Native?', a: 'No Keychain (iOS) ou Keystore (Android), via expo-secure-store ou react-native-keychain. Nunca em AsyncStorage, que não é criptografado. Access token curto e refresh token com rotação.', id: 'rn-armazenamento-seguro' },
    { q: 'O app ficou offline e o usuário criou 3 pedidos. Como sincronizar sem duplicar?', a: 'Fila local persistida com uma Idempotency-Key por pedido. Ao reconectar, envia em ordem e repete com a mesma chave em caso de timeout; o servidor deduplica pela chave.', id: 'rn-offline' },
    { q: 'Dá para corrigir um bug em código nativo com atualização OTA?', a: 'Não. OTA (EAS Update) troca só JavaScript e assets. Mudança nativa exige nova build e revisão da loja; o runtimeVersion impede enviar JS incompatível.', id: 'rn-releases' },
    { q: 'Como enviar push para 1 milhão de dispositivos?', a: 'Publicar em fila, workers enviando em lotes para APNs e FCM, respeitar limites dos provedores, retry com backoff e remover tokens inválidos ou expirados.', id: 'rn-push' }
  ],
  planIntro: 'Não tente memorizar todos os assuntos com a mesma profundidade. Priorize os conceitos que mais demonstram maturidade técnica e capacidade de resolução de problemas.',
  plan: [
    { badge: 'PRIORIDADE ALTA', tag: 'problema', title: 'Estudar primeiro', items: [
      { k: 'a1', t: 'Concorrência, Race Condition e Locks', id: 'concorrencia' },
      { k: 'a2', t: 'Idempotência', id: 'idempotencia' },
      { k: 'a3', t: 'Transações e ACID', id: 'transacoes-acid' },
      { k: 'a4', t: 'Event Loop e Worker Threads', id: 'event-loop' },
      { k: 'a5', t: 'Filas, Retry, DLQ e Circuit Breaker', id: 'filas' },
      { k: 'a6', t: 'Cache e Redis', id: 'cache-redis' },
      { k: 'a7', t: 'Escalabilidade e Load Balancer', id: 'escalabilidade' }
    ]},
    { badge: 'PRIORIDADE MÉDIA', tag: 'pegadinha', title: 'Revisar em seguida', items: [
      { k: 'm1', t: 'Transactional Outbox e Saga', id: 'transactional-outbox' },
      { k: 'm2', t: 'Índices, N+1 e Connection Pool', id: 'indices' },
      { k: 'm3', t: 'React: renderização e hooks', id: 'renderizacao' },
      { k: 'm4', t: 'Server State e Client State', id: 'server-client-state' },
      { k: 'm5', t: 'JWT, RBAC e segurança', id: 'jwt-refresh' },
      { k: 'm6', t: 'SOLID e Clean Architecture', id: 'solid' }
    ]},
    { badge: 'COMPLEMENTAR', tag: 'solucao', title: 'Se sobrar tempo', items: [
      { k: 'c1', t: 'Consistência eventual e CAP', id: 'consistencia-eventual' },
      { k: 'c2', t: 'Replicação e Sharding', id: 'replicacao-sharding' },
      { k: 'c3', t: 'CI/CD e observabilidade', id: 'ci-cd' }
    ]}
  ],
  senior: {
    lead: 'Uma das melhores formas de demonstrar senioridade é explicar o motivo da sua escolha e reconhecer suas limitações.',
    question: 'Exemplo: perguntaram como resolver concorrência.',
    bad: 'Utilizaria Redis e locks.',
    good: 'Primeiro identificaria qual recurso está sendo compartilhado e quais garantias de consistência são necessárias. Se estivermos falando de estoque, priorizaria uma operação atômica no próprio banco. Caso a operação envolvesse múltiplos registros, avaliaria transações e locks. Só consideraria um lock distribuído se o cenário realmente exigisse, pois adicionaria complexidade operacional.',
    after: 'Perceba que a segunda resposta não diz só qual tecnologia usar. Ela mostra que você sabe <strong>analisar o problema</strong>, <strong>avaliar alternativas</strong> e <strong>escolher a solução adequada</strong>.',
    experience: 'Você já tem experiências fortes para usar como exemplo: gateways de pagamento, checkout, importação de arquivos, investigação de logs no CloudWatch e no Grafana e problemas em produção. Relacione cada conceito teórico com uma situação real que você viveu.',
    disclaimer: 'Os exemplos de código deste guia são didáticos e simplificados; não representam implementações completas de produção. PostgreSQL, Redis, AWS, Node.js e React são tecnologias de referência para facilitar o estudo, mas os conceitos se aplicam a outras stacks.'
  }
};
