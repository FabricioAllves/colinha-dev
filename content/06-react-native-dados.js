COURSE.add({
  id: 'rn-dados', order: 9, num: '09',
  title: 'React Native: dados, segurança e entrega',
  icon: 'phone',
  blurb: 'Offline-first, tokens no lugar certo, push notifications, releases com OTA e um cenário completo de app sem internet.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'rn-offline',
      title: 'Offline-first',
      en: 'Offline-first apps',
      subtitle: 'O usuário entra no metrô sem sinal. O app precisa continuar funcionando e não pode perder nem duplicar nada.',
      level: 'Pleno',
      minutes: 9,
      learn: [
        'Por que a interface deve ler do armazenamento local',
        'Quando usar MMKV, SQLite, WatermelonDB ou AsyncStorage',
        'Como montar uma fila local de mutações com Idempotency-Key',
        'Como sincronizar ao reconectar e tratar conflitos'
      ],
      diagram: {
        w: 720, h: 360,
        nodes: [
          { id: 'ui', x: 110, y: 90, label: 'Tela do app', sub: 'React Native', icon: 'phone' },
          { id: 'netinfo', x: 110, y: 270, label: 'NetInfo', sub: 'online / offline', icon: 'activity', tone: 'violet' },
          { id: 'queue', x: 360, y: 90, label: 'Fila local', sub: 'mutações · MMKV', icon: 'queue', tone: 'orange' },
          { id: 'cache', x: 360, y: 270, label: 'Cache local', sub: 'SQLite / TanStack', icon: 'database', tone: 'blue' },
          { id: 'api', x: 600, y: 90, label: 'API Node.js', sub: 'POST /sync', icon: 'server', tone: 'green' },
          { id: 'db', x: 600, y: 270, label: 'PostgreSQL', sub: 'fonte da verdade', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'ui', to: 'queue', label: 'grava' },
          { id: 'e2', from: 'ui', to: 'cache', label: 'lê primeiro' },
          { id: 'e3', from: 'queue', to: 'api', label: 'sync' },
          { id: 'e4', from: 'api', to: 'db', label: 'transação' },
          { id: 'e5', from: 'api', to: 'cache', label: 'resposta' },
          { id: 'e6', from: 'netinfo', to: 'ui', label: 'online?' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Sem sinal', title: 'A rede some no meio do uso',
          text: '<p>A seta vermelha da Fila local até a API mostra a requisição que não sai. No celular, ficar sem conexão é normal: metrô, elevador, estrada. Se cada tela depende de uma chamada HTTP, o app mostra um spinner eterno ou perde o que o usuário digitou.</p><p>A pergunta de entrevista costuma ser: <strong>como o app continua útil sem internet e sincroniza depois sem duplicar nada?</strong></p>',
          scene: { type: 'diagram', on: ['ui', 'netinfo', 'queue', 'api'], fail: ['e3'], badges: { netinfo: 'offline' } }
        },
        {
          tag: 'conceito', label: 'Offline-first', title: 'A interface lê do que está no aparelho',
          text: '<p>Siga as setas: a Tela do app lê do Cache local, e a API só atualiza esse cache. No modelo <strong>offline-first</strong>, a tela sempre lê do armazenamento local. A rede só atualiza esse armazenamento quando estiver disponível.</p><p>Assim o app abre rápido, funciona sem sinal e mostra dados que podem estar um pouco antigos, em vez de não mostrar nada.</p>',
          tip: { title: 'Bom saber', text: 'É a mesma ideia de <a href="#consistencia-eventual">consistência eventual</a>: o aparelho e o servidor convergem depois.' },
          scene: { type: 'diagram', on: ['ui', 'cache', 'api'], flow: ['e2', 'e5'] }
        },
        {
          tag: 'tecnica', label: 'Onde guardar', title: 'Escolha o armazenamento pelo tipo de dado',
          text: '<p>Não existe um armazenamento único para tudo. Chave-valor pequeno e consultas relacionais pedem ferramentas diferentes.</p><p>Tokens e segredos não entram nesta tabela: eles vão para o armazenamento seguro.</p>',
          scene: {
            type: 'table', head: ['Opção', 'Bom para', 'Cuidado'],
            rows: [
              ['MMKV', 'Chave-valor rápido e síncrono: preferências, fila de mutações', 'Não é banco relacional'],
              ['SQLite (op-sqlite, expo-sqlite)', 'Muitos registros, filtros e consultas', 'Você cuida do schema e das migrações'],
              ['WatermelonDB', 'Milhares de registros com sincronização', 'Mais uma camada para aprender'],
              ['TanStack Query + persistência', 'Cache de server state entre aberturas do app', 'É cache, não fonte da verdade'],
              ['AsyncStorage', 'Dados simples e pequenos', 'Assíncrono, mais lento e sem criptografia']
            ], hl: [0, 1]
          }
        },
        {
          tag: 'solucao', label: 'Fila local', title: 'Escritas viram uma fila de mutações',
          text: '<p>Quando o usuário cria ou altera algo sem rede, o app grava a mudança localmente e coloca uma <strong>mutação</strong> numa fila persistida.</p><p>Cada item recebe uma <strong>Idempotency-Key gerada no aparelho</strong>. Se o envio for repetido, o backend reconhece a chave e não duplica. Teste abaixo: fique offline, crie pedidos e reconecte.</p>',
          scene: { type: 'widget', name: 'offlineSync' }
        },
        {
          tag: 'tecnica', label: 'Sincronizar', title: 'Reconectou: a fila é enviada em ordem',
          text: '<p>Siga as setas acesas: o NetInfo avisa a tela, a Fila local envia para a API e a API grava no PostgreSQL. O app escuta o <code>NetInfo</code>. Quando a conexão volta, ele envia a fila na ordem em que as ações aconteceram, com <a href="#retry-backoff">retry e backoff</a> se a API falhar.</p><p>Só remove um item da fila depois da confirmação do servidor. No backend, a chave tem constraint única, como na lição de <a href="#idempotencia">idempotência</a>.</p>',
          scene: { type: 'diagram', on: ['netinfo', 'ui', 'queue', 'api', 'db'], flow: ['e6', 'e3', 'e4'], badges: { queue: 'Idempotency-Key por item' } }
        },
        {
          tag: 'tecnica', label: 'Linha do tempo', title: 'Offline, reconexão e retry sem duplicar',
          text: '<p>Leia da esquerda para a direita. Dois pedidos são criados sem sinal e ficam na fila local, cada um com a sua chave.</p><p>Quando o NetInfo avisa que a rede voltou, o app envia P1. O servidor grava, mas a resposta se perde. O retry leva a <strong>mesma chave k1</strong>, e o servidor devolve o pedido original em vez de criar outro.</p>',
          scene: {
            type: 'seq', unit: 's', tmax: 190, note: 'o retry usa a mesma chave, então o servidor não duplica',
            lanes: [{ id: 'app', label: 'App', sub: 'fila local' }, { id: 'net', label: 'Rede', sub: 'NetInfo' }, { id: 'api', label: 'API Node.js', sub: 'chave UNIQUE' }],
            items: [
              { type: 'dot', lane: 'app', at: 5, label: 'P1 na fila (k1)', tone: 'info' },
              { type: 'dot', lane: 'app', at: 42, label: 'P2 na fila (k2)', tone: 'info' },
              { type: 'span', lane: 'net', from: 0, to: 58, label: 'sem conexão', tone: 'err' },
              { type: 'dot', lane: 'net', at: 62, label: 'online', tone: 'ok' },
              { type: 'msg', from: 'app', to: 'api', at: 76, at2: 84, label: 'P1 + k1', tone: 'info' },
              { type: 'msg', from: 'api', to: 'app', at: 96, at2: 104, label: 'resposta perdida', tone: 'err' },
              { type: 'msg', from: 'app', to: 'api', at: 130, at2: 138, label: 'retry: P1 + k1', tone: 'warn' },
              { type: 'dot', lane: 'api', at: 142, label: 'k1 existe: 200', tone: 'ok' },
              { type: 'msg', from: 'app', to: 'api', at: 164, at2: 172, label: 'P2 + k2', tone: 'info' },
              { type: 'dot', lane: 'api', at: 178, label: '201', tone: 'ok' }
            ]
          }
        },
        {
          tag: 'pegadinha', label: 'Conflitos', title: 'Duas pessoas editaram o mesmo registro',
          text: '<p>Enquanto o usuário estava offline, outra pessoa alterou o mesmo pedido no servidor. Quem ganha?</p><p>Sobrescrever com a última escrita é simples, mas perde dados em silêncio. Para dados importantes, envie a <strong>versão</strong> em que a edição se baseou e deixe o backend detectar o conflito.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Last-write-wins', tone: 'rust', icon: 'alert', items: ['A última escrita sobrescreve a anterior', 'Simples de implementar', 'Perde edições sem avisar ninguém', 'Aceitável para preferências do usuário'] },
            right: { title: 'Versionamento', tone: 'green', icon: 'check', items: ['Mutação leva <code>baseVersion</code>', 'Versão diferente no banco: <code>409 Conflict</code>', 'Backend devolve o estado atual', 'Regra de negócio ou o usuário resolve'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'O roteiro em cinco passos',
          text: '<p>Explique o fluxo completo e cite o trade-off: mais código no app e no backend em troca de uma experiência que não quebra sem sinal.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'Ler do local', s: 'cache ou SQLite', tone: 'blue' },
              { t: 'Gravar + fila', s: 'mutação com chave', tone: 'orange' },
              { t: 'Detectar rede', s: 'NetInfo', tone: 'violet' },
              { t: 'Sincronizar', s: 'em ordem, com retry', tone: 'green' },
              { t: 'Resolver conflito', s: 'versão do registro', tone: 'rust' }
            ]
          }
        }
      ],
      quiz: { q: "O app enviou um pedido criado offline, o servidor gravou, mas a resposta se perdeu. No retry, o que evita o pedido duplicado?", options: ["Esperar o NetInfo confirmar a conexão antes de enviar", "Reenviar com a mesma Idempotency-Key gerada no aparelho", "Apagar o item da fila assim que a requisição é enviada", "Gerar uma chave nova a cada tentativa"], answer: 1, why: "A chave, com constraint única no backend, faz o servidor reconhecer o retry e devolver o pedido original. Apagar antes da confirmação perde dados; chave nova a cada tentativa duplica." },
      answer: 'Projetaria o app como offline-first: a interface lê do armazenamento local e a rede apenas atualiza esses dados. Escritas feitas sem conexão iriam para uma fila local persistida, cada uma com uma Idempotency-Key gerada no dispositivo. Ao detectar a reconexão com o NetInfo, sincronizaria a fila em ordem, com retry e backoff, e o backend usaria a chave para não duplicar operações. Para conflitos, enviaria a versão do registro em vez de simplesmente sobrescrever os dados.',
      deep: [
        {
          type: 'code', lang: 'ts', title: 'Fila local de mutações (simplificada)',
          code: `type Mutation = {
  id: string;          // vira a Idempotency-Key
  url: string;
  body: unknown;
  baseVersion?: number;
};

// storage = instância do MMKV (chave-valor síncrono)
const read = (): Mutation[] => JSON.parse(storage.getString('queue') ?? '[]');
const write = (q: Mutation[]) => storage.set('queue', JSON.stringify(q));

export function enqueue(url: string, body: unknown, baseVersion?: number) {
  write([...read(), { id: uuid(), url, body, baseVersion }]);
}

export async function flush() {
  for (const m of read()) {
    const res = await fetch(API + m.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': m.id },
      body: JSON.stringify({ ...m.body as object, baseVersion: m.baseVersion }),
    });
    if (res.ok) write(read().filter(x => x.id !== m.id));
    else if (res.status === 409) await handleConflict(m, await res.json());
    else break; // falha temporária: tenta de novo depois, com backoff
  }
}`, hl: [2, 23, 24, 25]
        },
        {
          type: 'code', lang: 'ts', title: 'TanStack Query sabendo se está online',
          code: `import NetInfo from '@react-native-community/netinfo';
import { onlineManager } from '@tanstack/react-query';

onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((state) => setOnline(!!state.isConnected))
);
// Offline, as queries pausam; ao reconectar, o TanStack Query refaz o fetch.`
        },
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: '<a href="#idempotencia">Idempotência</a>, <a href="#retry-backoff">Retry e Backoff</a>, <a href="#consistencia-eventual">Consistência eventual</a> e o cenário <a href="#rn-cenario-offline">App de entregas offline</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'rn-armazenamento-seguro',
      title: 'Tokens e armazenamento seguro',
      en: 'Secure storage',
      subtitle: 'Onde guardar access token, refresh token e segredos num app que pode ser instalado num aparelho com root.',
      level: 'Pleno',
      minutes: 8,
      learn: [
        'Por que AsyncStorage não serve para tokens',
        'Como Keychain e Keystore protegem dados no aparelho',
        'Como renovar tokens sem disparar vários refresh ao mesmo tempo',
        'Por que segredos de terceiros não podem ir no bundle'
      ],
      diagram: {
        w: 720, h: 360,
        nodes: [
          { id: 'app', x: 120, y: 180, label: 'App (JS)', sub: 'tela de login', icon: 'phone' },
          { id: 'async', x: 380, y: 70, label: 'AsyncStorage', sub: 'texto puro no disco', icon: 'file', tone: 'rust' },
          { id: 'api', x: 600, y: 70, label: 'API de auth', sub: 'Node.js', icon: 'server', tone: 'green' },
          { id: 'secure', x: 360, y: 290, label: 'SecureStore', sub: 'expo-secure-store', icon: 'lock', tone: 'green' },
          { id: 'keychain', x: 600, y: 290, label: 'Keychain / Keystore', sub: 'hardware do aparelho', icon: 'key', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'app', to: 'async', label: 'token' },
          { id: 'e2', from: 'app', to: 'secure', label: 'tokens' },
          { id: 'e3', from: 'secure', to: 'keychain' },
          { id: 'e4', from: 'app', to: 'api', label: 'login', curve: -40 }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Texto puro', title: 'Refresh token salvo no AsyncStorage',
          text: '<p>A seta vermelha mostra o token indo para o AsyncStorage. O <code>AsyncStorage</code> grava os dados <strong>sem criptografia</strong>. Num aparelho com root ou jailbreak, ou num backup mal protegido, o token fica legível.</p><p>Com o refresh token em mãos, alguém consegue gerar novos access tokens por semanas.</p>',
          scene: { type: 'diagram', on: ['app', 'async'], fail: ['e1'], bad: ['async'], badges: { async: 'refresh_token=eyJhbGci…' } }
        },
        {
          tag: 'solucao', label: 'Keychain', title: 'Use o cofre do sistema operacional',
          text: '<p>Siga as setas: App, SecureStore e Keychain/Keystore. O iOS tem o <strong>Keychain</strong> e Android tem o <strong>Keystore</strong>. A chave de criptografia fica protegida pelo sistema, muitas vezes em hardware.</p><p>No React Native, acesse com <code>expo-secure-store</code> ou <code>react-native-keychain</code>.</p>',
          scene: { type: 'diagram', on: ['app', 'secure', 'keychain'], flow: ['e2', 'e3'], good: ['secure'] }
        },
        {
          tag: 'tecnica', label: 'Dois tokens', title: 'Access token curto, refresh token protegido',
          text: '<p>O mesmo desenho da lição de <a href="#jwt-refresh">JWT e Refresh Token</a>, adaptado ao celular.</p><p>A cada renovação o backend emite um refresh token novo e invalida o anterior (<strong>rotação</strong>). Se um token roubado for usado, o backend percebe a reutilização e revoga a sessão.</p>',
          scene: {
            type: 'table', head: ['Token', 'Duração', 'Onde fica no app'],
            rows: [
              ['Access token', 'Curta (minutos)', 'Em memória, enviado no header Authorization'],
              ['Refresh token', 'Longa (dias)', 'SecureStore (Keychain / Keystore), com rotação'],
              ['Chave de API de terceiros', 'Não se aplica', 'No backend. Nunca no app.']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Renovação', title: 'Um único refresh para várias requisições',
          text: '<p>Ao abrir uma tela, cinco requisições podem descobrir ao mesmo tempo que o access token expirou. Se cada uma chamar <code>/auth/refresh</code>, a rotação invalida os tokens umas das outras.</p><p>Guarde a <strong>promise do refresh em andamento</strong> e faça todas esperarem por ela.</p>',
          scene: {
            type: 'code', lang: 'ts',
            code: `let refreshing: Promise<string> | null = null;

export async function getAccessToken() {
  if (accessToken && !isExpired(accessToken)) return accessToken;
  // várias requisições esperam o MESMO refresh
  refreshing ??= refreshTokens().finally(() => { refreshing = null; });
  return refreshing;
}

async function refreshTokens() {
  const refreshToken = await SecureStore.getItemAsync('refresh_token');
  const res = await fetch(\`\${API}/auth/refresh\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) { await logout(); throw new Error('Sessão expirada'); }
  const data = await res.json();
  await SecureStore.setItemAsync('refresh_token', data.refreshToken); // rotação
  accessToken = data.accessToken;
  return accessToken;
}`, hl: [6, 19]
          }
        },
        {
          tag: 'pegadinha', label: 'Segredo no bundle', title: 'O bundle JavaScript pode ser extraído',
          text: '<p>Qualquer pessoa pode baixar o APK ou o IPA e ler o bundle JavaScript. Variáveis de ambiente usadas no build acabam dentro dele.</p><p>Por isso, chaves privadas de gateway de pagamento, client secrets e chaves de serviços pagos ficam <strong>no backend</strong>. O app chama a sua API, que chama o serviço.</p>',
          scene: {
            type: 'compare',
            left: { title: 'No bundle do app', tone: 'rust', icon: 'x', items: ['Chave secreta do gateway de pagamento', 'Client secret de OAuth', 'Token de admin de outro serviço', 'Qualquer valor que dê acesso privilegiado'] },
            right: { title: 'Pode ir no app', tone: 'green', icon: 'check', items: ['URL da sua API', 'Chaves públicas restritas ao app (ex.: Maps com restrição de pacote)', 'Feature flags não sensíveis', 'Tokens do usuário no SecureStore'] }
          }
        },
        {
          tag: 'trade', label: 'Biometria e pinning', title: 'Camadas extras e o custo de cada uma',
          text: '<p>Biometria e SSL pinning aumentam a proteção, mas trazem custos de operação. Cite os dois lados.</p>',
          scene: {
            type: 'table', head: ['Recurso', 'Protege contra', 'Custo'],
            rows: [
              ['Biometria (requireAuthentication, LocalAuthentication)', 'Alguém com o celular desbloqueado nas mãos', 'Atrito para o usuário; precisa de fallback'],
              ['SSL pinning', 'Interceptação com certificado falso (MITM)', 'Se o certificado mudar sem plano de rotação, o app para de funcionar em produção'],
              ['Logout remoto', 'Aparelho perdido ou roubado', 'Backend precisa revogar refresh tokens por sessão']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Resposta em camadas',
          text: '<p>Comece pelo erro comum (AsyncStorage), mostre o lugar certo (Keychain/Keystore), explique a rotação do refresh token e termine dizendo que segredos de terceiros ficam no servidor.</p>',
          scene: { type: 'diagram', on: ['app', 'secure', 'keychain', 'api'], flow: ['e4', 'e2', 'e3'], fail: ['e1'] }
        }
      ],
      quiz: { q: "Onde guardar o refresh token num app React Native?", options: ["No AsyncStorage, porque persiste entre sessões", "Numa variável de ambiente embutida no bundle", "No Keychain/Keystore, via expo-secure-store ou react-native-keychain", "No estado global do Redux"], answer: 2, why: "Keychain e Keystore criptografam com uma chave protegida pelo sistema. O AsyncStorage grava em texto puro, o bundle pode ser extraído e o estado em memória some ao fechar o app." },
      answer: 'Nunca guardaria tokens no AsyncStorage, porque ele grava os dados sem criptografia. Usaria Keychain no iOS e Keystore no Android, via expo-secure-store ou react-native-keychain. O access token teria vida curta e ficaria em memória; o refresh token ficaria no armazenamento seguro, com rotação a cada uso e possibilidade de revogação no backend. Segredos de serviços de terceiros ficariam no servidor, já que o bundle JavaScript pode ser extraído do aplicativo.',
      deep: [
        {
          type: 'code', lang: 'ts', title: 'Salvando e lendo com expo-secure-store',
          code: `import * as SecureStore from 'expo-secure-store';

await SecureStore.setItemAsync('refresh_token', token);

// Exige Face ID / digital para ler (opcional)
await SecureStore.setItemAsync('refresh_token', token, {
  requireAuthentication: true,
});

const saved = await SecureStore.getItemAsync('refresh_token');
await SecureStore.deleteItemAsync('refresh_token'); // logout`
        },
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: '<a href="#jwt-refresh">JWT e Refresh Token</a>, <a href="#authn-authz">Autenticação vs. Autorização</a> e <a href="#xss-csrf-sqli-cors">XSS, CSRF, SQL Injection e CORS</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'rn-push',
      title: 'Push notifications',
      en: 'Push notifications',
      subtitle: 'Do pedido de permissão até a notificação que abre a tela certa, passando pelo backend Node.js.',
      level: 'Base',
      minutes: 7,
      learn: [
        'Quem entrega a notificação: APNs, FCM e Expo Push',
        'Como registrar o token do aparelho no backend',
        'Por que o envio em massa passa por fila e worker',
        'Como limpar tokens inválidos e abrir a tela certa'
      ],
      diagram: {
        w: 760, h: 400,
        nodes: [
          { id: 'app', x: 115, y: 80, label: 'App RN', sub: 'expo-notifications', icon: 'phone' },
          { id: 'api', x: 380, y: 80, label: 'API Node.js', sub: 'POST /devices', icon: 'server', tone: 'green' },
          { id: 'db', x: 630, y: 80, label: 'PostgreSQL', sub: 'device_tokens', icon: 'database', tone: 'blue' },
          { id: 'queue', x: 380, y: 220, label: 'Fila', sub: 'notificações', icon: 'queue', tone: 'orange' },
          { id: 'worker', x: 630, y: 220, label: 'Worker', sub: 'lotes + rate limit', icon: 'cog', tone: 'mint' },
          { id: 'provider', x: 380, y: 340, label: 'Expo Push / FCM / APNs', sub: 'provedores', icon: 'bell', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'app', to: 'api', label: 'token' },
          { id: 'e2', from: 'api', to: 'db', label: 'salva' },
          { id: 'e3', from: 'api', to: 'queue', label: 'evento' },
          { id: 'e4', from: 'queue', to: 'worker', label: 'consome' },
          { id: 'e5', from: 'worker', to: 'provider', label: 'envia' },
          { id: 'e6', from: 'provider', to: 'app', label: 'push' },
          { id: 'e7', from: 'worker', to: 'db', label: 'limpa inválidos', dash: true }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'Quem entrega', title: 'Seu servidor não fala direto com o celular',
          text: '<p>No iOS quem entrega é o <strong>APNs</strong> (Apple). No Android, o <strong>FCM</strong> (Google). Seu backend envia a mensagem para esses serviços, que mantêm a conexão com o aparelho.</p><p>Com Expo, o <strong>Expo Push Service</strong> recebe a mensagem e repassa para APNs e FCM.</p>',
          scene: { type: 'diagram', on: ['provider', 'app'], flow: ['e6'] }
        },
        {
          tag: 'tecnica', label: 'Registrar token', title: 'Permissão, token e cadastro no backend',
          text: '<p>Siga as setas do App até a API e da API ao PostgreSQL. O app pede permissão (obrigatória no iOS e no Android 13 ou superior), obtém o <strong>token do aparelho</strong> e envia para a API, que salva junto com o usuário.</p><p>Um usuário pode ter vários aparelhos, então guarde uma linha por token.</p>',
          scene: { type: 'diagram', on: ['app', 'api', 'db'], flow: ['e1', 'e2'], badges: { db: 'user_id + token' } }
        },
        {
          tag: 'problema', label: 'Envio em massa', title: 'Avisar 100 mil usuários de uma vez',
          text: '<p>Siga o caminho API, Fila, Worker e provedor. Disparar 100 mil envios dentro de uma requisição HTTP trava a API. O backend publica eventos numa <strong>fila</strong> e <strong>workers</strong> enviam em lotes.</p><p>O Expo Push aceita até 100 mensagens por requisição. Os workers respeitam esses limites com rate limiting e retry, como no cenário de <a href="#notificacoes">notificações em massa</a>.</p>',
          scene: { type: 'diagram', on: ['api', 'queue', 'worker', 'provider'], flow: ['e3', 'e4', 'e5'] }
        },
        {
          tag: 'pegadinha', label: 'Tokens mortos', title: 'O app foi desinstalado',
          text: '<p>Repare na seta do Worker de volta ao PostgreSQL. Tokens expiram e aparelhos somem. O provedor responde com erros como <code>DeviceNotRegistered</code> (Expo) ou <code>UNREGISTERED</code> (FCM).</p><p>O worker deve <strong>remover esses tokens</strong>. Sem isso, a base cresce com lixo e cada envio fica mais lento e caro.</p>',
          scene: { type: 'diagram', on: ['worker', 'db', 'provider'], flow: ['e7'], badges: { worker: 'DeviceNotRegistered' } }
        },
        {
          tag: 'tecnica', label: 'Abrir a tela', title: 'Tocar na notificação abre o pedido certo',
          text: '<p>Envie no campo <code>data</code> o destino, como <code>/pedidos/123</code>. O app escuta a resposta do usuário e navega para a tela.</p><p>Trate também o <strong>cold start</strong>: o app estava fechado e foi aberto pela notificação.</p>',
          scene: {
            type: 'code', lang: 'ts',
            code: `import * as Notifications from 'expo-notifications';

// App aberto ou em segundo plano
const sub = Notifications.addNotificationResponseReceivedListener((response) => {
  const url = response.notification.request.content.data?.url;
  if (url) Linking.openURL(\`meuapp://\${url}\`);
});

// App estava fechado (cold start)
const last = await Notifications.getLastNotificationResponseAsync();
if (last) openFromNotification(last);`, hl: [5, 10]
          }
        },
        {
          tag: 'comparar', label: 'Resumo', title: 'Cada risco tem uma resposta',
          text: '<p>Use a tabela como roteiro da resposta.</p>',
          scene: {
            type: 'table', head: ['Problema', 'Solução'],
            rows: [
              ['Usuário negou a permissão', 'Pedir no momento certo, com contexto, e respeitar a escolha'],
              ['Muitos destinatários', 'Fila + workers enviando em lotes'],
              ['Limite do provedor', 'Rate limiting e retry com backoff'],
              ['Token inválido', 'Remover ao receber DeviceNotRegistered / UNREGISTERED'],
              ['Notificação duplicada', 'Consumidor idempotente com ID da notificação'],
              ['Abrir a tela certa', 'Deep link no campo data, inclusive no cold start']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Do registro à entrega',
          text: '<p>Percorra o desenho: registro do token, envio assíncrono, entrega pelo provedor e limpeza de tokens. Lembre que push não tem entrega garantida, então dados importantes também devem ser buscados quando o app abrir.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6'] }
        }
      ],
      quiz: { q: "O worker recebe DeviceNotRegistered do Expo Push para vários tokens. O que fazer?", options: ["Tentar de novo com backoff até funcionar", "Remover esses tokens do banco", "Mandar para a DLQ e reprocessar amanhã", "Trocar o Expo Push pelo FCM direto"], answer: 1, why: "O erro diz que o aparelho não existe mais para aquele token. Insistir só gasta envios; limpar os tokens mantém a base enxuta e os envios rápidos." },
      answer: 'O app pediria permissão, obteria o token do dispositivo e o registraria no backend associado ao usuário. Para enviar, o backend não dispararia as notificações dentro da requisição: publicaria eventos numa fila e workers enviariam em lotes para o Expo Push, FCM ou APNs, respeitando os limites dos provedores. Tokens inválidos retornados pelos provedores seriam removidos, e cada notificação levaria um deep link para abrir a tela correta.',
      deep: [
        {
          type: 'code', lang: 'ts', title: 'Registro do token no app',
          code: `import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export async function registerForPush() {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return; // respeite a escolha do usuário

  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
  await api.post('/devices', { token, platform: Platform.OS });
}`
        },
        {
          type: 'code', lang: 'js', title: 'Worker Node.js enviando em lotes',
          code: `const worker = new Worker('push', async (job) => {
  const tokens = await db.getTokens(job.data.userIds);

  for (const batch of chunk(tokens, 100)) {
    const tickets = await expoPush.send(batch.map(token => ({
      to: token,
      title: job.data.title,
      data: { url: job.data.url },
    })));

    await removeInvalidTokens(batch, tickets); // DeviceNotRegistered
  }
}, { connection, concurrency: 5 });`
        },
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: '<a href="#notificacoes">Notificações em massa</a>, <a href="#filas">Filas e mensageria</a> e <a href="#rate-limiting">Rate Limiting</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'rn-releases',
      title: 'Releases e OTA updates',
      en: 'Releases and OTA',
      subtitle: 'Como entregar correções rápido sem quebrar quem ainda usa uma versão antiga do app.',
      level: 'Pleno',
      minutes: 8,
      learn: [
        'Diferença entre mudança JavaScript e mudança nativa',
        'O que o EAS Update pode e não pode atualizar',
        'Como fazer rollout gradual e forçar atualização',
        'Por que a API precisa aceitar versões antigas do app'
      ],
      diagram: {
        w: 740, h: 340,
        nodes: [
          { id: 'js', x: 120, y: 80, label: 'Mudança só JS', sub: 'telas, regras', icon: 'code', tone: 'green' },
          { id: 'native', x: 120, y: 250, label: 'Mudança nativa', sub: 'lib nativa, SDK', icon: 'cpu', tone: 'orange' },
          { id: 'update', x: 380, y: 80, label: 'EAS Update', sub: 'OTA · minutos', icon: 'cloud', tone: 'mint' },
          { id: 'build', x: 380, y: 250, label: 'EAS Build', sub: 'binário novo', icon: 'box', tone: 'violet' },
          { id: 'device', x: 620, y: 80, label: 'Aparelho', sub: 'runtimeVersion', icon: 'phone' },
          { id: 'store', x: 620, y: 250, label: 'Lojas', sub: 'revisão · horas/dias', icon: 'shield', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'js', to: 'update' },
          { id: 'e2', from: 'update', to: 'device', label: 'OTA' },
          { id: 'e3', from: 'native', to: 'build' },
          { id: 'e4', from: 'build', to: 'store', label: 'envia' },
          { id: 'e5', from: 'store', to: 'device', label: 'instala' },
          { id: 'e6', from: 'native', to: 'update', label: 'não pode', dash: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Loja demora', title: 'Toda correção passa pela revisão da loja',
          text: '<p>Siga o caminho longo: Mudança nativa, EAS Build, Lojas e Aparelho. Um binário novo passa pela revisão da App Store e da Play Store, o que leva horas ou dias. Depois disso, muitos usuários ainda demoram para atualizar.</p><p>Um bug crítico em produção não pode esperar tudo isso.</p>',
          scene: { type: 'diagram', on: ['native', 'build', 'store', 'device'], flow: ['e3', 'e4', 'e5'], badges: { store: 'em revisão' } }
        },
        {
          tag: 'tecnica', label: 'OTA', title: 'Atualização over-the-air do JavaScript',
          text: '<p>Agora o caminho curto: Mudança só JS, EAS Update e Aparelho. Com <strong>EAS Update</strong>, você publica um novo bundle JavaScript e os assets. O app baixa ao abrir e aplica na próxima inicialização, sem passar pela loja.</p><p>O CodePush, do App Center, foi descontinuado em 2025. Em projetos Expo, o EAS Update é o caminho padrão.</p>',
          scene: { type: 'diagram', on: ['js', 'update', 'device'], flow: ['e1', 'e2'], badges: { update: 'canal: production' } }
        },
        {
          tag: 'pegadinha', label: 'Limite do OTA', title: 'Código nativo não vai por OTA',
          text: '<p>A seta vermelha mostra a mudança nativa tentando ir por OTA. OTA troca só JavaScript e assets. Adicionar uma biblioteca nativa, mudar permissões ou atualizar o SDK exige <strong>build novo</strong>.</p><p>O <code>runtimeVersion</code> marca a compatibilidade: um bundle só é entregue a binários com o mesmo runtime. Sem isso, o JS chamaria um módulo nativo que não existe e o app fecharia ao abrir.</p>',
          scene: { type: 'diagram', on: ['native', 'update', 'device'], fail: ['e6'], badges: { device: 'runtimeVersion 1.4' } }
        },
        {
          tag: 'tecnica', label: 'Rollout gradual', title: 'Libere aos poucos e acompanhe os crashes',
          text: '<p>A mesma lógica do <a href="#deploy-rollback">deploy Canary</a>: comece com uma parte dos usuários, observe crashes e erros e só então amplie.</p>',
          scene: {
            type: 'table', head: ['Ferramenta', 'Como reduz o risco'],
            rows: [
              ['Play Console: lançamento gradual', 'Libera o binário para uma porcentagem dos usuários'],
              ['App Store: lançamento em fases', 'Atualização automática distribuída ao longo de 7 dias'],
              ['EAS Update: canais e rollout', 'Publica para parte dos aparelhos e permite voltar a um update anterior'],
              ['Feature flags', 'Código entregue desligado e ativado pelo backend'],
              ['Crash reporting (Sentry, Crashlytics)', 'Mostra rapidamente se a nova versão piorou']
            ]
          }
        },
        {
          tag: 'problema', label: 'Apps antigos', title: 'Sua API atende várias versões do app',
          text: '<p>Na web, todo mundo recebe a versão nova ao recarregar. No celular, alguém pode ficar meses na versão antiga.</p><p>Por isso o backend <strong>não pode quebrar contrato</strong>: renomear um campo ou mudar o formato da resposta derruba quem não atualizou.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Quebra apps antigos', tone: 'rust', icon: 'x', items: ['Renomear ou remover campos da resposta', 'Tornar obrigatório um campo novo no request', 'Mudar o significado de um status'] },
            right: { title: 'Mantém compatibilidade', tone: 'green', icon: 'check', items: ['Só adicionar campos (mudança aditiva)', 'Versionar endpoints: <code>/v1</code>, <code>/v2</code>', 'Desligar versões antigas depois de forçar a atualização'] }
          }
        },
        {
          tag: 'solucao', label: 'Force update', title: 'Versão mínima definida pelo backend',
          text: '<p>Quando uma versão antiga não pode mais ser atendida (falha de segurança, contrato removido), o backend informa a <strong>versão mínima</strong>. O app compara com a sua versão e mostra uma tela que leva à loja.</p>',
          scene: {
            type: 'code', lang: 'ts',
            code: `import * as Application from 'expo-application';

const { minimumVersion } = await api.get('/app-config');
const current = Application.nativeApplicationVersion; // ex.: "2.3.0"

if (compareVersions(current, minimumVersion) < 0) {
  navigation.reset({ index: 0, routes: [{ name: 'ForceUpdate' }] });
}`, hl: [3, 6]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Um pipeline de release mobile',
          text: '<p>Mostre que você separa os dois caminhos de entrega e pensa nos usuários que ficam para trás.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'Pull Request', s: 'lint, testes', tone: 'paper' },
              { t: 'EAS Build', s: 'binário nativo', tone: 'violet' },
              { t: 'Loja', s: 'rollout em %', tone: 'blue' },
              { t: 'EAS Update', s: 'correções JS', tone: 'mint' },
              { t: 'Monitorar', s: 'crashes e erros', tone: 'orange' }
            ]
          }
        }
      ],
      quiz: { q: "Você precisa adicionar uma biblioteca nativa de câmera. Dá para entregar por EAS Update (OTA)?", options: ["Sim, OTA atualiza qualquer código do app", "Não: código nativo exige build novo e passagem pelas lojas", "Sim, desde que o runtimeVersion seja alterado", "Só no Android"], answer: 1, why: "OTA troca apenas JavaScript e assets. Mudança nativa pede novo binário; o runtimeVersion existe justamente para impedir que um bundle chegue a um binário incompatível." },
      answer: 'Separaria as mudanças em dois tipos. Alterações só de JavaScript e assets poderiam ir por OTA com EAS Update, usando canais, rollout gradual e rollback. Mudanças nativas exigem novo build e revisão das lojas, com lançamento gradual. Usaria o runtimeVersion para que um bundle OTA nunca chegue a um binário incompatível. No backend, manteria compatibilidade com versões antigas do app e exporia uma versão mínima para forçar a atualização quando necessário.',
      deep: [
        {
          type: 'code', lang: 'json', title: 'app.json: runtimeVersion pela impressão digital do código nativo',
          code: `{
  "expo": {
    "runtimeVersion": { "policy": "fingerprint" },
    "updates": { "url": "https://u.expo.dev/<project-id>" }
  }
}`
        },
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: '<a href="#deploy-rollback">Estratégias de deploy e rollback</a>, <a href="#ci-cd">CI/CD</a> e <a href="#observabilidade">Observabilidade</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'rn-cenario-offline',
      title: 'App de entregas offline',
      en: 'Offline delivery app',
      subtitle: 'Cenário de System Design: um app para entregadores que funciona sem internet e sincroniza sem perder nem duplicar nada.',
      level: 'Sênior',
      minutes: 12,
      learn: [
        'Como levantar requisitos de um app que roda sem sinal',
        'Como dividir responsabilidades entre aparelho e backend',
        'Como sincronizar de forma idempotente e em lote',
        'Como detectar e resolver conflitos com versionamento',
        'Por que push não substitui a sincronização'
      ],
      diagram: {
        w: 800, h: 440,
        groups: [
          { x: 34, y: 8, w: 232, h: 380, label: 'No aparelho' },
          { x: 342, y: 8, w: 410, h: 380, label: 'Nuvem' }
        ],
        nodes: [
          { id: 'app', x: 150, y: 80, label: 'App do entregador', sub: 'React Native', icon: 'phone' },
          { id: 'local', x: 150, y: 210, label: 'Banco local', sub: 'SQLite · pedidos', icon: 'database', tone: 'blue' },
          { id: 'queue', x: 150, y: 335, label: 'Fila local', sub: 'MMKV · mutações', icon: 'queue', tone: 'orange' },
          { id: 'lb', x: 440, y: 210, label: 'Load Balancer', sub: 'HTTPS', icon: 'split', tone: 'violet' },
          { id: 'api', x: 645, y: 210, label: 'API de sync', sub: 'Node.js · stateless', icon: 'server', tone: 'green' },
          { id: 'db', x: 645, y: 335, label: 'PostgreSQL', sub: 'versão por pedido', icon: 'database', tone: 'blue' },
          { id: 'push', x: 645, y: 80, label: 'Worker de push', sub: 'FCM / APNs', icon: 'bell', tone: 'mint' }
        ],
        edges: [
          { id: 'e1', from: 'app', to: 'local', label: 'lê e grava' },
          { id: 'e2', from: 'local', to: 'queue', label: 'mutação' },
          { id: 'e3', from: 'queue', to: 'lb', label: 'sync em lote' },
          { id: 'e4', from: 'lb', to: 'api' },
          { id: 'e5', from: 'api', to: 'db', label: 'transação' },
          { id: 'e6', from: 'api', to: 'push', label: 'evento' },
          { id: 'e7', from: 'push', to: 'app', label: 'push: novo pedido' },
          { id: 'e8', from: 'lb', to: 'local', label: 'delta' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Requisitos', title: 'Entregadores em lugares sem sinal',
          text: '<p>O entregador precisa ver os pedidos do dia, marcar coleta e entrega e anexar foto, mesmo <strong>sem internet</strong>. Nada pode se perder e nenhuma entrega pode ser registrada duas vezes.</p><p>Pergunte antes de desenhar: quantos entregadores? A central pode alterar um pedido enquanto ele está na rua? Quanto tempo ele pode ficar offline?</p>',
          tip: { title: 'Bom saber', text: 'Esse cenário junta offline-first, idempotência, consistência eventual e push. Use a lição de <a href="#rn-offline">Offline-first</a> como base.' },
          scene: { type: 'diagram', on: ['app', 'local', 'queue'] }
        },
        {
          tag: 'tecnica', label: 'Dados locais', title: 'Os pedidos do dia moram no aparelho',
          text: '<p>Repare na seta do App até o Banco local. No início do turno, o app baixa os pedidos do dia para um <strong>SQLite local</strong>. Todas as telas leem e gravam ali.</p><p>A interface nunca espera a rede, então o app continua rápido com sinal fraco.</p>',
          scene: { type: 'diagram', on: ['app', 'local'], flow: ['e1'], badges: { local: 'pedidos do turno' } }
        },
        {
          tag: 'solucao', label: 'Fila de mutações', title: 'Cada ação vira um item na fila',
          text: '<p>Siga a seta do Banco local até a Fila local. "Coletado", "entregue" e "foto anexada" viram <strong>mutações</strong> numa fila local persistida. Cada uma leva uma <strong>Idempotency-Key</strong> gerada no aparelho e a <code>baseVersion</code> do pedido no momento da ação.</p><p>Se o app fechar, a fila continua salva.</p>',
          scene: { type: 'diagram', on: ['local', 'queue'], flow: ['e2'], badges: { queue: 'key + baseVersion' } }
        },
        {
          tag: 'problema', label: 'Sem rede', title: 'A fila cresce enquanto não há conexão',
          text: '<p>A seta vermelha da Fila local até o Load Balancer é a sincronização que não acontece. Sem sinal, nada sai do aparelho. O entregador continua trabalhando e a fila acumula ações.</p><p>O app mostra quantas ações estão pendentes, para o entregador saber que ainda não chegaram à central.</p>',
          scene: { type: 'diagram', on: ['queue', 'lb'], fail: ['e3'], badges: { queue: '12 pendentes' } }
        },
        {
          tag: 'tecnica', label: 'Sincronização', title: 'Reconectou: envia em lote e recebe o delta',
          text: '<p>Siga as setas da Fila até o Load Balancer, a API e o PostgreSQL, e a volta do delta para o Banco local. Ao reconectar, o app envia a fila em lote e em ordem. A API é <strong>stateless</strong>, fica atrás de um Load Balancer e aplica cada mutação numa transação, com a chave sob <strong>constraint única</strong>.</p><p>Na resposta vem o <strong>delta</strong>: tudo o que mudou no servidor desde a última sincronização.</p>',
          scene: { type: 'diagram', on: ['queue', 'lb', 'api', 'db', 'local'], flow: ['e3', 'e4', 'e5', 'e8'], badges: { db: 'UNIQUE (idempotency_key)' } }
        },
        {
          tag: 'pegadinha', label: 'Conflitos', title: 'A central cancelou, o entregador entregou',
          text: '<p>Enquanto o entregador estava offline, a central cancelou o pedido. Depois chega a mutação "entregue" com uma <code>baseVersion</code> antiga.</p><p>O backend detecta a diferença de versão e aplica uma <strong>regra de negócio</strong>, por exemplo uma máquina de estados do pedido. Quando não dá para decidir sozinho, devolve <code>409</code> com o estado atual e o app mostra o conflito.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Last-write-wins', tone: 'rust', icon: 'alert', items: ['A última escrita apaga o cancelamento', 'Ninguém percebe o problema', 'Cliente cobrado por um pedido cancelado'] },
            right: { title: 'Versão + regra de negócio', tone: 'green', icon: 'check', items: ['baseVersion diferente: conflito detectado', 'Máquina de estados decide o que vale', '409 com estado atual quando precisa de alguém'] }
          }
        },
        {
          tag: 'tecnica', label: 'Novos pedidos', title: 'Push avisa, a sincronização garante',
          text: '<p>Siga as setas da API até o Worker de push e dele até o App. Quando a central atribui um pedido novo, um evento aciona o <strong>worker de push</strong>, e o app busca o delta assim que recebe o aviso.</p><p>Push não tem entrega garantida. Por isso o app também sincroniza ao abrir e periodicamente.</p>',
          scene: { type: 'diagram', on: ['api', 'push', 'app'], flow: ['e6', 'e7'] }
        },
        {
          tag: 'comparar', label: 'Resumo', title: 'Cada risco tem uma resposta',
          text: '<p>Use esta tabela para fechar a resposta e mostrar que pensou nas falhas.</p>',
          scene: {
            type: 'table', head: ['Problema', 'Solução'],
            rows: [
              ['Sem internet', 'Banco local (SQLite) e interface offline-first'],
              ['Ações feitas offline', 'Fila local persistida de mutações'],
              ['Reenvio após timeout', 'Idempotency-Key gerada no aparelho + constraint única'],
              ['Edição concorrente', 'baseVersion + regra de negócio ou 409'],
              ['Muitos entregadores sincronizando', 'API stateless, Load Balancer e envio em lote'],
              ['Pedido novo atribuído', 'Push para avisar + sincronização ao abrir'],
              ['App fechado no meio do envio', 'Item só sai da fila após confirmação do servidor']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como contar essa arquitetura',
          text: '<p>Percorra o desenho do aparelho para a nuvem: dados locais, fila, sincronização idempotente, conflitos e push. Feche com o trade-off: mais complexidade no app e no backend em troca de um entregador que nunca fica parado.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4', 'e5', 'e8'] }
        }
      ],
      quiz: { q: "A central mudou o endereço de um pedido enquanto o entregador, offline, marcava a entrega com base na versão antiga. Como a API percebe?", options: ["Pelo horário do aparelho: o mais recente vence", "Comparando a baseVersion enviada na mutação com a versão atual do pedido", "Pela Idempotency-Key da mutação", "Não percebe: a última escrita sobrescreve"], answer: 1, why: "A versão em que a ação se baseou mostra que o registro mudou no servidor. A Idempotency-Key evita duplicidade, não conflito, e o relógio do aparelho não é confiável." },
      answer: 'Faria o app offline-first: os pedidos do dia ficam num banco local e a interface lê só dele. Cada ação do entregador vira uma mutação numa fila local persistida, com uma Idempotency-Key gerada no aparelho e a versão do registro em que ela se baseou. Ao reconectar, o app sincroniza em lote com uma API stateless, que aplica cada mutação em transação, usa a chave para não duplicar e detecta conflitos pela versão, devolvendo o estado atual quando houver divergência. Push avisaria sobre novos pedidos, mas o app também buscaria as mudanças ao abrir, porque push não tem entrega garantida.',
      deep: [
        {
          type: 'code', lang: 'sql', title: 'Backend: aplicando uma mutação com idempotência e versão',
          code: `BEGIN;

INSERT INTO applied_mutations (idempotency_key, courier_id)
VALUES ($1, $2)
ON CONFLICT DO NOTHING
RETURNING idempotency_key;  -- nenhuma linha: já aplicada, só responde OK

UPDATE deliveries
SET status = $3,
    version = version + 1
WHERE id = $4
AND version = $5            -- baseVersion enviada pelo app
RETURNING version;          -- nenhuma linha: conflito, aplica regra ou 409

COMMIT;`, hl: [5, 12]
        },
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: '<a href="#rn-offline">Offline-first</a>, <a href="#idempotencia">Idempotência</a>, <a href="#concorrencia">Concorrência (lock otimista)</a>, <a href="#rn-push">Push notifications</a> e <a href="#checkout">Checkout e pagamentos</a>.' }
      ]
    }
  ]
});
