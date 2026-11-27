COURSE.add({
  id: 'cenarios', order: 0, num: 'SD',
  title: 'Cenários de System Design',
  icon: 'layers',
  blurb: 'Cinco problemas de entrevista resolvidos do zero, mais um modelo mental para qualquer cenário.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'checkout',
      title: 'Checkout e pagamentos',
      en: 'Checkout system',
      subtitle: 'Milhares de compras simultâneas, sem cobrança duplicada e com confirmação garantida do pagamento.',
      level: 'Sênior',
      minutes: 10,
      learn: [
        'Por que a API precisa ser stateless para escalar',
        'Como transação + outbox evitam perder o evento do pedido',
        'Onde entram fila, worker, retry, Circuit Breaker e DLQ',
        'Por que a Idempotency Key vai até o gateway',
        'Como tratar webhooks duplicados'
      ],
      diagram: {
        w: 800, h: 440,
        groups: [
          { x: 396, y: 4, w: 168, h: 178, label: 'Auto scaling' },
          { x: 586, y: 112, w: 196, h: 318, label: 'Processamento assíncrono' }
        ],
        nodes: [
          { id: 'cli', x: 95, y: 70, label: 'Cliente', sub: 'React', icon: 'user' },
          { id: 'lb', x: 275, y: 70, label: 'Load Balancer', sub: 'AWS ALB', icon: 'split', tone: 'violet' },
          { id: 'api1', x: 480, y: 58, label: 'Checkout API', sub: 'Node.js · 1', icon: 'server', tone: 'green' },
          { id: 'api2', x: 480, y: 140, label: 'Checkout API', sub: 'Node.js · 2', icon: 'server', tone: 'green' },
          { id: 'db', x: 480, y: 268, label: 'PostgreSQL', sub: 'pedido + outbox', icon: 'database', tone: 'blue' },
          { id: 'dlq', x: 684, y: 162, label: 'DLQ', sub: 'investigar', icon: 'inbox', tone: 'rust' },
          { id: 'queue', x: 684, y: 268, label: 'Fila SQS', sub: 'pagamentos', icon: 'queue', tone: 'orange' },
          { id: 'worker', x: 684, y: 384, label: 'Payment Worker', sub: 'retry + breaker', icon: 'cog', tone: 'mint' },
          { id: 'gw', x: 275, y: 384, label: 'Gateway', sub: 'Pagar.me / Stripe', icon: 'card', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'cli', to: 'lb' },
          { id: 'e2', from: 'lb', to: 'api1' },
          { id: 'e3', from: 'lb', to: 'api2' },
          { id: 'e4', from: 'api2', to: 'db', label: 'transação' },
          { id: 'e5', from: 'db', to: 'queue' },
          { id: 'e6', from: 'queue', to: 'worker', label: 'consome' },
          { id: 'e7', from: 'worker', to: 'gw', label: 'cobrança + Idempotency-Key' },
          { id: 'e8', from: 'gw', to: 'lb', label: 'webhook' },
          { id: 'e9', from: 'queue', to: 'dlq', label: 'limite excedido', dash: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Milhares de compras ao mesmo tempo',
          text: '<p>Desenvolver um checkout que suporte <strong>milhares de compras simultâneas</strong>, sem realizar cobranças duplicadas e garantindo a confirmação do pagamento.</p><p>Antes de desenhar, pergunte: quantos pedidos por minuto? O gateway confirma na hora ou por webhook? O que acontece se ele cair?</p>',
          tip: { title: 'Bom saber', text: 'Em System Design o Tech Lead quer ver como você pensa: requisitos primeiro, tecnologia depois.' },
          scene: { type: 'diagram', on: ['cli'], badges: { cli: 'milhares de cliques' } }
        },
        {
          tag: 'tecnica', label: 'Entrada', title: 'Load Balancer e API stateless',
          text: '<p>Siga as setas acesas: o Load Balancer recebe a compra do Cliente e distribui as requisições entre várias instâncias da <strong>Checkout API</strong>.</p><p>Como a API é <strong>stateless</strong>, qualquer instância atende qualquer cliente. Para aguentar mais acessos, basta adicionar instâncias: escalabilidade horizontal.</p>',
          scene: { type: 'diagram', on: ['cli', 'lb', 'api1', 'api2'], flow: ['e1', 'e2', 'e3'], badges: { cli: 'POST /checkout' } }
        },
        {
          tag: 'solucao', label: 'Gravar', title: 'Uma transação para pedido, chave e evento',
          text: '<p>Repare na seta da Checkout API até o PostgreSQL: a API grava numa <strong>única transação</strong>: o pedido, a <code>Idempotency-Key</code> com constraint única e o evento na tabela <strong>outbox</strong>.</p><p>Se o cliente clicar duas vezes, a segunda requisição bate na constraint e recebe a resposta da primeira. Nada é cobrado em dobro.</p>',
          scene: { type: 'diagram', on: ['api2', 'db'], flow: ['e4'], badges: { db: 'UNIQUE (idempotency_key)' } }
        },
        {
          tag: 'tecnica', label: 'Fila', title: 'Processamento assíncrono do pagamento',
          text: '<p>Agora a história sai do banco: siga a seta do PostgreSQL até a Fila SQS e dela até o Payment Worker. Um processo lê a outbox e publica o evento na <strong>fila</strong>. O <strong>Payment Worker</strong> consome e chama o gateway.</p><p>A API responde rápido ("pedido recebido") e o pagamento acontece fora da requisição HTTP. Cada parte escala de forma independente.</p>',
          scene: { type: 'diagram', on: ['db', 'queue', 'worker'], flow: ['e5', 'e6'], badges: { queue: 'evento da outbox' } }
        },
        {
          tag: 'problema', label: 'Gateway cai', title: 'E se o gateway ficar indisponível?',
          text: '<p>A seta vermelha entre o Payment Worker e o Gateway é a chamada que falhou. O worker aplica <strong>timeout</strong>, <strong>retry com exponential backoff</strong> e um <strong>Circuit Breaker</strong> para não insistir numa dependência fora do ar.</p><p>A mesma <code>Idempotency-Key</code> é enviada ao gateway. Se a cobrança aconteceu mas a resposta se perdeu, o retry não cobra de novo.</p>',
          tip: { title: 'Atenção', text: 'Quando o resultado é incerto, o backend precisa recuperar ou reconciliar a transação no gateway, sem gerar outra cobrança.' },
          scene: { type: 'diagram', on: ['worker', 'gw'], fail: ['e7'], badges: { gw: '503 · timeout' } }
        },
        {
          tag: 'solucao', label: 'DLQ', title: 'Falha persistente vai para a DLQ',
          text: '<p>Repare na seta tracejada da Fila SQS até a DLQ: depois do limite de tentativas, a mensagem vai para a <strong>Dead Letter Queue</strong> em vez de ficar em loop infinito.</p><p>Um alerta avisa o time, que investiga os logs, corrige e reprocessa de forma controlada.</p>',
          scene: { type: 'diagram', on: ['queue', 'dlq'], flow: ['e9'], badges: { dlq: 'alerta no CloudWatch' } }
        },
        {
          tag: 'tecnica', label: 'Webhook', title: 'Confirmação por webhook, sem duplicar',
          text: '<p>Siga o caminho de volta, do Gateway ao Load Balancer e daí à API e ao banco. O gateway avisa o resultado por <strong>webhook</strong>, que chega pelo Load Balancer como qualquer requisição.</p><p>Gateways podem enviar o mesmo evento várias vezes. A API grava o <strong>ID do evento com constraint UNIQUE</strong> na mesma transação que atualiza o status do pedido.</p>',
          scene: { type: 'diagram', on: ['gw', 'lb', 'api2', 'db'], flow: ['e8', 'e3', 'e4'], badges: { db: 'event_id UNIQUE' } }
        },
        {
          tag: 'comparar', label: 'Resumo', title: 'Cada risco tem uma resposta',
          text: '<p>Use esta tabela como roteiro: cite o risco, a solução e por que ela resolve.</p>',
          scene: {
            type: 'table', head: ['Problema', 'Solução'],
            rows: [
              ['Cobrança duplicada', 'Idempotency Key no banco e no gateway'],
              ['Compras simultâneas', 'Transações e operações atômicas'],
              ['Gateway indisponível', 'Retry, Backoff e Circuit Breaker'],
              ['Perda de eventos', 'Transactional Outbox'],
              ['Webhook duplicado', 'Identificador único do evento'],
              ['Muitos acessos', 'Load Balancer e escalabilidade horizontal'],
              ['Falha no processamento', 'DLQ']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como contar essa arquitetura',
          text: '<p>Percorra o desenho na ordem do pedido: entrada, gravação, processamento, falhas e confirmação. Depois feche com os trade-offs: mais peças para operar em troca de resiliência.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e3', 'e4', 'e5', 'e6', 'e7'] }
        }
      ],
      quiz: { q: "O gateway cobrou, mas a resposta se perdeu por timeout e o worker vai tentar de novo. O que evita a cobrança em dobro?", options: ["Aumentar o timeout do worker para 60 segundos", "Reenviar a cobrança com a mesma Idempotency-Key para o gateway", "Colocar um Circuit Breaker antes do gateway", "Mandar a mensagem direto para a DLQ"], answer: 1, why: "A chave faz o gateway reconhecer que é a mesma cobrança e devolver o resultado original. Timeout maior só adia o problema, e o Circuit Breaker protege de falhas, não de duplicidade." },
      answer: 'Eu utilizaria uma API stateless para permitir escalabilidade horizontal, filas para desacoplar o processamento dos pagamentos e idempotência para garantir que uma mesma compra não seja cobrada duas vezes. Também utilizaria webhooks para atualizar o status do pagamento.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Aprofunde cada peça: <a href="#idempotencia">Idempotência</a>, <a href="#transactional-outbox">Transactional Outbox</a>, <a href="#retry-backoff">Retry e Backoff</a>, <a href="#circuit-breaker">Circuit Breaker</a> e <a href="#dlq">DLQ</a>.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'estoque-limitado',
      title: 'Vendas com estoque limitado',
      en: 'Limited stock',
      subtitle: 'Só resta uma unidade e dois clientes tentam comprá-la exatamente ao mesmo tempo.',
      level: 'Pleno',
      minutes: 8,
      learn: [
        'Por que ler e depois atualizar gera Race Condition',
        'Como um UPDATE condicional resolve no próprio banco',
        'Por que reserva e pedido ficam na mesma transação',
        'Quais conceitos citar: ACID, atomicidade, locks e isolamento'
      ],
      diagram: {
        w: 720, h: 360,
        nodes: [
          { id: 'ca', x: 120, y: 90, label: 'Cliente A', sub: 'clica em comprar', icon: 'user' },
          { id: 'cb', x: 120, y: 270, label: 'Cliente B', sub: 'clica em comprar', icon: 'user' },
          { id: 'api', x: 350, y: 180, label: 'API', sub: 'POST /orders', icon: 'server', tone: 'green' },
          { id: 'db', x: 590, y: 180, label: 'PostgreSQL', sub: 'products.stock', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'ea', from: 'ca', to: 'api' },
          { id: 'eb', from: 'cb', to: 'api' },
          { id: 'e1', from: 'api', to: 'db', label: 'SELECT', curve: -46 },
          { id: 'e2', from: 'api', to: 'db', label: 'UPDATE', curve: 46 }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Uma unidade, dois compradores',
          text: '<p>Repare nas duas setas chegando à API ao mesmo tempo. A loja tem <strong>apenas uma unidade</strong> de um produto. Dois clientes clicam em comprar no mesmo instante.</p><p>As duas requisições chegam à API quase juntas, talvez em instâncias diferentes. Só uma pode levar o produto.</p>',
          scene: { type: 'diagram', on: ['ca', 'cb', 'api', 'db'], flow: ['ea', 'eb'], badges: { db: 'stock = 1' } }
        },
        {
          tag: 'problema', label: 'Ler e depois gravar', title: 'Consultar e atualizar separadamente',
          text: '<p>Olhe a seta da API até o PostgreSQL e as etiquetas dos dois clientes: a solução ingênua consulta o estoque e, se houver, atualiza depois. As duas requisições podem ler <code>stock = 1</code> antes que qualquer uma grave.</p><p>Isso é uma <strong>Race Condition</strong>: o resultado depende da ordem de execução.</p>',
          scene: { type: 'diagram', on: ['ca', 'cb', 'api', 'db'], flow: ['e1'], bad: ['db'], badges: { ca: 'leu stock = 1', cb: 'leu stock = 1' } }
        },
        {
          tag: 'pegadinha', label: 'Simular', title: 'Veja os dois pedidos nascerem',
          text: '<p>Rode a simulação nos dois modos. No modo <strong>ler e depois atualizar</strong>, os dois clientes recebem confirmação para um único produto.</p><p>No modo <strong>UPDATE atômico</strong>, o banco decide quem chegou primeiro.</p>',
          scene: { type: 'widget', name: 'raceSim' }
        },
        {
          tag: 'solucao', label: 'UPDATE atômico', title: 'Validar e atualizar numa operação só',
          text: '<p>A condição <code>stock &gt; 0</code> fica dentro do próprio <code>UPDATE</code>. O banco serializa as escritas no mesmo registro.</p><p>Se nenhum registro for atualizado, não há estoque disponível e a API responde com conflito.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [3, 4, 5],
            code: `UPDATE products
SET stock = stock - 1
WHERE id = 123
AND stock > 0
RETURNING id;`,
            caption: 'RETURNING vazio significa que o produto já foi vendido.'
          }
        },
        {
          tag: 'tecnica', label: 'Transação', title: 'Reserva e pedido juntos',
          text: '<p>A reserva do estoque e a criação do pedido devem acontecer <strong>na mesma transação</strong>. Se a criação do pedido falhar, o estoque volta sozinho com o rollback.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [1, 9],
            code: `BEGIN;

UPDATE products
SET stock = stock - 1
WHERE id = 123 AND stock > 0
RETURNING id;

INSERT INTO orders (product_id, customer_id) VALUES (123, 42);
COMMIT;`,
            caption: 'Exemplo didático. Se o UPDATE não retornar linha, a aplicação faz ROLLBACK e não cria o pedido.'
          }
        },
        {
          tag: 'tecnica', label: 'Linha do tempo', title: 'O que o banco faz com as duas compras',
          text: '<p>Leia da esquerda para a direita. A compra A chega primeiro e o <code>UPDATE</code> trava a linha do produto.</p><p>A compra B chega 30 ms depois e <strong>espera o lock</strong>. Quando A confirma, o banco reavalia <code>stock &gt; 0</code> para B, encontra zero e atualiza 0 linhas: sem estoque.</p>',
          scene: {
            type: 'seq', unit: 'ms', tmax: 140, note: 'B espera o lock de A e já encontra stock = 0',
            lanes: [{ id: 'a', label: 'Compra A', sub: 'cliente 1' }, { id: 'b', label: 'Compra B', sub: 'cliente 2' }, { id: 'db', label: 'PostgreSQL', sub: 'linha do produto' }],
            items: [
              { type: 'msg', from: 'a', to: 'db', at: 0, at2: 8, label: 'UPDATE … stock > 0', tone: 'info' },
              { type: 'span', lane: 'db', from: 10, to: 90, label: 'linha travada por A', tone: 'warn' },
              { type: 'msg', from: 'b', to: 'db', at: 30, at2: 38, label: 'UPDATE … stock > 0', tone: 'info' },
              { type: 'span', lane: 'b', from: 40, to: 95, label: 'esperando o lock', tone: 'muted' },
              { type: 'dot', lane: 'a', at: 92, label: '1 linha: pedido criado', tone: 'ok' },
              { type: 'dot', lane: 'b', at: 112, label: '0 linhas: sem estoque', tone: 'err' }
            ]
          }
        },
        {
          tag: 'solucao', label: 'Só um vence', title: 'Um pedido, estoque consistente',
          text: '<p>Agora a seta da API até o PostgreSQL leva o UPDATE condicional. Somente uma das requisições consegue reservar o último produto. A outra não atualiza nenhum registro e recebe "sem estoque".</p><p>Funciona com várias instâncias da API, porque quem garante a regra é o banco, não a memória do processo.</p>',
          scene: { type: 'diagram', on: ['ca', 'cb', 'api', 'db'], flow: ['e2'], good: ['ca'], bad: ['cb'], badges: { ca: '1 linha: pedido criado', cb: '0 linhas: sem estoque', db: 'stock = 0' } }
        },
        {
          tag: 'comparar', label: 'Conceitos', title: 'Conceitos envolvidos',
          text: '<p>Este cenário é a porta de entrada para vários temas que o Tech Lead pode aprofundar.</p>',
          scene: {
            type: 'table', head: ['Conceito', 'Onde aparece aqui'],
            rows: [
              ['<a href="#concorrencia">Concorrência</a>', 'Duas compras no mesmo intervalo de tempo'],
              ['<a href="#race-condition">Race Condition</a>', 'Ler e depois gravar em operações separadas'],
              ['<a href="#transacoes-acid">ACID</a>', 'Reserva e pedido na mesma transação'],
              ['Atomicidade', 'Validação e atualização num único UPDATE'],
              ['Locks', 'Alternativa para operações mais complexas (FOR UPDATE)'],
              ['Isolamento', 'Garantias entre transações concorrentes']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como explicar a escolha',
          text: '<p>Mostre o código vulnerável, explique a Race Condition e proponha a operação atômica. Se o cenário envolver vários registros, mencione transações com lock otimista ou pessimista.</p>',
          scene: { type: 'diagram', flow: ['ea', 'eb', 'e2'], good: ['db'], badges: { db: 'UPDATE ... AND stock > 0' } }
        }
      ],
      quiz: { q: "Duas instâncias da API recebem a compra do último item no mesmo milissegundo. Qual implementação garante um único pedido?", options: ["SELECT do estoque e, se for maior que zero, UPDATE em seguida", "Um lock em memória (mutex) dentro do Node.js", "UPDATE ... SET stock = stock - 1 WHERE id = $1 AND stock > 0, na mesma transação do pedido", "Validar o estoque no frontend antes de enviar"], answer: 2, why: "A condição e a escrita acontecem numa única operação no banco, que vale para todas as instâncias. O mutex em memória só protege um processo, e ler-depois-gravar abre a Race Condition." },
      answer: 'Eu evitaria consultar o estoque e posteriormente atualizá-lo em operações independentes, pois isso poderia gerar uma Race Condition. Utilizaria uma atualização atômica dentro de uma transação para garantir a consistência.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Veja as três estratégias (atômica, lock pessimista e lock otimista) em <a href="#concorrencia">Concorrência</a>, e o conceito em <a href="#race-condition">Race Condition</a>.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'notificacoes',
      title: 'Notificações em massa',
      en: 'Bulk notifications',
      subtitle: 'Enviar 100 mil notificações por e-mail, SMS e push sem sobrecarregar a aplicação.',
      level: 'Pleno',
      minutes: 8,
      learn: [
        'Por que o disparo não pode acontecer dentro da requisição HTTP',
        'Como filas independentes escalam cada canal separadamente',
        'Onde entram Rate Limiting, retry com backoff e DLQ',
        'Por que os consumidores precisam ser idempotentes'
      ],
      diagram: {
        w: 820, h: 420,
        groups: [
          { x: 468, y: 20, w: 344, h: 388, label: 'Escala por canal' }
        ],
        nodes: [
          { id: 'app', x: 90, y: 210, label: 'API', sub: 'campanha', icon: 'server', tone: 'green' },
          { id: 'topic', x: 320, y: 210, label: 'Tópico SNS', sub: 'notification.created', icon: 'bell', tone: 'violet' },
          { id: 'qE', x: 550, y: 80, label: 'Fila e-mail', sub: 'SQS', icon: 'queue', tone: 'orange' },
          { id: 'qS', x: 550, y: 210, label: 'Fila SMS', sub: 'SQS', icon: 'queue', tone: 'orange' },
          { id: 'qP', x: 550, y: 340, label: 'Fila push', sub: 'SQS', icon: 'queue', tone: 'orange' },
          { id: 'wE', x: 735, y: 80, label: 'Worker', sub: 'e-mail · SES', icon: 'mail', tone: 'mint' },
          { id: 'wS', x: 735, y: 210, label: 'Worker', sub: 'SMS · Twilio', icon: 'phone', tone: 'mint' },
          { id: 'wP', x: 735, y: 340, label: 'Worker', sub: 'push · FCM', icon: 'bell', tone: 'mint' },
          { id: 'dlq', x: 320, y: 340, label: 'DLQ', sub: 'reprocessar', icon: 'inbox', tone: 'rust' }
        ],
        edges: [
          { id: 'e1', from: 'app', to: 'topic', label: 'publica' },
          { id: 'eq1', from: 'topic', to: 'qE' },
          { id: 'eq2', from: 'topic', to: 'qS' },
          { id: 'eq3', from: 'topic', to: 'qP' },
          { id: 'ew1', from: 'qE', to: 'wE' },
          { id: 'ew2', from: 'qS', to: 'wS' },
          { id: 'ew3', from: 'qP', to: 'wP' },
          { id: 'ed', from: 'qP', to: 'dlq', label: 'falhou 5x', dash: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: '100 mil mensagens em três canais',
          text: '<p>Desenvolver um sistema capaz de enviar <strong>100 mil notificações</strong> por e-mail, SMS e push sem sobrecarregar a aplicação.</p><p>Cada provedor tem seu próprio limite de envio e pode falhar de forma independente.</p>',
          scene: { type: 'diagram', on: ['app'], badges: { app: '100.000 envios' } }
        },
        {
          tag: 'pegadinha', label: 'Síncrono não', title: 'Não dispare dentro da requisição HTTP',
          text: '<p>Um loop de 100 mil envios dentro do endpoint estoura o timeout, prende a instância e, se cair no meio, você não sabe quem já recebeu.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Dentro da requisição', tone: 'rust', icon: 'x', items: ['Timeout HTTP no meio do envio', 'Instância ocupada, outras requisições sofrem', 'Falha parcial sem rastreio', 'Sem controle do limite do provedor'] },
            right: { title: 'Fila + workers', tone: 'green', icon: 'check', items: ['API responde na hora', 'Workers processam no ritmo certo', 'Retry e DLQ por mensagem', 'Cada canal escala sozinho'] }
          }
        },
        {
          tag: 'tecnica', label: 'Publicar', title: 'A API só publica o evento',
          text: '<p>Siga a seta da API até o Tópico SNS: a API registra a campanha e publica um evento. A resposta ao usuário sai em milissegundos.</p><p>O tópico (SNS) distribui o mesmo evento para vários consumidores.</p>',
          scene: { type: 'diagram', on: ['app', 'topic'], flow: ['e1'] }
        },
        {
          tag: 'tecnica', label: 'Fila por canal', title: 'Filas independentes por canal',
          text: '<p>Repare nas três setas saindo do tópico, uma para cada fila. Cada canal tem a sua fila. Se o SMS estiver lento, o e-mail continua saindo.</p><p>Filas independentes permitem <strong>escalar cada canal de notificação separadamente</strong>.</p>',
          scene: { type: 'diagram', on: ['topic', 'qE', 'qS', 'qP'], flow: ['eq1', 'eq2', 'eq3'] }
        },
        {
          tag: 'tecnica', label: 'Workers', title: 'Workers no ritmo do provedor',
          text: '<p>Agora cada fila ganha o seu Worker. Os workers consomem as filas respeitando o <strong>Rate Limiting</strong> de cada provedor. Processamento lento se resolve <strong>escalando os workers</strong>.</p><p>Como a entrega é at-least-once, os consumidores são <strong>idempotentes</strong>: a mesma mensagem não gera duas notificações.</p>',
          scene: { type: 'diagram', on: ['qE', 'qS', 'qP', 'wE', 'wS', 'wP'], flow: ['ew1', 'ew2', 'ew3'], badges: { wS: 'limite do provedor' } }
        },
        {
          tag: 'problema', label: 'Falhas', title: 'Falha temporária ou persistente?',
          text: '<p>Repare na seta da Fila push até a DLQ. Falhas temporárias (503, timeout) voltam para a fila com <strong>retry e backoff</strong>.</p><p>Depois do limite de tentativas, a mensagem vai para a <strong>DLQ</strong>, onde o time investiga e reprocessa.</p>',
          scene: { type: 'diagram', on: ['qP', 'wP', 'dlq'], flow: ['ed'], bad: ['wP'], badges: { wP: 'FCM fora do ar', dlq: 'alerta para o time' } }
        },
        {
          tag: 'comparar', label: 'Resumo', title: 'Cada risco tem uma resposta',
          text: '<p>Use a tabela como roteiro da explicação.</p>',
          scene: {
            type: 'table', head: ['Problema', 'Solução'],
            rows: [
              ['Alto volume', 'Filas e workers'],
              ['Limite do provedor', 'Rate Limiting'],
              ['Falhas temporárias', 'Retry com Backoff'],
              ['Falhas persistentes', 'DLQ'],
              ['Notificações duplicadas', 'Consumidores idempotentes'],
              ['Processamento lento', 'Escalabilidade dos workers']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como contar essa arquitetura',
          text: '<p>Comece pelo motivo de tirar o envio da requisição. Depois mostre o fan-out por canal, os limites dos provedores e o caminho das falhas.</p>',
          scene: { type: 'diagram', flow: ['e1', 'eq1', 'eq2', 'eq3', 'ew1', 'ew2', 'ew3'] }
        }
      ],
      quiz: { q: "O provedor de SMS está lento e a fila de SMS acumula. O que acontece com os e-mails nessa arquitetura?", options: ["Também atrasam, porque todos os canais dividem o mesmo worker", "Continuam saindo normalmente, porque cada canal tem sua fila e seus workers", "Vão direto para a DLQ", "Param até o SMS voltar, para manter a ordem"], answer: 1, why: "O fan-out do tópico para filas separadas isola os canais. Um provedor lento só acumula a própria fila, e você escala os workers daquele canal." },
      answer: 'Não faria os disparos de forma síncrona dentro da requisição HTTP. Publicaria os eventos em uma fila e utilizaria workers independentes, permitindo escalar o processamento conforme a demanda e os limites dos provedores.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Aprofunde: <a href="#filas">Filas e mensageria</a>, <a href="#rate-limiting">Rate Limiting</a>, <a href="#retry-backoff">Retry e Backoff</a> e <a href="#dlq">DLQ</a>.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'upload-arquivos',
      title: 'Upload e processamento de arquivos',
      en: 'File upload pipeline',
      subtitle: 'Usuários enviam CSVs de 500 MB com milhões de registros, sem travar a aplicação.',
      level: 'Sênior',
      minutes: 9,
      learn: [
        'Por que o arquivo não deve passar pela API',
        'Como Presigned URLs levam o upload direto ao S3',
        'Como Streams e inserções em lote controlam a memória',
        'Como evitar importação duplicada e mostrar progresso'
      ],
      diagram: {
        w: 800, h: 350,
        groups: [
          { x: 268, y: 214, w: 424, h: 122, label: 'Processamento assíncrono' }
        ],
        nodes: [
          { id: 'fe', x: 110, y: 90, label: 'Frontend', sub: 'React', icon: 'user' },
          { id: 'api', x: 360, y: 90, label: 'API', sub: 'gera Presigned URL', icon: 'server', tone: 'green' },
          { id: 'db', x: 610, y: 90, label: 'PostgreSQL', sub: 'milhões de linhas', icon: 'database', tone: 'blue' },
          { id: 's3', x: 110, y: 280, label: 'S3', sub: 'dados.csv · 500 MB', icon: 'file', tone: 'violet' },
          { id: 'queue', x: 360, y: 280, label: 'Fila SQS', sub: 'import.requested', icon: 'queue', tone: 'orange' },
          { id: 'worker', x: 610, y: 280, label: 'Worker', sub: 'Streams + lotes', icon: 'cog', tone: 'mint' }
        ],
        edges: [
          { id: 'e1', from: 'fe', to: 'api', label: 'pede URL' },
          { id: 'eu', from: 'fe', to: 's3', label: 'PUT direto' },
          { id: 'es', from: 's3', to: 'queue', label: 'evento' },
          { id: 'eq', from: 'queue', to: 'worker', label: 'consome' },
          { id: 'ew', from: 'worker', to: 'db', label: 'batch insert' },
          { id: 'ep', from: 'api', to: 'db', label: 'status' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'CSV de 500 MB com milhões de linhas',
          text: '<p>Permitir que usuários enviem arquivos CSV de <strong>500 MB</strong>, contendo <strong>milhões de registros</strong>, sem travar a aplicação.</p><p>Os riscos: memória da API, timeout HTTP, banco sobrecarregado e o mesmo arquivo importado duas vezes.</p>',
          scene: { type: 'diagram', on: ['fe'], badges: { fe: 'dados.csv · 500 MB' } }
        },
        {
          tag: 'pegadinha', label: 'Pela API não', title: 'Não passe o arquivo pela API',
          text: '<p>Se os 500 MB atravessam a API, cada upload ocupa uma instância, consome memória e corre risco de timeout.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Upload pela API', tone: 'rust', icon: 'x', items: ['Conteúdo inteiro passa pelo Node.js', 'Instância presa durante o envio', 'Timeout HTTP em conexões lentas', 'Processar na requisição trava o usuário'] },
            right: { title: 'Presigned URL + fila', tone: 'green', icon: 'check', items: ['Arquivo vai direto ao S3', 'API só assina a URL', 'Processamento fora da requisição', 'Progresso consultado à parte'] }
          }
        },
        {
          tag: 'tecnica', label: 'Presigned URL', title: 'A API só gera a URL assinada',
          text: '<p>Siga a seta do Frontend até a API: o frontend pede uma <strong>Presigned URL</strong>. A API valida o usuário e devolve uma URL temporária com permissão de escrita naquele objeto do S3.</p>',
          scene: { type: 'diagram', on: ['fe', 'api'], flow: ['e1'], badges: { api: 'URL temporária' } }
        },
        {
          tag: 'solucao', label: 'Upload direto', title: 'O arquivo vai direto para o S3',
          text: '<p>Repare que a seta agora vai do Frontend direto ao S3. O navegador envia o arquivo <strong>diretamente ao S3</strong>, sem passar o conteúdo pela API. O S3 foi feito para isso e escala sozinho.</p>',
          scene: { type: 'diagram', on: ['fe', 's3'], flow: ['eu'] }
        },
        {
          tag: 'tecnica', label: 'Evento e fila', title: 'Upload concluído dispara o processamento',
          text: '<p>Siga as setas do S3 até a Fila SQS e dela até o Worker. Quando o objeto chega, um evento do S3 publica uma mensagem na <strong>fila</strong>. Um <strong>worker</strong> consome no seu ritmo.</p><p>Processamento assíncrono resolve o timeout HTTP.</p>',
          scene: { type: 'diagram', on: ['s3', 'queue', 'worker'], flow: ['es', 'eq'] }
        },
        {
          tag: 'tecnica', label: 'Streams', title: 'Ler em partes, gravar em lotes',
          text: '<p>O worker lê o arquivo com <strong>Node.js Streams</strong>: memória constante, mesmo com 500 MB. O pipeline respeita <strong>backpressure</strong>.</p><p>As linhas vão para o banco em <strong>batch insert</strong>, não uma a uma.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [4, 5, 6, 7, 8],
            code: `import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

await pipeline(
  createReadStream('data.csv'),
  csvParser(),
  databaseBatchWriter
);`,
            caption: 'csvParser e databaseBatchWriter representam quem interpreta os registros e quem grava em lotes. Com S3, a leitura vem de um stream do objeto.'
          }
        },
        {
          tag: 'solucao', label: 'Progresso', title: 'Progresso visível e sem duplicidade',
          text: '<p>Repare nas setas que chegam ao PostgreSQL: o worker grava o progresso no banco e o frontend acompanha por <strong>polling, SSE ou WebSocket</strong>.</p><p>Para evitar <strong>importação duplicada</strong>, guarde o <strong>hash do arquivo</strong> com constraint única e use processamento idempotente.</p>',
          scene: { type: 'diagram', on: ['fe', 'api', 'db', 'worker'], flow: ['ew', 'ep', 'e1'], badges: { db: 'UNIQUE (file_hash)', fe: '42% importado' } }
        },
        {
          tag: 'comparar', label: 'Resumo', title: 'Cada risco tem uma resposta',
          text: '<p>Use a tabela como roteiro da explicação.</p>',
          scene: {
            type: 'table', head: ['Problema', 'Solução'],
            rows: [
              ['Arquivo muito grande', 'Upload direto para o S3'],
              ['Consumo de memória', 'Node.js Streams'],
              ['Timeout HTTP', 'Processamento assíncrono'],
              ['Milhões de registros', 'Batch Insert'],
              ['Importação duplicada', 'Idempotência e hash do arquivo'],
              ['Exibição de progresso', 'Polling, SSE ou WebSocket']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como contar essa arquitetura',
          text: '<p>Siga o caminho do arquivo: URL assinada, upload direto, evento, fila, worker com Streams e lotes. Feche com duplicidade e progresso.</p>',
          scene: { type: 'diagram', flow: ['e1', 'eu', 'es', 'eq', 'ew'] }
        }
      ],
      quiz: { q: "Por que o frontend envia o CSV de 500 MB direto ao S3 com uma Presigned URL, em vez de passar pela API?", options: ["Porque o S3 valida o conteúdo do CSV automaticamente", "Para a API não segurar 500 MB em memória nem estourar o timeout HTTP", "Porque a API não consegue autenticar o usuário", "Para dispensar a fila de processamento"], answer: 1, why: "A API só assina a URL e o arquivo vai direto ao S3, que foi feito para isso. O processamento continua assíncrono, com evento, fila e worker usando Streams." },
      answer: 'Utilizaria Presigned URLs para que o frontend envie o arquivo diretamente ao S3, sem passar o conteúdo pela API. Posteriormente, um evento acionaria uma fila e um worker processaria o arquivo utilizando Streams e inserções em lote.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Aprofunde: <a href="#streams">Streams</a>, <a href="#filas">Filas e mensageria</a>, <a href="#idempotencia">Idempotência</a> e <a href="#websocket-sse-polling">WebSocket, SSE e Polling</a>.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'chat-tempo-real',
      title: 'Chat em tempo real',
      en: 'Real-time chat',
      subtitle: 'Milhares de usuários simultâneos, inclusive quem está temporariamente offline.',
      level: 'Sênior',
      minutes: 9,
      learn: [
        'Por que WebSocket para comunicação bidirecional',
        'Como Redis Pub/Sub conecta usuários em instâncias diferentes',
        'Como persistir histórico e atender usuários offline',
        'Como evitar mensagens duplicadas na reconexão'
      ],
      diagram: {
        w: 800, h: 400,
        nodes: [
          { id: 'ua', x: 100, y: 80, label: 'Usuário A', sub: 'online', icon: 'user' },
          { id: 'uc', x: 100, y: 200, label: 'Usuário C', sub: 'estava offline', icon: 'user' },
          { id: 'ub', x: 100, y: 320, label: 'Usuário B', sub: 'online', icon: 'user' },
          { id: 'ws1', x: 330, y: 80, label: 'WS Server 1', sub: 'Node.js', icon: 'server', tone: 'green' },
          { id: 'ws2', x: 330, y: 320, label: 'WS Server 2', sub: 'Node.js', icon: 'server', tone: 'green' },
          { id: 'redis', x: 600, y: 140, label: 'Redis Pub/Sub', sub: 'canal sala:42', icon: 'cache', tone: 'rust' },
          { id: 'db', x: 600, y: 320, label: 'PostgreSQL', sub: 'histórico', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'ua', to: 'ws1', label: 'WebSocket', both: true },
          { id: 'e2', from: 'ws1', to: 'redis', label: 'publish' },
          { id: 'e3', from: 'redis', to: 'ws2', label: 'subscribe' },
          { id: 'e4', from: 'ws2', to: 'ub', label: 'push' },
          { id: 'e5', from: 'ws1', to: 'db', label: 'persiste', curve: 40 },
          { id: 'e6', from: 'uc', to: 'ws2', label: 'reconecta', dash: true },
          { id: 'e7', from: 'ws2', to: 'db', label: 'pendentes' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Milhares de pessoas conversando',
          text: '<p>Criar um chat que suporte <strong>milhares de usuários simultaneamente</strong>, inclusive usuários que estejam <strong>temporariamente offline</strong>.</p><p>A mensagem precisa chegar rápido para quem está online e não pode se perder para quem não está.</p>',
          scene: { type: 'diagram', on: ['ua', 'ub', 'uc'], badges: { uc: 'sem conexão' } }
        },
        {
          tag: 'tecnica', label: 'WebSocket', title: 'Uma conexão aberta nos dois sentidos',
          text: '<p>Siga a seta do Usuário A até o WS Server 1. O <strong>WebSocket</strong> mantém uma conexão persistente e bidirecional. O servidor envia a mensagem assim que ela existe, sem o cliente perguntar.</p>',
          scene: { type: 'diagram', on: ['ua', 'ws1'], flow: ['e1'] }
        },
        {
          tag: 'problema', label: 'Várias instâncias', title: 'A está numa instância, B na outra',
          text: '<p>Com milhares de conexões, há várias instâncias do servidor. A conexão de A vive no <strong>WS Server 1</strong> e a de B no <strong>WS Server 2</strong>.</p><p>A instância 1 não tem como falar com a conexão de B diretamente.</p>',
          scene: { type: 'diagram', on: ['ua', 'ub', 'ws1', 'ws2'], flow: ['e1'], bad: ['ws2'], badges: { ws2: 'não recebeu a mensagem' } }
        },
        {
          tag: 'solucao', label: 'Redis Pub/Sub', title: 'Redis Pub/Sub liga as instâncias',
          text: '<p>Siga as setas: WS Server 1, Redis Pub/Sub, WS Server 2 e Usuário B. A instância 1 publica no canal da sala. Todas as instâncias inscritas recebem e entregam aos seus clientes conectados.</p>',
          scene: { type: 'diagram', on: ['ws1', 'redis', 'ws2', 'ub'], flow: ['e2', 'e3', 'e4'] }
        },
        {
          tag: 'tecnica', label: 'Persistir', title: 'Histórico no banco',
          text: '<p>Repare na seta do WS Server 1 até o banco. Cada mensagem é gravada no <strong>PostgreSQL</strong> com um <strong>ID único</strong>. O banco guarda o histórico; o Pub/Sub só transporta.</p>',
          tip: { title: 'Bom saber', text: 'Redis Pub/Sub não guarda mensagens: quem não estava inscrito naquele momento perde. Por isso o histórico fica no banco.' },
          scene: { type: 'diagram', on: ['ws1', 'db'], flow: ['e5'], badges: { db: 'id único por mensagem' } }
        },
        {
          tag: 'solucao', label: 'Offline', title: 'Reconectar e sincronizar',
          text: '<p>Siga as setas do Usuário C até o WS Server 2 e dele até o banco. Quando C volta, reconecta com <strong>retry</strong> e pede tudo depois da última mensagem que recebeu. O servidor busca as <strong>pendentes</strong> no banco.</p><p>O <strong>ID único</strong> permite ao cliente descartar mensagens que já tinha.</p>',
          scene: { type: 'diagram', on: ['uc', 'ws2', 'db'], flow: ['e6', 'e7'], badges: { uc: 'última: msg 1041' } }
        },
        {
          tag: 'comparar', label: 'Resumo', title: 'Cada risco tem uma resposta',
          text: '<p>Use a tabela como roteiro da explicação.</p>',
          scene: {
            type: 'table', head: ['Problema', 'Solução'],
            rows: [
              ['Comunicação em tempo real', 'WebSocket'],
              ['Múltiplas instâncias', 'Redis Pub/Sub'],
              ['Histórico de mensagens', 'PostgreSQL'],
              ['Usuários offline', 'Persistência e sincronização ao reconectar'],
              ['Mensagens duplicadas', 'ID único por mensagem'],
              ['Reconexão', 'Retry e recuperação das mensagens pendentes']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como contar essa arquitetura',
          text: '<p>Explique a conexão, o problema das várias instâncias e como o Pub/Sub resolve. Termine com persistência, offline e duplicidade.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4', 'e5'] }
        }
      ],
      quiz: { q: "O Usuário A está conectado no WS Server 1 e o B no WS Server 2. Como a mensagem de A chega até B?", options: ["O WS Server 1 abre uma conexão direta com o navegador de B", "B consulta o PostgreSQL a cada segundo", "O Server 1 publica no Redis Pub/Sub e o Server 2, inscrito no canal, entrega para B", "O Load Balancer copia a mensagem para todas as instâncias"], answer: 2, why: "Cada instância só conhece as próprias conexões. O Pub/Sub é o ponto de encontro entre instâncias; o banco guarda o histórico para quem estava offline." },
      answer: 'Utilizaria WebSocket para comunicação bidirecional e Redis Pub/Sub para permitir a comunicação entre diferentes instâncias do servidor. Persistiria as mensagens no banco, garantindo que usuários offline possam recuperá-las posteriormente.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Compare as opções de tempo real em <a href="#websocket-sse-polling">WebSocket, SSE e Polling</a> e veja como escalar em <a href="#escalabilidade">Escalabilidade</a>.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'busca-autocomplete',
      title: 'Busca com autocomplete',
      en: 'Search autocomplete',
      subtitle: 'Sugestões instantâneas num catálogo de 1 milhão de produtos, sem uma requisição por tecla.',
      level: 'Pleno',
      minutes: 9,
      learn: [
        'Por que debounce é o primeiro passo no input',
        'Como evitar que uma resposta antiga sobrescreva a nova',
        'Como o TanStack Query faz cache por termo buscado',
        'Estados de tela e acessibilidade de um combobox',
        'Índice de busca, Redis e Rate Limiting no backend'
      ],
      diagram: {
        w: 800, h: 420,
        groups: [
          { x: 20, y: 8, w: 380, h: 118, label: 'Navegador' },
          { x: 190, y: 150, w: 510, h: 240, label: 'Backend' }
        ],
        nodes: [
          { id: 'user', x: 95, y: 70, label: 'Usuário', sub: "digita 'tên'", icon: 'user' },
          { id: 'react', x: 290, y: 70, label: 'React', sub: 'debounce + cache', icon: 'code', tone: 'blue' },
          { id: 'cdn', x: 575, y: 70, label: 'API Gateway / CDN', sub: 'rate limit', icon: 'globe', tone: 'violet' },
          { id: 'api', x: 575, y: 200, label: 'Search API', sub: 'Node.js', icon: 'server', tone: 'green' },
          { id: 'redis', x: 290, y: 200, label: 'Redis', sub: 'prefixos populares', icon: 'cache', tone: 'orange' },
          { id: 'index', x: 575, y: 340, label: 'Índice de busca', sub: 'OpenSearch / pg_trgm', icon: 'search', tone: 'mint' },
          { id: 'pg', x: 290, y: 340, label: 'PostgreSQL', sub: 'fonte da verdade', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'user', to: 'react' },
          { id: 'e2', from: 'react', to: 'cdn', label: 'GET /search' },
          { id: 'e3', from: 'cdn', to: 'api', label: 'cache miss' },
          { id: 'e4', from: 'api', to: 'redis', label: 'GET prefixo' },
          { id: 'e5', from: 'api', to: 'index', label: 'consulta' },
          { id: 'e6', from: 'pg', to: 'index', label: 'sync' },
          { id: 'e7', from: 'cdn', to: 'react', label: 'top 10', curve: 34 }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Sugestões enquanto a pessoa digita',
          text: '<p>Criar uma busca com <strong>autocomplete</strong> para um catálogo de <strong>1 milhão de produtos</strong>. As sugestões precisam parecer instantâneas, mesmo com digitação rápida.</p><p>Sem cuidado, digitar <code>tênis</code> dispara 5 requisições, uma por tecla. Multiplique por milhares de usuários e o backend vira o gargalo.</p>',
          tip: { title: 'Requisitos', text: 'Pergunte: quantos usuários simultâneos? Precisa tolerar erros de digitação? Quantas sugestões mostrar? Qual latência é aceitável?' },
          scene: { type: 'diagram', on: ['user', 'react'], flow: ['e1'], badges: { user: '5 teclas, 5 requisições?' } }
        },
        {
          tag: 'tecnica', label: 'Debounce', title: 'Esperar a pausa na digitação',
          text: '<p>O <a href="#debounce-throttle">debounce</a> só libera o termo depois de uma pausa, por exemplo 300 ms. Quem digita <code>tênis</code> de uma vez gera <strong>uma</strong> requisição.</p><p>Também vale exigir um mínimo de 2 caracteres antes de buscar.</p>',
          scene: {
            type: 'code', lang: 'jsx', hl: [4, 5],
            code: `function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}`,
            caption: 'Cada tecla reinicia o timer. O valor só muda quando a pessoa para de digitar.'
          }
        },
        {
          tag: 'pegadinha', label: 'Fora de ordem', title: 'A resposta antiga chega depois',
          text: '<p>Leia a linha do tempo da esquerda para a direita. Mesmo com debounce, duas buscas podem estar em voo: <code>tê</code> e <code>tên</code>. Se a primeira for mais lenta, ela chega por último e <strong>sobrescreve</strong> o resultado correto.</p><p>É a mesma Race Condition da lição de <a href="#use-effect">useEffect</a>.</p>',
          scene: {
            type: 'seq', unit: 'ms', tmax: 300, note: 'a resposta velha chega por último e vence',
            lanes: [{ id: 'ui', label: 'Tela', sub: 'lista de sugestões' }, { id: 'r1', label: 'Busca "tê"', sub: 'requisição 1' }, { id: 'r2', label: 'Busca "tên"', sub: 'requisição 2' }],
            items: [
              { type: 'span', lane: 'r1', from: 0, to: 230, label: 'resposta lenta', tone: 'warn' },
              { type: 'span', lane: 'r2', from: 60, to: 140, label: 'resposta rápida', tone: 'info' },
              { type: 'msg', from: 'r2', to: 'ui', at: 140, at2: 148, label: 'mostra "tên"', tone: 'ok' },
              { type: 'msg', from: 'r1', to: 'ui', at: 230, at2: 238, label: 'sobrescreve com "tê"', tone: 'err' },
              { type: 'dot', lane: 'ui', at: 262, label: 'lista errada na tela', tone: 'err' }
            ]
          }
        },
        {
          tag: 'solucao', label: 'Cache por termo', title: 'TanStack Query com AbortSignal',
          text: '<p>O TanStack Query guarda cada resposta pela sua <code>queryKey</code>. A resposta de <code>tê</code> vai para a chave de <code>tê</code> e nunca sobrescreve a tela de <code>tên</code>.</p><p>Repassando o <code>signal</code> ao <code>fetch</code>, a requisição que perdeu o observador é cancelada. Voltar a um termo já buscado responde do cache, sem rede, enquanto o <code>staleTime</code> não vence.</p>',
          tip: { title: 'Bom saber', text: '<code>placeholderData: keepPreviousData</code> mantém a lista anterior na tela enquanto o novo termo carrega. A lista não pisca.' },
          scene: {
            type: 'code', lang: 'jsx', hl: [4, 5, 9, 10],
            code: `const q = useDebounce(term, 300);

const { data, isFetching, isError } = useQuery({
  queryKey: ['search', q],
  queryFn: ({ signal }) =>
    fetch(\`/search?q=\${encodeURIComponent(q)}\`, { signal })
      .then((r) => r.json()),
  enabled: q.trim().length >= 2,
  staleTime: 60_000,
  placeholderData: keepPreviousData,
});`
          }
        },
        {
          tag: 'tecnica', label: 'Estados e a11y', title: 'Cada estado da tela e o teclado',
          text: '<p>O autocomplete é um <strong>combobox</strong>: precisa funcionar só com teclado e ser anunciado por leitores de tela.</p><p>Use <code>role="combobox"</code> no input, <code>role="listbox"</code> na lista e <code>aria-activedescendant</code> para a opção destacada. As setas navegam, Enter seleciona e Esc fecha.</p>',
          scene: {
            type: 'table', head: ['Estado', 'O que mostrar'],
            rows: [
              ['Menos de 2 caracteres', 'Nada, ou buscas recentes'],
              ['Carregando', 'Indicador discreto, mantendo os resultados anteriores'],
              ['Sem resultados', 'Mensagem clara e sugestão de outro termo'],
              ['Erro', 'Mensagem e botão para tentar de novo'],
              ['Sucesso', 'Até 10 sugestões, com o trecho buscado em destaque']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Backend', title: 'Gateway, Redis e índice de busca',
          text: '<p>Siga as setas do Gateway até a Search API e dela ao Redis e ao índice. O API Gateway aplica <a href="#rate-limiting">Rate Limiting</a> e a CDN pode guardar por poucos segundos as respostas dos prefixos mais comuns.</p><p>A Search API consulta primeiro o <a href="#cache-redis">Redis</a>. No miss, vai a um <strong>índice de busca</strong>: <code>pg_trgm</code> no PostgreSQL resolve bem no começo; OpenSearch entra quando surgem relevância, sinônimos e tolerância a erros de digitação. Sempre com <code>LIMIT 10</code>.</p>',
          scene: { type: 'diagram', on: ['cdn', 'api', 'redis', 'index'], flow: ['e3', 'e4', 'e5'], badges: { redis: "TTL curto para 'tên'" } }
        },
        {
          tag: 'trade', label: 'Índice separado', title: 'Fonte da verdade e índice sincronizado',
          text: '<p>Repare na seta do PostgreSQL até o índice de busca. O <strong>PostgreSQL</strong> continua sendo a fonte da verdade. O índice de busca é uma cópia otimizada para leitura, atualizada por eventos (por exemplo via <a href="#transactional-outbox">Transactional Outbox</a>) ou por um job.</p><p>O custo é a <a href="#consistencia-eventual">consistência eventual</a>: um produto novo pode levar alguns segundos para aparecer na busca. Para autocomplete, isso é aceitável.</p>',
          scene: { type: 'diagram', on: ['pg', 'index'], flow: ['e6'], badges: { index: 'alguns segundos de atraso' } }
        },
        {
          tag: 'tecnica', label: 'Muitos resultados', title: 'Página de resultados virtualizada',
          text: '<p>Ao apertar Enter, a pessoa vai para a página completa de resultados, que pode ter milhares de itens.</p><p>Renderizar tudo trava o navegador. Com <strong>virtualização</strong> (TanStack Virtual ou react-window), só as linhas visíveis existem no DOM. Combine com paginação por cursor no backend.</p>',
          scene: { type: 'widget', name: 'virtualList', props: { platform: 'web' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como contar essa solução',
          text: '<p>Comece pelo navegador (debounce, cancelamento e cache), siga para o backend (gateway, Redis e índice) e feche com os trade-offs: índice separado traz consistência eventual e mais uma peça para operar.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4', 'e5', 'e7'] }
        }
      ],
      quiz: { q: "O usuário digita “tê” e depois “tên”. A resposta de “tê” chega por último e sobrescreve a lista. Qual a correção?", options: ["Aumentar o debounce para 2 segundos", "Cancelar a requisição anterior com AbortController ou descartar respostas de termos antigos", "Colocar cache no Redis", "Trocar o PostgreSQL pelo OpenSearch"], answer: 1, why: "O problema é a ordem de chegada, não a velocidade. O debounce reduz chamadas, mas duas ainda podem estar em voo; cancelar ou ignorar respostas antigas resolve." },
      answer: 'Começaria pelo frontend: debounce no input, cancelamento das requisições antigas com AbortController e cache por termo com TanStack Query, mantendo os resultados anteriores enquanto o novo termo carrega. No backend, exporia um endpoint de busca com Rate Limiting, consultando um índice dedicado, como pg_trgm no PostgreSQL ou OpenSearch, e cache em Redis para os prefixos mais buscados. O PostgreSQL continuaria como fonte da verdade, com o índice sincronizado de forma assíncrona. Também garantiria acessibilidade no combobox e virtualização para listas grandes.',
      deep: [
        {
          type: 'table', title: 'Cada risco tem uma resposta', head: ['Problema', 'Solução'],
          rows: [
            ['Uma requisição por tecla', 'Debounce e mínimo de caracteres'],
            ['Resposta antiga sobrescreve a nova', 'Cache por queryKey e AbortController'],
            ['Buscas repetidas', 'Cache no cliente (staleTime) e Redis no servidor'],
            ['Tela piscando ao digitar', 'placeholderData com keepPreviousData'],
            ['LIKE lento em 1 milhão de linhas', 'Índice pg_trgm (GIN) ou OpenSearch'],
            ['Abuso ou picos de tráfego', 'Rate Limiting no API Gateway'],
            ['Milhares de resultados', 'Virtualização e paginação por cursor'],
            ['Uso só com teclado', 'Combobox com ARIA e navegação por setas']
          ]
        },
        {
          type: 'code', title: 'Índice de trigramas no PostgreSQL', lang: 'sql',
          code: `CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX idx_products_name_trgm
  ON products USING GIN (name gin_trgm_ops);

SELECT id, name
FROM products
WHERE name ILIKE '%' || $1 || '%'
ORDER BY similarity(name, $1) DESC
LIMIT 10;`,
          caption: 'O índice GIN com gin_trgm_ops acelera ILIKE com curinga no início, que um índice B-tree comum não atende.'
        },
        {
          type: 'code', title: 'Combobox acessível (estrutura)', lang: 'jsx',
          code: `<input
  role="combobox"
  aria-expanded={open}
  aria-controls="search-list"
  aria-activedescendant={activeId}
  aria-autocomplete="list"
/>
<ul id="search-list" role="listbox">
  {items.map((item) => (
    <li key={item.id} id={\`opt-\${item.id}\`} role="option"
        aria-selected={item.id === activeItemId}>
      {item.name}
    </li>
  ))}
</ul>`
        }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'modelo-system-design',
      title: 'Modelo para qualquer problema',
      en: 'System Design framework',
      subtitle: 'Uma estrutura mental de nove etapas para responder qualquer cenário de System Design.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'Começar pelos requisitos antes de escolher tecnologia',
        'Percorrer arquitetura, dados, escala e consistência',
        'Cobrir resiliência, segurança e observabilidade',
        'Fechar justificando escolhas e trade-offs'
      ],
      steps: (function () {
        const items = [
          { t: 'Requisitos', s: 'o que, quanto, quantos' },
          { t: 'Alto nível', s: 'frontend, API, banco' },
          { t: 'Dados', s: 'entidades e índices' },
          { t: 'Escalabilidade', s: 'cache, LB, filas' },
          { t: 'Consistência', s: 'transações, idempotência' },
          { t: 'Resiliência', s: 'retry, timeout, DLQ' },
          { t: 'Segurança', s: 'authn, authz, limites' },
          { t: 'Observabilidade', s: 'logs, métricas, traces' },
          { t: 'Trade-offs', s: 'vantagens e custos' }
        ];
        const tones = ['violet', 'blue', 'blue', 'green', 'green', 'orange', 'rust', 'mint', 'orange'];
        const fl = (active) => ({ type: 'flow', items: items.map((it, i) => ({ t: it.t, s: it.s, tone: tones[i] })), active: active, dimOthers: active != null });
        const s = (tag, label, title, text, active, tip) => ({ tag, label, title, text, tip, scene: fl(active) });
        return [
          s('conceito', 'Requisitos', '1. Requisitos',
            '<p>O que o sistema precisa fazer? Quantos usuários? Qual volume de requisições?</p><p>Pergunte antes de desenhar. No checkout: quantas compras por minuto, o gateway confirma por webhook, qual o pico esperado.</p>', 0,
            { title: 'Bom saber', text: 'Fazer perguntas não é fraqueza: mostra que você não desenha no escuro.' }),
          s('tecnica', 'Alto nível', '2. Arquitetura de alto nível',
            '<p>Frontend, API, banco, serviços e integrações. Desenhe as caixas principais e o caminho de uma requisição.</p>', 1),
          s('tecnica', 'Dados', '3. Modelagem dos dados',
            '<p>Entidades, relacionamentos, índices e constraints. Uma constraint única, por exemplo, é o que garante a idempotência no banco.</p>', 2),
          s('tecnica', 'Escalabilidade', '4. Escalabilidade',
            '<p>Cache, Load Balancer, filas e múltiplas instâncias. Explique onde o sistema aperta primeiro quando a demanda cresce.</p>', 3),
          s('solucao', 'Consistência', '5. Consistência',
            '<p>Concorrência, transações, idempotência e operações atômicas. Diga quais dados precisam de consistência forte e quais toleram atraso.</p>', 4),
          s('solucao', 'Resiliência', '6. Resiliência',
            '<p>Retry, Timeout, Circuit Breaker e DLQ. Responda: o que acontece quando cada dependência falhar?</p>', 5),
          s('tecnica', 'Segurança', '7. Segurança',
            '<p>Autenticação, autorização, validação e Rate Limiting. A autorização sempre no backend.</p>', 6),
          s('tecnica', 'Observabilidade', '8. Observabilidade',
            '<p>Logs, métricas, traces e alertas. Como você descobriria um problema antes do cliente reclamar?</p>', 7),
          s('trade', 'Trade-offs', '9. Trade-offs',
            '<p>Justifique suas escolhas, vantagens, desvantagens e complexidade. Toda peça nova é algo a mais para operar.</p>', 8),
          s('entrevista', 'Na entrevista', 'Use como roteiro',
            '<p>Percorra as nove etapas em voz alta. Um bom System Design não é aquele que utiliza mais tecnologias, e sim o que resolve o problema com a menor complexidade necessária.</p>', null)
        ];
      })(),
      quiz: { q: "O entrevistador pede: “Desenhe um sistema de reservas de hotel”. Qual é o melhor primeiro passo?", options: ["Escolher entre microsserviços e monolito", "Perguntar requisitos e volume: quantos usuários, reservas por minuto, o que não pode falhar", "Desenhar as tabelas do banco", "Listar os serviços da AWS que vai usar"], answer: 1, why: "Sem requisitos, qualquer arquitetura é chute. Volume e regras críticas, como não vender o mesmo quarto duas vezes, guiam todas as escolhas seguintes." },
      answer: 'Começaria entendendo os requisitos e o volume esperado. Depois desenharia a arquitetura de alto nível e a modelagem dos dados, e explicaria como o sistema escala, mantém a consistência, resiste a falhas, se protege e é observado. Por fim, justificaria as escolhas e os trade-offs. Um bom System Design não é aquele que utiliza mais tecnologias, e sim o que resolve o problema com a menor complexidade necessária e consegue evoluir conforme a demanda cresce.',
      deep: [
        {
          type: 'table', title: 'As nove etapas',
          head: ['Etapa', 'Perguntas e temas'],
          rows: [
            ['Requisitos', 'O que o sistema precisa fazer? Quantos usuários? Qual volume de requisições?'],
            ['Arquitetura de alto nível', 'Frontend, API, banco, serviços e integrações.'],
            ['Modelagem dos dados', 'Entidades, relacionamentos, índices e constraints.'],
            ['Escalabilidade', 'Cache, Load Balancer, filas e múltiplas instâncias.'],
            ['Consistência', 'Concorrência, transações, idempotência e operações atômicas.'],
            ['Resiliência', 'Retry, Timeout, Circuit Breaker e DLQ.'],
            ['Segurança', 'Autenticação, autorização, validação e Rate Limiting.'],
            ['Observabilidade', 'Logs, métricas, traces e alertas.'],
            ['Trade-offs', 'Justificar suas escolhas, vantagens, desvantagens e complexidade.']
          ]
        },
        { type: 'note', tone: 'violet', title: 'Para lembrar', html: 'Um bom System Design não é aquele que utiliza mais tecnologias. É aquele que resolve o problema com a menor complexidade necessária e consegue evoluir conforme a demanda cresce.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'quando-usar-tecnologia',
      title: 'Quando usar cada tecnologia',
      en: 'Choosing the stack',
      subtitle: 'O papel de cada peça da stack de exemplo: React, Node.js, PostgreSQL, Redis e AWS.',
      level: 'Base',
      minutes: 6,
      learn: [
        'Onde cada peça entra numa arquitetura típica',
        'Quando usar PostgreSQL, MongoDB ou Redis',
        'A diferença entre SQS, SNS e Kafka',
        'Escolher tecnologia a partir de um requisito'
      ],
      diagram: {
        w: 800, h: 400,
        nodes: [
          { id: 'user', x: 90, y: 200, label: 'Navegador', sub: 'React', icon: 'globe' },
          { id: 'cdn', x: 280, y: 80, label: 'CDN', sub: 'estáticos', icon: 'cloud', tone: 'violet' },
          { id: 'lb', x: 280, y: 200, label: 'Load Balancer', sub: 'tráfego', icon: 'split', tone: 'violet' },
          { id: 's3', x: 280, y: 320, label: 'S3', sub: 'arquivos', icon: 'file', tone: 'violet' },
          { id: 'redis', x: 480, y: 80, label: 'Redis', sub: 'cache · sessões', icon: 'cache', tone: 'rust' },
          { id: 'api', x: 480, y: 200, label: 'API', sub: 'Node.js', icon: 'server', tone: 'green' },
          { id: 'pg', x: 480, y: 320, label: 'PostgreSQL', sub: 'transacional', icon: 'database', tone: 'blue' },
          { id: 'sqs', x: 680, y: 80, label: 'SQS', sub: 'tarefas', icon: 'queue', tone: 'orange' },
          { id: 'sns', x: 680, y: 200, label: 'SNS', sub: 'fan-out', icon: 'bell', tone: 'orange' },
          { id: 'obs', x: 680, y: 320, label: 'CloudWatch', sub: 'Grafana', icon: 'activity', tone: 'mint' }
        ],
        edges: [
          { id: 'eC', from: 'user', to: 'cdn' },
          { id: 'eL', from: 'user', to: 'lb' },
          { id: 'eS', from: 'user', to: 's3', dash: true },
          { id: 'eA', from: 'lb', to: 'api' },
          { id: 'eR', from: 'api', to: 'redis' },
          { id: 'eP', from: 'api', to: 'pg' },
          { id: 'eN', from: 'api', to: 'sns' },
          { id: 'eQ', from: 'sns', to: 'sqs' },
          { id: 'eO', from: 'api', to: 'obs', dash: true }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'O mapa', title: 'Cada peça tem um motivo',
          text: '<p>Vamos montar o mapa de uma aplicação típica peça por peça. Começa com o Navegador e a API; cada passo acrescenta uma tecnologia. Antes de citar uma tecnologia na entrevista, diga <strong>qual requisito</strong> ela atende.</p>',
          scene: { type: 'diagram', on: ['user', 'api'], note: 'ponto de partida: Navegador e API' }
        },
        {
          tag: 'tecnica', label: 'Dados', title: 'Onde os dados moram',
          text: '<p>Repare nas setas da API até o PostgreSQL e o Redis.</p><p><strong>PostgreSQL</strong>: dados relacionais e consistência transacional, como pedidos e pagamentos.</p><p><strong>MongoDB</strong>: documentos e modelagem flexível.</p><p><strong>Redis</strong>: cache, sessões, Rate Limiting e dados temporários.</p>',
          scene: { type: 'diagram', on: ['api', 'pg', 'redis'], flow: ['eR', 'eP'], badges: { pg: 'fonte da verdade', redis: 'TTL' } }
        },
        {
          tag: 'tecnica', label: 'Assíncrono', title: 'Filas, tópicos e streaming',
          text: '<p>Siga a seta da API até o SNS e dele até o SQS.</p><p><strong>SQS</strong>: processamento assíncrono de tarefas.</p><p><strong>SNS</strong>: distribuição de eventos para múltiplos consumidores.</p><p><strong>Kafka</strong>: streaming de eventos, alto volume e replay.</p>',
          scene: { type: 'diagram', on: ['api', 'sns', 'sqs'], flow: ['eN', 'eQ'], badges: { sns: '1 evento, N filas' } }
        },
        {
          tag: 'tecnica', label: 'Arquivos', title: 'Arquivos e conteúdo estático',
          text: '<p>Agora o Navegador ganha duas setas novas: para a CDN e para o S3.</p><p><strong>S3</strong>: armazenamento de arquivos, com upload direto do navegador.</p><p><strong>CDN</strong>: distribuição de conteúdo estático perto do usuário.</p>',
          scene: { type: 'diagram', on: ['user', 'cdn', 's3'], flow: ['eC', 'eS'] }
        },
        {
          tag: 'comparar', label: 'Tempo real', title: 'WebSocket ou SSE?',
          text: '<p>Os dois mantêm o cliente atualizado. A diferença é a direção da conversa.</p>',
          scene: {
            type: 'compare',
            left: { title: 'WebSocket', tone: 'green', icon: 'chat', items: ['Comunicação bidirecional em tempo real', 'Chat, colaboração, jogos', 'Conexão persistente nos dois sentidos'] },
            right: { title: 'SSE', tone: 'blue', icon: 'bell', items: ['Atualizações do servidor para o cliente', 'Progresso de processamento, notificações', 'Mais simples, sobre HTTP'] },
            caption: 'Detalhes em <a href="#websocket-sse-polling">WebSocket, SSE e Polling</a>.'
          }
        },
        {
          tag: 'tecnica', label: 'Tráfego', title: 'Tráfego e observabilidade',
          text: '<p>Por fim, a entrada passa pelo Load Balancer até a API, e a API envia métricas ao CloudWatch.</p><p><strong>Load Balancer</strong>: distribuição de tráfego entre instâncias.</p><p><strong>CloudWatch / Grafana</strong>: monitoramento e observabilidade.</p>',
          scene: { type: 'diagram', on: ['user', 'lb', 'api', 'obs'], flow: ['eL', 'eA', 'eO'] }
        },
        {
          tag: 'comparar', label: 'Tabela', title: 'A tabela completa',
          text: '<p>Guarde a tabela como cola mental: tecnologia e quando utilizar.</p>',
          scene: {
            type: 'table', head: ['Tecnologia', 'Quando utilizar'],
            rows: [
              ['PostgreSQL', 'Dados relacionais e consistência transacional'],
              ['MongoDB', 'Documentos e modelagem flexível'],
              ['Redis', 'Cache, sessões, Rate Limiting e dados temporários'],
              ['SQS', 'Processamento assíncrono de tarefas'],
              ['SNS', 'Distribuição de eventos para múltiplos consumidores'],
              ['Kafka', 'Streaming de eventos, alto volume e replay'],
              ['S3', 'Armazenamento de arquivos'],
              ['WebSocket', 'Comunicação bidirecional em tempo real'],
              ['SSE', 'Atualizações do servidor para o cliente'],
              ['CDN', 'Distribuição de conteúdo estático'],
              ['Load Balancer', 'Distribuição de tráfego entre instâncias'],
              ['CloudWatch / Grafana', 'Monitoramento e observabilidade']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Requisito primeiro, ferramenta depois',
          text: '<p>Para cada peça, siga a mesma frase: o requisito, a tecnologia, o motivo e o custo. Não adicione nada só porque está popular.</p>',
          scene: { type: 'flow', items: [{ t: 'Requisito', s: 'o que precisa', tone: 'violet' }, { t: 'Tecnologia', s: 'a peça escolhida', tone: 'blue' }, { t: 'Motivo', s: 'por que ela', tone: 'green' }, { t: 'Trade-off', s: 'o que custa', tone: 'orange' }] }
        }
      ],
      quiz: { q: "Quando um pedido é criado, estoque, e-mail e analytics precisam reagir, cada um no seu ritmo. Qual combinação encaixa melhor?", options: ["Redis como fila principal", "SNS distribuindo o evento para uma fila SQS por consumidor", "Uma chamada HTTP síncrona para cada serviço dentro da requisição", "Gravar no S3 e cada serviço lê quando quiser"], answer: 1, why: "O SNS faz o fan-out para vários consumidores e cada SQS desacopla o ritmo e as falhas de cada um. Chamadas síncronas prendem a requisição a todos os serviços." },
      answer: 'Escolheria cada tecnologia a partir de um requisito concreto: PostgreSQL para dados relacionais e consistência transacional, Redis para cache e dados temporários, filas para processamento assíncrono e S3 para arquivos. Não adicionaria uma peça só porque é popular. Um bom System Design resolve o problema com a menor complexidade necessária e consegue evoluir conforme a demanda cresce.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Veja <a href="#sql-nosql">SQL vs. NoSQL</a>, <a href="#cache-redis">Cache e Redis</a> e <a href="#filas">Filas e mensageria</a>.' }
      ]
    }
  ]
});
