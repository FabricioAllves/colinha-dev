/* Trilhas por stack. Cada etapa tem level 'jp' (Júnior/Pleno) ou 'senior'.
   Júnior/Pleno vê só as etapas 'jp'. Sênior vê todas. */
window.TRACKS = [
  {
    id: 'trilha-frontend', key: 'frontend', title: 'Frontend', stack: ['React', 'TypeScript', 'JavaScript'],
    icon: 'code', tone: 'blue',
    blurb: 'Para vagas de front com React: renderização, estado, performance, segurança no navegador e um cenário de System Design de interface.',
    expect: {
      jp: [
        'Explicar por que um componente renderiza de novo e quando isso importa',
        'Usar useEffect com cleanup e evitar requisições fora de ordem',
        'Separar estado da interface de dados que vêm da API',
        'Conhecer XSS, CSRF e onde guardar tokens'
      ],
      senior: [
        'Escolher CSR, SSR, SSG ou ISR justificando SEO, custo e personalização',
        'Medir antes de otimizar: Profiler, bundle, Web Vitals',
        'Desenhar a arquitetura do front: camadas, contratos com a API, erros e observabilidade',
        'Pensar em deploy, rollback e feature flags do lado do cliente'
      ]
    },
    stages: [
      { level: 'jp', title: 'JavaScript que cai em entrevista', ids: ['event-loop', 'promises'] },
      { level: 'jp', title: 'React essencial', ids: ['renderizacao', 'use-effect', 'memoizacao', 'server-client-state', 'debounce-throttle', 'optimistic-update'] },
      { level: 'jp', title: 'Renderização e carregamento', ids: ['csr-ssr-ssg', 'hydration', 'code-splitting'] },
      { level: 'jp', title: 'Segurança no navegador', ids: ['authn-authz', 'jwt-refresh', 'xss-csrf-sqli-cors'] },
      { level: 'jp', title: 'Qualidade', ids: ['testes', 'ci-cd'] },
      { level: 'jp', title: 'Cenário de System Design', ids: ['busca-autocomplete', 'modelo-system-design'] },
      { level: 'senior', title: 'Arquitetura de front', ids: ['solid', 'clean-architecture', 'rbac-abac', 'websocket-sse-polling'] },
      { level: 'senior', title: 'Produção e integração com o back', ids: ['observabilidade', 'deploy-rollback', 'idempotencia', 'chat-tempo-real'] }
    ]
  },
  {
    id: 'trilha-backend', key: 'backend', title: 'Backend', stack: ['Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    icon: 'server', tone: 'green',
    blurb: 'Para vagas de back com Node.js: Event Loop, banco, concorrência, filas, resiliência e os cenários clássicos de System Design.',
    expect: {
      jp: [
        'Explicar o Event Loop e o que bloqueia o Node.js',
        'Usar transações, índices e evitar N+1',
        'Resolver estoque concorrente e cobrança duplicada',
        'Saber quando usar fila, cache e retry'
      ],
      senior: [
        'Desenhar sistemas distribuídos: outbox, saga, consistência eventual',
        'Proteger dependências com timeout, Circuit Breaker e DLQ',
        'Escalar banco: réplicas, sharding, pool de conexões',
        'Operar em produção: métricas P95/P99, traces, deploy canary e rollback'
      ]
    },
    stages: [
      { level: 'jp', title: 'Node.js por dentro', ids: ['event-loop', 'worker-threads', 'promises', 'streams', 'tratamento-erros', 'injecao-dependencia'] },
      { level: 'jp', title: 'Banco de dados', ids: ['transacoes-acid', 'indices', 'n-mais-1', 'sql-nosql', 'connection-pool'] },
      { level: 'jp', title: 'Concorrência e idempotência', ids: ['concorrencia', 'race-condition', 'idempotencia'] },
      { level: 'jp', title: 'Filas, retry e cache', ids: ['filas', 'retry-backoff', 'dlq', 'rate-limiting', 'cache-redis'] },
      { level: 'jp', title: 'Escala e segurança', ids: ['escalabilidade', 'load-balancer', 'authn-authz', 'jwt-refresh', 'xss-csrf-sqli-cors', 'rbac-abac'] },
      { level: 'jp', title: 'Código e qualidade', ids: ['solid', 'clean-architecture', 'testes', 'ci-cd'] },
      { level: 'jp', title: 'Cenários de System Design', ids: ['estoque-limitado', 'notificacoes', 'modelo-system-design', 'quando-usar-tecnologia'] },
      { level: 'senior', title: 'Resiliência e eventos', ids: ['circuit-breaker', 'transactional-outbox', 'consistencia-eventual', 'saga'] },
      { level: 'senior', title: 'Arquitetura distribuída e dados', ids: ['microsservicos', 'teorema-cap', 'replicacao-sharding', 'deadlock', 'memory-leak'] },
      { level: 'senior', title: 'Produção', ids: ['observabilidade', 'deploy-rollback'] },
      { level: 'senior', title: 'Cenários sênior', ids: ['checkout', 'upload-arquivos', 'chat-tempo-real'] }
    ]
  },
  {
    id: 'trilha-mobile', key: 'mobile', title: 'Mobile', stack: ['React Native', 'Expo', 'TypeScript'],
    icon: 'phone', tone: 'violet',
    blurb: 'Para vagas de React Native: arquitetura e threads, listas, navegação, offline-first, tokens seguros, push e publicação nas lojas.',
    expect: {
      jp: [
        'Explicar como o JavaScript conversa com o nativo',
        'Montar listas grandes sem travar a rolagem',
        'Guardar tokens com segurança e renovar a sessão',
        'Entender push, navegação e o fluxo de publicação'
      ],
      senior: [
        'Desenhar um app offline-first com sincronização idempotente e conflitos',
        'Diagnosticar travadas: JS thread, UI thread, startup e re-renders',
        'Decidir entre OTA e build nativo, rollout gradual e force update',
        'Manter compatibilidade entre versões antigas do app e a API'
      ]
    },
    stages: [
      { level: 'jp', title: 'JavaScript e React base', ids: ['event-loop', 'promises', 'renderizacao', 'use-effect', 'memoizacao', 'server-client-state'] },
      { level: 'jp', title: 'React Native essencial', ids: ['rn-arquitetura', 'rn-threads', 'rn-listas', 'rn-navegacao'] },
      { level: 'jp', title: 'Dados, sessão e API', ids: ['rn-offline', 'rn-armazenamento-seguro', 'jwt-refresh', 'authn-authz', 'optimistic-update', 'debounce-throttle'] },
      { level: 'jp', title: 'Entrega', ids: ['rn-push', 'rn-releases', 'testes'] },
      { level: 'jp', title: 'Cenário de System Design', ids: ['notificacoes', 'modelo-system-design'] },
      { level: 'senior', title: 'Performance e nativo', ids: ['rn-performance', 'rn-nativo'] },
      { level: 'senior', title: 'App e backend juntos', ids: ['idempotencia', 'retry-backoff', 'consistencia-eventual', 'websocket-sse-polling', 'observabilidade', 'deploy-rollback'] },
      { level: 'senior', title: 'Cenários sênior', ids: ['rn-cenario-offline', 'chat-tempo-real'] }
    ]
  },
  {
    id: 'trilha-fullstack', key: 'fullstack', title: 'Full Stack', stack: ['React', 'Node.js', 'PostgreSQL'],
    icon: 'layers', tone: 'orange',
    blurb: 'React no front e Node.js no back: o caminho completo de uma requisição, do clique ao banco, e os cenários de System Design de ponta a ponta.',
    expect: {
      jp: [
        'Explicar o caminho de uma requisição do React até o banco e de volta',
        'Resolver os problemas clássicos dos dois lados: estado no front, concorrência no back',
        'Implementar autenticação e autorização ponta a ponta',
        'Escrever testes nos dois lados e automatizar no CI'
      ],
      senior: [
        'Desenhar a arquitetura completa com escala, filas e resiliência',
        'Decidir o que roda no servidor e o que roda no cliente (SSR, cache, BFF)',
        'Garantir consistência entre serviços: outbox, saga, idempotência',
        'Operar em produção com observabilidade, deploy seguro e rollback'
      ]
    },
    stages: [
      { level: 'jp', title: 'JavaScript e Node.js', ids: ['event-loop', 'promises', 'streams', 'tratamento-erros'] },
      { level: 'jp', title: 'React', ids: ['renderizacao', 'use-effect', 'memoizacao', 'server-client-state', 'csr-ssr-ssg', 'optimistic-update'] },
      { level: 'jp', title: 'Banco de dados', ids: ['transacoes-acid', 'indices', 'n-mais-1', 'connection-pool'] },
      { level: 'jp', title: 'Problemas clássicos da API', ids: ['concorrencia', 'idempotencia', 'cache-redis', 'filas', 'retry-backoff'] },
      { level: 'jp', title: 'Segurança ponta a ponta', ids: ['authn-authz', 'jwt-refresh', 'xss-csrf-sqli-cors', 'rbac-abac'] },
      { level: 'jp', title: 'Qualidade e entrega', ids: ['solid', 'testes', 'ci-cd'] },
      { level: 'jp', title: 'Cenários de System Design', ids: ['estoque-limitado', 'busca-autocomplete', 'modelo-system-design', 'quando-usar-tecnologia'] },
      { level: 'senior', title: 'Escala', ids: ['escalabilidade', 'load-balancer', 'rate-limiting', 'microsservicos'] },
      { level: 'senior', title: 'Resiliência e consistência', ids: ['circuit-breaker', 'dlq', 'transactional-outbox', 'consistencia-eventual', 'saga'] },
      { level: 'senior', title: 'Produção e arquitetura', ids: ['observabilidade', 'deploy-rollback', 'clean-architecture', 'hydration', 'code-splitting'] },
      { level: 'senior', title: 'Cenários sênior', ids: ['checkout', 'upload-arquivos', 'chat-tempo-real'] }
    ]
  }
];
