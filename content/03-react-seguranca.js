COURSE.add({
  id: 'react', order: 4, num: '04',
  title: 'React e Frontend',
  icon: 'code',
  blurb: 'Renderização, hooks, estado do servidor, estratégias de renderização e truques de percepção de performance.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'renderizacao',
      title: 'Renderização e re-renderização',
      en: 'Rendering',
      subtitle: 'O que faz um componente renderizar de novo e por que isso não significa mexer no DOM.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'Os três gatilhos de uma nova renderização',
        'A diferença entre renderizar e atualizar o DOM',
        'O papel da reconciliação',
        'Por que medir com o React Profiler antes de otimizar'
      ],
      diagram: {
        w: 600, h: 380,
        nodes: [
          { id: 'st', x: 130, y: 70, label: 'Estado', sub: 'useState', icon: 'zap', tone: 'orange' },
          { id: 'pai', x: 130, y: 190, label: 'Componente pai', sub: 'renderizou', icon: 'layers', tone: 'violet' },
          { id: 'ctx', x: 130, y: 310, label: 'Contexto', sub: 'valor mudou', icon: 'link', tone: 'blue' },
          { id: 'comp', x: 440, y: 190, label: 'Counter', sub: 'renderiza', icon: 'code', tone: 'green' }
        ],
        edges: [
          { id: 'e1', from: 'st', to: 'comp', label: 'setCount' },
          { id: 'e2', from: 'pai', to: 'comp', label: 're-render' },
          { id: 'e3', from: 'ctx', to: 'comp', label: 'useContext' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Por que meu componente renderizou?',
          text: '<p>Cada atualização efetiva do contador provoca uma nova renderização. O <code>console.log</code> aparece a cada clique.</p><p>Para otimizar um componente, primeiro você precisa saber <strong>o que dispara</strong> uma renderização.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [4],
            code: `function Counter() {
  const [count, setCount] = useState(0);

  console.log('Renderizou');

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}`
          }
        },
        {
          tag: 'conceito', label: 'Gatilhos', title: 'Três motivos para renderizar de novo',
          text: '<p>Um componente React pode renderizar novamente quando:</p><ul><li>seu <strong>estado</strong> é atualizado;</li><li>seu <strong>componente pai</strong> renderiza;</li><li>um <strong>contexto</strong> que ele consome é alterado.</li></ul>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], on: ['st', 'pai', 'ctx', 'comp'] }
        },
        {
          tag: 'tecnica', label: 'Reconciliação', title: 'Renderizar não é alterar o DOM',
          text: '<p>O React compara o resultado da renderização com o estado anterior da interface por meio da <strong>reconciliação</strong>.</p><p>Só depois disso ele aplica no DOM as alterações necessárias. Se nada mudou no resultado, o DOM fica como estava.</p><p>No diagrama, as três setas acesas chegam ao mesmo <strong>Counter</strong>: estado, componente pai e contexto.</p>',
          scene: {
            type: 'flow', active: 2,
            items: [
              { t: 'Atualização de estado', s: 'setCount(1)', tone: 'orange' },
              { t: 'Renderização', s: 'a função roda de novo', tone: 'violet' },
              { t: 'Reconciliação', s: 'compara com a UI anterior', tone: 'blue' },
              { t: 'DOM', s: 'só o que mudou', tone: 'green' }
            ]
          }
        },
        {
          tag: 'pegadinha', label: 'Render x DOM', title: 'Re-render barato, DOM caro',
          text: '<p>Na entrevista, deixe claro que uma re-renderização <strong>não significa necessariamente</strong> uma atualização no DOM.</p><p>O custo real costuma estar em renderizações em cascata de árvores grandes ou em cálculos pesados dentro do componente.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Renderização', tone: 'violet', icon: 'code', items: ['Executa a função do componente', 'Gera a nova descrição da interface', 'Pode acontecer sem mudança visível'] },
            right: { title: 'Atualização do DOM', tone: 'green', icon: 'check', items: ['Acontece depois da reconciliação', 'Aplica apenas as diferenças', 'É o que o usuário vê mudar'] }
          }
        },
        {
          tag: 'tecnica', label: 'Medir', title: 'Profiler antes de otimizar',
          text: '<p>Para investigar problemas de performance, use o <strong>React Profiler</strong>: ele mostra quais componentes renderizaram, quantas vezes e quanto tempo levaram.</p><p>Só depois aplique memoização ou reorganize o estado.</p>',
          tip: { title: 'Bom saber', text: 'Veja a lição de <a href="#memoizacao">useMemo, useCallback e React.memo</a> para o passo seguinte.' },
          scene: {
            type: 'flow', active: 0,
            items: [
              { t: 'Medir', s: 'React Profiler', tone: 'green' },
              { t: 'Identificar', s: 'renders desnecessários', tone: 'orange' },
              { t: 'Otimizar', s: 'memo, estado, bundle', tone: 'violet' },
              { t: 'Medir de novo', s: 'confirmar o ganho', tone: 'blue' }
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como explicar a renderização',
          text: '<p>Cite os três gatilhos, explique a reconciliação e termine dizendo que você mede antes de otimizar.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], badges: { comp: 'reconcilia → DOM' } }
        }
      ],
      quiz: {"q": "Um componente filho renderiza toda vez que o pai muda de estado, mesmo com as mesmas props. O que acontece com o DOM?", "options": ["O DOM do filho é recriado inteiro a cada render", "O React compara o resultado e só altera o DOM onde algo mudou", "O filho só renderiza se tiver um useEffect", "Todo re-render é um bug e deve ser evitado com React.memo"], "answer": 1, "why": "Renderizar é executar a função do componente; a reconciliação decide o que de fato muda no DOM. Só otimize se o Profiler mostrar custo real."},
      answer: 'O React utiliza um processo de renderização e reconciliação para identificar alterações na interface. Uma re-renderização não significa necessariamente uma atualização no DOM. Para investigar problemas de performance, utilizaria o React Profiler antes de aplicar otimizações.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'memoizacao',
      title: 'useMemo, useCallback e React.memo',
      en: 'Memoization',
      subtitle: 'Três ferramentas de memoização: o que cada uma guarda e quando vale o custo.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'useMemo memoriza o resultado de um cálculo',
        'useCallback memoriza a referência de uma função',
        'React.memo evita renderizar com props equivalentes',
        'Por que memoizar tudo não é boa prática'
      ],
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Um cálculo que roda a cada renderização',
          text: '<p>Filtrar uma lista grande dentro do componente roda de novo em <strong>toda</strong> renderização, mesmo quando nem a lista nem a busca mudaram.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [1, 2, 3],
            code: `const filteredProducts = products.filter(
  product => product.name.includes(search)
);
// roda de novo a cada renderização do componente`
          }
        },
        {
          tag: 'solucao', label: 'useMemo', title: 'useMemo guarda o resultado',
          text: '<p><code>useMemo</code> memoriza o resultado de um cálculo.</p><p>O React pode reutilizar o resultado enquanto as dependências permanecerem iguais: aqui, <code>products</code> e <code>search</code>.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [1, 5],
            code: `const filteredProducts = useMemo(() => {
  return products.filter(
    product => product.name.includes(search)
  );
}, [products, search]);`
          }
        },
        {
          tag: 'tecnica', label: 'useCallback', title: 'useCallback guarda a referência da função',
          text: '<p><code>useCallback</code> memoriza a referência de uma função entre renderizações.</p><p>É útil quando a função é passada para componentes memoizados ou utilizada como dependência de outros hooks.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [1, 3],
            code: `const handleDelete = useCallback((id) => {
  deleteProduct(id);
}, [deleteProduct]);`
          }
        },
        {
          tag: 'tecnica', label: 'React.memo', title: 'React.memo pula renderizações',
          text: '<p><code>React.memo</code> permite evitar re-renderizações desnecessárias de um componente quando suas propriedades permanecem iguais.</p><p>Repare que ele depende do <code>useCallback</code>: se <code>onDelete</code> fosse uma função nova a cada render, as props nunca seriam iguais.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [1],
            code: `const ProductCard = React.memo(function ProductCard({
  product,
  onDelete
}) {
  return (
    <button onClick={() => onDelete(product.id)}>
      {product.name}
    </button>
  );
});`
          }
        },
        {
          tag: 'comparar', label: 'Comparação', title: 'O que cada um memoriza',
          text: '<p>Os três estão relacionados à memoização e à otimização de renderização, mas guardam coisas diferentes.</p>',
          scene: {
            type: 'table', head: ['Recurso', 'O que memoriza'],
            rows: [
              ['useMemo', 'Resultado de um cálculo'],
              ['useCallback', 'Referência de uma função'],
              ['React.memo', 'Renderização de um componente com props equivalentes']
            ]
          }
        },
        {
          tag: 'pegadinha', label: 'Memoizar tudo', title: 'Memoização também tem custo',
          text: '<p>Utilizar memoização em todos os componentes <strong>não é</strong> necessariamente uma boa prática. Ela também possui custo e aumenta a complexidade do código.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Vale a pena', tone: 'green', icon: 'check', items: ['Cálculos custosos', 'Funções passadas a componentes memoizados', 'Componentes com renders desnecessários medidos no Profiler'] },
            right: { title: 'Só adiciona custo', tone: 'rust', icon: 'x', items: ['Cálculos triviais', 'Componentes que sempre recebem props novas', 'Otimização por suposição, sem medir'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Medições, não suposições',
          text: '<p>Explique cada ferramenta em uma frase e feche com o critério: você otimiza com base em medições.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'useMemo', s: 'cálculos custosos', tone: 'orange' },
              { t: 'useCallback', s: 'referências estáveis', tone: 'violet' },
              { t: 'React.memo', s: 'renders desnecessários', tone: 'green' }
            ]
          }
        }
      ],
      quiz: {"q": "Você passa onDelete={() => remove(id)} para um ProductCard com React.memo, e ele continua renderizando a cada render do pai. Qual a causa mais provável?", "options": ["React.memo não funciona com funções", "A arrow function é uma referência nova a cada render, então a prop muda", "Falta um useMemo dentro do ProductCard", "A key da lista está errada"], "answer": 1, "why": "React.memo compara props por referência. Envolver a função em useCallback, com as dependências certas, mantém a mesma referência entre renders."},
      answer: 'Utilizaria useMemo para cálculos custosos, useCallback para estabilizar referências de funções quando necessário e React.memo para componentes que apresentam renderizações desnecessárias. Priorizaria otimizações baseadas em medições, não em suposições.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'use-effect',
      title: 'useEffect e Race Condition no frontend',
      en: 'useEffect cleanup',
      subtitle: 'A busca antiga chega depois da nova e sobrescreve o resultado certo. O cleanup resolve.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'Para que serve o useEffect',
        'Como uma requisição antiga sobrescreve a nova',
        'Cancelar a requisição anterior com AbortController',
        'O que mais o cleanup deve liberar'
      ],
      diagram: {
        w: 600, h: 380,
        nodes: [
          { id: 'ui', x: 110, y: 100, label: 'Componente', sub: 'search = react', icon: 'code', tone: 'green' },
          { id: 'api', x: 470, y: 100, label: 'API', sub: '/api/products', icon: 'server', tone: 'violet' },
          { id: 'st', x: 290, y: 300, label: 'Estado', sub: 'products', icon: 'zap', tone: 'orange' }
        ],
        edges: [
          { id: 'a1', from: 'ui', to: 'api', label: 'q=re (lenta)', curve: -46 },
          { id: 'a2', from: 'ui', to: 'api', label: 'q=react', curve: 26 },
          { id: 'r2', from: 'api', to: 'st', label: 'react · 1º' },
          { id: 'r1', from: 'api', to: 'st', label: 're · depois', curve: 70 }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'useEffect', title: 'Sincronizar com sistemas externos',
          text: '<p>O <code>useEffect</code> é utilizado principalmente para sincronizar componentes com sistemas externos.</p><p>Por exemplo, consultar uma API quando determinado parâmetro muda.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [5],
            code: `useEffect(() => {
  fetch(\`/api/products?q=\${search}\`)
    .then(response => response.json())
    .then(setProducts);
}, [search]);`
          }
        },
        {
          tag: 'problema', label: 'Duas buscas', title: 'O usuário digita rápido',
          text: '<p>O usuário digita <code>re</code> e logo depois <code>react</code>. O efeito dispara duas requisições.</p><p>A primeira, por acaso, é mais lenta.</p><p>Repare nas duas setas saindo do <strong>Componente</strong> para a <strong>API</strong>: <code>q=re</code> e <code>q=react</code>.</p>',
          scene: { type: 'diagram', on: ['ui', 'api'], flow: ['a1', 'a2'], badges: { ui: 'digitou "react"' } }
        },
        {
          tag: 'problema', label: 'Sobrescreve', title: 'A resposta antiga chega por último',
          text: '<p>A requisição antiga termina <strong>depois</strong> da nova e sobrescreve o resultado correto.</p><p>A tela mostra produtos de <code>re</code> enquanto o campo diz <code>react</code>. Isso é uma Race Condition no frontend.</p>',
          tip: { title: 'Bom saber', text: 'É o mesmo conceito da <a href="#race-condition">Race Condition</a> no backend: o resultado depende da ordem de chegada.' },
          scene: { type: 'diagram', on: ['api', 'st'], flow: ['r2'], fail: ['r1'], bad: ['st'], badges: { st: 'mostra "re"' } }
        },
        {
          tag: 'problema', label: 'Linha do tempo', title: 'A ordem de chegada decide a tela',
          text: '<p>Na linha do tempo, a requisição de <code>re</code> começa antes e termina por último.</p><p>Repare nas duas setas para o <strong>Estado</strong>: a vermelha chega depois da verde e apaga o resultado correto.</p>',
          scene: {"type": "seq", "unit": "ms", "tmax": 900, "note": "A resposta de \"re\" chega por último e sobrescreve \"react\"", "lanes": [{"id": "input", "label": "Campo de busca", "sub": "o que o usuário vê"}, {"id": "ra", "label": "Requisição \"re\"", "sub": "mais lenta"}, {"id": "rb", "label": "Requisição \"react\""}, {"id": "st", "label": "Estado", "sub": "products"}], "items": [{"type": "dot", "lane": "input", "at": 0, "label": "digitou \"re\"", "tone": "muted"}, {"type": "span", "lane": "ra", "from": 20, "to": 760, "label": "GET ?q=re (lenta)", "tone": "warn"}, {"type": "dot", "lane": "input", "at": 150, "label": "digitou \"react\"", "tone": "info"}, {"type": "span", "lane": "rb", "from": 170, "to": 420, "label": "GET ?q=react", "tone": "info"}, {"type": "msg", "from": "rb", "to": "st", "at": 420, "at2": 450, "label": "setProducts(react)", "tone": "ok"}, {"type": "msg", "from": "ra", "to": "st", "at": 760, "at2": 800, "label": "setProducts(re)", "tone": "err"}, {"type": "dot", "lane": "st", "at": 840, "label": "tela mostra \"re\"", "tone": "err"}]}
        },
        {
          tag: 'solucao', label: 'AbortController', title: 'Cancele no cleanup',
          text: '<p>Quando a pesquisa muda, o <strong>cleanup</strong> do efeito anterior cancela a requisição anterior com <code>controller.abort()</code>.</p><p>O erro <code>AbortError</code> é esperado e não deve ser tratado como falha.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [2, 5, 10, 15],
            code: `useEffect(() => {
  const controller = new AbortController();

  fetch(\`/api/products?q=\${search}\`, {
    signal: controller.signal
  })
    .then(response => response.json())
    .then(setProducts)
    .catch(error => {
      if (error.name !== 'AbortError') {
        console.error(error);
      }
    });

  return () => controller.abort();
}, [search]);`
          }
        },
        {
          tag: 'solucao', label: 'Resultado', title: 'Só a última busca chega ao estado',
          text: '<p>A requisição de <code>re</code> é abortada assim que <code>search</code> muda. Na linha do tempo, ela termina no ponto vermelho do <code>abort()</code> e nunca chega ao <strong>Estado</strong>.</p><p>Outra opção é o <strong>controle de versão das respostas</strong>: ignorar qualquer resposta que não seja da busca mais recente.</p>',
          scene: {"type": "seq", "unit": "ms", "tmax": 900, "note": "O cleanup aborta \"re\" assim que a busca muda", "lanes": [{"id": "input", "label": "Campo de busca"}, {"id": "ra", "label": "Requisição \"re\""}, {"id": "rb", "label": "Requisição \"react\""}, {"id": "st", "label": "Estado", "sub": "products"}], "items": [{"type": "dot", "lane": "input", "at": 0, "label": "digitou \"re\"", "tone": "muted"}, {"type": "span", "lane": "ra", "from": 20, "to": 150, "label": "GET ?q=re", "tone": "muted"}, {"type": "dot", "lane": "input", "at": 150, "label": "digitou \"react\"", "tone": "info"}, {"type": "dot", "lane": "ra", "at": 160, "label": "abort() no cleanup", "tone": "err"}, {"type": "span", "lane": "rb", "from": 170, "to": 420, "label": "GET ?q=react", "tone": "info"}, {"type": "msg", "from": "rb", "to": "st", "at": 420, "at2": 450, "label": "setProducts(react)", "tone": "ok"}, {"type": "dot", "lane": "st", "at": 520, "label": "tela mostra \"react\"", "tone": "ok"}]}
        },
        {
          tag: 'tecnica', label: 'Cleanup', title: 'O que o cleanup deve liberar',
          text: '<p>O cleanup roda antes do próximo efeito e quando o componente sai da tela. Use-o para tudo que o efeito abriu.</p>',
          scene: {
            type: 'table', head: ['O efeito abriu', 'O cleanup faz'],
            rows: [
              ['Requisição', '<code>controller.abort()</code>'],
              ['Listener', '<code>removeEventListener(...)</code>'],
              ['Timer', '<code>clearTimeout(...)</code> / <code>clearInterval(...)</code>'],
              ['Assinatura (WebSocket, store)', 'fechar ou cancelar a assinatura']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Cleanup e respostas fora de ordem',
          text: '<p>Mostre que você conhece o problema real (respostas fora de ordem) e duas formas de resolver.</p>',
          scene: {
            type: 'compare',
            left: { title: 'AbortController', tone: 'green', icon: 'x', items: ['Cancela a requisição anterior', 'Economiza rede', 'Roda no cleanup do efeito'] },
            right: { title: 'Versão da resposta', tone: 'blue', icon: 'check', items: ['Marca cada requisição', 'Descarta respostas antigas', 'Útil quando não dá para cancelar'] }
          }
        }
      ],
      quiz: {"q": "Numa busca, às vezes a lista mostra resultados de um termo antigo quando o usuário digita rápido. Qual correção ataca a causa?", "options": ["Aumentar o timeout do fetch", "Cancelar a requisição anterior no cleanup do useEffect com AbortController", "Tirar search do array de dependências", "Chamar setProducts dentro de um setTimeout"], "answer": 1, "why": "A causa é resposta fora de ordem. Cancelar (ou ignorar) a requisição antiga garante que só a busca mais recente atualize o estado."},
      answer: 'Utilizaria o cleanup do useEffect para remover listeners, cancelar requisições e liberar recursos. Para evitar Race Conditions entre requisições, utilizaria AbortController ou controle de versão das respostas.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'server-client-state',
      title: 'Server State vs. Client State',
      en: 'Server state',
      subtitle: 'Nem todo estado tem a mesma responsabilidade: interface de um lado, dados da API do outro.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'A diferença entre estado da interface e dados do servidor',
        'Quais ferramentas usar para cada um',
        'O que o TanStack Query resolve sozinho',
        'Como a deduplicação evita requisições repetidas'
      ],
      diagram: {
        w: 720, h: 380,
        nodes: [
          { id: 'c1', x: 105, y: 90, label: 'ProductList', sub: 'lista', icon: 'list', tone: 'green' },
          { id: 'c2', x: 105, y: 290, label: 'Header', sub: 'contador', icon: 'layers', tone: 'green' },
          { id: 'tq', x: 345, y: 190, label: 'TanStack Query', sub: "cache ['products']", icon: 'cache', tone: 'orange' },
          { id: 'api', x: 610, y: 190, label: 'API', sub: 'GET /products', icon: 'server', tone: 'violet' }
        ],
        edges: [
          { id: 'q1', from: 'c1', to: 'tq', label: 'useQuery' },
          { id: 'q2', from: 'c2', to: 'tq', label: 'useQuery' },
          { id: 'f1', from: 'tq', to: 'api', label: '1 requisição' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Tudo no mesmo saco',
          text: '<p>Guardar a lista de produtos no mesmo lugar que o modal aberto obriga você a implementar à mão cache, refetch, loading, erro e retries.</p><p>São estados com responsabilidades diferentes.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Estado misturado', tone: 'rust', icon: 'x', items: ['useEffect + useState para cada requisição', 'Cache e invalidação manuais', 'Requisições duplicadas entre componentes'] },
            right: { title: 'Estados separados', tone: 'green', icon: 'check', items: ['Interface: useState ou Zustand', 'Dados da API: TanStack Query ou SWR', 'Cache, refetch e retries prontos'] }
          }
        },
        {
          tag: 'conceito', label: 'Dois estados', title: 'Client State e Server State',
          text: '<p><strong>Client State</strong> pertence à interface e só existe no navegador.</p><p><strong>Server State</strong> é uma cópia de dados que vivem no servidor e podem ficar desatualizados.</p>',
          scene: {
            type: 'table', head: ['Client State', 'Server State'],
            rows: [
              ['Modal aberto', 'Lista de produtos'],
              ['Tema da aplicação', 'Dados do usuário'],
              ['Campos de formulário', 'Histórico de pedidos'],
              ['Aba selecionada', 'Status de pagamento'],
              ['useState, Zustand, Redux', 'TanStack Query, SWR']
            ],
            hl: [4]
          }
        },
        {
          tag: 'tecnica', label: 'useQuery', title: 'TanStack Query na prática',
          text: '<p>O <code>queryKey</code> identifica o dado no cache. O <code>staleTime</code> diz por quanto tempo ele é considerado fresco: aqui, 60 segundos.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [2, 4],
            code: `const { data, isLoading, error } = useQuery({
  queryKey: ['products'],
  queryFn: getProducts,
  staleTime: 60000
});`
          }
        },
        {
          tag: 'solucao', label: 'Deduplicação', title: 'Dois componentes, uma requisição',
          text: '<p>Dois componentes pedem <code>[\'products\']</code> ao mesmo tempo. O TanStack Query faz <strong>uma</strong> requisição e entrega o mesmo cache para os dois.</p><p>Ele também cuida de refetch, retries e invalidação de dados.</p><p>Veja as duas setas <code>useQuery</code> chegando ao cache e uma única seta saindo para a <strong>API</strong>.</p>',
          scene: { type: 'diagram', flow: ['q1', 'q2', 'f1'], badges: { tq: 'staleTime 60 s' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Separe as responsabilidades',
          text: '<p>Diga onde cada tipo de estado mora e o que você deixa de implementar à mão.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'Client State', s: 'useState / Zustand', tone: 'violet' },
              { t: 'Server State', s: 'TanStack Query', tone: 'orange' },
              { t: 'Sem código manual', s: 'cache, refetch, retries', tone: 'green' }
            ]
          }
        }
      ],
      quiz: {"q": "Lista de produtos vinda da API e um modal aberto ou fechado. Onde guardar cada um?", "options": ["Os dois no Redux, para centralizar", "Produtos no TanStack Query; modal em useState ou Zustand", "Produtos em useState com useEffect; modal no TanStack Query", "Os dois no localStorage"], "answer": 1, "why": "Dados do servidor precisam de cache, refetch e deduplicação (Server State). Estado de interface é local e síncrono (Client State)."},
      answer: 'Separaria o estado local da interface dos dados provenientes do servidor. Utilizaria useState ou Zustand para estados de interface e TanStack Query para gerenciamento de Server State, evitando implementar manualmente cache, refetch e controle de requisições.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'csr-ssr-ssg',
      title: 'CSR, SSR, SSG e ISR',
      en: 'Rendering strategies',
      subtitle: 'Onde e quando o HTML é gerado, e o impacto disso em SEO, performance e infraestrutura.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'Como funciona cada estratégia de renderização',
        'Quando usar CSR, SSR, SSG e ISR',
        'Como justificar a escolha pelos requisitos'
      ],
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Uma estratégia não serve para tudo',
          text: '<p>Um painel administrativo e um catálogo público têm necessidades opostas de SEO, atualização dos dados e personalização.</p><p>A pergunta é: <strong>onde e quando</strong> o HTML deve ser gerado?</p>',
          scene: {
            type: 'compare',
            left: { title: 'Dashboard administrativo', tone: 'violet', icon: 'lock', items: ['Atrás de login', 'Não precisa de SEO', 'Muito interativo'] },
            right: { title: 'Catálogo público', tone: 'orange', icon: 'globe', items: ['Indexado pelo Google', 'Precisa de HTML inicial', 'Dados mudam de tempos em tempos'] }
          }
        },
        {
          tag: 'conceito', label: 'CSR', title: 'CSR: Client Side Rendering',
          text: '<p>A interface é renderizada principalmente no <strong>navegador</strong>.</p><p>O servidor entrega um HTML quase vazio e o JavaScript monta a tela.</p>',
          scene: {
            type: 'flow', active: 3,
            items: [
              { t: 'Requisição', s: 'navegador pede a página', tone: 'paper' },
              { t: 'HTML vazio', s: 'só a div raiz', tone: 'paper' },
              { t: 'Baixa o JS', s: 'bundle da aplicação', tone: 'orange' },
              { t: 'Renderiza', s: 'no navegador', tone: 'green' }
            ]
          }
        },
        {
          tag: 'conceito', label: 'SSR', title: 'SSR: Server Side Rendering',
          text: '<p>O HTML é gerado no <strong>servidor durante a requisição</strong>.</p><p>O usuário e o buscador recebem o conteúdo pronto. Depois o React faz a <a href="#hydration">hydration</a> para tornar a página interativa.</p>',
          scene: {
            type: 'flow', active: 1,
            items: [
              { t: 'Requisição', s: 'a cada acesso', tone: 'paper' },
              { t: 'Servidor gera HTML', s: 'com os dados atuais', tone: 'violet' },
              { t: 'HTML pronto', s: 'bom para SEO', tone: 'green' },
              { t: 'Hydration', s: 'fica interativo', tone: 'blue' }
            ]
          }
        },
        {
          tag: 'conceito', label: 'SSG e ISR', title: 'SSG e ISR: HTML gerado antes',
          text: '<p><strong>SSG</strong>: o HTML é gerado antecipadamente, no build, e pode ser distribuído por CDN.</p><p><strong>ISR</strong>: páginas estáticas que são revalidadas periodicamente ou sob demanda.</p>',
          scene: {
            type: 'flow', active: 1,
            items: [
              { t: 'Build', s: 'gera o HTML', tone: 'orange' },
              { t: 'CDN', s: 'distribui o estático', tone: 'green' },
              { t: 'Usuário', s: 'recebe HTML pronto', tone: 'paper' },
              { t: 'Revalidação (ISR)', s: 'periódica ou sob demanda', tone: 'blue' }
            ]
          }
        },
        {
          tag: 'comparar', label: 'Quando usar', title: 'Cada estratégia no seu lugar',
          text: '<p>Use esta tabela como atalho na entrevista.</p>',
          scene: {
            type: 'table', head: ['Estratégia', 'Quando utilizar'],
            rows: [
              ['CSR', 'Dashboards e sistemas administrativos'],
              ['SSR', 'Páginas dinâmicas que precisam de HTML inicial e SEO'],
              ['SSG', 'Landing pages e documentação'],
              ['ISR', 'Páginas estáticas que precisam de revalidação periódica ou sob demanda']
            ]
          }
        },
        {
          tag: 'trade', label: 'Trade-offs', title: 'O que pesa na escolha',
          text: '<p>SSR exige servidor rodando a cada requisição. SSG é barato e rápido, mas o dado pode ficar velho. CSR é simples de hospedar, mas entrega a tela mais tarde e prejudica o SEO.</p>',
          scene: {
            type: 'stats',
            items: [
              { k: 'SEO', v: 'SSR · SSG', tone: 'green' },
              { k: 'Dados sempre atuais', v: 'SSR · CSR', tone: 'blue' },
              { k: 'Menor custo de infra', v: 'SSG · CSR', tone: 'orange' }
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Escolha pelos requisitos',
          text: '<p>Cite os critérios (SEO, atualização dos dados, personalização e performance) e dê um exemplo de cada lado.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Dashboard administrativo', tone: 'violet', icon: 'lock', items: ['CSR'] },
            right: { title: 'Catálogo público', tone: 'orange', icon: 'globe', items: ['SSR ou ISR'] }
          }
        }
      ],
      quiz: {"q": "Um catálogo público precisa de SEO e os preços mudam algumas vezes por dia. Qual estratégia encaixa melhor?", "options": ["CSR puro", "SSG gerado só no deploy", "ISR (ou SSR) com revalidação", "Renderizar tudo dentro de um Web Worker"], "answer": 2, "why": "Precisa de HTML pronto para SEO e de atualização periódica. ISR revalida as páginas sem rebuild completo; SSR também serve se o dado mudar a cada requisição."},
      answer: 'Escolheria a estratégia de renderização conforme a necessidade de SEO, atualização dos dados, personalização e performance. Um dashboard administrativo pode utilizar CSR, enquanto um catálogo público pode se beneficiar de SSR ou ISR.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'hydration',
      title: 'Hydration',
      en: 'Hydration',
      subtitle: 'Como o React conecta o comportamento interativo ao HTML que veio pronto do servidor.',
      level: 'Pleno',
      minutes: 5,
      learn: [
        'O que acontece durante a hydration',
        'O que é um Hydration Mismatch',
        'Como manter servidor e cliente consistentes'
      ],
      diagram: {
        w: 720, h: 300,
        nodes: [
          { id: 'srv', x: 120, y: 150, label: 'Servidor', sub: 'HTML do botão', icon: 'server', tone: 'violet' },
          { id: 'nav', x: 360, y: 150, label: 'Navegador', sub: 'HTML visível', icon: 'globe', tone: 'blue' },
          { id: 'rx', x: 600, y: 150, label: 'React', sub: 'conecta eventos', icon: 'code', tone: 'green' }
        ],
        edges: [
          { id: 'h1', from: 'srv', to: 'nav', label: 'HTML' },
          { id: 'h2', from: 'nav', to: 'rx', label: 'hydrate' }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'HTML pronto', title: 'O servidor entrega o HTML',
          text: '<p>Com SSR, o servidor retorna o HTML de um botão. O navegador já consegue <strong>mostrar</strong> o botão.</p><p>Mas ainda não há nenhum <code>onClick</code> ligado a ele.</p><p>A seta acesa vai do <strong>Servidor</strong> ao <strong>Navegador</strong>: a página já aparece, mas ainda sem eventos.</p>',
          scene: { type: 'diagram', on: ['srv', 'nav'], flow: ['h1'], badges: { nav: 'visível, sem eventos' } }
        },
        {
          tag: 'tecnica', label: 'Hidratar', title: 'O React hidrata a página',
          text: '<p><strong>Hydration</strong> é o processo pelo qual o React conecta seu comportamento interativo ao HTML previamente renderizado no servidor.</p><p>Depois disso, o botão responde aos eventos.</p>',
          scene: { type: 'diagram', on: ['nav', 'rx'], flow: ['h2'], good: ['rx'], badges: { rx: 'onClick ativo' } }
        },
        {
          tag: 'problema', label: 'Mismatch', title: 'Hydration Mismatch',
          text: '<p>Um <strong>Hydration Mismatch</strong> ocorre quando o HTML inicial do servidor não corresponde ao resultado esperado pelo cliente.</p><p>O valor gerado no servidor provavelmente será diferente do valor gerado durante a hidratação.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [2],
            code: `function Example() {
  return <div>{Math.random()}</div>;
}`
          }
        },
        {
          tag: 'problema', label: 'Valores diferentes', title: 'Servidor e cliente discordam',
          text: '<p>O servidor renderizou <code>0.42</code>. Na hidratação, o cliente calcula <code>0.87</code>.</p><p>O React detecta a diferença e avisa no console, podendo descartar o HTML do servidor.</p>',
          scene: { type: 'diagram', flow: ['h1'], fail: ['h2'], bad: ['rx'], badges: { srv: '0.42', rx: '0.87 ≠ 0.42' } }
        },
        {
          tag: 'solucao', label: 'Consistência', title: 'Renderização inicial consistente',
          text: '<p>Garanta que a primeira renderização produza o mesmo resultado no servidor e no cliente.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Causa mismatch', tone: 'rust', icon: 'x', items: ['<code>Math.random()</code> no render', '<code>Date.now()</code> ou fuso horário no render', 'Ler <code>window</code> durante a renderização'] },
            right: { title: 'Mantém consistente', tone: 'green', icon: 'check', items: ['Gerar o valor no servidor e enviar como dado', 'Ler APIs do navegador dentro do <code>useEffect</code>', 'Mesmos dados nos dois lados'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Defina e mostre o cuidado',
          text: '<p>Explique a hydration em uma frase e cite o mismatch como o risco principal.</p>',
          scene: { type: 'diagram', flow: ['h1', 'h2'] }
        }
      ],
      quiz: {"q": "Uma página com SSR mostra o horário atual com new Date() e aparece um aviso de hydration mismatch. Por quê?", "options": ["Servidor e cliente geram valores diferentes na renderização inicial", "Faltou useMemo no componente", "O CSS não carregou a tempo", "O navegador não suporta SSR"], "answer": 0, "why": "O HTML inicial precisa ser igual no servidor e no cliente. Valores que variam (data, Math.random) devem vir como dado do servidor ou ser aplicados depois, num efeito."},
      answer: 'Hydration é o processo de conectar a lógica interativa do React ao HTML renderizado no servidor. Para evitar hydration mismatches, garantiria que a renderização inicial fosse consistente entre servidor e cliente.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'code-splitting',
      title: 'Code Splitting e Lazy Loading',
      en: 'Code splitting',
      subtitle: 'Dividir o bundle e carregar sob demanda o que o usuário ainda não precisa.',
      level: 'Pleno',
      minutes: 5,
      learn: [
        'A diferença entre Code Splitting e Lazy Loading',
        'Como usar React.lazy com Suspense',
        'Por que dividir por rota é um bom começo'
      ],
      diagram: {
        w: 600, h: 380,
        nodes: [
          { id: 'app', x: 125, y: 190, label: 'Bundle inicial', sub: 'login + layout', icon: 'box', tone: 'green' },
          { id: 'rep', x: 420, y: 90, label: 'Reports.js', sub: 'chunk sob demanda', icon: 'file', tone: 'orange' },
          { id: 'dash', x: 420, y: 290, label: 'Dashboard.js', sub: 'chunk sob demanda', icon: 'file', tone: 'violet' }
        ],
        edges: [
          { id: 'l1', from: 'app', to: 'rep', label: 'import()', dash: true },
          { id: 'l2', from: 'app', to: 'dash', label: 'import()', dash: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'O login baixa o sistema inteiro',
          text: '<p>Um sistema administrativo não precisa carregar o código de todos os relatórios, dashboards e configurações quando o usuário acessa a tela de login.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Bundle único', tone: 'rust', icon: 'x', items: ['Login baixa relatórios e dashboards', 'Primeiro carregamento lento', 'Qualquer mudança invalida o cache do bundle todo'] },
            right: { title: 'Bundle dividido', tone: 'green', icon: 'check', items: ['Login baixa só o necessário', 'Telas pesadas carregam ao abrir', 'Chunks menores e independentes'] }
          }
        },
        {
          tag: 'conceito', label: 'Conceitos', title: 'Dividir e carregar sob demanda',
          text: '<p><strong>Code Splitting</strong> permite dividir o bundle JavaScript em partes menores.</p><p><strong>Lazy Loading</strong> permite carregar recursos somente quando necessários.</p>',
          scene: { type: 'diagram', on: ['app'], badges: { app: 'só o que o login usa' } }
        },
        {
          tag: 'tecnica', label: 'React.lazy', title: 'React.lazy com Suspense',
          text: '<p><code>React.lazy</code> recebe um <code>import()</code> dinâmico. O <code>Suspense</code> mostra um fallback enquanto o chunk é baixado.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [1, 2, 3, 7],
            code: `const Reports = React.lazy(
  () => import('./Reports')
);

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Reports />
    </Suspense>
  );
}`
          }
        },
        {
          tag: 'solucao', label: 'Sob demanda', title: 'O chunk chega quando a tela abre',
          text: '<p>Quando o usuário abre os relatórios, o navegador baixa <code>Reports.js</code>. O dashboard só é baixado se ele for acessado.</p><p>A seta tracejada acesa é o <code>import()</code> que baixa o <strong>Reports.js</strong> só nesse momento.</p>',
          scene: { type: 'diagram', flow: ['l1'], badges: { rep: 'baixado ao abrir' } }
        },
        {
          tag: 'tecnica', label: 'Por rota', title: 'Comece dividindo por rota',
          text: '<p>Cada rota vira um chunk. Depois, aplique Lazy Loading em componentes pesados ou funcionalidades pouco utilizadas, como editores e gráficos.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: '/login', s: 'chunk do login', tone: 'green' },
              { t: '/relatorios', s: 'chunk de relatórios', tone: 'orange' },
              { t: '/dashboard', s: 'chunk do dashboard', tone: 'violet' },
              { t: '/config', s: 'chunk de configurações', tone: 'blue' }
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Bundle menor, carregamento melhor',
          text: '<p>Diga onde você divide (rotas, componentes pesados) e qual o ganho (bundle inicial menor).</p>',
          scene: { type: 'diagram', flow: ['l1', 'l2'] }
        }
      ],
      quiz: {"q": "A tela de login baixa 2 MB de JavaScript porque o bundle inclui os relatórios. Qual a primeira medida?", "options": ["Minificar mais o bundle", "Dividir por rota com React.lazy e Suspense, carregando relatórios sob demanda", "Colocar os relatórios num iframe", "Usar useMemo nos componentes de relatório"], "answer": 1, "why": "Code splitting por rota tira do bundle inicial o que a tela atual não usa. O chunk dos relatórios só é baixado quando a rota abre."},
      answer: 'Utilizaria Code Splitting por rota e Lazy Loading para componentes pesados ou funcionalidades pouco utilizadas. Isso reduz o tamanho inicial do bundle e melhora o carregamento da aplicação.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'debounce-throttle',
      title: 'Debounce vs. Throttle',
      en: 'Debounce & throttle',
      subtitle: 'Duas formas de controlar a frequência de execução de uma função.',
      level: 'Base',
      minutes: 5,
      learn: [
        'Debounce aguarda uma pausa nos eventos',
        'Throttle limita a frequência de execução',
        'Qual usar em busca, scroll e resize'
      ],
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Uma requisição a cada tecla',
          text: '<p>Um campo de busca que chama a API no <code>onChange</code> dispara uma requisição por tecla digitada.</p><p>Digitar <code>notebook</code> gera 8 requisições, e só a última importa.</p>',
          scene: {
            type: 'stats',
            items: [
              { k: 'Teclas digitadas', v: '8', tone: 'paper' },
              { k: 'Sem debounce', v: '8 req', tone: 'rust' },
              { k: 'Com debounce', v: '1 req', tone: 'green' }
            ]
          }
        },
        {
          tag: 'conceito', label: 'Debounce', title: 'Debounce aguarda uma pausa',
          text: '<p><strong>Debounce</strong> só executa a função depois que os eventos param por um intervalo. Cada novo evento reinicia a espera.</p><p>Ideal para campos de pesquisa, evitando uma requisição a cada tecla digitada.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [1],
            code: `const search = debounce(fetchProducts, 500);`
          }
        },
        {
          tag: 'conceito', label: 'Throttle', title: 'Throttle limita a frequência',
          text: '<p><strong>Throttle</strong> executa no máximo uma vez a cada intervalo, mesmo que os eventos continuem chegando.</p><p>Ideal para eventos contínuos, como scroll, resize ou movimentação do mouse.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [1],
            code: `const onScroll = throttle(handleScroll, 200);`
          }
        },
        {
          tag: 'comparar', label: 'Linha do tempo', title: 'Quando cada um dispara',
          text: '<p>As 8 teclas chegam a cada ~110 ms. O <strong>debounce</strong> reinicia a espera a cada tecla e só dispara 500 ms depois da última: uma busca só.</p><p>O <strong>throttle</strong> dispara durante a digitação, no máximo uma vez a cada 200 ms. Compare os pontos verdes e azuis.</p>',
          scene: {"type": "seq", "unit": "ms", "tmax": 1500, "ticks": [0, 300, 600, 900, 1200, 1500], "note": "Debounce espera a pausa; throttle roda no máximo a cada 200 ms", "lanes": [{"id": "k", "label": "Teclas", "sub": "digitando \"notebook\""}, {"id": "deb", "label": "Debounce 500 ms", "sub": "busca"}, {"id": "thr", "label": "Throttle 200 ms", "sub": "scroll, resize"}], "items": [{"type": "dot", "lane": "k", "at": 0, "label": "n", "tone": "muted"}, {"type": "dot", "lane": "k", "at": 110, "label": "o", "tone": "muted"}, {"type": "dot", "lane": "k", "at": 220, "label": "t", "tone": "muted"}, {"type": "dot", "lane": "k", "at": 330, "label": "e", "tone": "muted"}, {"type": "dot", "lane": "k", "at": 450, "label": "b", "tone": "muted"}, {"type": "dot", "lane": "k", "at": 560, "label": "o", "tone": "muted"}, {"type": "dot", "lane": "k", "at": 680, "label": "o", "tone": "muted"}, {"type": "dot", "lane": "k", "at": 800, "label": "k", "tone": "muted"}, {"type": "span", "lane": "deb", "from": 800, "to": 1300, "label": "pausa de 500 ms", "tone": "muted"}, {"type": "dot", "lane": "deb", "at": 1300, "label": "1 busca", "tone": "ok"}, {"type": "dot", "lane": "thr", "at": 0, "label": "roda", "tone": "info"}, {"type": "dot", "lane": "thr", "at": 220, "label": "roda", "tone": "info"}, {"type": "dot", "lane": "thr", "at": 450, "label": "roda", "tone": "info"}, {"type": "dot", "lane": "thr", "at": 680, "label": "roda", "tone": "info"}]}
        },
        {
          tag: 'tecnica', label: 'Experimente', title: 'Veja a diferença nos eventos',
          text: '<p>Mova o mouse sobre a área ou clique em <strong>Simular digitação</strong>.</p><p>O debounce dispara uma vez depois da pausa. O throttle dispara em intervalos regulares enquanto os eventos continuam.</p>',
          scene: { type: 'widget', name: 'debounceThrottle' }
        },
        {
          tag: 'comparar', label: 'Comparação', title: 'Qual usar em cada caso',
          text: '<p>Ambos controlam a frequência de execução. A diferença é <strong>quando</strong> a função roda.</p>',
          scene: {
            type: 'table', head: ['Técnica', 'Como funciona', 'Exemplo'],
            rows: [
              ['Debounce', 'Aguarda uma pausa nos eventos', 'Campo de busca'],
              ['Throttle', 'Limita a frequência de execução', 'Scroll, resize, mouse']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Uma frase para cada',
          text: '<p>Associe cada técnica a um caso de uso concreto.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Debounce', tone: 'violet', icon: 'search', items: ['Busca', 'Espera o usuário parar de digitar'] },
            right: { title: 'Throttle', tone: 'orange', icon: 'activity', items: ['Scroll, resize, mouse', 'Limita a frequência durante o evento'] }
          }
        }
      ],
      quiz: {"q": "Você precisa salvar a posição do scroll enquanto o usuário rola uma lista longa. Qual técnica usar?", "options": ["Debounce de 500 ms", "Throttle de uns 200 ms", "Nenhuma: salvar em todo evento de scroll", "Um setInterval de 1 s independente do scroll"], "answer": 1, "why": "Scroll é um evento contínuo: o throttle executa em intervalos regulares enquanto ele acontece. O debounce só rodaria quando o usuário parasse de rolar."},
      answer: 'Utilizaria Debounce para buscas, aguardando o usuário parar de digitar. Utilizaria Throttle para eventos contínuos, limitando a frequência de processamento durante sua execução.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'optimistic-update',
      title: 'Optimistic Update',
      en: 'Optimistic UI',
      subtitle: 'Atualizar a interface antes da confirmação do backend e desfazer se der erro.',
      level: 'Pleno',
      minutes: 5,
      learn: [
        'Por que a interface parece mais rápida',
        'Snapshot e rollback em caso de falha',
        'Os callbacks onMutate, onError e onSettled',
        'Onde não usar atualização otimista'
      ],
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Esperar a API para mostrar a curtida',
          text: '<p>Quando o usuário curte uma publicação, esperar a resposta da API para pintar o coração deixa a interface lenta.</p><p>A maioria das curtidas dá certo. Vale a pena assumir o sucesso.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Esperando a API', tone: 'rust', icon: 'clock', items: ['Clique', 'Espera a resposta', 'Só então atualiza a tela'] },
            right: { title: 'Otimista', tone: 'green', icon: 'zap', items: ['Clique', 'Atualiza a tela na hora', 'Confirma ou desfaz depois'] }
          }
        },
        {
          tag: 'tecnica', label: 'Experimente', title: 'Simulação de atualização otimista',
          text: '<p>Clique no coração. A contagem muda na hora.</p><p>Depois marque <strong>API vai falhar</strong> e clique de novo: a interface volta ao estado anterior.</p>',
          scene: { type: 'widget', name: 'optimisticLike' }
        },
        {
          tag: 'conceito', label: 'O fluxo', title: 'Snapshot, atualiza, confirma ou desfaz',
          text: '<p>Antes de mudar a tela, guarde um <strong>snapshot</strong> do estado anterior. Se a API falhar, restaure o snapshot.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'Clique', s: 'usuário curte', tone: 'paper' },
              { t: 'Snapshot', s: 'guarda o estado', tone: 'blue' },
              { t: 'UI atualiza', s: 'antes da API', tone: 'green' },
              { t: 'Requisição', s: 'POST /likes', tone: 'violet' },
              { t: 'Erro? Rollback', s: 'restaura snapshot', tone: 'rust' }
            ]
          }
        },
        {
          tag: 'problema', label: 'Linha do tempo', title: 'Quando a API falha',
          text: '<p>Na linha do tempo, a interface mostra <strong>101 curtidas</strong> logo depois do clique, sem esperar a API.</p><p>Quando chega o <code>500</code> (seta vermelha), o app restaura o snapshot: o contador volta para 100.</p>',
          scene: {"type": "seq", "unit": "ms", "tmax": 1000, "note": "A tela muda antes da API responder e volta se der erro", "lanes": [{"id": "u", "label": "Usuário"}, {"id": "ui", "label": "Interface", "sub": "contador"}, {"id": "api", "label": "API", "sub": "POST /likes"}], "items": [{"type": "dot", "lane": "u", "at": 0, "label": "clique", "tone": "info"}, {"type": "msg", "from": "u", "to": "ui", "at": 0, "at2": 30, "label": "curtir", "tone": "info"}, {"type": "span", "lane": "ui", "from": 30, "to": 820, "label": "101 curtidas (otimista)", "tone": "ok"}, {"type": "msg", "from": "ui", "to": "api", "at": 60, "at2": 100, "label": "POST /likes", "tone": "info"}, {"type": "span", "lane": "api", "from": 100, "to": 780, "label": "processando", "tone": "muted"}, {"type": "msg", "from": "api", "to": "ui", "at": 780, "at2": 820, "label": "500 erro", "tone": "err"}, {"type": "dot", "lane": "ui", "at": 880, "label": "rollback: 100", "tone": "warn"}]}
        },
        {
          tag: 'tecnica', label: 'TanStack Query', title: 'onMutate, onError e onSettled',
          text: '<p>O TanStack Query permite implementar esse comportamento utilizando callbacks como <code>onMutate</code>, <code>onError</code> e <code>onSettled</code>.</p><p>Exemplo didático e simplificado:</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [3, 8, 11],
            code: `const mutation = useMutation({
  mutationFn: likePost,
  onMutate: async (postId) => {
    const previous = queryClient.getQueryData(['post', postId]);
    queryClient.setQueryData(['post', postId], addLike);
    return { previous };
  },
  onError: (error, postId, context) => {
    queryClient.setQueryData(['post', postId], context.previous);
  },
  onSettled: (data, error, postId) => {
    queryClient.invalidateQueries({ queryKey: ['post', postId] });
  }
});`
          }
        },
        {
          tag: 'pegadinha', label: 'Onde não usar', title: 'Nada de otimismo com dinheiro',
          text: '<p>Use em operações de <strong>baixo risco</strong>. Evite apresentar confirmações otimistas em operações financeiras críticas.</p><p>Mostrar "pagamento aprovado" e depois desfazer gera desconfiança e suporte.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Bom candidato', tone: 'green', icon: 'check', items: ['Curtir publicação', 'Marcar tarefa como feita', 'Renomear um item'] },
            right: { title: 'Evite', tone: 'rust', icon: 'x', items: ['Confirmar pagamento', 'Transferir saldo', 'Reservar o último item do estoque'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Percepção de performance com rollback',
          text: '<p>Cite o ganho, o mecanismo de rollback e o limite de uso.</p>',
          scene: { type: 'widget', name: 'optimisticLike' }
        }
      ],
      quiz: {"q": "Em qual ação a atualização otimista é uma má ideia?", "options": ["Curtir uma publicação", "Marcar uma tarefa como concluída", "Confirmar um pagamento", "Renomear um item da lista"], "answer": 2, "why": "Operações financeiras críticas não devem mostrar sucesso antes da confirmação. Desfazer um \"pagamento aprovado\" quebra a confiança e gera suporte."},
      answer: 'Utilizaria Optimistic Updates para melhorar a percepção de performance em operações de baixo risco, mantendo um snapshot do estado anterior para realizar rollback em caso de falha. Evitaria apresentar confirmações otimistas em operações financeiras críticas.'
    }
  ]
});

