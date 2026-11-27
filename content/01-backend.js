COURSE.add({
  id: 'backend', order: 1, num: '01',
  title: 'Backend e System Design',
  icon: 'server',
  blurb: 'Concorrência, idempotência, filas, resiliência, cache e escala: o núcleo das perguntas de arquitetura.',
  lessons: [
    /* ------------------------------------------------------------------ 1.1 */
    {
      id: 'concorrencia',
      title: 'Concorrência',
      en: 'Concurrency',
      subtitle: 'Dois clientes tentam comprar a última unidade de um produto ao mesmo tempo.',
      level: 'Pleno',
      minutes: 9,
      learn: [
        'Por que Node.js também sofre com concorrência',
        'Como uma operação atômica resolve o estoque',
        'Quando usar lock pessimista ou lock otimista',
        'Por que lock em memória não funciona com várias instâncias'
      ],
      diagram: {
        w: 720, h: 360,
        nodes: [
          { id: 'ca', x: 110, y: 100, label: 'Cliente A', sub: 'compra', icon: 'user' },
          { id: 'cb', x: 110, y: 260, label: 'Cliente B', sub: 'compra', icon: 'user' },
          { id: 'api', x: 360, y: 180, label: 'API Node.js', sub: 'instâncias 1 e 2', icon: 'server', tone: 'green' },
          { id: 'db', x: 620, y: 180, label: 'PostgreSQL', sub: 'products', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'ca', to: 'api', label: 'compra' },
          { id: 'e2', from: 'cb', to: 'api', label: 'compra' },
          { id: 'e3', from: 'api', to: 'db', label: 'UPDATE stock' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O cenário', title: 'Uma unidade, dois compradores',
          text: '<p>Concorrência acontece quando duas ou mais operações estão em andamento no <strong>mesmo intervalo de tempo</strong>, podendo acessar ou modificar o mesmo recurso.</p><p>Uma loja tem apenas uma unidade de um produto. Dois clientes clicam em comprar ao mesmo tempo.</p>',
          tip: { title: 'Bom saber', text: 'Mesmo com JavaScript rodando numa thread principal, o Node.js tem concorrência: operações assíncronas, várias requisições e várias instâncias do backend.' },
          scene: { type: 'diagram', on: ['ca', 'cb', 'db'], flow: ['e1', 'e2'], badges: { db: 'stock = 1' } }
        },
        {
          tag: 'problema', label: 'Código frágil', title: 'Consultar e depois atualizar',
          text: '<p>O código abaixo parece correto, mas é vulnerável. Os dois clientes podem <strong>consultar o estoque antes que qualquer um deles o atualize</strong>.</p><p>Os dois veem <code>stock = 1</code>, os dois passam no <code>if</code> e os dois criam pedido.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [1, 3],
            code: `const product = await db.getProduct(id);

if (product.stock > 0) {
  await db.updateStock(id, product.stock - 1);
  await db.createOrder(id);
}`,
            caption: 'Entre a leitura (linha 1) e a escrita (linha 4) existe uma janela em que a outra requisição também lê.'
          }
        },
        {
          tag: 'tecnica', label: 'Simule', title: 'Veja a disputa acontecer',
          text: '<p>Rode a simulação nos dois modos. No modo <strong>ler e depois atualizar</strong>, o mesmo produto vira dois pedidos. No modo <strong>UPDATE atômico</strong>, só uma compra passa.</p>',
          scene: { type: 'widget', name: 'raceSim' }
        },
        {
          tag: 'solucao', label: 'Atômica', title: 'Solução A: operação atômica',
          text: '<p>Fazer a validação e a atualização em <strong>uma única operação</strong> no banco.</p><p>Somente uma das requisições consegue reservar o último produto. A outra não atualiza nenhum registro, e a aplicação responde "sem estoque".</p>',
          tip: { title: 'Atenção', text: 'A criação do pedido e a reserva do estoque devem fazer parte da mesma transação.' },
          scene: {
            type: 'code', lang: 'sql', hl: [3, 4],
            code: `UPDATE products
SET stock = stock - 1
WHERE id = 123 AND stock > 0
RETURNING id;`,
            caption: 'Se nenhum registro voltar no RETURNING, não há estoque disponível.'
          }
        },
        {
          tag: 'solucao', label: 'Pessimista', title: 'Solução B: lock pessimista',
          text: '<p>Bloquear o registro enquanto uma transação estiver usando. Uma segunda operação conflitante <strong>precisa aguardar</strong> o lock ser liberado.</p><p>É útil quando existem muitas chances de conflito, mas pode aumentar a latência e gerar deadlocks.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [3, 4, 5, 6],
            code: `BEGIN;

SELECT stock
FROM products
WHERE id = 123
FOR UPDATE;

UPDATE products
SET stock = stock - 1
WHERE id = 123 AND stock > 0
RETURNING id;

COMMIT;`
          }
        },
        {
          tag: "tecnica", label: "Lock no tempo", title: "O lock pessimista na linha do tempo",
          text: "<p>Siga a faixa da linha <code>products 123</code>: T1 pega o lock com <code>FOR UPDATE</code> e a barra laranja mostra quanto tempo ele fica preso.</p><p>T2 chega depois e fica na barra cinza, <strong>esperando</strong>. Quando T1 faz <code>COMMIT</code>, T2 lê <code>stock = 0</code> e não vende. O custo é essa espera: mais latência e risco de deadlock.</p>",
          scene: {"type": "seq", "unit": "ms", "tmax": 100, "note": "T2 só lê o estoque depois que T1 confirma", "lanes": [{"id": "t1", "label": "Transação T1", "sub": "cliente A"}, {"id": "t2", "label": "Transação T2", "sub": "cliente B"}, {"id": "row", "label": "products 123", "sub": "stock = 1"}], "items": [{"type": "msg", "from": "t1", "to": "row", "at": 4, "at2": 8, "label": "SELECT … FOR UPDATE", "tone": "info"}, {"type": "span", "lane": "row", "from": 8, "to": 58, "label": "lock de T1", "tone": "warn"}, {"type": "msg", "from": "t2", "to": "row", "at": 14, "at2": 18, "label": "SELECT … FOR UPDATE", "tone": "info"}, {"type": "span", "lane": "t2", "from": 18, "to": 60, "label": "esperando o lock", "tone": "muted"}, {"type": "span", "lane": "t1", "from": 10, "to": 54, "label": "UPDATE stock = 0", "tone": "info"}, {"type": "dot", "lane": "t1", "at": 57, "label": "COMMIT", "tone": "ok"}, {"type": "dot", "lane": "t2", "at": 66, "label": "lê stock = 0", "tone": "warn"}, {"type": "dot", "lane": "t2", "at": 86, "label": "não vende", "tone": "ok"}]}
        },
        {
          tag: 'solucao', label: 'Otimista', title: 'Solução C: lock otimista',
          text: '<p>Usar uma coluna de <strong>versionamento</strong> para saber se o registro mudou desde a leitura. O produto 123 tem estoque 1 e <code>version = 5</code>.</p><p>Se outro processo já tiver mudado a versão para 6, o UPDATE não altera nada. A aplicação pode reconsultar, tentar de novo ou retornar erro de conflito.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [3, 4, 5],
            code: `UPDATE products
SET stock = stock - 1,
    version = version + 1
WHERE id = 123
AND version = 5
AND stock > 0;`
          }
        },
        {
          tag: 'comparar', label: 'Qual usar', title: 'Cada estratégia tem seu lugar',
          text: '<p>A escolha depende da frequência de conflitos e de quantos recursos estão envolvidos.</p>',
          scene: {
            type: 'table', head: ['Estratégia', 'Quando utilizar'],
            rows: [
              ['Operação atômica', 'Atualizações simples e condicionais'],
              ['Lock pessimista', 'Alta probabilidade de conflitos'],
              ['Lock otimista', 'Baixa probabilidade de conflitos'],
              ['Lock distribuído', 'Coordenação de recursos entre processos ou serviços, quando o banco não é suficiente']
            ],
            hl: [0]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Comece por "depende do cenário"',
          text: '<p>Mostre que você escolhe a ferramenta pelo problema. Para estoque, a operação atômica no banco resolve com a menor complexidade. Feche lembrando que lock em memória não protege nada quando existem várias instâncias.</p>',
          scene: { type: 'diagram', flow: ['e3'], good: ['db'], badges: { db: 'WHERE stock > 0' } }
        }
      ],
      answer: 'Depende do cenário. Para controle de estoque, priorizaria operações atômicas no banco de dados. Em operações mais complexas, utilizaria transações com locks otimistas ou pessimistas, dependendo da frequência de conflitos. Evitaria depender de locks em memória, pois eles não funcionariam entre diferentes instâncias da aplicação.',
      quiz: {"q": "Dois clientes compram o último item ao mesmo tempo e a API roda em 3 instâncias. Qual implementação evita vender duas vezes?", "options": ["Um mutex em memória no Node.js em volta da função de compra", "Ler o estoque com SELECT e, se for maior que zero, fazer o UPDATE", "UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock > 0, na mesma transação do pedido", "Aumentar o pool de conexões do banco"], "answer": 2, "why": "A condição e a escrita acontecem numa única operação no banco, que é compartilhado por todas as instâncias. O mutex em memória só protege uma instância, e ler-depois-atualizar abre a janela da corrida."},
      deep: [
        { type: 'table', title: 'Exemplo do lock otimista', head: ['ID', 'Estoque', 'Version'], rows: [['123', '1', '5']], caption: 'O UPDATE só acontece se a versão ainda for 5 no momento da escrita.' },
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Veja também <a href="#race-condition">Race Condition</a>, <a href="#transacoes-acid">Transações e ACID</a>, <a href="#deadlock">Deadlock</a> e o cenário <a href="#estoque-limitado">Estoque limitado</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ 1.2 */
    {
      id: 'idempotencia',
      title: 'Idempotência',
      en: 'Idempotency',
      subtitle: 'Repetir a mesma operação várias vezes produz o mesmo efeito de executá-la uma vez.',
      level: 'Sênior',
      minutes: 9,
      learn: [
        'Por que um clique duplo ou um retry pode cobrar duas vezes',
        'Como funciona a Idempotency-Key ponta a ponta',
        'Como registrar a chave de forma atômica no banco',
        'Como tratar webhooks repetidos',
        'Quais métodos HTTP são idempotentes por definição'
      ],
      diagram: {
        w: 740, h: 340,
        nodes: [
          { id: 'front', x: 90, y: 170, label: 'Frontend', sub: 'React', icon: 'user' },
          { id: 'api', x: 320, y: 170, label: 'Payments API', sub: 'Node.js', icon: 'server', tone: 'green' },
          { id: 'db', x: 560, y: 90, label: 'PostgreSQL', sub: 'idempotency_keys', icon: 'database', tone: 'blue' },
          { id: 'gw', x: 560, y: 260, label: 'Gateway', sub: 'Idempotency-Key', icon: 'card', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'front', to: 'api', label: 'POST' },
          { id: 'e2', from: 'api', to: 'db', label: 'INSERT' },
          { id: 'e3', from: 'api', to: 'gw', label: 'cobrança' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Clique duplo', title: 'Cobrado duas vezes pela mesma compra',
          text: '<p>O cliente clica duas vezes no botão de pagamento. Ou a requisição sofre timeout e o frontend tenta de novo.</p><p>Sem idempotência, cada requisição vira uma cobrança nova no gateway.</p>',
          scene: { type: 'diagram', on: ['front', 'api', 'gw'], flow: ['e1', 'e3'], bad: ['gw'], badges: { gw: 'R$ 100 + R$ 100' } }
        },
        {
          tag: 'conceito', label: 'Definição', title: 'Mesma operação, mesmo efeito',
          text: '<p>Idempotência garante que executar uma operação várias vezes produza <strong>o mesmo efeito pretendido</strong> de executá-la uma única vez.</p><p>O retry deixa de ser perigoso: ele devolve o resultado que já existe.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Sem idempotência', tone: 'rust', icon: 'x', items: ['Requisição 1: cobrança R$ 100', 'Retry da requisição: cobrança R$ 100', '<strong>Total cobrado: R$ 200</strong>'] },
            right: { title: 'Com idempotência', tone: 'green', icon: 'check', items: ['Requisição 1: cobrança R$ 100', 'Retry da requisição: retorna cobrança existente', '<strong>Total cobrado: R$ 100</strong>'] }
          }
        },
        {
          tag: 'tecnica', label: 'Simule', title: 'Teste com e sem a chave',
          text: '<p>Pague e depois clique em <strong>Retry</strong>. Sem chave, o total dobra. Com a <code>Idempotency-Key</code>, o retry recebe a cobrança que já existe.</p>',
          scene: { type: 'widget', name: 'idempotencySim' }
        },
        {
          tag: 'tecnica', label: 'A chave', title: 'O frontend gera a chave da tentativa',
          text: '<p>O frontend gera uma <strong>chave única para aquela tentativa de pagamento</strong> e reutiliza a mesma chave em eventuais retries.</p><p>Uma nova compra ganha uma nova chave. Um retry da mesma compra manda a chave antiga.</p>',
          scene: {
            type: 'code', lang: 'http', hl: [2],
            code: `POST /payments
Idempotency-Key: 550e8400-e29b-41d4-a716`
          }
        },
        {
          tag: 'solucao', label: 'Tabela', title: 'Uma tabela de controle no banco',
          text: '<p>A chave fica numa tabela com <strong>chave primária composta</strong> por conta e chave. A constraint do banco protege mesmo com várias instâncias da API.</p><p>O <code>request_hash</code> permite detectar a mesma chave usada com dados diferentes.</p>',
          scene: {
            type: 'code', lang: 'sql', hl: [6],
            code: `CREATE TABLE idempotency_keys (
  account_id UUID NOT NULL,
  key VARCHAR(255) NOT NULL,
  request_hash TEXT NOT NULL,
  status VARCHAR(30) NOT NULL,
  response JSONB,
  PRIMARY KEY (account_id, key)
);`
          }
        },
        {
          tag: 'solucao', label: 'Registrar', title: 'Registrar a chave de forma atômica',
          text: '<p>Se o INSERT conseguir inserir, a API inicia o processamento. Caso contrário, consulta a operação existente:</p><ul><li><strong>Concluída:</strong> retorna o resultado anterior.</li><li><strong>Em processamento:</strong> informa isso ao cliente.</li><li><strong>Mesma chave, dados diferentes:</strong> rejeita a requisição.</li></ul>',
          scene: {
            type: 'code', lang: 'sql', hl: [4, 5],
            code: `INSERT INTO idempotency_keys
(account_id, key, request_hash, status)
VALUES ($1, $2, $3, 'processing')
ON CONFLICT DO NOTHING
RETURNING key;`
          }
        },
        {
          tag: 'pegadinha', label: 'Gateway', title: 'A chave também vai para o gateway',
          text: '<p>Se o gateway cobrar, mas a aplicação falhar antes de salvar o resultado, o backend precisa <strong>recuperar ou reconciliar</strong> a transação sem gerar outra cobrança. Por isso a chave é propagada ao gateway.</p><p><strong>Webhooks:</strong> gateways podem enviar o mesmo evento várias vezes. Guarde o ID do evento com constraint <code>UNIQUE</code> e processe a mudança de negócio na mesma transação.</p>',
          scene: { type: 'diagram', on: ['api', 'gw', 'db'], flow: ['e2', 'e3'], badges: { gw: 'mesma chave', db: 'UNIQUE (account_id, key)' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Chave persistida, constraint única',
          text: '<p>Destaque três pontos: a chave persistida com constraint única, a resposta original devolvida na repetição e a propagação da chave para as integrações externas.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], good: ['db', 'gw'] }
        }
      ],
      answer: 'Implementaria uma Idempotency Key associada à operação, persistindo-a no banco com uma constraint única para garantir a proteção mesmo em múltiplas instâncias. Em caso de repetição, retornaria o resultado da operação original sem executar novamente o efeito colateral. Também propagaria a chave para integrações externas que suportam idempotência.',
      quiz: {"q": "O app enviou POST /payments, deu timeout e o usuário tentou de novo. Como garantir uma única cobrança?", "options": ["Reenviar a mesma Idempotency-Key, gravada com constraint única, e repassá-la ao gateway", "Desabilitar o botão de pagar no frontend e pronto", "Gerar uma Idempotency-Key nova a cada tentativa", "Procurar no banco um pagamento de mesmo valor nos últimos 5 minutos"], "answer": 0, "why": "A mesma chave identifica a mesma intenção de pagamento: a constraint única protege contra instâncias concorrentes e o gateway também deduplica. Desabilitar o botão não cobre retries de rede, e chave nova a cada tentativa anula a proteção."},
      deep: [
        {
          type: 'table', title: 'Métodos HTTP', head: ['Método', 'Idempotente por definição?'],
          rows: [['GET', 'Sim'], ['PUT', 'Sim'], ['DELETE', 'Sim'], ['POST', 'Não, mas pode ser implementado'], ['PATCH', 'Depende da operação']]
        },
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Veja <a href="#checkout">Checkout e pagamentos</a>, <a href="#retry-backoff">Retry e Backoff</a> e <a href="#transactional-outbox">Transactional Outbox</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ 1.3 */
    {
      id: 'race-condition',
      title: 'Race Condition',
      subtitle: 'Quando o resultado depende da ordem ou do momento em que processos concorrentes executam.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'A diferença entre concorrência e Race Condition',
        'Como um await abre espaço para a disputa no Node.js',
        'As formas de garantir atomicidade ou isolamento'
      ],
      steps: [
        {
          tag: 'conceito', label: 'Definição', title: 'Concorrência não é o problema',
          text: '<p>Race Condition é uma situação em que o resultado de uma operação <strong>depende da ordem ou do momento</strong> de execução de processos concorrentes.</p><p>A concorrência por si só não é um problema. A Race Condition é um dos problemas que podem surgir dela.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Concorrência', tone: 'blue', icon: 'layers', items: ['Várias operações no mesmo intervalo de tempo', 'Normal em qualquer backend', 'Não é um defeito'] },
            right: { title: 'Race Condition', tone: 'rust', icon: 'alert', items: ['Operações disputam um estado compartilhado', 'O resultado muda conforme a ordem', 'É um bug'] }
          }
        },
        {
          tag: 'problema', label: 'Exemplo', title: 'Dois saques de R$ 80 com saldo de R$ 100',
          text: '<p>O saldo é lido para uma variável e só é gravado depois de um <code>await</code>. Durante essa espera, a outra chamada também lê o saldo antigo.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [4, 6],
            code: `let balance = 100;

async function withdraw(value) {
  const currentBalance = balance;

  await validateTransaction();

  if (currentBalance >= value) {
    balance = currentBalance - value;
    return true;
  }

  return false;
}

await Promise.all([
  withdraw(80),
  withdraw(80)
]);`
          }
        },
        {
          tag: 'problema', label: 'Linha do tempo', title: 'O que acontece passo a passo',
          text: '<p>Siga as faixas da esquerda para a direita. Os dois saques leem o saldo de R$ 100 <strong>antes</strong> de a validação assíncrona terminar.</p><p>Repare nas barras cinza do <code>await</code>: é nessa janela que a disputa acontece. No fim, as duas faixas gravam <code>balance = 20</code> e os dois saques são aprovados.</p>',
          scene: {"type": "seq", "unit": "ms", "tmax": 100, "note": "os dois saques leem R$ 100 antes de qualquer gravação", "lanes": [{"id": "a", "label": "Saque A", "sub": "withdraw(80)"}, {"id": "b", "label": "Saque B", "sub": "withdraw(80)"}, {"id": "mem", "label": "balance", "sub": "estado compartilhado"}], "items": [{"type": "span", "lane": "a", "from": 0, "to": 8, "label": "lê 100", "tone": "info"}, {"type": "span", "lane": "b", "from": 4, "to": 12, "label": "lê 100", "tone": "info"}, {"type": "span", "lane": "a", "from": 8, "to": 58, "label": "await validateTransaction()", "tone": "muted"}, {"type": "span", "lane": "b", "from": 12, "to": 64, "label": "await validateTransaction()", "tone": "muted"}, {"type": "dot", "lane": "a", "at": 62, "label": "100 ≥ 80: aprova", "tone": "warn"}, {"type": "msg", "from": "a", "to": "mem", "at": 64, "at2": 66, "label": "balance = 20", "tone": "warn"}, {"type": "dot", "lane": "b", "at": 70, "label": "100 ≥ 80: aprova", "tone": "err"}, {"type": "msg", "from": "b", "to": "mem", "at": 74, "at2": 76, "label": "balance = 20 de novo", "tone": "err"}, {"type": "dot", "lane": "mem", "at": 92, "label": "R$ 160 saíram de R$ 100", "tone": "err"}]}
        },
        {
          tag: 'problema', label: 'Resultado', title: 'Dinheiro que não existia saiu da conta',
          text: '<p>O sistema aprovou R$ 160 de saques numa conta com R$ 100. Esse tipo de bug não aparece nos testes simples, só sob carga.</p>',
          scene: {
            type: 'stats',
            items: [
              { k: 'Saldo inicial', v: 'R$ 100' },
              { k: 'Saques aprovados', v: 'R$ 160', tone: 'rust' },
              { k: 'Saldo gravado', v: 'R$ 20', tone: 'orange' }
            ]
          }
        },
        {
          tag: 'solucao', label: 'Como resolver', title: 'Atomicidade ou isolamento no recurso',
          text: '<p>Qualquer uma destas ferramentas impede que duas operações vejam e alterem o mesmo estado ao mesmo tempo. Veja os detalhes em <a href="#concorrencia">Concorrência</a>.</p>',
          scene: {
            type: 'flow', dir: 'row',
            items: [
              { t: 'Operações atômicas', tone: 'green' },
              { t: 'Transações', tone: 'green' },
              { t: 'Locks', tone: 'green' },
              { t: 'Constraints', tone: 'green' },
              { t: 'Serialização', s: 'por recurso', tone: 'green' }
            ]
          }
        },
        {
          tag: "solucao", label: "Versão atômica", title: "A mesma disputa com UPDATE condicional",
          text: "<p>Agora a condição e a escrita acontecem juntas no banco: <code>UPDATE accounts SET saldo = saldo - 80 WHERE id = $1 AND saldo &gt;= 80</code>.</p><p>Repare na faixa do PostgreSQL: enquanto A grava, a linha fica travada e B espera. Quando B roda, o saldo já é 20 e o <code>UPDATE</code> afeta <strong>0 linhas</strong>. B é recusado do jeito certo.</p>",
          scene: {"type": "seq", "unit": "ms", "tmax": 100, "note": "ler e gravar viram uma operação só no banco", "lanes": [{"id": "a", "label": "Saque A"}, {"id": "b", "label": "Saque B"}, {"id": "db", "label": "PostgreSQL", "sub": "accounts"}], "items": [{"type": "msg", "from": "a", "to": "db", "at": 6, "at2": 10, "label": "UPDATE … WHERE saldo >= 80", "tone": "info"}, {"type": "span", "lane": "db", "from": 10, "to": 30, "label": "linha travada", "tone": "muted"}, {"type": "msg", "from": "b", "to": "db", "at": 14, "at2": 18, "label": "mesmo UPDATE", "tone": "info"}, {"type": "dot", "lane": "db", "at": 32, "label": "saldo = 20 · 1 linha", "tone": "ok"}, {"type": "dot", "lane": "a", "at": 40, "label": "aprovado", "tone": "ok"}, {"type": "span", "lane": "b", "from": 18, "to": 46, "label": "espera a linha", "tone": "muted"}, {"type": "dot", "lane": "db", "at": 56, "label": "20 >= 80? 0 linhas", "tone": "warn"}, {"type": "dot", "lane": "b", "at": 66, "label": "saldo insuficiente", "tone": "warn"}]}
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Defina e mostre que vale para Node.js',
          text: '<p>Muita gente acha que single thread elimina o problema. Mostrar que o <code>await</code> abre a janela da disputa demonstra maturidade.</p>',
          scene: { type: 'widget', name: 'raceSim' }
        }
      ],
      answer: 'Uma Race Condition acontece quando operações concorrentes acessam um estado compartilhado e o resultado depende da ordem de execução. Mesmo no Node.js isso pode acontecer devido ao comportamento assíncrono. Eu resolveria o problema garantindo atomicidade ou isolamento no recurso compartilhado.',
      quiz: {"q": "Por que há Race Condition em \"const s = balance; await validar(); balance = s - valor\" mesmo com Node.js single thread?", "options": ["O Node.js executa as duas chamadas em threads diferentes", "Promise.all cancela uma das chamadas no meio", "Não há Race Condition: single thread impede esse problema", "O await libera o Event Loop e outra chamada lê o mesmo saldo antes da gravação"], "answer": 3, "why": "Entre a leitura e a escrita existe um await. Nesse intervalo o Event Loop atende a outra chamada, que lê o saldo antigo. O problema é a janela entre ler e gravar, não o número de threads."},
      deep: [
        { type: 'note', tone: 'violet', title: 'No frontend também', html: 'Uma requisição antiga que termina depois da nova também é Race Condition. Veja <a href="#use-effect">useEffect e AbortController</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ 1.4 */
    {
      id: 'filas',
      title: 'Filas e mensageria',
      en: 'Message Queues',
      subtitle: 'Desacoplar a entrada de uma solicitação do seu processamento.',
      level: 'Pleno',
      minutes: 8,
      learn: [
        'Por que o usuário não precisa esperar e-mail e nota fiscal',
        'Como escrever producer e consumer com BullMQ',
        'O vocabulário: ACK, at-least-once e backpressure',
        'Quando escolher SQS, RabbitMQ, Kafka, BullMQ ou SNS'
      ],
      diagram: {
        w: 780, h: 380,
        nodes: [
          { id: 'api', x: 90, y: 190, label: 'API', sub: 'producer', icon: 'server', tone: 'green' },
          { id: 'sns', x: 310, y: 190, label: 'SNS', sub: 'order.created', icon: 'bell', tone: 'violet' },
          { id: 'q1', x: 520, y: 80, label: 'Fila e-mail', icon: 'queue', tone: 'orange' },
          { id: 'q2', x: 520, y: 190, label: 'Fila nota fiscal', icon: 'queue', tone: 'orange' },
          { id: 'q3', x: 520, y: 300, label: 'Fila notificação', icon: 'queue', tone: 'orange' },
          { id: 'w1', x: 700, y: 80, label: 'Worker', sub: 'e-mail', icon: 'cog', tone: 'mint' },
          { id: 'w2', x: 700, y: 190, label: 'Worker', sub: 'NF-e', icon: 'cog', tone: 'mint' },
          { id: 'w3', x: 700, y: 300, label: 'Worker', sub: 'push', icon: 'cog', tone: 'mint' }
        ],
        edges: [
          { id: 'e1', from: 'api', to: 'sns', label: 'publica' },
          { id: 'e2', from: 'sns', to: 'q1' },
          { id: 'e3', from: 'sns', to: 'q2' },
          { id: 'e4', from: 'sns', to: 'q3' },
          { id: 'e5', from: 'q1', to: 'w1' },
          { id: 'e6', from: 'q2', to: 'w2' },
          { id: 'e7', from: 'q3', to: 'w3' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Esperar tudo?', title: 'A compra dispara três tarefas',
          text: '<p>Um usuário faz uma compra e o sistema precisa enviar um e-mail, emitir uma nota fiscal e processar uma notificação.</p><p>Não é necessário fazer o usuário esperar todas essas operações terminarem dentro da requisição HTTP.</p>',
          scene: { type: 'diagram', on: ['api'], badges: { api: 'e-mail + NF + push' } }
        },
        {
          tag: 'conceito', label: 'Desacoplar', title: 'Um evento, filas independentes',
          text: '<p>A API publica um evento e responde. O evento é distribuído para <strong>filas independentes</strong>, e cada uma tem seus próprios workers.</p><p>Se o envio de e-mail ficar lento, a nota fiscal continua andando.</p><p>Repare nas setas acesas: a API publica um único evento e o tópico entrega uma cópia para cada fila.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'] }
        },
        {
          tag: 'tecnica', label: 'Producer', title: 'Publicar o job com BullMQ',
          text: '<p>Exemplo simplificado com <strong>BullMQ e Redis</strong>. O producer só adiciona o job na fila e segue em frente.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [1],
            code: `await emailQueue.add('send-email', {
  orderId: order.id,
  email: customer.email
});`
          }
        },
        {
          tag: 'tecnica', label: 'Consumer', title: 'Processar fora da requisição',
          text: '<p>O worker processa a tarefa depois. A API pode finalizar a requisição sem aguardar o envio do e-mail.</p><p>O <code>concurrency: 10</code> limita quantos jobs o worker processa ao mesmo tempo.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [6],
            code: `const worker = new Worker(
  'email',
  async (job) => {
    await sendEmail(job.data);
  },
  { connection, concurrency: 10 }
);`
          }
        },
        {
          tag: 'conceito', label: 'Vocabulário', title: 'Conceitos importantes de filas',
          text: '<p>Estes termos aparecem em quase toda conversa sobre mensageria.</p>',
          scene: {
            type: 'table', head: ['Conceito', 'Significado'],
            rows: [
              ['Producer', 'Quem publica a mensagem'],
              ['Consumer', 'Quem consome a mensagem'],
              ['ACK', 'Confirmação do processamento'],
              ['At-least-once', 'Uma mensagem pode ser entregue mais de uma vez'],
              ['Backpressure', 'Controlar a velocidade de produção e consumo para evitar sobrecarga']
            ],
            hl: [3]
          }
        },
        {
          tag: 'comparar', label: 'Tecnologias', title: 'Qual tecnologia escolher?',
          text: '<p>Cada ferramenta tem uma vocação. Kafka brilha quando você precisa guardar e reprocessar eventos. BullMQ é o caminho rápido para jobs em Node.js.</p>',
          scene: {
            type: 'table', head: ['Tecnologia', 'Principal utilização'],
            rows: [
              ['AWS SQS', 'Filas gerenciadas na AWS'],
              ['RabbitMQ', 'Mensageria e roteamento de mensagens'],
              ['Kafka', 'Streaming de eventos, retenção e replay'],
              ['BullMQ', 'Jobs em background com Node.js e Redis'],
              ['AWS SNS', 'Distribuição de eventos para vários consumidores']
            ]
          }
        },
        {
          tag: 'pegadinha', label: 'Duplicadas', title: 'A mesma mensagem pode chegar duas vezes',
          text: '<p>Com entrega <strong>at-least-once</strong>, o worker pode receber a mesma mensagem de novo, por exemplo quando o ACK se perde.</p><p>Por isso os consumidores precisam ser <a href="#idempotencia">idempotentes</a>.</p>',
          scene: { type: 'diagram', on: ['q1', 'w1'], flow: ['e5'], badges: { w1: 'consumidor idempotente' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Desacoplar, escalar, controlar a carga',
          text: '<p>Explique o ganho (API rápida, consumidores escaláveis, retries) e já antecipe o risco das mensagens duplicadas.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7'] }
        }
      ],
      answer: 'Utilizaria filas para desacoplar operações que não precisam acontecer durante a requisição HTTP. Isso permite escalar os consumidores independentemente da API, controlar a carga e implementar retries. Também garantiria que os consumidores fossem idempotentes, considerando a possibilidade de mensagens duplicadas.',
      quiz: {"q": "Depois de uma compra é preciso enviar e-mail, emitir nota e notificar o app. O que a requisição HTTP deve fazer?", "options": ["Fazer as três chamadas em sequência antes de responder", "Gravar o pedido, publicar um evento e responder; workers idempotentes fazem o resto", "Disparar as três chamadas sem await e responder em seguida", "Fazer as três chamadas com Promise.all antes de responder"], "answer": 1, "why": "A fila desacopla o que não precisa acontecer na requisição, permite retry e escala os workers separadamente. Chamadas sem await perdem erros e não têm retry; Promise.all ainda deixa o usuário esperando."},
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Veja <a href="#retry-backoff">Retry e Backoff</a>, <a href="#dlq">Dead Letter Queue</a> e o cenário <a href="#notificacoes">Notificações em massa</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ 1.5 */
    {
      id: 'retry-backoff',
      title: 'Retry e Exponential Backoff',
      subtitle: 'Tentar de novo uma operação que falhou, aumentando o intervalo entre as tentativas.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'Por que retries imediatos pioram uma indisponibilidade',
        'Como configurar attempts e backoff no BullMQ',
        'O papel do jitter',
        'Quais erros merecem retry e quais não'
      ],
      diagram: {
        w: 660, h: 260,
        nodes: [
          { id: 'app', x: 150, y: 140, label: 'Sua aplicação', sub: 'milhares de jobs', icon: 'cog', tone: 'mint' },
          { id: 'ext', x: 500, y: 140, label: 'API externa', sub: 'indisponível', icon: 'globe', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'app', to: 'ext', label: 'tentativas' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'API caiu', title: 'Todo mundo tenta de novo ao mesmo tempo',
          text: '<p>Uma API externa está indisponível temporariamente. Se milhares de requisições tentarem de novo <strong>imediatamente</strong>, podem piorar a indisponibilidade.</p>',
          scene: { type: 'diagram', fail: ['e1'], bad: ['ext'], badges: { ext: '503 Service Unavailable' } }
        },
        {
          tag: 'conceito', label: 'Backoff', title: 'O intervalo cresce a cada falha',
          text: '<p><strong>Retry</strong> significa tentar de novo. <strong>Backoff</strong> significa aumentar o intervalo entre as tentativas.</p><p>No <strong>exponential backoff</strong> o intervalo dobra a cada falha: 1 s, 2 s, 4 s, 8 s. Repare na faixa do meio: as barras de espera crescem e a 5ª tentativa já encontra a API de pé.</p><p>A faixa de baixo usa <strong>jitter</strong>: os mesmos intervalos com um sorteio, para que milhares de clientes não tentem no mesmo segundo.</p>',
          scene: {"type": "seq", "unit": "s", "tmax": 18, "ticks": [0, 3, 6, 9, 12, 15, 18], "note": "a API volta em 12 s; o backoff dá tempo para ela se recuperar", "lanes": [{"id": "api", "label": "API externa"}, {"id": "exp", "label": "Exponencial", "sub": "1 s, 2 s, 4 s, 8 s"}, {"id": "jit", "label": "Com jitter", "sub": "mesma base, sorteada"}], "items": [{"type": "span", "lane": "api", "from": 0, "to": 12, "label": "indisponível (503)", "tone": "err"}, {"type": "dot", "lane": "api", "at": 12, "label": "voltou", "tone": "ok"}, {"type": "span", "lane": "exp", "from": 0, "to": 1, "label": "1 s", "tone": "muted"}, {"type": "span", "lane": "exp", "from": 1, "to": 3, "label": "2 s", "tone": "muted"}, {"type": "span", "lane": "exp", "from": 3, "to": 7, "label": "4 s", "tone": "muted"}, {"type": "span", "lane": "exp", "from": 7, "to": 15, "label": "8 s", "tone": "muted"}, {"type": "dot", "lane": "exp", "at": 0, "label": "1ª", "tone": "err"}, {"type": "dot", "lane": "exp", "at": 1, "label": "2ª", "tone": "err"}, {"type": "dot", "lane": "exp", "at": 3, "label": "3ª", "tone": "err"}, {"type": "dot", "lane": "exp", "at": 7, "label": "4ª", "tone": "err"}, {"type": "dot", "lane": "exp", "at": 15, "label": "5ª: sucesso", "tone": "ok"}, {"type": "dot", "lane": "jit", "at": 0, "tone": "err"}, {"type": "dot", "lane": "jit", "at": 0.7, "tone": "err"}, {"type": "dot", "lane": "jit", "at": 3.4, "tone": "err"}, {"type": "dot", "lane": "jit", "at": 6.2, "tone": "err"}, {"type": "dot", "lane": "jit", "at": 13.6, "label": "sucesso", "tone": "ok"}]}
        },
        {
          tag: 'tecnica', label: 'BullMQ', title: 'Configurando no BullMQ',
          text: '<p>Nesse exemplo são <strong>até cinco tentativas no total</strong>, incluindo a inicial, com atraso base de 1 segundo.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [2, 3, 4, 5],
            code: `await queue.add('process-payment', data, {
  attempts: 5,
  backoff: {
    type: 'exponential',
    delay: 1000
  }
});`
          }
        },
        {
          tag: 'tecnica', label: 'Jitter', title: 'Jitter: espalhar as tentativas',
          text: '<p><strong>Jitter</strong> adiciona aleatoriedade ao intervalo para evitar que várias instâncias tentem de novo exatamente no mesmo momento.</p><p>Compare os três modos na simulação.</p>',
          scene: { type: 'widget', name: 'retryTimeline' }
        },
        {
          tag: 'comparar', label: 'Quando', title: 'Nem todo erro merece retry',
          text: '<p>Retry só ajuda em <strong>falhas transitórias</strong>. Um erro de validação vai falhar de novo do mesmo jeito.</p>',
          scene: {
            type: 'table', head: ['Erro', 'Retry?'],
            rows: [
              ['Timeout', 'Sim, se a operação for segura para repetir'],
              ['HTTP 503', 'Sim'],
              ['HTTP 429', 'Sim, respeitando Retry-After'],
              ['HTTP 400', 'Geralmente não'],
              ['HTTP 401', 'Geralmente não, exceto após renovar a credencial'],
              ['Erro de regra de negócio', 'Não']
            ]
          }
        },
        {
          tag: 'pegadinha', label: 'Idempotência', title: 'Retry sem idempotência é perigoso',
          text: '<p>Um timeout não diz se a operação aconteceu. Repetir uma cobrança sem <a href="#idempotencia">idempotência</a> pode cobrar duas vezes.</p><p>Em operações sensíveis, garanta idempotência <strong>antes</strong> de permitir retries.</p>',
          scene: { type: 'diagram', flow: ['e1'], badges: { app: 'Idempotency-Key' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Transitórias, com limite e jitter',
          text: '<p>Os quatro elementos da resposta: só falhas transitórias, backoff exponencial, jitter e limite máximo de tentativas. Feche com idempotência.</p>',
          scene: { type: 'flow', dir: 'row', items: [{ t: 'Falha transitória?', tone: 'blue' }, { t: 'Backoff exponencial', tone: 'green' }, { t: 'Jitter', tone: 'green' }, { t: 'Limite de tentativas', tone: 'orange' }, { t: 'Idempotência', tone: 'violet' }] }
        }
      ],
      answer: 'Implementaria retries apenas para falhas transitórias, utilizando exponential backoff com jitter e um limite máximo de tentativas. Em operações sensíveis, garantiria idempotência antes de permitir retries.',
      quiz: {"q": "O worker recebe HTTP 400 ao chamar o gateway de pagamento. O que fazer?", "options": ["Retry com exponential backoff até 5 tentativas", "Retry imediato, sem espera", "Não repetir: é erro na requisição; registrar e tratar o dado inválido", "Abrir o Circuit Breaker para o gateway"], "answer": 2, "why": "400 indica que a requisição está errada e repetir dá o mesmo erro. Retry vale para falhas transitórias como timeout, 503 e 429 (respeitando o Retry-After)."},
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Quando as tentativas acabam, a mensagem vai para a <a href="#dlq">DLQ</a>. Quando a dependência está fora do ar, use <a href="#circuit-breaker">Circuit Breaker</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ 1.6 */
    {
      id: 'dlq',
      title: 'Dead Letter Queue',
      en: 'DLQ',
      subtitle: 'Uma fila para as mensagens que falharam depois de todas as tentativas.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'Por que uma mensagem não pode ficar em retry para sempre',
        'O fluxo entre fila principal, worker e DLQ',
        'Como configurar na AWS SQS',
        'Como investigar e reprocessar com segurança'
      ],
      diagram: {
        w: 720, h: 340,
        nodes: [
          { id: 'main', x: 130, y: 170, label: 'Fila principal', icon: 'queue', tone: 'orange' },
          { id: 'worker', x: 370, y: 170, label: 'Worker', sub: 'processa', icon: 'cog', tone: 'mint' },
          { id: 'done', x: 600, y: 80, label: 'Finalizado', sub: 'mensagem confirmada', icon: 'check', tone: 'green' },
          { id: 'dlq', x: 600, y: 270, label: 'DLQ', sub: 'limite excedido', icon: 'inbox', tone: 'rust' }
        ],
        edges: [
          { id: 'e1', from: 'main', to: 'worker', label: 'entrega' },
          { id: 'e2', from: 'worker', to: 'done', label: 'ACK' },
          { id: 'e3', from: 'worker', to: 'main', label: 'retry', curve: 50 },
          { id: 'e4', from: 'worker', to: 'dlq', label: 'excedeu' },
          { id: 'e5', from: 'dlq', to: 'main', label: 'reprocessar', dash: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Loop infinito', title: 'Um erro que nunca vai passar',
          text: '<p>Um pagamento falhou cinco vezes por causa de um erro inesperado. Se a mensagem voltar para a fila para sempre, ela consome recursos e esconde o problema.</p>',
          scene: { type: 'diagram', on: ['main', 'worker'], flow: ['e1', 'e3'], bad: ['worker'], badges: { worker: 'erro inesperado' } }
        },
        {
          tag: 'conceito', label: 'O que é', title: 'Uma fila para mensagens problemáticas',
          text: '<p>Uma <strong>DLQ</strong> é uma fila destinada a mensagens que não conseguiram ser processadas depois de um determinado número de tentativas.</p><p>Em vez de processar infinitamente, a mensagem é encaminhada à DLQ.</p>',
          scene: { type: 'diagram', on: ['worker', 'dlq'], flow: ['e4'], badges: { dlq: '5 falhas' } }
        },
        {
          tag: 'tecnica', label: 'Fluxo', title: 'Os três destinos de uma mensagem',
          text: '<p>Sucesso confirma a mensagem. Falha volta para retry. Retry esgotado vai para a DLQ.</p><p>Acompanhe a mensagem: sai da fila principal, passa pelo worker e só vai para a DLQ depois do limite de tentativas.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'] }
        },
        {
          tag: 'tecnica', label: 'AWS SQS', title: 'Redrive Policy e maxReceiveCount',
          text: '<p>Na AWS SQS, isso é configurado na fila principal com uma <strong>Redrive Policy</strong>. O <code>maxReceiveCount</code> define quantas vezes a mensagem pode ser recebida antes de ir para a DLQ.</p>',
          scene: {
            type: 'code', lang: 'json', hl: [3],
            code: `{
  "deadLetterTargetArn": "arn:aws:sqs:us-east-1:123456789012:payments-dlq",
  "maxReceiveCount": "5"
}`,
            caption: 'Exemplo ilustrativo do atributo RedrivePolicy da fila principal.'
          }
        },
        {
          tag: 'solucao', label: 'Reprocessar', title: 'Investigar, corrigir, reprocessar',
          text: '<p>A equipe investiga os logs, corrige o problema e depois <strong>reprocessa as mensagens de forma controlada</strong>.</p><p>Sem métricas e alertas, a DLQ vira um lugar onde mensagens são esquecidas.</p>',
          scene: { type: 'diagram', on: ['dlq', 'main'], flow: ['e5'], badges: { dlq: 'alerta + métricas' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Isolar, alertar, reprocessar',
          text: '<p>A DLQ evita loop infinito. Complete com o que torna ela útil: métricas, alertas e um processo seguro de reprocessamento.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], good: ['done'] }
        }
      ],
      answer: 'Utilizaria uma DLQ para isolar mensagens que excederam o limite de tentativas, evitando loops infinitos de processamento. Configuraria métricas e alertas para identificar mensagens nessa fila e permitir investigação e reprocessamento seguro.',
      quiz: {"q": "Uma mensagem falha sempre por um bug no parser e volta para a fila sem parar. O que resolve?", "options": ["Aumentar o visibility timeout para 1 hora", "Definir maxReceiveCount e uma DLQ com alerta, para investigar e reprocessar depois", "Apagar a mensagem no primeiro erro", "Adicionar mais workers consumindo a fila"], "answer": 1, "why": "A DLQ isola a mensagem depois do limite de tentativas, sem perder o dado e sem travar a fila. Apagar perde o evento; mais workers só repetem o erro mais rápido."},
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Veja <a href="#retry-backoff">Retry e Backoff</a> e <a href="#observabilidade">Observabilidade</a> para os alertas.' }
      ]
    },

    /* ------------------------------------------------------------------ 1.7 */
    {
      id: 'circuit-breaker',
      title: 'Circuit Breaker',
      subtitle: 'Parar de chamar uma dependência que está falhando repetidamente.',
      level: 'Sênior',
      minutes: 7,
      learn: [
        'Como uma dependência lenta derruba sua aplicação',
        'Os estados Closed, Open e Half-open',
        'Como configurar com a biblioteca Opossum',
        'A diferença entre Retry e Circuit Breaker'
      ],
      diagram: {
        w: 700, h: 350,
        nodes: [
          { id: 'checkout', x: 140, y: 160, label: 'Checkout API', sub: 'Node.js', icon: 'server', tone: 'green' },
          { id: 'breaker', x: 380, y: 160, label: 'Circuit Breaker', sub: 'Opossum', icon: 'zap', tone: 'orange' },
          { id: 'gw', x: 600, y: 160, label: 'Gateway', sub: 'pagamento', icon: 'card', tone: 'violet' },
          { id: 'fallback', x: 380, y: 290, label: 'Fallback', sub: 'resposta rápida', icon: 'refresh', tone: 'mint' }
        ],
        edges: [
          { id: 'e1', from: 'checkout', to: 'breaker', label: 'fire()' },
          { id: 'e2', from: 'breaker', to: 'gw', label: 'chamada' },
          { id: 'e3', from: 'breaker', to: 'fallback', label: 'Open' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Gateway lento', title: 'Cada requisição espera 30 s para falhar',
          text: '<p>O checkout depende de um gateway de pagamento que está indisponível. Cada requisição demora 30 segundos para falhar, <strong>acumulando conexões e consumindo recursos</strong>.</p><p>Logo o checkout inteiro fica lento, mesmo para quem não ia pagar agora.</p>',
          scene: { type: 'diagram', on: ['checkout', 'breaker', 'gw'], fail: ['e2'], badges: { gw: '30 s até o timeout', checkout: 'conexões acumulando' } }
        },
        {
          tag: 'conceito', label: 'Estados', title: 'Um disjuntor com três estados',
          text: '<p>Circuit Breaker é um padrão de resiliência que impede a aplicação de continuar chamando uma dependência que falha repetidamente.</p>',
          scene: {
            type: 'table', head: ['Estado', 'Comportamento'],
            rows: [
              ['Closed', 'Permite chamadas normalmente'],
              ['Open', 'Bloqueia temporariamente as chamadas'],
              ['Half-open', 'Permite chamadas de teste para verificar a recuperação']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Simule', title: 'Abra e feche o circuito',
          text: '<p>Provoque três falhas seguidas e veja o circuito abrir. Enquanto está aberto, as chamadas falham na hora. Depois da espera, uma chamada de teste decide o próximo estado.</p>',
          scene: { type: 'widget', name: 'circuitBreaker' }
        },
        {
          tag: 'tecnica', label: 'Opossum', title: 'Exemplo em Node.js com Opossum',
          text: '<ul><li><code>timeout</code>: considera falha depois de 3 s.</li><li><code>errorThresholdPercentage</code>: abre com 50% de erros.</li><li><code>resetTimeout</code>: tenta de novo depois de 30 s.</li><li><code>volumeThreshold</code>: só avalia com pelo menos 10 chamadas.</li></ul>',
          scene: {
            type: 'code', lang: 'js', hl: [2, 3, 4, 5],
            code: `const breaker = new CircuitBreaker(callGateway, {
  timeout: 3000,
  errorThresholdPercentage: 50,
  resetTimeout: 30000,
  volumeThreshold: 10
});

const result = await breaker.fire(paymentData);`
          }
        },
        {
          tag: 'solucao', label: 'Circuito aberto', title: 'Falhar rápido e usar um fallback',
          text: '<p>Com o circuito aberto, o checkout nem chama o gateway. Responde rápido com um <strong>fallback</strong>, como "pagamento indisponível, tente em instantes", e protege os próprios recursos.</p>',
          scene: { type: 'diagram', on: ['checkout', 'breaker', 'fallback'], flow: ['e1', 'e3'], badges: { breaker: 'Open' } }
        },
        {
          tag: 'comparar', label: 'Retry x Breaker', title: 'Não são a mesma coisa',
          text: '<p>Os dois se complementam: retries limitados para falhas pontuais, Circuit Breaker para quando a dependência está claramente fora do ar.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Retry', tone: 'blue', icon: 'refresh', items: ['Tenta de novo uma operação', 'Bom para falhas transitórias', 'Sozinho pode aumentar a carga'] },
            right: { title: 'Circuit Breaker', tone: 'orange', icon: 'zap', items: ['Evita continuar chamando uma dependência instável', 'Bom para indisponibilidade prolongada', 'Evita falhas em cascata'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Proteja a aplicação de falhas em cascata',
          text: '<p>Cite a combinação completa: timeouts, retries limitados, Circuit Breaker e um fallback adequado.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], good: ['gw'], badges: { breaker: 'Closed' } }
        }
      ],
      answer: 'Utilizaria Circuit Breaker para evitar falhas em cascata quando uma dependência externa estiver indisponível. Combinaria o padrão com timeouts, retries limitados e um fallback adequado para proteger os recursos da aplicação.',
      quiz: {"q": "O gateway leva 30 s para falhar e as conexões do checkout se esgotam. Qual combinação protege a aplicação?", "options": ["Aumentar o timeout para 60 s", "Retry infinito com exponential backoff", "Subir mais instâncias do checkout", "Timeout curto, Circuit Breaker que abre após um percentual de falhas e um fallback"], "answer": 3, "why": "O timeout limita a espera, o breaker para de chamar a dependência doente e falha rápido, e o fallback dá uma resposta útil. Mais instâncias só esgotam mais conexões."},
    },

    /* ------------------------------------------------------------------ 1.8 */
    {
      id: 'rate-limiting',
      title: 'Rate Limiting',
      subtitle: 'Limitar quantas requisições um cliente pode fazer dentro de um intervalo.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'Como a API responde quando o limite é atingido',
        'Os quatro algoritmos principais',
        'Como implementar com express-rate-limit',
        'Por que o contador precisa ficar no Redis'
      ],
      diagram: {
        w: 680, h: 360,
        nodes: [
          { id: 'users', x: 90, y: 160, label: 'Clientes', sub: 'IP / token', icon: 'users' },
          { id: 'gwapi', x: 330, y: 160, label: 'API Gateway', sub: 'limiter', icon: 'shield', tone: 'orange' },
          { id: 'api', x: 570, y: 160, label: 'API', sub: 'instâncias', icon: 'server', tone: 'green' },
          { id: 'redis', x: 330, y: 300, label: 'Redis', sub: 'contador', icon: 'cache', tone: 'rust' }
        ],
        edges: [
          { id: 'e1', from: 'users', to: 'gwapi', label: '100 req/min' },
          { id: 'e2', from: 'gwapi', to: 'api', label: '200 OK' },
          { id: 'e3', from: 'gwapi', to: 'redis', label: 'INCR' },
          { id: 'e4', from: 'gwapi', to: 'users', label: '429', curve: 46 }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Excesso', title: 'Um cliente pode derrubar todos',
          text: '<p>Sem limite, um script com bug ou um ataque envia milhares de requisições e consome os recursos de todos os outros usuários.</p><p>Exemplo de regra: permitir apenas <strong>100 requisições por minuto</strong> para cada usuário.</p>',
          scene: { type: 'diagram', on: ['users', 'gwapi'], flow: ['e1'], badges: { users: 'rajada de requisições' } }
        },
        {
          tag: 'conceito', label: 'Resposta 429', title: 'Quando o limite é atingido',
          text: '<p>A API retorna <code>429 Too Many Requests</code>. O cabeçalho <code>Retry-After</code> diz ao cliente quando tentar de novo.</p>',
          scene: {
            type: 'code', lang: 'http', hl: [1],
            code: `HTTP/1.1 429 Too Many Requests
Retry-After: 60`
          }
        },
        {
          tag: 'conceito', label: 'Algoritmos', title: 'Principais algoritmos',
          text: '<p>Cada algoritmo trata picos de um jeito. O Token Bucket permite rajadas curtas até a capacidade do balde.</p>',
          scene: {
            type: 'table', head: ['Algoritmo', 'Funcionamento'],
            rows: [
              ['Fixed Window', 'Contabiliza requisições dentro de uma janela fixa'],
              ['Sliding Window', 'Utiliza uma janela móvel de tempo'],
              ['Token Bucket', 'Consome tokens que são repostos periodicamente'],
              ['Leaky Bucket', 'Controla a vazão de processamento']
            ],
            hl: [2]
          }
        },
        {
          tag: 'tecnica', label: 'Token Bucket', title: 'Experimente o Token Bucket',
          text: '<p>Cada requisição gasta um token. Os tokens voltam um por segundo. Mande uma rajada de 8 e veja os <code>429</code> aparecerem.</p>',
          scene: { type: 'widget', name: 'tokenBucket' }
        },
        {
          tag: 'tecnica', label: 'Express', title: 'Exemplo com express-rate-limit',
          text: '<p>Janela de 1 minuto, limite de 100 requisições, aplicado às rotas <code>/api</code>.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [4, 5],
            code: `import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 100
});

app.use('/api', limiter);`
          }
        },
        {
          tag: 'pegadinha', label: 'Várias instâncias', title: 'Contador em memória não serve',
          text: '<p>Com três instâncias e contador em memória, o cliente consegue 300 requisições por minuto. Numa aplicação distribuída, use um <strong>armazenamento compartilhado</strong>, como Redis, para contar entre todas as instâncias.</p>',
          scene: { type: 'diagram', on: ['gwapi', 'redis'], flow: ['e3'], badges: { redis: 'contador compartilhado' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Onde, por qual chave, com qual estado',
          text: '<p>Responda três perguntas: onde fica o limite (API Gateway ou aplicação), por qual chave (IP, usuário ou token) e onde mora o contador (Redis).</p>',
          scene: { type: 'diagram', flow: ['e1', 'e3', 'e2', 'e4'] }
        }
      ],
      answer: 'Implementaria Rate Limiting no API Gateway ou na aplicação, utilizando limites por IP, usuário ou token. Em ambientes distribuídos, utilizaria Redis para manter um contador compartilhado e garantir que o limite seja respeitado independentemente da instância.',
      quiz: {"q": "Você limitou 100 req/min por usuário com contador em memória e a API roda em 4 instâncias. O que acontece?", "options": ["Cada instância conta separado, então o usuário consegue até cerca de 400 req/min", "O limite funciona exatamente como o esperado", "O Load Balancer soma os contadores automaticamente", "As requisições passam a retornar 500"], "answer": 0, "why": "O contador em memória é local de cada instância. Em ambiente distribuído, use um armazenamento compartilhado como o Redis ou aplique o limite no API Gateway."},
    },

    /* ------------------------------------------------------------------ 1.9 */
    {
      id: 'cache-redis',
      title: 'Cache e Redis',
      subtitle: 'Guardar temporariamente dados caros de obter ou consultados com frequência.',
      level: 'Pleno',
      minutes: 9,
      learn: [
        'Como funciona a estratégia Cache Aside',
        'Como definir TTL e invalidar o cache',
        'Stale data, stampede, penetration e avalanche',
        'O que nunca deve ter o cache como fonte da verdade'
      ],
      diagram: {
        w: 640, h: 360,
        nodes: [
          { id: 'api', x: 130, y: 180, label: 'API', sub: 'getProduct', icon: 'server', tone: 'green' },
          { id: 'redis', x: 430, y: 80, label: 'Redis', sub: 'cache · TTL 300 s', icon: 'cache', tone: 'rust' },
          { id: 'db', x: 430, y: 280, label: 'PostgreSQL', sub: 'fonte da verdade', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'api', to: 'redis', label: 'GET / SET' },
          { id: 'e2', from: 'api', to: 'db', label: 'SELECT' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Muitos acessos', title: 'O mesmo dado consultado milhares de vezes',
          text: '<p>Uma página de produtos recebe milhares de acessos, mas seus dados mudam <strong>poucas vezes por dia</strong>.</p><p>Consultar o banco em todas as requisições seria desnecessário.</p>',
          scene: { type: 'diagram', on: ['api', 'db'], flow: ['e2'], badges: { db: 'milhares de SELECTs' } }
        },
        {
          tag: 'conceito', label: 'Cache Aside', title: 'Primeiro o cache, depois o banco',
          text: '<p>Na estratégia <strong>Cache Aside</strong>, uma das mais usadas, a aplicação consulta o Redis. Se encontrar (hit), responde. Se não encontrar (miss), busca no banco e grava no cache para as próximas.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], badges: { redis: '1. GET (miss)', db: '2. SELECT' } }
        },
        {
          tag: 'tecnica', label: 'Código', title: 'Cache Aside em Node.js',
          text: '<p>O cache expira depois de <strong>300 segundos</strong> (<code>EX: 300</code>).</p>',
          scene: {
            type: 'code', lang: 'js', hl: [4, 10, 12, 13, 14, 15, 16],
            code: `async function getProduct(id) {
  const key = \`product:\${id}\`;

  const cached = await redis.get(key);

  if (cached) {
    return JSON.parse(cached);
  }

  const product = await db.getProduct(id);

  await redis.set(
    key,
    JSON.stringify(product),
    { EX: 300 }
  );

  return product;
}`
          }
        },
        {
          tag: 'tecnica', label: 'Simule', title: 'Hits, misses e TTL',
          text: '<p>Faça o GET algumas vezes e compare 120 ms do banco com 2 ms do Redis. Depois atualize o produto e veja a invalidação.</p>',
          scene: { type: 'widget', name: 'cacheAside' }
        },
        {
          tag: 'solucao', label: 'Invalidação', title: 'Remover o dado antigo depois de atualizar',
          text: '<p>Quando o produto for atualizado, remova a informação antiga do cache <strong>depois</strong> da atualização do banco. A próxima leitura busca o valor novo.</p>',
          tip: { title: 'Atenção', text: 'Em sistemas distribuídos, essa estratégia simples ainda pode ter janelas de inconsistência e precisar de mecanismos adicionais.' },
          scene: {
            type: 'code', lang: 'js', hl: [2],
            code: `await db.updateProduct(id, data);
await redis.del(\`product:\${id}\`);`
          }
        },
        {
          tag: 'pegadinha', label: 'Problemas', title: 'Problemas comuns de cache',
          text: '<p>Soluções incluem <strong>TTL com aleatoriedade</strong>, <strong>locks por chave</strong>, <strong>cache negativo</strong> e <strong>atualização antecipada</strong>.</p>',
          scene: {
            type: 'table', head: ['Problema', 'Explicação'],
            rows: [
              ['Stale Data', 'Cache contém informações desatualizadas'],
              ['Cache Stampede', 'Muitas requisições consultam o banco simultaneamente quando o cache expira'],
              ['Cache Penetration', 'Requisições repetidas para recursos inexistentes chegam ao banco'],
              ['Cache Avalanche', 'Muitas chaves expiram juntas, sobrecarregando o banco']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Cache Aside, TTL e fonte da verdade',
          text: '<p>Fale da estratégia, do TTL e da invalidação. Termine dizendo o que fica fora do cache: saldo e estoque são lidos do banco.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], good: ['db'], badges: { db: 'saldo e estoque aqui' } }
        }
      ],
      answer: 'Utilizaria Redis com a estratégia Cache Aside para dados frequentemente consultados. Definiria um TTL adequado e uma estratégia de invalidação. Para informações críticas, como saldo e estoque, manteria o banco como fonte da verdade.',
      quiz: {"q": "O preço de um produto mudou, mas a página mostra o valor antigo por 5 minutos. Qual a causa provável e a correção?", "options": ["O índice do banco está desatualizado; rodar REINDEX", "O Redis perdeu os dados; aumentar a memória", "A chave do Cache Aside não foi invalidada; apagar product:id depois de gravar no banco", "O TTL está curto demais; aumentar para 1 hora"], "answer": 2, "why": "No Cache Aside a chave continua válida até expirar. Depois de gravar no banco, apague a chave para que a próxima leitura busque o dado novo."},
      deep: [
        { type: 'note', tone: 'orange', title: 'Pergunta do simulado', html: '<strong>Por que não utilizar Redis para tudo?</strong> Redis é excelente para dados de acesso rápido, mas é preciso considerar persistência, consistência, consumo de memória e o papel do banco como fonte da verdade.' }
      ]
    },

    /* ------------------------------------------------------------------ 1.10 */
    {
      id: 'escalabilidade',
      title: 'Escalabilidade horizontal e vertical',
      en: 'Scale Up · Scale Out',
      subtitle: 'A capacidade de um sistema suportar o aumento da demanda.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'A diferença entre scale up e scale out',
        'O que significa uma aplicação stateless',
        'Onde guardar sessões quando existem várias instâncias',
        'Por que começar avaliando otimização e escala vertical'
      ],
      diagram: {
        w: 820, h: 380,
        nodes: [
          { id: 'users', x: 90, y: 190, label: 'Usuários', sub: 'crescendo', icon: 'users' },
          { id: 'lb', x: 290, y: 190, label: 'Load Balancer', icon: 'split', tone: 'violet' },
          { id: 'a', x: 510, y: 80, label: 'Instância A', sub: 'stateless', icon: 'server', tone: 'green' },
          { id: 'b', x: 510, y: 190, label: 'Instância B', sub: 'stateless', icon: 'server', tone: 'green' },
          { id: 'c', x: 510, y: 300, label: 'Instância C', sub: 'stateless', icon: 'server', tone: 'green' },
          { id: 'redis', x: 730, y: 130, label: 'Redis', sub: 'sessões', icon: 'cache', tone: 'rust' },
          { id: 'db', x: 730, y: 260, label: 'PostgreSQL', sub: 'compartilhado', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'users', to: 'lb' },
          { id: 'e2', from: 'lb', to: 'a' },
          { id: 'e3', from: 'lb', to: 'b' },
          { id: 'e4', from: 'lb', to: 'c' },
          { id: 'e5', from: 'a', to: 'redis' },
          { id: 'e6', from: 'c', to: 'db' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Mais demanda', title: 'O sistema precisa aguentar mais',
          text: '<p>Escalabilidade é a capacidade de um sistema suportar o <strong>aumento da demanda</strong>. Existem dois caminhos: deixar a máquina maior ou colocar mais máquinas.</p>',
          scene: { type: 'diagram', on: ['users'], badges: { users: 'mais acessos' } }
        },
        {
          tag: 'comparar', label: 'Vertical x Horizontal', title: 'Scale Up ou Scale Out',
          text: '<p><strong>Vertical</strong> é aumentar os recursos de uma instância. <strong>Horizontal</strong> é adicionar instâncias.</p>',
          scene: {
            type: 'table', head: ['Vertical', 'Horizontal'],
            rows: [
              ['Aumentar CPU e memória', 'Adicionar novas instâncias'],
              ['Mais simples de implementar', 'Maior capacidade de crescimento'],
              ['Possui limite físico', 'Maior complexidade operacional'],
              ['Pode manter ponto único de falha', 'Pode oferecer alta disponibilidade']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Scale Out', title: 'Várias instâncias atrás do balanceador',
          text: '<p>Na escala horizontal, o Load Balancer distribui o tráfego entre instâncias iguais. Se uma cair, as outras continuam atendendo.</p><p>Repare nas setas acesas saindo do Load Balancer: cada requisição pode cair em qualquer uma das três instâncias.</p>',
          scene: { type: 'diagram', on: ['users', 'lb', 'a', 'b', 'c'], flow: ['e1', 'e2', 'e3', 'e4'] }
        },
        {
          tag: 'conceito', label: 'Stateless', title: 'Nenhum estado preso na instância',
          text: '<p>Uma aplicação <strong>stateless</strong> não depende de informações guardadas só na memória de uma instância entre requisições.</p><p>Se o usuário se autenticou na instância A, precisa conseguir fazer a próxima requisição na instância B. Use <strong>JWT</strong>, <strong>sessões compartilhadas no Redis</strong> ou persistência no banco.</p>',
          scene: { type: 'diagram', on: ['a', 'b', 'redis', 'db', 'c'], flow: ['e5', 'e6'], badges: { a: 'login na A', b: 'request na B' } }
        },
        {
          tag: 'trade', label: 'Antes de escalar', title: 'Comece pelo mais simples',
          text: '<p>Primeiro avalie se o problema se resolve com <strong>otimização da aplicação</strong> ou escala vertical. A horizontal traz mais capacidade, mas também mais peças para operar.</p>',
          scene: {
            type: 'flow', dir: 'row',
            items: [
              { t: 'Otimizar', s: 'queries, índices, código', tone: 'mint' },
              { t: 'Escala vertical', s: 'mais CPU e memória', tone: 'blue' },
              { t: 'Escala horizontal', s: 'stateless + LB', tone: 'green' },
              { t: 'Estado compartilhado', s: 'Redis e banco', tone: 'violet' }
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Mostre a ordem de decisão',
          text: '<p>Comece pela opção barata e explique quando ela deixa de bastar. Depois descreva a arquitetura horizontal completa.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6'] }
        }
      ],
      answer: 'Inicialmente avaliaria se o problema pode ser resolvido com escalabilidade vertical ou otimização da aplicação. Para suportar crescimento contínuo, adotaria escalabilidade horizontal com instâncias stateless, Load Balancer e armazenamento compartilhado.',
      quiz: {"q": "Você colocou 3 instâncias atrás do Load Balancer e os usuários começaram a ser deslogados aleatoriamente. Por quê?", "options": ["O Load Balancer está com defeito", "A sessão estava na memória de uma instância: a API não era stateless", "Faltou aumentar a CPU de cada instância", "O banco não suporta três conexões"], "answer": 1, "why": "Escalar horizontalmente exige instâncias stateless: sessão no Redis, JWT ou banco. Com sessão em memória, a requisição que cai em outra instância não encontra o usuário."},
    },

    /* ------------------------------------------------------------------ 1.11 */
    {
      id: 'load-balancer',
      title: 'Load Balancer',
      subtitle: 'Distribuir o tráfego entre diferentes instâncias da aplicação.',
      level: 'Base',
      minutes: 5,
      learn: [
        'As estratégias de distribuição mais comuns',
        'Para que serve o health check',
        'Exemplos de balanceadores: ALB, Nginx, HAProxy'
      ],
      diagram: {
        w: 660, h: 360,
        nodes: [
          { id: 'cli', x: 100, y: 180, label: 'Clientes', icon: 'users' },
          { id: 'lb', x: 320, y: 180, label: 'AWS ALB', sub: 'health check', icon: 'split', tone: 'violet' },
          { id: 'i1', x: 540, y: 80, label: 'API 1', sub: 'saudável', icon: 'server', tone: 'green' },
          { id: 'i2', x: 540, y: 180, label: 'API 2', sub: 'saudável', icon: 'server', tone: 'green' },
          { id: 'i3', x: 540, y: 280, label: 'API 3', sub: 'falhou', icon: 'server', tone: 'rust' }
        ],
        edges: [
          { id: 'e1', from: 'cli', to: 'lb' },
          { id: 'e2', from: 'lb', to: 'i1' },
          { id: 'e3', from: 'lb', to: 'i2' },
          { id: 'e4', from: 'lb', to: 'i3' }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'O que faz', title: 'Um endereço, várias instâncias',
          text: '<p>Um Load Balancer <strong>distribui o tráfego</strong> entre diferentes instâncias da aplicação. O cliente fala com um único endereço e não sabe quantas instâncias existem atrás.</p><p>As setas acesas mostram o Load Balancer espalhando as requisições entre as instâncias.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'] }
        },
        {
          tag: 'tecnica', label: 'Estratégias', title: 'Como escolher a próxima instância',
          text: '<p>Round Robin é simples. Least Connections lida melhor com requisições de duração variada.</p>',
          scene: {
            type: 'table', head: ['Estratégia', 'Como funciona'],
            rows: [
              ['Round Robin', 'Distribui requisições sequencialmente'],
              ['Least Connections', 'Prioriza instâncias com menos conexões'],
              ['Weighted Round Robin', 'Distribui conforme pesos definidos'],
              ['Health Check', 'Identifica instâncias indisponíveis']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Simule', title: 'Round Robin x Least Connections',
          text: '<p>A API 1 é mais lenta na simulação. Envie requisições nos dois modos e compare a distribuição. Clique numa instância para derrubá-la.</p>',
          scene: { type: 'widget', name: 'loadBalancer' }
        },
        {
          tag: 'solucao', label: 'Health check', title: 'Tirar do ar quem não responde',
          text: '<p>O balanceador consulta periodicamente uma rota de saúde de cada instância. A que falha deixa de receber tráfego até voltar.</p><p>Repare na seta vermelha: a instância que falhou no health check deixa de receber tráfego.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], fail: ['e4'], bad: ['i3'], badges: { i3: 'health check falhou' } }
        },
        {
          tag: 'comparar', label: 'Ferramentas', title: 'Exemplos de mercado',
          text: '<p>Na AWS, o ALB se integra ao auto scaling: novas instâncias entram no balanceamento sozinhas.</p>',
          scene: {
            type: 'flow', dir: 'row',
            items: [
              { t: 'AWS ALB', s: 'gerenciado na AWS', tone: 'violet' },
              { t: 'Nginx', s: 'proxy reverso', tone: 'green' },
              { t: 'HAProxy', s: 'alta performance', tone: 'blue' }
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Distribuição, disponibilidade, auto scaling',
          text: '<p>Cite os dois benefícios (uso de recursos e disponibilidade) e as duas configurações que você faria: health checks e auto scaling.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], good: ['i1', 'i2'] }
        }
      ],
      answer: 'Utilizaria um Load Balancer para distribuir as requisições entre múltiplas instâncias, garantindo melhor utilização dos recursos e maior disponibilidade. Configuraria health checks e, conforme a demanda, políticas de auto scaling.',
      quiz: {"q": "Uma instância travou, mas o processo continua de pé. Como o Load Balancer para de mandar tráfego para ela?", "options": ["Ele percebe sozinho, porque o processo ainda responde a ping", "O Round Robin pula automaticamente as instâncias lentas", "Só removendo a instância manualmente", "Com health check que testa um endpoint real e tira a instância do pool quando falha"], "answer": 3, "why": "O health check periódico detecta a instância doente mesmo com o processo de pé. Round Robin distribui pela ordem e não avalia a saúde."},
    },

    /* ------------------------------------------------------------------ 1.12 */
    {
      id: 'microsservicos',
      title: 'Microsserviços vs. Monolito',
      subtitle: 'Avaliar complexidade, custo operacional, escala e independência antes de dividir.',
      level: 'Sênior',
      minutes: 7,
      learn: [
        'O que é um monolito modular',
        'O que muda quando cada serviço tem dados próprios',
        'Os custos escondidos dos microsserviços',
        'Quando faz sentido extrair um módulo'
      ],
      diagram: {
        w: 820, h: 380,
        groups: [
          { x: 20, y: 40, w: 370, h: 330, label: 'Monolito modular · uma aplicação Node.js' },
          { x: 420, y: 40, w: 380, h: 330, label: 'Microsserviços' }
        ],
        nodes: [
          { id: 'm1', x: 110, y: 110, label: 'Usuários', icon: 'users', tone: 'green' },
          { id: 'm2', x: 290, y: 110, label: 'Produtos', icon: 'box', tone: 'green' },
          { id: 'm3', x: 110, y: 210, label: 'Pedidos', icon: 'list', tone: 'green' },
          { id: 'm4', x: 290, y: 210, label: 'Pagamentos', icon: 'card', tone: 'green' },
          { id: 'mdb', x: 200, y: 315, label: 'Banco compartilhado', icon: 'database', tone: 'blue' },
          { id: 's1', x: 520, y: 110, label: 'Usuários', sub: 'dados próprios', icon: 'users', tone: 'violet' },
          { id: 's2', x: 700, y: 110, label: 'Produtos', sub: 'dados próprios', icon: 'box', tone: 'violet' },
          { id: 's3', x: 520, y: 260, label: 'Pedidos', sub: 'dados próprios', icon: 'list', tone: 'violet' },
          { id: 's4', x: 700, y: 260, label: 'Pagamentos', sub: 'dados próprios', icon: 'card', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'm3', to: 'mdb' },
          { id: 'e2', from: 'm4', to: 'mdb' },
          { id: 'e3', from: 's3', to: 's4' },
          { id: 'e4', from: 's3', to: 's1', label: 'rede' }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'Monolito', title: 'Uma unidade de deploy, módulos por dentro',
          text: '<p>No <strong>monolito</strong>, toda a aplicação é implantada como uma unidade, embora internamente possa ser dividida em módulos.</p><p>Os módulos conversam por chamadas locais e compartilham o banco.</p>',
          scene: { type: 'diagram', on: ['m1', 'm2', 'm3', 'm4', 'mdb'], flow: ['e1', 'e2'] }
        },
        {
          tag: 'conceito', label: 'Microsserviços', title: 'Serviços independentes com dados próprios',
          text: '<p>Nos <strong>microsserviços</strong>, a aplicação é dividida em serviços independentes, normalmente separados por responsabilidades de negócio. Cada um tem seus próprios dados.</p>',
          scene: { type: 'diagram', on: ['s1', 's2', 's3', 's4'], flow: ['e3', 'e4'] }
        },
        {
          tag: 'comparar', label: 'Diferenças', title: 'O que muda na prática',
          text: '<p>Microsserviços trocam simplicidade por independência.</p>',
          scene: {
            type: 'table', head: ['Monolito', 'Microsserviços'],
            rows: [
              ['Deploy centralizado', 'Deploy independente'],
              ['Comunicação local', 'Comunicação via rede'],
              ['Transações mais simples', 'Transações distribuídas mais complexas'],
              ['Menor custo operacional inicial', 'Maior custo operacional'],
              ['Escala a aplicação inteira', 'Permite escalar serviços específicos']
            ]
          }
        },
        {
          tag: 'trade', label: 'Custo', title: 'A rede entra no meio de tudo',
          text: '<p>Um pedido que antes era uma transação no mesmo banco agora envolve chamadas pela rede, que podem falhar, e transações distribuídas. Isso exige observabilidade, retries e padrões como <a href="#saga">Saga</a>.</p>',
          scene: { type: 'diagram', on: ['s3', 's4', 's1'], fail: ['e3'], badges: { s3: 'transação distribuída' } }
        },
        {
          tag: 'solucao', label: 'Comece modular', title: 'Extrair quando houver motivo',
          text: '<p>Comece com um <strong>monolito modular</strong> com responsabilidades bem definidas. Extraia um módulo quando surgir uma necessidade real.</p>',
          scene: {
            type: 'flow', dir: 'row',
            items: [
              { t: 'Monolito modular', s: 'responsabilidades claras', tone: 'green' },
              { t: 'Necessidade real', s: 'escala independente, autonomia de equipes, isolamento de falhas', tone: 'orange' },
              { t: 'Extrair o módulo', s: 'virar microsserviço', tone: 'violet' }
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Não escolha pela moda',
          text: '<p>Essa resposta demonstra que você entende os custos arquiteturais e não escolhe uma tecnologia apenas porque está popular.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], good: ['mdb'] }
        }
      ],
      answer: 'Não começaria necessariamente com microsserviços. Priorizaria um monolito modular, com responsabilidades bem definidas. Conforme surgissem necessidades de escalabilidade independente, autonomia de equipes ou isolamento de falhas, avaliaria a extração de determinados módulos para microsserviços.',
      quiz: {"q": "Time de 6 pessoas, produto novo e domínio ainda mudando. Qual arquitetura inicial você defende?", "options": ["Monolito modular com fronteiras claras, extraindo serviços quando houver necessidade real", "Microsserviços desde o início, um por entidade", "Um único arquivo com todas as rotas, sem módulos", "Uma função serverless por endpoint, obrigatoriamente"], "answer": 0, "why": "Microsserviços trazem custo de rede, observabilidade e transações distribuídas. Com time pequeno e domínio instável, o monolito modular entrega mais rápido e permite extrair serviços depois."},
      deep: [
        { type: 'note', tone: 'orange', title: 'Pergunta do simulado', html: '<strong>Quando escolher microsserviços?</strong> Quando a necessidade de autonomia, escalabilidade independente ou isolamento justificar os custos de comunicação, observabilidade e operação distribuída.' }
      ]
    },

    /* ------------------------------------------------------------------ 1.13 */
    {
      id: 'consistencia-eventual',
      title: 'Consistência eventual',
      en: 'Eventual Consistency',
      subtitle: 'Serviços podem divergir por um tempo e convergir quando as atualizações forem processadas.',
      level: 'Sênior',
      minutes: 5,
      learn: [
        'O que é um estado temporariamente diferente',
        'Onde a consistência eventual é aceitável',
        'Onde é preciso consistência forte',
        'Quais mecanismos fazem os dados convergirem'
      ],
      diagram: {
        w: 700, h: 320,
        nodes: [
          { id: 'pay', x: 120, y: 160, label: 'Pagamentos', sub: 'confirmou', icon: 'card', tone: 'green' },
          { id: 'bus', x: 350, y: 160, label: 'Broker', sub: 'evento', icon: 'queue', tone: 'orange' },
          { id: 'ord', x: 580, y: 160, label: 'Pedidos', sub: 'aguardando', icon: 'list', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'pay', to: 'bus', label: 'payment.paid' },
          { id: 'e2', from: 'bus', to: 'ord', label: 'entrega' }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'Divergência', title: 'Dois serviços, duas versões da verdade',
          text: '<p>Em sistemas distribuídos, serviços diferentes podem apresentar <strong>estados temporariamente diferentes</strong>.</p><p>O serviço de pagamento confirmou a compra, mas o serviço de pedidos ainda aguarda o evento de confirmação.</p>',
          scene: { type: 'diagram', on: ['pay', 'ord'], badges: { pay: 'pago', ord: 'pendente' } }
        },
        {
          tag: 'conceito', label: 'Converge', title: 'O evento chega e os estados se alinham',
          text: '<p>Quando o evento é processado, os dois serviços passam a concordar. O sistema <strong>converge</strong>.</p><p>Acompanhe a seta acesa: o evento sai do pagamento, passa pelo barramento e chega aos pedidos, que então convergem.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], good: ['ord'], badges: { ord: 'pago (depois)' } }
        },
        {
          tag: 'comparar', label: 'Onde aceitar', title: 'Atraso tolerável ou não?',
          text: '<p>A pergunta é: o negócio aceita alguns segundos de divergência?</p>',
          scene: {
            type: 'compare',
            left: { title: 'Aceita consistência eventual', tone: 'green', icon: 'check', items: ['Notificações', 'Relatórios', 'Sincronização de catálogos', 'Atualização de status'] },
            right: { title: 'Precisa de garantias fortes', tone: 'rust', icon: 'lock', items: ['Reserva de estoque', 'Movimentação de saldo', 'Regras de negócio críticas'] }
          }
        },
        {
          tag: 'tecnica', label: 'Mecanismos', title: 'O que garante a convergência',
          text: '<p>Convergir não acontece sozinho. Eventos podem falhar ou chegar duplicados.</p>',
          scene: {
            type: 'flow', dir: 'row',
            items: [
              { t: 'Retry', s: 'reentregar eventos', tone: 'blue' },
              { t: 'Reconciliação', s: 'comparar e corrigir', tone: 'orange' },
              { t: 'Idempotência', s: 'processar duplicados sem efeito', tone: 'green' }
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Eventual onde pode, forte onde precisa',
          text: '<p>Mostre que você decide por operação: consistência forte dentro do domínio dono do dado crítico, consistência eventual no resto.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'] }
        }
      ],
      answer: 'Utilizaria consistência eventual em operações que toleram um atraso temporário na sincronização. Em operações críticas, priorizaria consistência forte dentro do domínio responsável pelos dados. Também implementaria mecanismos de retry, reconciliação e processamento idempotente.',
      quiz: {"q": "Em qual destes casos a consistência eventual NÃO é aceitável?", "options": ["Atualizar o contador de curtidas de um post", "Debitar o saldo de uma conta numa transferência", "Sincronizar o catálogo com o mecanismo de busca", "Enviar o e-mail de confirmação do pedido"], "answer": 1, "why": "Movimentação de saldo precisa de consistência forte dentro do serviço dono do dado. Curtidas, busca e e-mail toleram alguns segundos de atraso."},
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Veja <a href="#teorema-cap">Teorema CAP</a> e <a href="#saga">Saga Pattern</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ 1.14 */
    {
      id: 'transactional-outbox',
      title: 'Transactional Outbox',
      subtitle: 'Salvar a entidade e o evento na mesma transação para nunca perder um evento.',
      level: 'Sênior',
      minutes: 9,
      learn: [
        'O que é o problema de dual write',
        'Por que inverter a ordem não resolve',
        'Como salvar pedido e evento juntos com Prisma',
        'Como o worker relay publica os eventos',
        'Por que os consumidores continuam precisando ser idempotentes'
      ],
      diagram: {
        w: 860, h: 360,
        groups: [
          { x: 250, y: 64, w: 140, h: 250, label: 'Mesma transação' }
        ],
        nodes: [
          { id: 'api', x: 100, y: 190, label: 'API', sub: 'createOrder', icon: 'server', tone: 'green' },
          { id: 'orders', x: 320, y: 120, label: 'orders', sub: 'tabela', icon: 'database', tone: 'blue' },
          { id: 'outbox', x: 320, y: 270, label: 'outbox', sub: 'PENDING', icon: 'inbox', tone: 'blue' },
          { id: 'relay', x: 530, y: 270, label: 'Worker relay', sub: 'publica pendentes', icon: 'cog', tone: 'mint' },
          { id: 'broker', x: 760, y: 270, label: 'Broker', sub: 'fila / tópico', icon: 'queue', tone: 'orange' },
          { id: 'cons', x: 760, y: 120, label: 'Consumidores', sub: 'idempotentes', icon: 'users', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'api', to: 'orders', label: 'INSERT' },
          { id: 'e2', from: 'api', to: 'outbox', label: 'INSERT' },
          { id: 'e3', from: 'outbox', to: 'relay', label: 'lê' },
          { id: 'e4', from: 'relay', to: 'broker', label: 'envia' },
          { id: 'e5', from: 'broker', to: 'cons', label: 'evento' },
          { id: 'e7', from: 'api', to: 'broker', label: 'publish', curve: -80 }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Dual write', title: 'Salvar no banco e publicar na fila',
          text: '<p>Você precisa salvar um pedido no banco e publicar um evento numa fila. São <strong>duas escritas em sistemas diferentes</strong>, sem transação em comum.</p>',
          tip: { title: 'Bom saber', text: 'Esse é um padrão muito interessante para entrevistas de nível Sênior.' },
          scene: {
            type: 'code', lang: 'js', hl: [1, 2],
            code: `await db.createOrder(order);
await queue.publish('order-created', order);`
          }
        },
        {
          tag: 'problema', label: 'A falha', title: 'O pedido existe, o evento não',
          text: '<p>O pedido é salvo, mas a publicação na fila falha. Os outros serviços <strong>nunca recebem o evento</strong>: nada de e-mail, nota fiscal ou reserva.</p>',
          scene: { type: 'diagram', on: ['api', 'orders', 'broker'], flow: ['e1'], fail: ['e7'], badges: { orders: 'pedido salvo', broker: 'evento perdido' } }
        },
        {
          tag: 'pegadinha', label: 'Inverter?', title: 'Inverter a ordem também não resolve',
          text: '<p>Publicar primeiro e salvar depois só troca o problema de lugar: o evento pode ser publicado e a gravação no banco falhar.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Salva → publica', tone: 'rust', icon: 'x', items: ['Pedido existe no banco', 'Publicação falha', 'Ninguém fica sabendo do pedido'] },
            right: { title: 'Publica → salva', tone: 'rust', icon: 'x', items: ['Evento já foi publicado', 'Gravação no banco falha', 'Serviços reagem a um pedido inexistente'] }
          }
        },
        {
          tag: 'solucao', label: 'Mesma transação', title: 'Pedido e evento juntos no banco',
          text: '<p>Salve o pedido e o evento numa tabela <strong>outbox</strong> dentro da <strong>mesma transação</strong>. Ou os dois existem, ou nenhum existe.</p>',
          scene: { type: 'diagram', on: ['api', 'orders', 'outbox'], flow: ['e1', 'e2'], badges: { outbox: 'status PENDING' } }
        },
        {
          tag: 'tecnica', label: 'Prisma', title: 'Exemplo com Prisma',
          text: '<p>As duas gravações usam o mesmo <code>tx</code>. Se qualquer uma falhar, a transação inteira é revertida.</p>',
          scene: {
            type: 'code', lang: 'js', hl: [1, 6, 7, 8, 9, 10],
            code: `await prisma.$transaction(async (tx) => {
  const order = await tx.order.create({
    data: orderData
  });

  await tx.outbox.create({
    data: {
      type: 'ORDER_CREATED',
      payload: { orderId: order.id },
      status: 'PENDING'
    }
  });
});`
          }
        },
        {
          tag: 'tecnica', label: 'Relay', title: 'Um worker publica os pendentes',
          text: '<p>Depois, um worker consulta os eventos pendentes, publica na fila e marca os eventos como publicados <strong>após a confirmação do broker</strong>.</p>',
          scene: { type: 'diagram', on: ['outbox', 'relay', 'broker', 'cons'], flow: ['e3', 'e4', 'e5'], badges: { outbox: 'PENDING → PUBLISHED' } }
        },
        {
          tag: 'pegadinha', label: 'Duplicatas', title: 'O evento pode sair duas vezes',
          text: '<p>Se o worker falhar depois de publicar, mas antes de atualizar o status, o evento será publicado de novo. Por isso os consumidores ainda precisam ser <a href="#idempotencia">idempotentes</a>.</p>',
          scene: { type: 'diagram', on: ['relay', 'broker', 'cons'], flow: ['e4', 'e5'], badges: { relay: 'caiu antes do UPDATE', cons: 'recebe 2 vezes' } }
        },
        {
          tag: "tecnica", label: "Linha do tempo", title: "Do commit ao consumidor, com uma falha no meio",
          text: "<p>Leia de cima para baixo e da esquerda para a direita. O pedido e o evento entram na <strong>mesma transação</strong> (faixa do PostgreSQL). Só depois o relay busca o que está <code>PENDING</code> e publica.</p><p>Repare no ponto vermelho: o relay cai depois de publicar e antes de marcar <code>PUBLISHED</code>. Ao voltar, publica de novo. O consumidor não quebra porque guarda o <code>event_id</code> e ignora o repetido.</p>",
          scene: {"type": "seq", "unit": "ms", "tmax": 100, "note": "o relay cai entre publicar e marcar, e o evento sai duas vezes", "lanes": [{"id": "db", "label": "PostgreSQL", "sub": "orders + outbox"}, {"id": "relay", "label": "Relay", "sub": "worker da outbox"}, {"id": "broker", "label": "Broker"}, {"id": "cons", "label": "Consumidor", "sub": "estoque"}], "items": [{"type": "span", "lane": "db", "from": 0, "to": 14, "label": "TX: pedido + outbox", "tone": "info"}, {"type": "dot", "lane": "db", "at": 16, "label": "PENDING", "tone": "muted"}, {"type": "msg", "from": "relay", "to": "db", "at": 24, "at2": 26, "label": "busca PENDING", "tone": "info"}, {"type": "msg", "from": "relay", "to": "broker", "at": 32, "at2": 34, "label": "publica", "tone": "info"}, {"type": "msg", "from": "broker", "to": "cons", "at": 38, "at2": 40, "label": "ORDER_CREATED", "tone": "info"}, {"type": "dot", "lane": "relay", "at": 42, "label": "cai antes de marcar", "tone": "err"}, {"type": "msg", "from": "relay", "to": "broker", "at": 60, "at2": 62, "label": "publica de novo", "tone": "warn"}, {"type": "msg", "from": "broker", "to": "cons", "at": 66, "at2": 68, "label": "evento repetido", "tone": "warn"}, {"type": "dot", "lane": "cons", "at": 74, "label": "event_id já visto: ignora", "tone": "ok"}, {"type": "msg", "from": "relay", "to": "db", "at": 84, "at2": 86, "label": "PUBLISHED", "tone": "ok"}]}
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Dual write, mesma transação, idempotência',
          text: '<p>Nomeie o problema (dual write), descreva a solução em duas partes (mesma transação + processo separado) e termine com o efeito colateral (publicação duplicada) e como você lida com ele.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4', 'e5'], good: ['cons'] }
        }
      ],
      answer: 'Utilizaria Transactional Outbox para resolver o problema de dual write entre o banco e o broker de mensagens. Persistiria a entidade e o evento na mesma transação e utilizaria um processo separado para publicar os eventos. Como pode haver publicações duplicadas, garantiria idempotência nos consumidores.',
      quiz: {"q": "O pedido foi salvo, mas a publicação no broker falhou e o estoque nunca soube da venda. Qual padrão evita isso?", "options": ["Publicar no broker antes de salvar no banco", "Fazer retry da publicação dentro da requisição HTTP", "Gravar pedido e evento na tabela outbox na mesma transação e publicar depois por um relay", "Usar um lock distribuído entre o banco e o broker"], "answer": 2, "why": "A outbox transforma as duas escritas em uma só transação. O relay publica depois e pode repetir, então o consumidor precisa ser idempotente. Inverter a ordem só troca qual lado fica inconsistente."},
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'O outbox aparece no cenário de <a href="#checkout">Checkout e pagamentos</a>. Em fluxos entre vários serviços, combine com <a href="#saga">Saga Pattern</a>.' }
      ]
    }
  ]
});
