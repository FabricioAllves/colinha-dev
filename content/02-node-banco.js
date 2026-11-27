/* =====================================================================
   02. Node.js e JavaScript
   ===================================================================== */
COURSE.add({
  id: 'node', order: 2, num: '02',
  title: 'Node.js e JavaScript',
  icon: 'cpu',
  blurb: 'Event Loop, threads, Promises, Streams e as pegadinhas de runtime que aparecem em toda entrevista de Node.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'event-loop',
      title: 'Event Loop',
      subtitle: 'Como uma única thread de JavaScript atende milhares de requisições sem travar.',
      level: 'Pleno',
      minutes: 8,
      learn: [
        'O que roda na thread principal e o que vai para a libuv',
        'A diferença entre microtasks e macrotasks',
        'Por que a ordem dos logs é A → D → C → B',
        'Por que tarefas CPU-bound bloqueiam o Event Loop'
      ],
      diagram: {
        w: 720, h: 360,
        nodes: [
          { id: 'code', x: 110, y: 70, label: 'Seu código', sub: 'thread principal', icon: 'code' },
          { id: 'stack', x: 360, y: 70, label: 'Call stack', sub: 'executa JS', icon: 'layers', tone: 'green' },
          { id: 'libuv', x: 600, y: 70, label: 'libuv / SO', sub: 'I/O assíncrono', icon: 'cpu', tone: 'violet' },
          { id: 'loop', x: 360, y: 190, label: 'Event Loop', sub: 'orquestra', icon: 'refresh', tone: 'orange' },
          { id: 'micro', x: 220, y: 300, label: 'Microtasks', sub: 'Promises', icon: 'queue', tone: 'mint' },
          { id: 'macro', x: 500, y: 300, label: 'Timers / I/O', sub: 'macrotasks', icon: 'clock', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'code', to: 'stack', label: 'chama' },
          { id: 'e2', from: 'stack', to: 'libuv', label: 'I/O' },
          { id: 'e3', from: 'libuv', to: 'macro', label: 'callback pronto' },
          { id: 'e4', from: 'macro', to: 'loop' },
          { id: 'e5', from: 'micro', to: 'loop' },
          { id: 'e6', from: 'loop', to: 'stack', label: 'pilha vazia' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Uma thread', title: 'Uma thread, muitas requisições',
          text: '<p>O JavaScript executa em <strong>uma thread principal</strong>. Mesmo assim, um servidor Node.js atende milhares de requisições ao mesmo tempo.</p><p>Como isso é possível sem travar tudo enquanto espera o banco responder?</p>',
          scene: { type: 'diagram', on: ['code', 'stack'], badges: { stack: 'uma thread' } }
        },
        {
          tag: 'conceito', label: 'I/O delegado', title: 'O I/O sai da thread principal',
          text: '<p>Quando você faz uma consulta ao banco, uma requisição HTTP ou uma leitura assíncrona de arquivo, o Node.js entrega o trabalho para a <strong>libuv</strong> e o sistema operacional.</p><p>Enquanto aguarda o resultado, a thread principal continua atendendo outras operações.</p><p>No diagrama, siga a seta da <strong>call stack</strong> até a <strong>libuv</strong>: é ali que o I/O fica esperando.</p>',
          scene: { type: 'diagram', on: ['code', 'stack', 'libuv'], flow: ['e1', 'e2'], badges: { libuv: 'SELECT, fetch, fs' } }
        },
        {
          tag: 'tecnica', label: 'Filas', title: 'O callback volta por uma fila',
          text: '<p>Quando o I/O termina, o callback entra numa fila. O <strong>Event Loop</strong> só o coloca na call stack quando a pilha está vazia.</p><p>É esse mecanismo que permite lidar com operações assíncronas sem bloquear continuamente a thread principal.</p><p>Acompanhe o caminho aceso: libuv → Timers / I/O → Event Loop → call stack.</p>',
          scene: { type: 'diagram', on: ['libuv', 'macro', 'loop', 'stack'], flow: ['e3', 'e4', 'e6'] }
        },
        {
          tag: 'conceito', label: 'Microtasks', title: 'Microtasks passam na frente',
          text: '<p>Existem duas filas importantes. Callbacks de <strong>Promises</strong> vão para as <strong>microtasks</strong>. Timers e I/O vão para as <strong>macrotasks</strong>.</p><p>Sempre que a pilha esvazia, o Event Loop processa <strong>todas</strong> as microtasks antes do próximo timer.</p><p>Repare que agora a seta acesa sai de <strong>Microtasks</strong>, não de Timers.</p>',
          scene: { type: 'diagram', on: ['micro', 'loop', 'stack'], flow: ['e5', 'e6'], badges: { micro: 'Promise.then' } }
        },
        {
          tag: 'pegadinha', label: 'Ordem dos logs', title: 'Pergunta clássica: qual a ordem dos logs?',
          text: '<p>Tente responder antes de avançar. Pense no que é síncrono, no que é microtask e no que é timer.</p>',
          scene: {
            type: 'code', lang: 'js', caption: 'Responda mentalmente antes de ir para o próximo passo.',
            code: `console.log('A');

setTimeout(() => console.log('B'), 0);

Promise.resolve().then(() => console.log('C'));

console.log('D');`
          }
        },
        {
          tag: 'solucao', label: 'A → D → C → B', title: 'Resposta: A → D → C → B',
          text: '<p>O código síncrono executa primeiro: <strong>A</strong> e <strong>D</strong>.</p><p>Depois são processadas as microtasks, como callbacks de Promises (<strong>C</strong>), antes do callback do timer (<strong>B</strong>). Mesmo com <code>setTimeout</code> de 0 ms.</p>',
          tip: { title: 'Teste você mesmo', text: 'Avance tique a tique na simulação e acompanhe a call stack e as filas.' },
          scene: { type: 'widget', name: 'eventLoop' }
        },
        {
          tag: 'tecnica', label: 'Linha do tempo', title: 'A mesma ordem, vista no tempo',
          text: '<p>Cada faixa é uma parte do runtime. O código síncrono ocupa a <strong>call stack</strong> primeiro e imprime A e D.</p><p>Só quando a pilha esvazia entra a microtask C. O timer B, mesmo com 0 ms, espera a vez dele.</p>',
          scene: {
            type: 'seq', tmax: 6, ticks: [0, 1, 2, 3, 4, 5, 6], note: 'síncrono → microtasks → timers',
            lanes: [
              { id: 'stack', label: 'Call stack', sub: 'executa JS' },
              { id: 'micro', label: 'Microtasks', sub: 'Promises' },
              { id: 'timers', label: 'Timers', sub: 'setTimeout' },
              { id: 'out', label: 'Console', sub: 'o que aparece' }
            ],
            items: [
              { type: 'span', lane: 'stack', from: 0, to: 0.9, label: "log('A')", tone: 'info' },
              { type: 'dot', lane: 'out', at: 0.9, label: 'A', tone: 'ok' },
              { type: 'span', lane: 'stack', from: 1, to: 1.9, label: 'setTimeout', tone: 'info' },
              { type: 'span', lane: 'timers', from: 1.9, to: 5, label: 'B esperando a vez', tone: 'muted' },
              { type: 'span', lane: 'stack', from: 2, to: 2.9, label: 'then()', tone: 'info' },
              { type: 'span', lane: 'micro', from: 2.9, to: 4, label: 'C na fila', tone: 'violet' },
              { type: 'span', lane: 'stack', from: 3, to: 3.9, label: "log('D')", tone: 'info' },
              { type: 'dot', lane: 'out', at: 3.9, label: 'D', tone: 'ok' },
              { type: 'msg', from: 'micro', to: 'stack', at: 4, at2: 4.1, label: 'pilha vazia', tone: 'violet' },
              { type: 'span', lane: 'stack', from: 4.1, to: 4.9, label: 'callback C', tone: 'violet' },
              { type: 'dot', lane: 'out', at: 4.9, label: 'C', tone: 'ok' },
              { type: 'msg', from: 'timers', to: 'stack', at: 5, at2: 5.1, label: 'agora o timer', tone: 'warn' },
              { type: 'span', lane: 'stack', from: 5.1, to: 5.9, label: 'callback B', tone: 'warn' },
              { type: 'dot', lane: 'out', at: 5.9, label: 'B', tone: 'ok' }
            ]
          }
        },
        {
          tag: 'trade', label: 'CPU bloqueia', title: 'Ótimo para I/O, cuidado com CPU',
          text: '<p>Esse modelo torna o Node.js eficiente para aplicações <strong>I/O-bound</strong>. Mas uma tarefa intensiva em CPU ocupa a call stack e nenhum callback consegue rodar.</p><p>A solução para isso está na lição de <a href="#worker-threads">Worker Threads</a>.</p>',
          scene: {
            type: 'compare',
            left: { title: 'I/O-bound', tone: 'green', icon: 'check', items: ['Consultas ao banco', 'Chamadas HTTP', 'Leitura assíncrona de arquivos', 'A thread fica livre enquanto espera'] },
            right: { title: 'CPU-bound', tone: 'rust', icon: 'alert', items: ['Processamento de imagens', 'Compressão de arquivos', 'Cálculos matemáticos intensivos', 'A thread fica ocupada e bloqueia o Event Loop'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como explicar o Event Loop',
          text: '<p>Fale em três camadas: uma thread para JavaScript, libuv e sistema operacional para o I/O, e filas que o Event Loop esvazia em ordem. Feche com o limite: CPU-bound bloqueia.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4', 'e6'] }
        }
      ],
      quiz: { q: 'Qual a ordem dos logs? console.log(1); setTimeout(() => console.log(2), 0); queueMicrotask(() => console.log(3)); console.log(4);', options: ['1, 2, 3, 4', '1, 4, 3, 2', '1, 4, 2, 3', '1, 3, 4, 2'], answer: 1, why: 'Primeiro todo o código síncrono (1 e 4). Com a pilha vazia, o Event Loop esvazia as microtasks (3) e só então roda o timer (2), mesmo com 0 ms.' },
      answer: 'O Node.js executa JavaScript em uma thread principal e utiliza o Event Loop, o sistema operacional e a libuv para lidar com operações assíncronas. Isso torna o Node.js eficiente para aplicações I/O-bound, mas tarefas intensivas em CPU podem bloquear o Event Loop.',
      deep: [
        { type: 'note', tone: 'yellow', title: 'Por que C antes de B?', html: 'O código síncrono executa primeiro. Depois são processadas as microtasks, como callbacks de Promises, antes do callback do timer.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'worker-threads',
      title: 'Single Thread e Worker Threads',
      subtitle: 'O Node.js é realmente single thread? E o que fazer com tarefas pesadas de CPU?',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'Em que sentido o Node.js é single thread',
        'A diferença entre tarefas CPU-bound e I/O-bound',
        'Como uma rota pesada trava as outras requisições',
        'Como usar Worker Threads e um pool de workers'
      ],
      diagram: {
        w: 720, h: 340,
        nodes: [
          { id: 'req', x: 95, y: 170, label: 'Requisições', sub: 'GET /heavy', icon: 'users' },
          { id: 'main', x: 345, y: 170, label: 'Thread principal', sub: 'Event Loop', icon: 'cpu', tone: 'green' },
          { id: 'w1', x: 590, y: 60, label: 'Worker 1', sub: 'processor.js', icon: 'cog', tone: 'violet' },
          { id: 'w2', x: 590, y: 170, label: 'Worker 2', sub: 'processor.js', icon: 'cog', tone: 'violet' },
          { id: 'w3', x: 590, y: 280, label: 'Worker 3', sub: 'processor.js', icon: 'cog', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'req', to: 'main', label: 'HTTP' },
          { id: 'e2', from: 'main', to: 'w1', label: 'workerData' },
          { id: 'e3', from: 'main', to: 'w2' },
          { id: 'e4', from: 'w3', to: 'main', label: 'resultado' }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'Single thread?', title: 'O Node.js é realmente single thread?',
          text: '<p>O JavaScript normalmente executa em <strong>uma thread principal</strong> por instância do runtime.</p><p>Mas o Node.js também utiliza <strong>threads auxiliares</strong> e mecanismos assíncronos do sistema operacional para o I/O.</p><p>No diagrama, todas as requisições chegam à mesma <strong>thread principal</strong>.</p>',
          scene: { type: 'diagram', on: ['req', 'main'], flow: ['e1'], badges: { main: 'executa o JavaScript' } }
        },
        {
          tag: 'comparar', label: 'CPU vs I/O', title: 'CPU-bound vs. I/O-bound',
          text: '<p>Tarefas <strong>I/O-bound</strong> passam a maior parte do tempo esperando. Tarefas <strong>CPU-bound</strong> passam o tempo calculando, e é aí que mora o risco.</p>',
          scene: {
            type: 'table', head: ['CPU-bound', 'I/O-bound'],
            rows: [
              ['Processamento de imagens', 'Consultas ao banco'],
              ['Compressão de arquivos', 'Chamadas HTTP'],
              ['Cálculos matemáticos intensivos', 'Leitura assíncrona de arquivos'],
              ['Processamento computacional', 'Comunicação com outros serviços']
            ]
          }
        },
        {
          tag: 'problema', label: 'Rota pesada', title: 'Um loop síncrono trava todo mundo',
          text: '<p>Se você executar uma operação pesada de forma síncrona, poderá <strong>bloquear outras requisições</strong>.</p><p>Enquanto esse <code>for</code> roda, nenhuma outra rota responde, nem mesmo um health check.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [2, 3, 4],
            code: `app.get('/heavy', (req, res) => {
  for (let i = 0; i < 10000000000; i++) {
    // Processamento pesado
  }

  res.send('Finalizado');
});`
          }
        },
        {
          tag: 'problema', label: 'Fila parada', title: 'As outras requisições ficam esperando',
          text: '<p>A thread principal está ocupada calculando. As requisições novas chegam, mas o Event Loop não consegue atendê-las até o cálculo terminar.</p><p>A seta de Requisições até a thread principal ficou vermelha: nada entra enquanto o <code>for</code> roda.</p>',
          scene: { type: 'diagram', on: ['req', 'main'], fail: ['e1'], bad: ['main'], badges: { main: 'ocupada no for' } }
        },
        {
          tag: 'solucao', label: 'Worker Threads', title: 'Mova o cálculo para um Worker',
          text: '<p>Para tarefas intensivas em CPU, podemos utilizar <strong>Worker Threads</strong>. O cálculo roda em outra thread e o resultado volta por mensagem.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [3, 4, 5],
            code: `import { Worker } from 'node:worker_threads';

const worker = new Worker('./processor.js', {
  workerData: { fileId: 123 }
});

worker.on('message', (result) => {
  console.log(result);
});

worker.on('error', console.error);`
          }
        },
        {
          tag: 'comparar', label: 'Linha do tempo', title: 'Sem Worker vs. com Worker',
          text: '<p>As mesmas três requisições chegam nos dois cenários.</p><p><strong>Sem Worker</strong>, a thread principal passa 8 s no loop e o <code>/health</code> só responde no fim. <strong>Com Worker</strong>, o cálculo vai para outra thread e as rotas leves respondem na hora.</p>',
          scene: {
            type: 'seq', tmax: 9, unit: 's', ticks: [0, 2, 4, 6, 8],
            lanes: [
              { id: 'req', label: 'Requisições', sub: 'chegando' },
              { id: 'm1', label: 'Sem Worker', sub: 'thread principal' },
              { id: 'm2', label: 'Com Worker', sub: 'thread principal' },
              { id: 'w', label: 'Worker 1', sub: 'outra thread' }
            ],
            items: [
              { type: 'dot', lane: 'req', at: 0.2, label: '/heavy', tone: 'info' },
              { type: 'dot', lane: 'req', at: 1, label: '/health', tone: 'info' },
              { type: 'dot', lane: 'req', at: 3, label: '/users', tone: 'info' },
              { type: 'span', lane: 'm1', from: 0.2, to: 8, label: 'loop pesado: ninguém responde', tone: 'err' },
              { type: 'dot', lane: 'm1', at: 8.4, label: '/health só agora', tone: 'warn' },
              { type: 'span', lane: 'm2', from: 0.2, to: 0.7, label: '', tone: 'info' },
              { type: 'msg', from: 'm2', to: 'w', at: 0.7, at2: 0.9, label: 'workerData', tone: 'violet' },
              { type: 'span', lane: 'w', from: 0.9, to: 7.8, label: 'calcula em paralelo', tone: 'violet' },
              { type: 'dot', lane: 'm2', at: 1.2, label: '/health ok', tone: 'ok' },
              { type: 'dot', lane: 'm2', at: 3.2, label: '/users ok', tone: 'ok' },
              { type: 'msg', from: 'w', to: 'm2', at: 7.8, at2: 8, label: 'message', tone: 'violet' },
              { type: 'dot', lane: 'm2', at: 8.2, label: '/heavy ok', tone: 'ok' }
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Pool', title: 'Em produção, use um pool de workers',
          text: '<p>Criar uma nova thread para cada requisição também custa caro. Em produção, normalmente se utiliza um <strong>pool de workers</strong> reaproveitados.</p><p>A thread principal só distribui o trabalho e recebe os resultados.</p><p>Veja as setas saindo da thread principal para os workers e o resultado voltando do Worker 3.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'], good: ['main'], badges: { main: 'livre para I/O' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Resposta em uma frase',
          text: '<p>Diga que o Node.js brilha em I/O e cite as três saídas para CPU: Worker Threads, processos separados ou workers de background com fila.</p>',
          scene: {
            type: 'flow', items: [
              { t: 'Worker Threads', s: 'mesmo processo', tone: 'violet' },
              { t: 'Processos separados', s: 'isolamento total', tone: 'blue' },
              { t: 'Workers de background', s: 'fila + consumidor', tone: 'orange' }
            ]
          }
        }
      ],
      quiz: { q: 'Uma rota gera relatórios em PDF com cálculo pesado e, enquanto ela roda, o health check do servidor para de responder. Qual a melhor correção?', options: ['Trocar as chamadas por async/await', 'Mover o cálculo para um pool de Worker Threads ou um worker de background', 'Aumentar o timeout do health check', 'Usar Promise.all no cálculo'], answer: 1, why: 'O problema é CPU-bound: o cálculo ocupa a thread principal. async/await e Promise.all não tiram trabalho de CPU da thread; só outra thread ou outro processo resolve.' },
      answer: 'O Node.js é especialmente eficiente para operações I/O-bound. Para tarefas CPU-bound, utilizaria Worker Threads, processos separados ou workers de background, evitando bloquear a thread principal e prejudicar outras requisições.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'promises',
      title: 'Promise.all, allSettled, race e any',
      subtitle: 'Três APIs independentes: chamar uma de cada vez ou todas ao mesmo tempo?',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'A diferença de tempo entre execução sequencial e concorrente',
        'Quando usar Promise.all, allSettled, race e any',
        'Por que Promise.all não cancela as outras operações',
        'Por que limitar a concorrência em grandes volumes'
      ],
      steps: [
        {
          tag: 'problema', label: 'Sequencial', title: 'Três chamadas, uma depois da outra',
          text: '<p>Imagine que você precisa consultar três APIs independentes. Com <code>await</code> em sequência, cada chamada só começa quando a anterior termina.</p><p>Se cada uma leva 2 s, a resposta sai em 6 s.</p>',
          scene: {
            type: 'code', lang: 'js',
            code: `const users = await getUsers();
const orders = await getOrders();
const products = await getProducts();`
          }
        },
        {
          tag: 'solucao', label: 'Concorrente', title: 'Dispare as três juntas',
          text: '<p>Como as chamadas não dependem umas das outras, podemos executá-las de forma <strong>concorrente</strong> com <code>Promise.all</code>.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [1],
            code: `const [users, orders, products] = await Promise.all([
  getUsers(),
  getOrders(),
  getProducts()
]);`
          }
        },
        {
          tag: 'comparar', label: 'Linha do tempo', title: '6 s contra 2 s, lado a lado',
          text: '<p>As três faixas de cima são o código com <code>await</code> em sequência: cada chamada só começa quando a anterior termina.</p><p>As três de baixo são o <code>Promise.all</code>: as três saem juntas e a resposta chega no tempo da mais lenta.</p>',
          scene: {
            type: 'seq', tmax: 6.5, unit: 's', ticks: [0, 2, 4, 6], note: 'sequencial termina em 6 s · Promise.all em 2 s',
            lanes: [
              { id: 's1', label: 'getUsers()', sub: 'sequencial' },
              { id: 's2', label: 'getOrders()', sub: 'sequencial' },
              { id: 's3', label: 'getProducts()', sub: 'sequencial' },
              { id: 'p1', label: 'getUsers()', sub: 'Promise.all' },
              { id: 'p2', label: 'getOrders()', sub: 'Promise.all' },
              { id: 'p3', label: 'getProducts()', sub: 'Promise.all' }
            ],
            items: [
              { type: 'span', lane: 's1', from: 0, to: 2, label: '2 s', tone: 'warn' },
              { type: 'span', lane: 's2', from: 2, to: 4, label: '2 s', tone: 'warn' },
              { type: 'span', lane: 's3', from: 4, to: 6, label: '2 s', tone: 'warn' },
              { type: 'dot', lane: 's3', at: 6.2, label: 'resposta', tone: 'err' },
              { type: 'span', lane: 'p1', from: 0, to: 2, label: '2 s', tone: 'info' },
              { type: 'span', lane: 'p2', from: 0, to: 2, label: '2 s', tone: 'info' },
              { type: 'span', lane: 'p3', from: 0, to: 2, label: '2 s', tone: 'info' },
              { type: 'dot', lane: 'p3', at: 2.2, label: 'resposta', tone: 'ok' }
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Tempo', title: 'Comparação de tempo de execução',
          text: '<p>Exemplo hipotético em que cada chamada leva dois segundos e pode executar independentemente.</p><p>Sequencial: 6 s. <code>Promise.all</code>: 2 s, o tempo da chamada mais lenta.</p>',
          scene: { type: 'widget', name: 'promiseTiming' }
        },
        {
          tag: 'comparar', label: 'Os 4 métodos', title: 'Cada método tem um comportamento',
          text: '<p>Escolha pelo que você precisa: todos os resultados, todos mesmo com falhas, o primeiro a terminar ou o primeiro sucesso.</p>',
          scene: {
            type: 'table', head: ['Método', 'Comportamento'],
            rows: [
              ['Promise.all', 'Aguarda todas; rejeita se alguma falhar'],
              ['Promise.allSettled', 'Aguarda todas, incluindo as que falharam'],
              ['Promise.race', 'Retorna o primeiro resultado ou rejeição'],
              ['Promise.any', 'Retorna a primeira resolução bem-sucedida']
            ]
          }
        },
        {
          tag: 'problema', label: 'Uma falha', title: 'E se uma das três falhar?',
          text: '<p><code>getOrders()</code> falha em 0,8 s. O <code>Promise.all</code> <strong>rejeita na hora</strong> e o seu <code>catch</code> roda.</p><p>Mas repare nas outras faixas: <code>getUsers()</code> e <code>getProducts()</code> continuam até o fim. O resultado delas só é descartado.</p>',
          scene: {
            type: 'seq', tmax: 2.5, unit: 's', ticks: [0, 0.5, 1, 1.5, 2], note: 'rejeitou em 0,8 s, mas as outras chamadas seguiram rodando',
            lanes: [
              { id: 'u', label: 'getUsers()', sub: 'continua' },
              { id: 'o', label: 'getOrders()', sub: 'falha' },
              { id: 'p', label: 'getProducts()', sub: 'continua' },
              { id: 'all', label: 'Promise.all', sub: 'seu await' }
            ],
            items: [
              { type: 'span', lane: 'u', from: 0, to: 2, label: 'segue rodando', tone: 'muted' },
              { type: 'span', lane: 'o', from: 0, to: 0.8, label: 'erro', tone: 'err' },
              { type: 'span', lane: 'p', from: 0, to: 2, label: 'segue rodando', tone: 'muted' },
              { type: 'msg', from: 'o', to: 'all', at: 0.8, at2: 0.9, label: 'rejeita', tone: 'err' },
              { type: 'dot', lane: 'all', at: 0.95, label: 'catch roda', tone: 'err' },
              { type: 'dot', lane: 'u', at: 2.1, label: 'ignorado', tone: 'muted' },
              { type: 'dot', lane: 'p', at: 2.1, label: 'ignorado', tone: 'muted' }
            ]
          }
        },
        {
          tag: 'pegadinha', label: 'Pegadinha', title: 'Promise.all não cancela nada',
          text: '<p><code>Promise.all</code> <strong>não cancela automaticamente</strong> as outras operações quando uma delas falha. Elas continuam rodando.</p><p>Também não é recomendado disparar milhares de requisições simultâneas sem um <strong>limite de concorrência</strong>.</p>',
          scene: {
            type: 'compare',
            left: { title: 'O que muita gente acha', tone: 'rust', icon: 'x', items: ['Uma falhou, as outras param', 'Posso passar 10 mil promises de uma vez'] },
            right: { title: 'O que acontece', tone: 'green', icon: 'check', items: ['A Promise rejeita, mas as outras operações continuam executando', 'Sem limite, você sobrecarrega o banco ou serviços externos'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Quando usar cada um',
          text: '<p>Mostre que você escolhe pelo comportamento em caso de falha e que pensa em volume.</p>',
          scene: {
            type: 'flow', items: [
              { t: 'Preciso de todos', s: 'Promise.all', tone: 'green' },
              { t: 'Falhas são aceitáveis', s: 'Promise.allSettled', tone: 'blue' },
              { t: 'Grande volume', s: 'limite de concorrência', tone: 'orange' }
            ]
          }
        }
      ],
      quiz: { q: 'Você monta um dashboard com 5 widgets vindos de APIs diferentes. Se uma API falhar, os outros 4 widgets devem aparecer mesmo assim. O que usar?', options: ['Promise.all', 'Promise.allSettled', 'Promise.race', 'await em sequência'], answer: 1, why: 'Promise.allSettled espera todas e devolve o status de cada uma, então dá para mostrar os widgets que deram certo. Promise.all rejeitaria tudo na primeira falha.' },
      answer: 'Utilizaria Promise.all para operações independentes quando preciso de todos os resultados. Utilizaria Promise.allSettled quando falhas individuais são aceitáveis. Para grandes volumes, controlaria a concorrência para evitar sobrecarregar o banco ou serviços externos.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'streams',
      title: 'Streams',
      subtitle: 'Processar um CSV de 2 GB sem carregar o arquivo inteiro na memória.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'Por que readFile quebra com arquivos grandes',
        'Como montar um pipeline com Streams',
        'Os quatro tipos de Stream',
        'O que é backpressure'
      ],
      diagram: {
        w: 800, h: 300,
        nodes: [
          { id: 'file', x: 90, y: 150, label: 'data.csv', sub: '2 GB', icon: 'file' },
          { id: 'parser', x: 295, y: 150, label: 'csvParser', sub: 'Transform', icon: 'code', tone: 'violet' },
          { id: 'writer', x: 505, y: 150, label: 'Batch Writer', sub: 'Writable', icon: 'layers', tone: 'orange' },
          { id: 'db', x: 715, y: 150, label: 'PostgreSQL', sub: 'INSERT em lote', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'file', to: 'parser', label: 'chunks' },
          { id: 'e2', from: 'parser', to: 'writer', label: 'linhas' },
          { id: 'e3', from: 'writer', to: 'db', label: 'lote' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Arquivo enorme', title: 'Ler 2 GB de uma vez',
          text: '<p>Imagine que precisamos processar um CSV de <strong>2 GB</strong>. A abordagem problemática é ler o arquivo inteiro.</p><p>Isso carrega todo o conteúdo na memória e pode derrubar o processo.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [1],
            code: `const file = await fs.promises.readFile('data.csv');`
          }
        },
        {
          tag: 'conceito', label: 'Em partes', title: 'Streams processam em partes',
          text: '<p><strong>Streams</strong> permitem processar dados em pedaços (chunks), sem carregar todo o conteúdo na memória.</p><p>Cada etapa recebe um pedaço, faz sua parte e passa adiante.</p><p>Acompanhe os chunks saindo de <strong>data.csv</strong> e chegando em lote ao PostgreSQL.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], badges: { file: 'lido aos poucos' } }
        },
        {
          tag: 'solucao', label: 'pipeline', title: 'Montando o pipeline',
          text: '<p>Com <code>pipeline</code>, ligamos a leitura, a interpretação e a escrita. Erros em qualquer etapa encerram o fluxo corretamente.</p><p><code>csvParser</code> e <code>databaseBatchWriter</code> representam componentes que interpretam os registros e persistem os dados em lotes.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [4, 5, 6, 7, 8],
            code: `import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

await pipeline(
  createReadStream('data.csv'),
  csvParser(),
  databaseBatchWriter
);`
          }
        },
        {
          tag: 'conceito', label: 'Tipos', title: 'Os quatro tipos de Stream',
          text: '<p>No pipeline acima, o arquivo é <strong>Readable</strong>, o parser é <strong>Transform</strong> e o writer é <strong>Writable</strong>.</p>',
          scene: {
            type: 'table', head: ['Tipo', 'Função'],
            rows: [
              ['Readable', 'Leitura de dados'],
              ['Writable', 'Escrita de dados'],
              ['Duplex', 'Leitura e escrita'],
              ['Transform', 'Transforma dados durante o fluxo']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Backpressure', title: 'Backpressure: o consumidor dita o ritmo',
          text: '<p><strong>Backpressure</strong> é o mecanismo que controla a velocidade do fluxo quando o consumidor não consegue processar os dados na mesma velocidade que o produtor.</p><p>Se o banco está lento, a leitura do arquivo pausa até o writer liberar espaço.</p><p>A seta entre csvParser e Batch Writer está vermelha: é o writer pedindo pausa.</p>',
          scene: { type: 'diagram', on: ['file', 'parser', 'writer'], flow: ['e1'], fail: ['e2'], badges: { writer: 'buffer cheio: pausa' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Memória controlada do início ao fim',
          text: '<p>Cite as três peças juntas: Streams para ler aos poucos, backpressure para não estourar a memória e inserções em lote para não fazer milhões de INSERTs.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], good: ['db'], badges: { db: 'inserções em lote' } }
        }
      ],
      quiz: { q: 'Um job lê um CSV de 5 GB e o processo morre por falta de memória no readFile. Qual abordagem resolve?', options: ['Aumentar a memória do container', 'createReadStream + pipeline com inserções em lote, respeitando o backpressure', 'Ler o arquivo com Promise.all em partes', 'Converter o CSV para JSON antes de ler'], answer: 1, why: 'Com Streams o arquivo é lido em pedaços e o backpressure pausa a leitura quando o banco está lento. Mais memória só adia o problema para o próximo arquivo maior.' },
      answer: 'Utilizaria Streams para processar arquivos grandes com consumo controlado de memória. Combinaria o pipeline com backpressure e inserções em lote no banco para manter o processamento eficiente.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lição relacionada', html: 'Veja o cenário completo de importação em <a href="#upload-arquivos">Upload e processamento de arquivos</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'memory-leak',
      title: 'Memory Leak',
      subtitle: 'Objetos que ninguém usa mais, mas que o Garbage Collector não consegue liberar.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'O que é um vazamento de memória no Node.js',
        'As causas mais comuns',
        'Como investigar com métricas e heap snapshots'
      ],
      diagram: {
        w: 720, h: 300,
        nodes: [
          { id: 'route', x: 110, y: 150, label: 'Rota /users', sub: 'Express', icon: 'server', tone: 'green' },
          { id: 'arr', x: 350, y: 150, label: 'requests[]', sub: 'escopo global', icon: 'list', tone: 'orange' },
          { id: 'gc', x: 610, y: 150, label: 'Garbage Collector', sub: 'não libera', icon: 'trash', tone: 'rust' }
        ],
        edges: [
          { id: 'e1', from: 'route', to: 'arr', label: 'push(req)' },
          { id: 'e2', from: 'gc', to: 'arr', label: 'bloqueado' }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'O que é', title: 'Memória que nunca volta',
          text: '<p><strong>Memory Leak</strong> acontece quando objetos que não são mais necessários continuam referenciados na memória, impedindo que o <strong>Garbage Collector</strong> os libere.</p><p>No diagrama, a seta do Garbage Collector até <code>requests[]</code> está bloqueada.</p>',
          scene: { type: 'diagram', on: ['arr', 'gc'], fail: ['e2'], badges: { arr: 'ainda referenciado' } }
        },
        {
          tag: 'problema', label: 'Exemplo', title: 'Um array que só cresce',
          text: '<p>A cada requisição, o objeto <code>req</code> inteiro é guardado num array global. O array cresce indefinidamente.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [1, 4],
            code: `const requests = [];

app.get('/users', (req, res) => {
  requests.push(req);
  res.send('OK');
});`
          }
        },
        {
          tag: 'problema', label: 'Efeito', title: 'O heap cresce a cada chamada',
          text: '<p>Enquanto <code>requests</code> existir, cada <code>req</code> continua alcançável. O GC não pode coletar nada disso.</p><p>O processo consome cada vez mais memória até ficar lento ou ser derrubado.</p><p>Repare: a rota continua empurrando para <code>requests[]</code> e o GC continua barrado.</p>',
          scene: { type: 'diagram', flow: ['e1'], fail: ['e2'], bad: ['arr'], badges: { arr: 'cresce sem parar' } }
        },
        {
          tag: 'conceito', label: 'Causas', title: 'Causas comuns',
          text: '<p>Quase sempre é uma referência esquecida que mantém objetos vivos.</p>',
          scene: {
            type: 'table', head: ['Causa', 'Exemplo'],
            rows: [
              ['Caches sem limite', '<code>Map</code> que só recebe <code>set</code>'],
              ['Listeners que não são removidos', '<code>emitter.on</code> sem <code>off</code>'],
              ['Timers abandonados', '<code>setInterval</code> sem <code>clearInterval</code>'],
              ['Referências globais desnecessárias', 'Arrays e objetos no escopo do módulo']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Investigar', title: 'Como investigar',
          text: '<p>Utilize métricas de memória, <code>process.memoryUsage()</code>, <strong>heap snapshots</strong> e ferramentas de profiling do Node.js para identificar quais objetos estão sendo retidos.</p>',
          scene: {
            type: 'flow', items: [
              { t: 'Métricas', s: 'heap subindo no tempo', tone: 'blue' },
              { t: 'process.memoryUsage()', s: 'confirma o crescimento', tone: 'violet' },
              { t: 'Heap snapshots', s: 'compara antes e depois', tone: 'orange' },
              { t: 'Profiling', s: 'acha quem retém', tone: 'green' }
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Medir', title: 'Registrando o uso de heap',
          text: '<p>Um log periódico do <code>heapUsed</code> já mostra se a memória volta a cair depois do GC ou se só sobe.</p>',
          scene: {
            type: 'code', lang: 'js',
            code: `setInterval(() => {
  const { heapUsed } = process.memoryUsage();

  logger.info({
    heapUsedMb: Math.round(heapUsed / 1024 / 1024)
  });
}, 60000);`
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Processo, não chute',
          text: '<p>Mostre um método: observar o crescimento, tirar snapshots, comparar e revisar os suspeitos de sempre.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Sinais', tone: 'orange', icon: 'activity', items: ['Heap cresce ao longo do tempo', 'Não volta a cair após o GC', 'Processo reinicia por falta de memória'] },
            right: { title: 'Onde olhar', tone: 'green', icon: 'search', items: ['Caches', 'Listeners', 'Closures', 'Estruturas globais'] }
          }
        }
      ],
      quiz: { q: 'O heap do seu serviço sobe a cada hora e nunca volta a cair depois do GC. Qual destes trechos é o suspeito mais provável?', options: ['Uma consulta SQL lenta', 'Um Map global usado como cache que só recebe set e nunca expira', 'Uma variável local dentro da rota', 'Um setTimeout que roda uma única vez'], answer: 1, why: 'Um cache sem limite mantém referências para sempre, então o GC não consegue liberar nada. Variáveis locais e timers que rodam uma vez são coletados normalmente.' },
      answer: 'Monitoraria o crescimento do heap ao longo do tempo e utilizaria heap snapshots para identificar referências que impedem a coleta de objetos. Revisaria especialmente caches, listeners, closures e estruturas globais.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'injecao-dependencia',
      title: 'Injeção de dependência',
      en: 'Dependency Injection',
      subtitle: 'Trocar o gateway de pagamento, ou usar um mock nos testes, sem mexer na regra de negócio.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'O problema de criar dependências dentro da classe',
        'Como depender de uma interface',
        'Como trocar implementações em produção e nos testes'
      ],
      diagram: {
        w: 720, h: 340,
        nodes: [
          { id: 'svc', x: 130, y: 170, label: 'PaymentService', sub: 'regra de negócio', icon: 'box', tone: 'green' },
          { id: 'iface', x: 380, y: 170, label: 'PaymentGateway', sub: 'interface', icon: 'link', tone: 'violet' },
          { id: 'pg', x: 600, y: 60, label: 'PagarmeGateway', sub: 'produção', icon: 'card', tone: 'orange' },
          { id: 'mock', x: 600, y: 280, label: 'MockGateway', sub: 'testes', icon: 'check', tone: 'mint' }
        ],
        edges: [
          { id: 'e0', from: 'svc', to: 'pg', label: 'new' },
          { id: 'e1', from: 'svc', to: 'iface', label: 'usa' },
          { id: 'e2', from: 'pg', to: 'iface', label: 'implementa' },
          { id: 'e3', from: 'mock', to: 'iface', label: 'implementa' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Acoplamento', title: 'O serviço cria a própria dependência',
          text: '<p>Quando a classe instancia o gateway por conta própria, ela fica <strong>diretamente acoplada</strong> ao Pagar.me.</p><p>Trocar de gateway ou testar sem fazer cobranças reais vira um problema.</p><p>A seta vermelha <code>new</code> liga o serviço direto ao PagarmeGateway.</p>',
          scene: { type: 'diagram', on: ['svc', 'pg'], fail: ['e0'], badges: { svc: 'acoplado' } }
        },
        {
          tag: 'problema', label: 'Sem DI', title: 'Sem injeção de dependência',
          text: '<p>O <code>new PagarmeGateway()</code> está escondido dentro da classe. Quem usa o <code>PaymentService</code> não tem como escolher outra implementação.</p>',
          scene: {
            type: 'code', lang: 'ts', hl: [2],
            code: `class PaymentService {
  private gateway = new PagarmeGateway();
}`
          }
        },
        {
          tag: 'solucao', label: 'Com DI', title: 'Receba a dependência pelo construtor',
          text: '<p><strong>Injeção de dependência</strong> consiste em fornecer as dependências de uma classe externamente, em vez de criá-las dentro dela.</p><p>O serviço passa a depender de um contrato, a interface <code>PaymentGateway</code>.</p>',
          scene: {
            type: 'code', lang: 'ts', hl: [1, 2, 3, 6, 7, 8],
            code: `interface PaymentGateway {
  charge(amount: number): Promise<void>;
}

class PaymentService {
  constructor(
    private gateway: PaymentGateway
  ) {}

  async pay(amount: number) {
    await this.gateway.charge(amount);
  }
}`
          }
        },
        {
          tag: 'tecnica', label: 'Produção', title: 'Em produção, injete o gateway real',
          text: '<p>Quem monta o serviço decide a implementação:</p><p><code>new PaymentService(new PagarmeGateway())</code></p><p>A regra de negócio não muda quando o gateway muda. No diagrama, o serviço só enxerga a interface <strong>PaymentGateway</strong>.</p>',
          scene: { type: 'diagram', on: ['svc', 'iface', 'pg'], flow: ['e1', 'e2'] }
        },
        {
          tag: 'tecnica', label: 'Testes', title: 'Nos testes, injete um mock',
          text: '<p>Podemos utilizar outro gateway e até uma implementação <strong>mock</strong> nos testes. Nenhuma cobrança real, nenhuma chamada de rede.</p><p>O caminho aceso agora passa pela interface e chega ao <strong>MockGateway</strong>.</p>',
          scene: { type: 'diagram', on: ['svc', 'iface', 'mock'], flow: ['e1', 'e3'], good: ['mock'] }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Menos acoplamento, mais testabilidade',
          text: '<p>Conecte DI a dois benefícios concretos: trocar implementações e testar sem infraestrutura real.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Sem DI', tone: 'rust', icon: 'x', items: ['Serviço preso ao Pagar.me', 'Teste faz chamada real', 'Trocar gateway mexe na regra de negócio'] },
            right: { title: 'Com DI', tone: 'green', icon: 'check', items: ['Serviço depende de um contrato', 'Mock nos testes', 'Novo gateway é só nova implementação'] }
          }
        }
      ],
      quiz: { q: 'Seus testes do PaymentService fazem cobranças reais porque a classe faz new PagarmeGateway() por dentro. O que muda com injeção de dependência?', options: ['Nada, é só outra forma de escrever o mesmo código', 'O serviço recebe um PaymentGateway pelo construtor e o teste passa um mock', 'O teste precisa desligar a internet', 'O gateway vira uma variável global'], answer: 1, why: 'Com DI o serviço depende do contrato, não da implementação. Em produção você injeta o gateway real; no teste, um mock que não faz chamadas de rede.' },
      answer: 'Utilizo injeção de dependência para reduzir acoplamento e facilitar testes. Dessa forma, as regras de negócio não dependem diretamente de implementações específicas de banco, gateways ou serviços externos.',
      deep: [
        {
          type: 'code', lang: 'ts', title: 'Montando o serviço',
          code: `const service = new PaymentService(
  new PagarmeGateway()
);`
        },
        { type: 'note', tone: 'green', title: 'Lição relacionada', html: 'O mesmo contrato aparece em <a href="#solid">SOLID</a> (Open/Closed e Dependency Inversion).' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'tratamento-erros',
      title: 'Tratamento de erros',
      subtitle: 'Separar erro de negócio de falha inesperada e responder sempre no mesmo formato.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'A diferença entre erros de negócio e falhas inesperadas',
        'Qual status HTTP usar em cada caso',
        'Como centralizar o tratamento num middleware',
        'O que nunca expor ao cliente'
      ],
      diagram: {
        w: 720, h: 320,
        nodes: [
          { id: 'ctrl', x: 110, y: 160, label: 'Controller', sub: 'lança erro', icon: 'code', tone: 'green' },
          { id: 'mw', x: 360, y: 160, label: 'Error middleware', sub: 'centralizado', icon: 'shield', tone: 'violet' },
          { id: 'log', x: 600, y: 60, label: 'Logs', sub: 'stack + contexto', icon: 'file', tone: 'orange' },
          { id: 'cli', x: 600, y: 260, label: 'Cliente', sub: 'resposta padronizada', icon: 'user' }
        ],
        edges: [
          { id: 'e1', from: 'ctrl', to: 'mw', label: 'throw' },
          { id: 'e2', from: 'mw', to: 'log', label: 'interno' },
          { id: 'e3', from: 'mw', to: 'cli', label: 'resposta' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Tipos de erro', title: 'Nem todo erro é igual',
          text: '<p>Uma aplicação deve diferenciar <strong>erros esperados de negócio</strong> de <strong>falhas inesperadas</strong> de infraestrutura ou programação.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Erro de negócio', tone: 'orange', icon: 'alert', items: ['Esperado e tratável', 'Dados inválidos, estoque insuficiente', 'Mensagem clara para o cliente'] },
            right: { title: 'Falha inesperada', tone: 'rust', icon: 'x', items: ['Bug, banco fora do ar, timeout', 'Registrar tudo nos logs', 'Resposta genérica para o cliente'] }
          }
        },
        {
          tag: 'conceito', label: 'Status HTTP', title: 'Cada erro tem seu status',
          text: '<p>O status HTTP diz ao cliente o que aconteceu antes mesmo de ele ler o corpo da resposta.</p>',
          scene: {
            type: 'table', head: ['Erro', 'Status HTTP'],
            rows: [
              ['Dados inválidos', '400 ou 422'],
              ['Não autenticado', '401'],
              ['Sem permissão', '403'],
              ['Recurso inexistente', '404'],
              ['Conflito de estado', '409'],
              ['Erro inesperado', '500'],
              ['Serviço indisponível', '503']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Erro de domínio', title: 'Erros customizados carregam o status',
          text: '<p>Uma classe por erro de negócio deixa o código expressivo e diz ao middleware qual status usar.</p>',
          scene: {
            type: 'code', lang: 'ts', hl: [2],
            code: `class InsufficientStockError extends Error {
  statusCode = 409;
}`
          }
        },
        {
          tag: 'solucao', label: 'Centralizar', title: 'Um middleware global trata tudo',
          text: '<p>Um <strong>middleware global</strong> intercepta os erros, registra os detalhes internamente e retorna uma resposta padronizada ao cliente.</p><p>Siga o erro do Controller até o middleware: dele saem duas setas, uma para os logs e outra para o cliente.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'] }
        },
        {
          tag: 'tecnica', label: 'Middleware', title: 'Exemplo em Express',
          text: '<p>Detalhes completos vão para o log. O cliente recebe só o necessário. Erros 500 nunca expõem a mensagem interna.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [2, 6],
            code: `app.use((err, req, res, next) => {
  logger.error({ requestId: req.id, err });

  const status = err.statusCode ?? 500;

  res.status(status).json({
    error: status === 500 ? 'Erro interno' : err.message
  });
});`
          }
        },
        {
          tag: 'pegadinha', label: 'Não exponha', title: 'Stack trace é só para o log',
          text: '<p>Evite expor <strong>stack traces</strong> ou informações sensíveis na resposta. Elas revelam estrutura interna, bibliotecas e caminhos de arquivos.</p><p>Repare nas etiquetas: o stack trace fica nos Logs, o Cliente recebe só código e mensagem.</p>',
          scene: { type: 'diagram', on: ['mw', 'log', 'cli'], flow: ['e2', 'e3'], badges: { log: 'stack trace aqui', cli: 'só código e mensagem' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Padronize e separe',
          text: '<p>Cite os quatro pontos: middleware ou exception filter, erros de domínio separados, respostas padronizadas e logs estruturados.</p>',
          scene: {
            type: 'flow', items: [
              { t: 'Lançar', s: 'erro de domínio', tone: 'orange' },
              { t: 'Interceptar', s: 'middleware global', tone: 'violet' },
              { t: 'Registrar', s: 'log estruturado', tone: 'blue' },
              { t: 'Responder', s: 'formato padrão', tone: 'green' }
            ]
          }
        }
      ],
      quiz: { q: 'O cliente tenta comprar um produto sem estoque. Qual resposta faz mais sentido?', options: ['500 com o stack trace para ajudar a depurar', '409 com uma mensagem clara, e o detalhe técnico só no log', '200 com { ok: false }', '404 porque o estoque não foi encontrado'], answer: 1, why: 'Estoque insuficiente é um erro de negócio esperado e um conflito de estado (409). Stack trace nunca vai para o cliente: ele fica no log estruturado.' },
      answer: 'Centralizaria o tratamento de erros em um middleware ou exception filter, separando erros de domínio de erros inesperados. Utilizaria respostas padronizadas, logs estruturados e evitaria expor stack traces ou informações sensíveis.'
    }
  ]
});

/* =====================================================================
   03. Banco de dados
   ===================================================================== */
COURSE.add({
  id: 'banco', order: 3, num: '03',
  title: 'Banco de dados',
  icon: 'database',
  blurb: 'Transações, índices, deadlocks, N+1, escolha do banco e pool de conexões.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'transacoes-acid',
      title: 'Transações e ACID',
      subtitle: 'Uma transferência de R$ 100 não pode debitar de uma conta e esquecer de creditar na outra.',
      level: 'Pleno',
      minutes: 8,
      learn: [
        'Como uma transação agrupa operações numa unidade lógica',
        'O significado de cada letra do ACID',
        'Os quatro níveis de isolamento',
        'Por que as garantias variam entre bancos'
      ],
      diagram: {
        w: 720, h: 300,
        groups: [{ x: 262, y: 28, w: 166, h: 256, label: 'Transação' }],
        nodes: [
          { id: 'app', x: 95, y: 150, label: 'API', sub: 'transferência', icon: 'server', tone: 'green' },
          { id: 'c1', x: 345, y: 85, label: 'Conta 1', sub: 'saldo − 100', icon: 'database', tone: 'blue' },
          { id: 'c2', x: 345, y: 220, label: 'Conta 2', sub: 'saldo + 100', icon: 'database', tone: 'blue' },
          { id: 'ok', x: 590, y: 150, label: 'Confirmação', sub: 'COMMIT', icon: 'check', tone: 'mint' }
        ],
        edges: [
          { id: 'e1', from: 'app', to: 'c1', label: 'UPDATE −100' },
          { id: 'e2', from: 'app', to: 'c2', label: 'UPDATE +100' },
          { id: 'e3', from: 'c1', to: 'ok' },
          { id: 'e4', from: 'c2', to: 'ok' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Meia operação', title: 'Debitou, mas não creditou',
          text: '<p>Exemplo: transferência bancária de R$ 100. O débito na conta 1 funcionou, mas o crédito na conta 2 falhou.</p><p>Sem transação, o dinheiro simplesmente some.</p><p>No diagrama, a seta para a Conta 1 passou, mas a da Conta 2 está vermelha.</p>',
          scene: { type: 'diagram', on: ['app', 'c1', 'c2'], flow: ['e1'], fail: ['e2'], bad: ['c1'], badges: { c1: 'debitou', c2: 'falhou' } }
        },
        {
          tag: 'solucao', label: 'BEGIN/COMMIT', title: 'Agrupe numa transação',
          text: '<p>Uma <strong>transação</strong> permite agrupar operações que precisam ser executadas como uma unidade lógica.</p><p>Se a segunda operação falhar, a primeira também deve ser revertida.</p>',
          tip: { title: 'Na vida real', text: 'Também precisaríamos validar saldo, existência das contas e controlar a concorrência.' },
          scene: {
            type: 'code', lang: 'sql', hl: [1, 11],
            code: `BEGIN;

UPDATE accounts
SET balance = balance - 100
WHERE id = 1;

UPDATE accounts
SET balance = balance + 100
WHERE id = 2;

COMMIT;`
          }
        },
        {
          tag: 'tecnica', label: 'Tudo ou nada', title: 'As duas alterações viram uma só',
          text: '<p>Ou as duas alterações são confirmadas juntas no <code>COMMIT</code>, ou nenhuma delas acontece. Não existe estado intermediário visível para fora.</p><p>As duas setas agora chegam juntas à <strong>Confirmação</strong>.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'], good: ['ok'], badges: { ok: 'tudo ou nada' } }
        },
        {
          tag: 'conceito', label: 'ACID', title: 'O que significa ACID?',
          text: '<p>São as quatro garantias que um banco transacional oferece.</p>',
          scene: {
            type: 'table', head: ['Propriedade', 'Significado'],
            rows: [
              ['Atomicity', 'Todas as operações acontecem ou nenhuma acontece'],
              ['Consistency', 'A transação preserva as regras e restrições dos dados'],
              ['Isolation', 'Operações concorrentes seguem garantias de isolamento'],
              ['Durability', 'Dados confirmados permanecem persistidos conforme as garantias do banco']
            ]
          }
        },
        {
          tag: 'conceito', label: 'Isolamento', title: 'Níveis de isolamento',
          text: '<p>Quanto mais alto o nível, mais garantias e menos concorrência. A escolha é um trade-off entre consistência e performance.</p>',
          scene: {
            type: 'table', head: ['Nível', 'Característica'],
            rows: [
              ['Read Uncommitted', 'Pode permitir leitura de alterações não confirmadas'],
              ['Read Committed', 'Não permite dirty reads'],
              ['Repeatable Read', 'Evita que uma leitura repetida observe alterações concorrentes no mesmo registro'],
              ['Serializable', 'Garante resultado equivalente a uma execução serial das transações confirmadas']
            ]
          }
        },
        {
          tag: 'pegadinha', label: 'Varia por banco', title: 'As garantias exatas variam',
          text: '<p>As garantias exatas variam conforme o banco. No <strong>PostgreSQL</strong>, por exemplo, <strong>Read Uncommitted</strong> funciona como <strong>Read Committed</strong>.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Padrão SQL', tone: 'paper', icon: 'book', items: ['Read Uncommitted pode ler dados não confirmados', 'Define o mínimo de cada nível'] },
            right: { title: 'PostgreSQL', tone: 'blue', icon: 'database', items: ['Read Uncommitted funciona como Read Committed', 'Dirty reads nunca acontecem'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Transação com nível escolhido',
          text: '<p>Mostre que você usa transações por necessidade de consistência e escolhe o isolamento pensando no custo em concorrência.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'] }
        }
      ],
      quiz: { q: 'Na transferência, o débito da conta 1 funcionou e o crédito da conta 2 falhou. Com BEGIN/COMMIT, o que acontece?', options: ['O débito fica salvo e o crédito é refeito depois', 'As duas alterações são desfeitas: tudo ou nada', 'O banco salva o débito e marca o crédito como pendente', 'Depende do nível de isolamento'], answer: 1, why: 'Atomicidade: se qualquer parte falha, a transação inteira é revertida. O nível de isolamento trata de concorrência entre transações, não de falha parcial.' },
      answer: 'Utilizaria transações para operações que precisam manter consistência entre múltiplas alterações. Escolheria o nível de isolamento conforme as garantias necessárias, considerando o impacto em concorrência e performance.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'indices',
      title: 'Índices',
      subtitle: 'Encontrar um e-mail entre milhões de usuários sem ler a tabela inteira.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'A diferença entre busca sequencial e busca por índice',
        'Como a ordem das colunas afeta um índice composto',
        'O custo dos índices nas escritas',
        'Como usar EXPLAIN ANALYZE'
      ],
      diagram: {
        w: 720, h: 330,
        nodes: [
          { id: 'root', x: 360, y: 60, label: 'Raiz', sub: 'e-mails a–z', tone: 'violet' },
          { id: 'n1', x: 200, y: 170, label: 'a–m', sub: 'nó interno', tone: 'blue' },
          { id: 'n2', x: 520, y: 170, label: 'n–z', sub: 'nó interno', tone: 'blue' },
          { id: 'l1', x: 120, y: 280, label: 'a–f', sub: 'folha' },
          { id: 'l2', x: 280, y: 280, label: 'g–m', sub: 'folha' },
          { id: 'l3', x: 440, y: 280, label: 'n–t', sub: 'folha' },
          { id: 'l4', x: 600, y: 280, label: 'u–z', sub: 'user@email.com' }
        ],
        edges: [
          { id: 'e1', from: 'root', to: 'n1' },
          { id: 'e2', from: 'root', to: 'n2' },
          { id: 'e3', from: 'n1', to: 'l1' },
          { id: 'e4', from: 'n1', to: 'l2' },
          { id: 'e5', from: 'n2', to: 'l3' },
          { id: 'e6', from: 'n2', to: 'l4' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Milhões', title: 'Uma busca numa tabela gigante',
          text: '<p>Imagine uma tabela com <strong>milhões de usuários</strong> e uma consulta pelo e-mail.</p><p>Sem um índice adequado, o banco pode precisar analisar a tabela inteira.</p>',
          scene: {
            type: 'code', lang: 'sql',
            code: `SELECT *
FROM users
WHERE email = 'user@email.com';`
          }
        },
        {
          tag: 'conceito', label: 'Sem índice', title: 'Busca sequencial',
          text: '<p>Sem índice, o banco pode examinar vários registros, um por um, até encontrar o resultado.</p>',
          scene: {
            type: 'flow', active: 4, items: [
              { t: 'linha 1', s: 'ana@…' },
              { t: 'linha 2', s: 'bruno@…' },
              { t: '…', s: 'milhões de linhas' },
              { t: 'linha 999.998', s: 'tiago@…' },
              { t: 'linha 999.999', s: 'user@email.com', tone: 'green' }
            ]
          }
        },
        {
          tag: 'solucao', label: 'CREATE INDEX', title: 'Crie um índice na coluna filtrada',
          text: '<p><strong>Índices</strong> são estruturas de dados que permitem localizar registros sem necessariamente percorrer toda a tabela.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [1, 2],
            code: `CREATE INDEX idx_users_email
ON users(email);`
          }
        },
        {
          tag: 'tecnica', label: 'Árvore', title: 'Com índice: poucos saltos',
          text: '<p>Representação simplificada de um índice baseado em árvore. A busca desce da raiz até a folha certa, descartando metade dos dados a cada nível.</p><p>Siga o caminho aceso: Raiz → n–z → u–z. Três saltos em vez de milhões de linhas.</p>',
          scene: { type: 'diagram', on: ['root', 'n2', 'l4'], flow: ['e2', 'e6'], good: ['l4'], badges: { l4: 'encontrado' } }
        },
        {
          tag: 'tecnica', label: 'Composto', title: 'Índices compostos',
          text: '<p>Um índice pode cobrir mais de uma coluna. A <strong>ordem das colunas</strong> influencia quais consultas podem aproveitá-lo melhor.</p><p>Este índice ajuda filtros por <code>user_id</code>, e por <code>user_id</code> + <code>status</code>.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [2],
            code: `CREATE INDEX idx_orders_user_status
ON orders(user_id, status);`
          }
        },
        {
          tag: 'trade', label: 'Custo', title: 'Índice não é de graça',
          text: '<p>Índices ocupam espaço e aumentam o custo de inserts, updates e deletes, pois também precisam ser atualizados.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Ganha', tone: 'green', icon: 'check', items: ['Consultas mais rápidas', 'Filtros, joins e ordenações eficientes'] },
            right: { title: 'Paga', tone: 'rust', icon: 'alert', items: ['Espaço em disco', 'Inserts, updates e deletes mais lentos', 'Mais trabalho a cada escrita'] }
          }
        },
        {
          tag: 'tecnica', label: 'EXPLAIN', title: 'Investigue o plano de execução',
          text: '<p>Para saber se a consulta usa o índice ou faz uma busca sequencial, peça o plano de execução real.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [1],
            code: `EXPLAIN ANALYZE
SELECT * FROM orders
WHERE user_id = 123;`
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Índice guiado por consulta',
          text: '<p>Mostre que você cria índices a partir dos padrões de consulta reais e mede com EXPLAIN ANALYZE, sem sair indexando tudo.</p>',
          scene: { type: 'diagram', flow: ['e2', 'e6'], badges: { root: 'EXPLAIN ANALYZE' } }
        }
      ],
      quiz: { q: 'Existe o índice (user_id, status) em orders. Qual consulta NÃO aproveita bem esse índice?', options: ['WHERE user_id = 10', 'WHERE user_id = 10 AND status = \'paid\'', 'WHERE status = \'paid\'', 'WHERE user_id = 10 ORDER BY status'], answer: 2, why: 'Num índice composto, a primeira coluna é a porta de entrada. Filtrar só por status pula a primeira coluna, então o índice ajuda pouco ou nada.' },
      answer: 'Criaria índices com base nos padrões de consulta da aplicação, principalmente filtros, joins e ordenações. Utilizaria EXPLAIN ANALYZE para verificar o plano de execução e evitaria adicionar índices desnecessários pelo impacto nas operações de escrita.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'deadlock',
      title: 'Deadlock',
      subtitle: 'Duas transações esperando uma pela outra para sempre.',
      level: 'Sênior',
      minutes: 6,
      learn: [
        'Como um deadlock se forma',
        'O que o banco faz quando detecta um',
        'Três práticas que evitam deadlocks'
      ],
      diagram: {
        w: 680, h: 340,
        nodes: [
          { id: 'txa', x: 130, y: 80, label: 'Transação A', sub: 'transfere 1 → 2', icon: 'refresh', tone: 'green' },
          { id: 'txb', x: 130, y: 260, label: 'Transação B', sub: 'transfere 2 → 1', icon: 'refresh', tone: 'violet' },
          { id: 'r1', x: 510, y: 80, label: 'Registro 1', sub: 'conta 1', icon: 'lock', tone: 'orange' },
          { id: 'r2', x: 510, y: 260, label: 'Registro 2', sub: 'conta 2', icon: 'lock', tone: 'orange' }
        ],
        edges: [
          { id: 'e1', from: 'txa', to: 'r1', label: 'possui lock' },
          { id: 'e2', from: 'txb', to: 'r2', label: 'possui lock' },
          { id: 'e3', from: 'txa', to: 'r2', label: 'espera', curve: 60 },
          { id: 'e4', from: 'txb', to: 'r1', label: 'espera', curve: -60 }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'Locks', title: 'Cada transação trava um registro',
          text: '<p>A transação A trava o registro 1. Ao mesmo tempo, a transação B trava o registro 2. Até aqui, tudo normal.</p><p>As duas setas acesas são os locks que cada uma já possui.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'] }
        },
        {
          tag: 'problema', label: 'Ciclo', title: 'Uma espera pela outra',
          text: '<p>Agora A precisa do registro 2, que está com B. E B precisa do registro 1, que está com A.</p><p><strong>Deadlock</strong> acontece quando duas ou mais transações ficam aguardando recursos bloqueados umas pelas outras.</p><p>As setas vermelhas de espera se cruzam: é o ciclo.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], fail: ['e3', 'e4'], bad: ['txa', 'txb'], badges: { txa: 'esperando B', txb: 'esperando A' } }
        },
        {
          tag: 'conceito', label: 'O banco reage', title: 'O banco quebra o ciclo',
          text: '<p>O banco normalmente detecta o deadlock e <strong>aborta uma das transações</strong>. A outra consegue seguir.</p><p>A aplicação pode tratar o erro e repetir a transação quando for seguro.</p><p>Na linha do tempo: as duas esperam até o banco detectar o ciclo, abortar B e liberar A. Depois, B tenta de novo.</p>',
          scene: {
            type: 'seq', tmax: 7, unit: 's', ticks: [0, 1, 2, 3, 4, 5, 6, 7], note: 'o banco detecta o ciclo, aborta B, A faz COMMIT e B tenta de novo',
            lanes: [
              { id: 'a', label: 'Transação A', sub: 'transfere 1 → 2' },
              { id: 'b', label: 'Transação B', sub: 'transfere 2 → 1' },
              { id: 'db', label: 'Banco', sub: 'detector' }
            ],
            items: [
              { type: 'span', lane: 'a', from: 0, to: 1, label: 'lock conta 1', tone: 'ok' },
              { type: 'span', lane: 'b', from: 0.2, to: 1.2, label: 'lock conta 2', tone: 'violet' },
              { type: 'span', lane: 'a', from: 1, to: 4, label: 'espera conta 2', tone: 'warn' },
              { type: 'span', lane: 'b', from: 1.2, to: 4, label: 'espera conta 1', tone: 'warn' },
              { type: 'dot', lane: 'db', at: 4, label: 'ciclo detectado', tone: 'err' },
              { type: 'msg', from: 'db', to: 'b', at: 4.1, at2: 4.3, label: 'aborta B', tone: 'err' },
              { type: 'span', lane: 'a', from: 4.4, to: 5.4, label: 'pega conta 2 e COMMIT', tone: 'ok' },
              { type: 'span', lane: 'b', from: 5.6, to: 6.8, label: 'retry da transação', tone: 'info' }
            ]
          }
        },
        {
          tag: 'solucao', label: 'Prevenir', title: 'Como evitar',
          text: '<p>O melhor deadlock é o que não acontece. Três práticas resolvem a maioria dos casos.</p>',
          scene: {
            type: 'table', head: ['Prática', 'Por que ajuda'],
            rows: [
              ['Adquirir locks sempre na mesma ordem', 'Sem ordem cruzada, não existe ciclo de espera'],
              ['Manter transações curtas', 'Locks ficam presos por menos tempo'],
              ['Evitar chamadas externas dentro de transações', 'Uma API lenta seguraria o lock por segundos']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Mesma ordem', title: 'Travando sempre na mesma ordem',
          text: '<p>Se toda transferência trava as contas pelo menor <code>id</code> primeiro, A e B disputam o mesmo registro na mesma ordem. Uma espera, a outra termina. Sem ciclo.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [5, 6],
            code: `BEGIN;

SELECT * FROM accounts
WHERE id IN (1, 2)
ORDER BY id
FOR UPDATE;

-- débito e crédito

COMMIT;`
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Prevenção e tratamento',
          text: '<p>Fale das duas frentes: prevenir com ordem consistente e transações curtas, e tratar o erro do banco com retries controlados.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], fail: ['e3', 'e4'] }
        }
      ],
      quiz: { q: 'Duas transferências simultâneas, 1 → 2 e 2 → 1, travam de vez em quando. Qual mudança evita o deadlock?', options: ['Aumentar o timeout das transações', 'Travar as contas sempre na mesma ordem, por exemplo pelo menor id', 'Fazer a chamada ao gateway dentro da transação', 'Trocar para Read Uncommitted'], answer: 1, why: 'Com a mesma ordem de aquisição, as duas disputam o mesmo primeiro lock: uma espera e a outra termina. Sem ordem cruzada, não existe ciclo.' },
      answer: 'Evitaria deadlocks mantendo uma ordem consistente de aquisição de locks e transações curtas. Também implementaria tratamento de erros e retries controlados para transações abortadas pelo banco.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lição relacionada', html: 'Locks otimistas e pessimistas estão em <a href="#concorrencia">Concorrência</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'n-mais-1',
      title: 'Problema N+1 Queries',
      en: 'N+1 Queries',
      subtitle: 'Listar 100 pedidos com seus clientes não deveria custar 101 consultas.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'Como um loop inocente gera N+1 consultas',
        'Como resolver com JOIN, eager loading ou busca em lote',
        'Como identificar o problema em produção'
      ],
      diagram: {
        w: 680, h: 300,
        nodes: [
          { id: 'api', x: 150, y: 150, label: 'API', sub: 'lista pedidos', icon: 'server', tone: 'green' },
          { id: 'db', x: 520, y: 150, label: 'PostgreSQL', sub: 'orders, customers', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'api', to: 'db', label: '1 × SELECT orders' },
          { id: 'e2', from: 'api', to: 'db', label: '100 × SELECT customer', curve: 70 },
          { id: 'e3', from: 'api', to: 'db', label: '1 × SELECT com JOIN', curve: -70 }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O loop', title: 'Uma consulta dentro do loop',
          text: '<p>Queremos listar 100 pedidos com os dados de seus respectivos clientes. O código parece inofensivo.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [3, 4, 5, 6],
            code: `const orders = await db.getOrders();

for (const order of orders) {
  order.customer = await db.getCustomer(
    order.customerId
  );
}`
          }
        },
        {
          tag: 'problema', label: '101 consultas', title: 'São 101 idas ao banco',
          text: '<p>Uma consulta para buscar os pedidos e outras <strong>100</strong> para buscar os clientes. Cada ida ao banco soma latência de rede.</p><p>No diagrama, além do SELECT dos pedidos, acende a seta dos <strong>100 × SELECT customer</strong>.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], bad: ['db'], badges: { db: '101 consultas' } }
        },
        {
          tag: 'solucao', label: 'JOIN', title: 'Resolva com JOIN',
          text: '<p>Uma única consulta traz os pedidos já com o nome do cliente.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [3, 4],
            code: `SELECT orders.*, customers.name
FROM orders
JOIN customers
ON customers.id = orders.customer_id;`
          }
        },
        {
          tag: 'solucao', label: '1 consulta', title: 'De 101 para 1',
          text: '<p>Mesmo resultado, uma ida ao banco. Agora só a seta do <strong>SELECT com JOIN</strong> está acesa.</p>',
          scene: { type: 'diagram', flow: ['e3'], good: ['db'], badges: { db: '1 consulta' } }
        },
        {
          tag: 'tecnica', label: 'Escala', title: 'O custo cresce com a lista',
          text: '<p>Arraste o controle: no N+1, o número de consultas cresce junto com a lista. Com JOIN, continua 1.</p>',
          scene: { type: 'widget', name: 'nPlusOne' }
        },
        {
          tag: 'comparar', label: 'Alternativas', title: 'Outras formas de resolver',
          text: '<p>Nem sempre um JOIN é o melhor encaixe. Escolha pela estrutura e pelo volume dos dados.</p>',
          scene: {
            type: 'table', head: ['Abordagem', 'Como funciona'],
            rows: [
              ['JOIN', 'Uma consulta traz os dados relacionados'],
              ['Busca em lote', 'Coleta os ids e busca todos de uma vez'],
              ['Eager loading no ORM', 'O ORM carrega a relação junto com a entidade'],
              ['DataLoader em GraphQL', 'Agrupa as buscas de uma requisição em lote']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Identificar e resolver',
          text: '<p>Mostre como você encontra o problema (logs do ORM, métricas do banco) antes de falar da solução.</p>',
          scene: { type: 'stats', items: [{ k: 'N+1', v: '101', tone: 'rust' }, { k: 'JOIN', v: '1', tone: 'green' }], caption: 'Consultas para listar 100 pedidos' }
        }
      ],
      quiz: { q: 'Uma tela lista 50 posts com o nome do autor e o log mostra 51 queries por requisição. Qual a correção?', options: ['Colocar cache Redis em cada getAuthor', 'Buscar os autores com JOIN, eager loading ou uma busca em lote pelos ids', 'Aumentar o pool de conexões', 'Usar Promise.all no loop de getAuthor'], answer: 1, why: 'É N+1: uma query por item. JOIN ou busca em lote trazem tudo em 1 ou 2 queries. Promise.all só dispara as 50 queries ao mesmo tempo, sem reduzir o número.' },
      answer: 'Identificaria consultas N+1 analisando os logs do ORM e as métricas do banco. Resolveria utilizando joins, eager loading ou carregamento em lote, dependendo da estrutura e do volume dos dados.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'sql-nosql',
      title: 'SQL vs. NoSQL',
      subtitle: 'Escolher o banco pelo padrão de acesso, não pela moda.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'As diferenças de estrutura, relacionamentos e schema',
        'Quando PostgreSQL e quando MongoDB',
        'O mito de que NoSQL não tem transações'
      ],
      steps: [
        {
          tag: 'problema', label: 'Qual banco?', title: 'Qual banco escolher?',
          text: '<p>O Tech Lead pergunta: "por que PostgreSQL e não MongoDB?". A resposta certa começa pelos <strong>requisitos</strong>: relacionamento dos dados, consistência, flexibilidade e padrão de acesso.</p>',
          scene: {
            type: 'flow', items: [
              { t: 'Relacionamentos', s: 'quantos e quão complexos', tone: 'blue' },
              { t: 'Consistência', s: 'transações necessárias', tone: 'violet' },
              { t: 'Flexibilidade', s: 'schema muda muito?', tone: 'orange' },
              { t: 'Padrão de acesso', s: 'como os dados são lidos', tone: 'green' }
            ]
          }
        },
        {
          tag: 'comparar', label: 'Comparação', title: 'SQL vs. NoSQL de documentos',
          text: '<p>Os dois resolvem bem problemas diferentes.</p>',
          scene: {
            type: 'table', head: ['Característica', 'SQL', 'NoSQL de documentos'],
            rows: [
              ['Exemplos', 'PostgreSQL, MySQL', 'MongoDB'],
              ['Estrutura', 'Tabelas relacionais', 'Documentos'],
              ['Relacionamentos', 'JOIN e foreign keys', 'Referências ou documentos incorporados'],
              ['Schema', 'Geralmente explícito', 'Mais flexível'],
              ['Transações', 'Forte suporte relacional', 'Suporte varia por tecnologia'],
              ['Utilização', 'Financeiro, pedidos, estoque', 'Catálogos e documentos flexíveis']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Relacional', title: 'No SQL: tabelas ligadas por chaves',
          text: '<p>Pedidos referenciam clientes por <strong>foreign key</strong>. O banco garante que não existe pedido de cliente inexistente.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [3],
            code: `CREATE TABLE orders (
  id UUID PRIMARY KEY,
  customer_id UUID REFERENCES customers(id),
  total INT NOT NULL
);`
          }
        },
        {
          tag: 'tecnica', label: 'Documento', title: 'No documento: dados agregados juntos',
          text: '<p>Um produto de catálogo com atributos que variam por categoria cabe naturalmente num documento.</p>',
          scene: {
            type: 'code', lang: 'json',
            code: `{
  "_id": "prod-123",
  "name": "Notebook",
  "attributes": {
    "ram": "16 GB",
    "screen": "14 pol"
  },
  "tags": ["eletrônicos", "trabalho"]
}`
          }
        },
        {
          tag: 'pegadinha', label: 'Mito', title: 'NoSQL não significa sem transações',
          text: '<p>NoSQL não significa ausência de consistência ou transações. O <strong>MongoDB</strong>, por exemplo, oferece <strong>transações multidocumento</strong>.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Mito', tone: 'rust', icon: 'x', items: ['NoSQL não tem transações', 'NoSQL sempre escala melhor'] },
            right: { title: 'Fato', tone: 'green', icon: 'check', items: ['MongoDB oferece transações multidocumento', 'A escolha depende dos requisitos e do padrão de acesso'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Justifique pelo domínio',
          text: '<p>Dê um exemplo para cada lado e deixe claro que você não escolhe NoSQL só por achar que escala melhor.</p>',
          scene: {
            type: 'compare',
            left: { title: 'PostgreSQL', tone: 'blue', icon: 'database', items: ['Pagamentos', 'Pedidos', 'Relacionamentos complexos'] },
            right: { title: 'MongoDB', tone: 'mint', icon: 'file', items: ['Documentos flexíveis', 'Dados naturalmente agregados', 'Catálogos'] }
          }
        }
      ],
      quiz: { q: 'Você vai guardar pagamentos, pedidos e estornos que se relacionam e precisam de consistência forte. Qual escolha você defende?', options: ['MongoDB, porque escala melhor', 'PostgreSQL, pelas transações e relacionamentos com foreign keys', 'Redis como banco principal', 'Tanto faz, todos garantem o mesmo'], answer: 1, why: 'Dados relacionais com regras de consistência pedem um banco relacional. Escolher NoSQL só porque escala melhor é o argumento que o entrevistador quer ver você evitar.' },
      answer: 'Escolheria o banco com base nos requisitos e padrões de acesso. Para pagamentos, pedidos e relacionamentos complexos, PostgreSQL costuma ser uma boa escolha. Para documentos flexíveis e dados naturalmente agregados, avaliaria MongoDB. Não escolheria NoSQL apenas por acreditar que ele escala melhor.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'connection-pool',
      title: 'Connection Pool',
      subtitle: 'Reutilizar conexões com o banco e não estourar o limite ao escalar.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'Por que abrir uma conexão por requisição é caro',
        'Como configurar um pool com pg',
        'Por que cada instância soma seu próprio pool',
        'Quando considerar o PgBouncer'
      ],
      diagram: {
        w: 720, h: 340,
        nodes: [
          { id: 'a1', x: 120, y: 70, label: 'API 1', sub: 'pool: 20', icon: 'server', tone: 'green' },
          { id: 'a2', x: 120, y: 170, label: 'API 2', sub: 'pool: 20', icon: 'server', tone: 'green' },
          { id: 'a3', x: 120, y: 270, label: 'API 3', sub: 'pool: 20', icon: 'server', tone: 'green' },
          { id: 'pgb', x: 360, y: 170, label: 'PgBouncer', sub: 'pool central', icon: 'split', tone: 'violet' },
          { id: 'db', x: 590, y: 170, label: 'PostgreSQL', sub: 'max_connections', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'd1', from: 'a1', to: 'db' },
          { id: 'd2', from: 'a2', to: 'db', curve: 80 },
          { id: 'd3', from: 'a3', to: 'db' },
          { id: 'e1', from: 'a1', to: 'pgb' },
          { id: 'e2', from: 'a2', to: 'pgb' },
          { id: 'e3', from: 'a3', to: 'pgb' },
          { id: 'e4', from: 'pgb', to: 'db', label: 'reusa' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Custo', title: 'Abrir conexão custa caro',
          text: '<p>Abrir uma conexão com o banco para cada requisição possui um <strong>custo significativo</strong>: rede, autenticação e alocação de recursos no servidor do banco.</p>',
          scene: {
            type: 'flow', items: [
              { t: 'Conectar', s: 'rede + handshake', tone: 'rust' },
              { t: 'Autenticar', s: 'usuário e senha', tone: 'orange' },
              { t: 'Executar', s: 'a query de fato', tone: 'green' },
              { t: 'Fechar', s: 'e repetir na próxima', tone: 'rust' }
            ]
          }
        },
        {
          tag: 'solucao', label: 'Pool', title: 'Mantenha conexões prontas',
          text: '<p>O <strong>Connection Pool</strong> mantém um conjunto de conexões que podem ser reutilizadas. A requisição pega uma emprestada e devolve ao terminar.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [5],
            code: `import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});`
          }
        },
        {
          tag: 'conceito', label: 'Cada instância', title: 'Cada instância tem seu próprio pool',
          text: '<p>Um cuidado importante ao escalar horizontalmente é que <strong>cada instância pode possuir seu próprio pool</strong>.</p><p>Três instâncias com <code>max: 20</code> podem abrir até 60 conexões no banco.</p><p>Repare nas três setas indo direto ao PostgreSQL, cada uma com seu pool.</p>',
          scene: { type: 'diagram', on: ['a1', 'a2', 'a3', 'db'], flow: ['d1', 'd2', 'd3'], badges: { db: 'até 60 conexões' } }
        },
        {
          tag: 'problema', label: 'Simulador', title: 'A conta que estoura o banco',
          text: '<p>Total máximo potencial = instâncias × conexões por instância. Aumente as instâncias e veja quando a soma passa do limite do banco.</p>',
          scene: { type: 'widget', name: 'poolSim' }
        },
        {
          tag: 'solucao', label: 'PgBouncer', title: 'Um pool central na frente do banco',
          text: '<p>Quando muitas instâncias disputam conexões, o <strong>PgBouncer</strong> fica entre a aplicação e o PostgreSQL e reaproveita poucas conexões reais para muitos clientes.</p><p>Agora as instâncias falam com o PgBouncer, e só ele chega ao banco.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'], good: ['db'], badges: { pgb: 'multiplexa' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Dimensione pensando no todo',
          text: '<p>Mostre que você faz a conta: tamanho do pool × instâncias contra a capacidade do banco. E cite o PgBouncer como próximo passo.</p>',
          scene: { type: 'stats', items: [{ k: 'Instâncias', v: '5' }, { k: 'Conexões por instância', v: '20' }, { k: 'Total potencial', v: '100', tone: 'orange' }], caption: '5 instâncias × 20 conexões por instância' }
        }
      ],
      quiz: { q: 'Você escalou de 4 para 12 instâncias, cada uma com pool max: 20, e o PostgreSQL começou a recusar conexões. Por quê?', options: ['O pool fecha conexões cedo demais', '12 × 20 = 240 conexões potenciais, acima do limite do banco', 'O banco não suporta mais de 4 clientes', 'Faltou índice nas tabelas'], answer: 1, why: 'Cada instância tem seu próprio pool, então o total cresce com o número de instâncias. Reduza o pool por instância ou coloque um PgBouncer na frente.' },
      answer: 'Utilizaria Connection Pool para reutilizar conexões e reduzir o overhead. Dimensionaria o tamanho do pool considerando a quantidade de instâncias da aplicação e a capacidade do banco. Avaliaria PgBouncer quando necessário.'
    }
  ]
});