/* ====================================================================== */
COURSE.add({
  id: 'seguranca', order: 5, num: '05',
  title: 'Segurança',
  icon: 'shield',
  blurb: 'Autenticação, autorização, tokens e as vulnerabilidades web que mais aparecem em entrevistas Full Stack.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'authn-authz',
      title: 'Autenticação vs. Autorização',
      en: 'AuthN vs AuthZ',
      subtitle: 'Quem é você? E o que você pode fazer? Duas perguntas diferentes, duas respostas diferentes.',
      level: 'Base',
      minutes: 5,
      learn: [
        'A diferença entre autenticação e autorização',
        'Quando responder 401 e quando responder 403',
        'Como separar as duas etapas em middlewares',
        'Por que a autorização mora no backend'
      ],
      diagram: {
        w: 760, h: 300,
        nodes: [
          { id: 'req', x: 85, y: 90, label: 'Requisição', sub: 'do usuário', icon: 'user' },
          { id: 'authn', x: 270, y: 90, label: 'Autenticação', sub: 'Quem é você?', icon: 'key', tone: 'violet' },
          { id: 'authz', x: 478, y: 90, label: 'Autorização', sub: 'Você pode acessar?', icon: 'shield', tone: 'orange' },
          { id: 'ok', x: 672, y: 90, label: 'Acesso', sub: 'permitido', icon: 'check', tone: 'green' },
          { id: 'n401', x: 270, y: 230, label: '401', sub: 'não autenticado', icon: 'x', tone: 'rust' },
          { id: 'n403', x: 478, y: 230, label: '403', sub: 'sem permissão', icon: 'lock', tone: 'rust' }
        ],
        edges: [
          { id: 'e1', from: 'req', to: 'authn' },
          { id: 'e2', from: 'authn', to: 'authz' },
          { id: 'e3', from: 'authz', to: 'ok' },
          { id: 'e4', from: 'authn', to: 'n401', label: 'falhou' },
          { id: 'e5', from: 'authz', to: 'n403', label: 'negado' }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'Duas perguntas', title: 'Quem é você? O que você pode fazer?',
          text: '<p><strong>Autenticação</strong> verifica quem é o usuário.</p><p><strong>Autorização</strong> verifica o que ele tem permissão para fazer.</p><p>Uma requisição passa pelas duas antes de chegar ao recurso.</p>',
          scene: { type: 'diagram', on: ['req', 'authn', 'authz', 'ok'], flow: ['e1', 'e2', 'e3'], good: ['ok'] }
        },
        {
          tag: 'problema', label: '401', title: 'Não sei quem você é',
          text: '<p>Sem token, ou com token inválido ou expirado, a requisição para na autenticação.</p><p>A resposta é <code>401 Unauthorized</code>.</p><p>Siga a seta acesa da <strong>Autenticação</strong> até o <strong>401</strong>: a requisição nem chega à autorização.</p>',
          scene: { type: 'diagram', on: ['req', 'authn', 'n401'], flow: ['e1', 'e4'], badges: { authn: 'token expirado' } }
        },
        {
          tag: 'problema', label: '403', title: 'Sei quem você é, mas não pode',
          text: '<p>Um usuário pode estar autenticado, mas não possuir permissão para excluir outro usuário.</p><p>A resposta é <code>403 Forbidden</code>.</p>',
          scene: { type: 'diagram', on: ['authn', 'authz', 'n403'], flow: ['e1', 'e2', 'e5'], badges: { authz: 'papel: viewer' } }
        },
        {
          tag: 'tecnica', label: 'Middlewares', title: 'Uma etapa por middleware',
          text: '<p>Cada responsabilidade vira um middleware. <code>authenticate</code> identifica o usuário. <code>authorize</code> checa a permissão exigida pela rota.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [3, 4],
            code: `app.delete(
  '/users/:id',
  authenticate,
  authorize('users:delete'),
  deleteUser
);`
          }
        },
        {
          tag: 'pegadinha', label: 'Só no front?', title: 'Esconder o botão não é segurança',
          text: '<p>A autorização deve ser validada no <strong>backend</strong>, independentemente de o frontend esconder botões ou rotas.</p><p>Qualquer pessoa consegue chamar a API direto, com curl ou Postman.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Frontend', tone: 'violet', icon: 'eye', items: ['Esconde botões e rotas', 'Melhora a experiência', 'Não protege nada'] },
            right: { title: 'Backend', tone: 'green', icon: 'shield', items: ['Valida autenticação', 'Valida permissão em toda rota', 'É a barreira de verdade'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Responsabilidades distintas',
          text: '<p>Diferencie os conceitos, cite 401 e 403 e reforce que a autorização mora no backend.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'] }
        }
      ],
      quiz: {"q": "Um usuário logado com papel viewer tenta DELETE /users/42. Qual resposta a API deve dar?", "options": ["401, porque falhou a autorização", "403, porque está autenticado mas sem permissão", "404 sempre, para esconder o recurso", "200, já que o frontend esconde o botão"], "answer": 1, "why": "401 é \"não sei quem você é\"; 403 é \"sei quem você é, mas você não pode\". E essa checagem precisa estar no backend."},
      answer: 'Implementaria autenticação e autorização como responsabilidades distintas. A autorização deve ser validada no backend, independentemente de o frontend esconder botões ou rotas.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'jwt-refresh',
      title: 'JWT e Refresh Token',
      en: 'JWT & refresh tokens',
      subtitle: 'Tokens de acesso curtos, renovação segura e o que o JWT não protege.',
      level: 'Pleno',
      minutes: 8,
      learn: [
        'As três partes de um JWT',
        'Por que um JWT assinado não é criptografado',
        'O fluxo de login, uso e renovação',
        'Boas práticas de validação, rotação e revogação'
      ],
      diagram: {
        w: 600, h: 380,
        nodes: [
          { id: 'cli', x: 105, y: 190, label: 'Cliente', sub: 'React', icon: 'user' },
          { id: 'auth', x: 420, y: 80, label: 'Auth', sub: '/login · /refresh', icon: 'key', tone: 'violet' },
          { id: 'api', x: 420, y: 300, label: 'API', sub: 'valida assinatura', icon: 'server', tone: 'green' }
        ],
        edges: [
          { id: 'j1', from: 'cli', to: 'auth', label: 'POST /login', curve: -56 },
          { id: 'j2', from: 'auth', to: 'cli', label: 'access + refresh', curve: -56 },
          { id: 'j5', from: 'cli', to: 'auth', label: 'POST /refresh' },
          { id: 'j3', from: 'cli', to: 'api', label: 'Bearer access', curve: -50 },
          { id: 'j4', from: 'api', to: 'cli', label: '401 expirado', curve: -50 }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'Três partes', title: 'Header, Payload e Signature',
          text: '<p><strong>JWT</strong> é um formato de token que pode transportar informações verificáveis entre sistemas.</p><p>É composto normalmente por três partes, separadas por ponto.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'Header', s: 'Algoritmo', tone: 'rust' },
              { t: 'Payload', s: 'Claims', tone: 'violet' },
              { t: 'Signature', s: 'Integridade', tone: 'blue' }
            ]
          }
        },
        {
          tag: 'pegadinha', label: 'Não é segredo', title: 'Assinado não é criptografado',
          text: '<p>Um JWT assinado comum <strong>não é criptografado</strong>. Seu payload pode ser decodificado por qualquer um.</p><p>A assinatura só garante que ninguém alterou o conteúdo. Nunca coloque senhas ou dados sensíveis no payload.</p>',
          scene: {
            type: 'code', lang: 'json', file: 'Payload decodificado',
            code: `{
  "sub": "user-123",
  "role": "admin",
  "exp": 1795700000
}`
          }
        },
        {
          tag: 'tecnica', label: 'Login', title: 'O login devolve dois tokens',
          text: '<p>Depois de validar as credenciais, o serviço de autenticação devolve um <strong>Access Token</strong> e um <strong>Refresh Token</strong>.</p><p>As duas setas entre <strong>Cliente</strong> e <strong>Auth</strong> são o pedido de login e a resposta com os dois tokens.</p>',
          scene: { type: 'diagram', on: ['cli', 'auth'], flow: ['j1', 'j2'] }
        },
        {
          tag: 'tecnica', label: 'Uso', title: 'O Access Token vai em cada requisição',
          text: '<p>O cliente envia o Access Token no cabeçalho <code>Authorization: Bearer</code>.</p><p>A API valida assinatura, expiração, emissor (<code>iss</code>) e audiência (<code>aud</code>) sem consultar o banco.</p>',
          scene: { type: 'diagram', on: ['cli', 'api'], flow: ['j3'], badges: { api: 'exp · iss · aud' } }
        },
        {
          tag: 'problema', label: 'Expirou', title: 'O Access Token expirou',
          text: '<p>Como o Access Token tem <strong>duração curta</strong>, uma hora ele expira e a API responde <code>401</code>.</p><p>Duração curta limita o estrago se o token vazar.</p><p>A seta vermelha da <strong>API</strong> de volta ao <strong>Cliente</strong> é o <code>401</code>.</p>',
          scene: { type: 'diagram', on: ['cli', 'api'], fail: ['j4'], badges: { api: 'token expirado' } }
        },
        {
          tag: 'solucao', label: 'Renovar', title: 'Refresh Token renova o acesso',
          text: '<p>O cliente usa o Refresh Token para pedir um novo Access Token, sem pedir a senha de novo.</p><p>Com <strong>rotação</strong>, cada uso gera um novo Refresh Token e invalida o anterior. Isso permite detectar reuso e revogar.</p>',
          scene: { type: 'diagram', on: ['cli', 'auth'], flow: ['j5', 'j2'], badges: { auth: 'rotação + revogação' } }
        },
        {
          tag: 'tecnica', label: 'Linha do tempo', title: 'Renovação sem o usuário perceber',
          text: '<p>Um interceptor HTTP no app recebe o <code>401</code> (seta vermelha), chama <code>/refresh</code> e recebe um novo par de tokens.</p><p>Depois repete a requisição original, que agora volta <code>200</code>. Se o refresh também falhar, aí sim o app manda para o login.</p>',
          scene: {"type": "seq", "tmax": 520, "ticks": [0, 130, 260, 390, 520], "unit": "ms", "note": "O usuário nem percebe: o app renova e repete a requisição", "lanes": [{"id": "app", "label": "App React", "sub": "interceptor HTTP"}, {"id": "api", "label": "API"}, {"id": "auth", "label": "Auth", "sub": "/refresh"}], "items": [{"type": "msg", "from": "app", "to": "api", "at": 0, "at2": 40, "label": "GET /orders", "tone": "info"}, {"type": "msg", "from": "api", "to": "app", "at": 80, "at2": 120, "label": "401 expirado", "tone": "err"}, {"type": "msg", "from": "app", "to": "auth", "at": 160, "at2": 200, "label": "POST /refresh", "tone": "info"}, {"type": "dot", "lane": "auth", "at": 240, "label": "rotação: novo par", "tone": "violet"}, {"type": "msg", "from": "auth", "to": "app", "at": 280, "at2": 320, "label": "access + refresh", "tone": "ok"}, {"type": "msg", "from": "app", "to": "api", "at": 360, "at2": 400, "label": "repete GET /orders", "tone": "info"}, {"type": "msg", "from": "api", "to": "app", "at": 440, "at2": 480, "label": "200 OK", "tone": "ok"}]}
        },
        {
          tag: 'comparar', label: 'Tokens', title: 'Access Token e Refresh Token',
          text: '<p>Os dois tokens têm papéis e durações diferentes.</p>',
          scene: {
            type: 'table', head: ['Token', 'Característica'],
            rows: [
              ['Access Token', 'Duração curta, utilizado nas requisições'],
              ['Refresh Token', 'Duração maior, utilizado para renovar o acesso']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Curto, rotacionado e revogável',
          text: '<p>Fale da duração, da validação completa e de onde guardar os tokens, considerando XSS e CSRF.</p>',
          scene: { type: 'diagram', flow: ['j1', 'j2', 'j3'] }
        }
      ],
      quiz: {"q": "O access token expirou no meio do uso do app. O que o app deve fazer?", "options": ["Pedir login e senha de novo", "Usar o refresh token para obter um novo par e repetir a requisição", "Aumentar a duração do access token para 30 dias", "Repetir a requisição com o mesmo token até funcionar"], "answer": 1, "why": "O refresh token existe para renovar o acesso sem pedir credenciais. Com rotação, o refresh antigo é invalidado e um reuso pode ser detectado."},
      answer: 'Utilizaria Access Tokens de curta duração e Refresh Tokens com rotação e possibilidade de revogação. Validaria assinatura, expiração, issuer e audience. Também avaliaria a estratégia de armazenamento dos tokens considerando os riscos de XSS e CSRF.',
      deep: [
        {
          type: 'list', title: 'Boas práticas',
          items: [
            'Validar assinatura, expiração, emissor e audiência',
            'Utilizar HTTPS',
            'Implementar rotação de refresh tokens',
            'Ter estratégias de revogação',
            'Escolher onde guardar os tokens pensando em <a href="#xss-csrf-sqli-cors">XSS e CSRF</a>'
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'xss-csrf-sqli-cors',
      title: 'XSS, CSRF, SQL Injection e CORS',
      en: 'Web security',
      subtitle: 'Quatro conceitos que aparecem muito em entrevistas Full Stack, com o problema e a prevenção de cada um.',
      level: 'Pleno',
      minutes: 9,
      learn: [
        'O problema e a prevenção de cada vulnerabilidade',
        'Queries parametrizadas contra SQL Injection',
        'Como o React ajuda contra XSS',
        'Como um ataque CSRF usa a sessão da vítima',
        'Por que CORS não é autenticação'
      ],
      diagram: {
        w: 620, h: 380,
        nodes: [
          { id: 'mal', x: 140, y: 80, label: 'Site malicioso', sub: 'form oculto', icon: 'alert', tone: 'rust' },
          { id: 'nav', x: 140, y: 290, label: 'Navegador', sub: 'cookie de sessão', icon: 'globe', tone: 'blue' },
          { id: 'api', x: 480, y: 190, label: 'API do banco', sub: 'POST /transfer', icon: 'server', tone: 'green' }
        ],
        edges: [
          { id: 'c1', from: 'mal', to: 'nav', label: 'induz' },
          { id: 'c2', from: 'nav', to: 'api', label: 'cookie enviado' }
        ]
      },
      steps: [
        {
          tag: 'comparar', label: 'Visão geral', title: 'Quatro conceitos, quatro defesas',
          text: '<p>Esses conceitos aparecem bastante em entrevistas Full Stack. Comece pela visão geral e depois veja cada um.</p>',
          scene: {
            type: 'table', head: ['Assunto', 'Problema', 'Como prevenir'],
            rows: [
              ['XSS', 'Execução de JavaScript malicioso no navegador', 'Escape de conteúdo, sanitização e CSP'],
              ['CSRF', 'Requisições indesejadas usando a sessão da vítima', 'SameSite, CSRF Token e validação de origem'],
              ['SQL Injection', 'Entrada do usuário altera uma consulta SQL', 'Queries parametrizadas'],
              ['CORS', 'Controle de acesso entre diferentes origens pelo navegador', 'Allowlist de origens confiáveis']
            ]
          }
        },
        {
          tag: 'problema', label: 'SQL Injection', title: 'A entrada vira parte da consulta',
          text: '<p>Concatenar o valor do usuário na string SQL permite que ele altere a consulta.</p><p>Um e-mail como <code>\' OR \'1\'=\'1</code> transforma o filtro em algo sempre verdadeiro.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [3], file: 'Código vulnerável',
            code: `const query = \`
  SELECT * FROM users
  WHERE email = '\${email}'
\`;`
          }
        },
        {
          tag: 'solucao', label: 'Parametrizar', title: 'Queries parametrizadas',
          text: '<p>Com parâmetros, o valor é enviado <strong>separado</strong> do SQL. O banco nunca o interpreta como código.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [2, 3], file: 'Código correto',
            code: `const result = await pool.query(
  'SELECT * FROM users WHERE email = $1',
  [email]
);`
          }
        },
        {
          tag: 'tecnica', label: 'XSS', title: 'O React escapa o texto por você',
          text: '<p>O React escapa automaticamente valores renderizados como texto.</p><p>Já <code>dangerouslySetInnerHTML</code> exige cuidado especial e sanitização de conteúdo não confiável. Uma CSP limita o estrago se algo escapar.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [5],
            code: `// Seguro: o conteúdo é escapado como texto
<div>{userContent}</div>

// Exige sanitização de conteúdo não confiável
<div dangerouslySetInnerHTML={{ __html: userContent }} />`
          }
        },
        {
          tag: 'problema', label: 'CSRF', title: 'O navegador manda o cookie sozinho',
          text: '<p>A vítima está logada no banco. Um site malicioso induz o navegador a enviar um <code>POST /transfer</code>.</p><p>O navegador anexa o cookie de sessão automaticamente, e a API acha que o pedido é legítimo.</p>',
          scene: { type: 'diagram', flow: ['c1', 'c2'], bad: ['api'], badges: { api: 'transferência indevida' } }
        },
        {
          tag: 'solucao', label: 'Bloquear CSRF', title: 'SameSite, CSRF Token e origem',
          text: '<p>Cookies <code>SameSite</code> não são enviados em requisições vindas de outro site. Um <strong>CSRF Token</strong> exige um valor que o site malicioso não conhece. A API também valida a origem.</p>',
          scene: { type: 'diagram', flow: ['c1'], fail: ['c2'], good: ['api'], badges: { api: 'SameSite + CSRF Token' } }
        },
        {
          tag: 'pegadinha', label: 'CORS', title: 'CORS não é autenticação',
          text: '<p>CORS não é um mecanismo de autenticação ou autorização. Ele controla o comportamento de acesso entre origens <strong>no navegador</strong>.</p><p>Ele não impede chamadas realizadas diretamente por outros clientes HTTP.</p>',
          scene: {
            type: 'compare',
            left: { title: 'O que CORS faz', tone: 'green', icon: 'check', items: ['O navegador pergunta se a origem pode ler a resposta', 'Allowlist de origens confiáveis', 'Protege usuários dentro do navegador'] },
            right: { title: 'O que CORS não faz', tone: 'rust', icon: 'x', items: ['Não autentica ninguém', 'Não bloqueia curl, Postman ou outro servidor', 'Não substitui autorização no backend'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Uma defesa para cada ataque',
          text: '<p>Para cada sigla, diga o problema em uma frase e a prevenção principal. Termine com a pegadinha do CORS.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'SQL Injection', s: 'queries parametrizadas', tone: 'blue' },
              { t: 'XSS', s: 'escape, sanitização, CSP', tone: 'orange' },
              { t: 'CSRF', s: 'SameSite, CSRF Token', tone: 'violet' },
              { t: 'CORS', s: 'allowlist de origens', tone: 'green' }
            ]
          }
        }
      ],
      quiz: {"q": "Configurar um CORS restritivo na API impede que alguém chame seus endpoints com curl?", "options": ["Sim, CORS bloqueia qualquer cliente HTTP", "Não: CORS é aplicado pelo navegador; quem protege a API é a autenticação e a autorização", "Sim, desde que Access-Control-Allow-Origin seja *", "Só se a API usar HTTPS"], "answer": 1, "why": "CORS controla o acesso entre origens dentro do navegador. Fora dele, não vale nada; a proteção real é validar auth no backend."},
      answer: 'Usaria queries parametrizadas contra SQL Injection, deixaria o React escapar o conteúdo e sanitizaria qualquer HTML não confiável contra XSS, protegeria a sessão com cookies SameSite e CSRF Token, e configuraria CORS com uma allowlist de origens confiáveis. Também deixaria claro que CORS não é autenticação: a API continua validando quem faz cada chamada.'
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'rbac-abac',
      title: 'RBAC vs. ABAC',
      en: 'Access control',
      subtitle: 'Permissões por papel ou por atributos do usuário, do recurso e do contexto.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'Como o RBAC liga usuários a papéis e permissões',
        'Quando um papel não basta e o ABAC entra',
        'Como expressar uma regra ABAC em código',
        'Por que as permissões são validadas no backend'
      ],
      diagram: {
        w: 700, h: 380,
        nodes: [
          { id: 'u', x: 105, y: 190, label: 'Usuário', sub: 'maria', icon: 'user' },
          { id: 'r', x: 320, y: 190, label: 'Papel', sub: 'Editor', icon: 'users', tone: 'violet' },
          { id: 'p1', x: 570, y: 80, label: 'documents:read', tone: 'green' },
          { id: 'p2', x: 570, y: 190, label: 'documents:edit', tone: 'green' },
          { id: 'p3', x: 570, y: 300, label: 'documents:delete', tone: 'rust' }
        ],
        edges: [
          { id: 'e1', from: 'u', to: 'r', label: 'tem papel' },
          { id: 'e2', from: 'r', to: 'p1' },
          { id: 'e3', from: 'r', to: 'p2' },
          { id: 'e4', from: 'r', to: 'p3' }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'RBAC', title: 'Permissões baseadas em papéis',
          text: '<p><strong>RBAC</strong> (Role-Based Access Control): o usuário recebe um papel, e o papel concede permissões.</p><p>Para mudar o que alguém pode fazer, você troca o papel, não a regra.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], fail: ['e4'], badges: { r: 'Editor' } }
        },
        {
          tag: 'comparar', label: 'Matriz', title: 'Quem pode o quê',
          text: '<p>Uma matriz de papéis e permissões deixa as regras explícitas.</p>',
          scene: {
            type: 'table', head: ['Papel', 'Visualizar', 'Editar', 'Excluir'],
            rows: [
              ['Admin', '✓', '✓', '✓'],
              ['Editor', '✓', '✓', '—'],
              ['Viewer', '✓', '—', '—']
            ],
            hl: [1]
          }
        },
        {
          tag: 'problema', label: 'Papel não basta', title: 'Editor, mas só dos próprios rascunhos',
          text: '<p>E se um editor só puder editar documentos <strong>da própria empresa</strong>, que <strong>ele criou</strong> e que ainda estão em <strong>rascunho</strong>?</p><p>O papel sozinho não expressa isso.</p>',
          scene: { type: 'diagram', on: ['u', 'r', 'p2'], flow: ['e1', 'e3'], badges: { p2: 'qualquer documento?' } }
        },
        {
          tag: 'solucao', label: 'ABAC', title: 'Permissões baseadas em atributos',
          text: '<p><strong>ABAC</strong> (Attribute-Based Access Control): permissões baseadas em atributos do usuário, do recurso, da operação ou do contexto.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [2, 3, 4],
            code: `const canEdit =
  user.companyId === document.companyId &&
  document.ownerId === user.id &&
  document.status === 'draft';`
          }
        },
        {
          tag: 'comparar', label: 'RBAC x ABAC', title: 'Quando usar cada um',
          text: '<p>Os dois convivem bem: RBAC para a regra geral, ABAC para os casos granulares.</p>',
          scene: {
            type: 'compare',
            left: { title: 'RBAC', tone: 'violet', icon: 'users', items: ['Papéis bem definidos', 'Simples de auditar', 'Admin, Editor, Viewer'] },
            right: { title: 'ABAC', tone: 'orange', icon: 'list', items: ['Regras granulares', 'Organização, propriedade, status', 'Mais flexível e mais complexo'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Escolha pelo nível de detalhe',
          text: '<p>Explique os dois modelos e reforce que a validação acontece no backend, como na lição de <a href="#authn-authz">autenticação e autorização</a>.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], fail: ['e4'] }
        }
      ],
      quiz: {"q": "Regra: só o autor pode editar um documento, e apenas enquanto ele está em rascunho. Qual modelo expressa isso melhor?", "options": ["RBAC com um papel \"editor\"", "ABAC, usando atributos do usuário e do recurso (ownerId, status)", "Esconder o botão de editar no frontend", "CORS restrito por origem"], "answer": 1, "why": "A decisão depende de atributos (dono e status), não só do papel. ABAC expressa isso, sempre validado no backend."},
      answer: 'Utilizaria RBAC para cenários com papéis bem definidos e ABAC quando a autorização depender de regras mais granulares, como organização, propriedade do recurso ou status. Garantiria a validação dessas permissões no backend.'
    }
  ]
});
