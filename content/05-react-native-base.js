(() => {
COURSE.add({
  id: 'rn-base', order: 8, num: '08',
  title: 'React Native: fundamentos e performance',
  icon: 'phone',
  blurb: 'Como o JavaScript conversa com o nativo, threads, listas grandes, navegação, performance e módulos nativos.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'rn-arquitetura',
      title: 'Arquitetura do React Native',
      en: 'New Architecture',
      subtitle: 'Da bridge assíncrona com JSON para JSI, Fabric e TurboModules.',
      level: 'Pleno',
      minutes: 8,
      learn: [
        'Como a bridge antiga funcionava e por que virava gargalo',
        'O que JSI, Fabric, TurboModules e Codegen resolvem',
        'Por que o Hermes melhora a inicialização',
        'Quando escolher Expo ou um projeto bare'
      ],
      diagram: {
        w: 760, h: 360,
        groups: [
          { x: 20, y: 28, w: 720, h: 132, label: 'Arquitetura antiga' },
          { x: 20, y: 196, w: 720, h: 140, label: 'Nova Arquitetura', tone: 'green' }
        ],
        nodes: [
          { id: 'js1', x: 110, y: 100, label: 'JS Thread', sub: 'React / Hermes', icon: 'code' },
          { id: 'bridge', x: 380, y: 100, label: 'Bridge', sub: 'fila + JSON', icon: 'queue', tone: 'orange' },
          { id: 'nat1', x: 650, y: 100, label: 'Nativo', sub: 'UI e módulos', icon: 'phone' },
          { id: 'js2', x: 110, y: 270, label: 'JS Thread', sub: 'Hermes', icon: 'code', tone: 'green' },
          { id: 'jsi', x: 380, y: 270, label: 'JSI', sub: 'referências C++', icon: 'link', tone: 'violet' },
          { id: 'nat2', x: 650, y: 270, label: 'Fabric / Turbo', sub: 'UI e módulos', icon: 'phone', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'js1', to: 'bridge', label: 'serializa', both: true },
          { id: 'e2', from: 'bridge', to: 'nat1', label: 'desserializa', both: true },
          { id: 'e3', from: 'js2', to: 'jsi', label: 'chamada direta', both: true },
          { id: 'e4', from: 'jsi', to: 'nat2', label: 'sync ou async', both: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'A pergunta', title: 'Como o JavaScript fala com o nativo?',
          text: '<p>Seu código roda em JavaScript, mas os botões, listas e a câmera são componentes <strong>nativos</strong> de iOS e Android.</p><p>Em entrevista mobile é comum perguntarem como essa comunicação acontece e o que mudou na <strong>Nova Arquitetura</strong>.</p>',
          scene: { type: 'diagram', on: ['js1', 'nat1', 'js2', 'nat2'] }
        },
        {
          tag: 'conceito', label: 'Bridge antiga', title: 'A bridge: mensagens JSON assíncronas',
          text: '<p>Na arquitetura antiga, toda chamada entre JS e nativo virava uma <strong>mensagem serializada em JSON</strong>, enviada em lote por uma fila <strong>assíncrona</strong>.</p><p>O outro lado desserializava, executava e respondia do mesmo jeito.</p><p>No desenho: as setas acesas passam pela bridge, onde tudo vira JSON.</p>',
          scene: { type: 'diagram', on: ['js1', 'bridge', 'nat1'], flow: ['e1', 'e2'], badges: { bridge: 'JSON assíncrono' } }
        },
        {
          tag: 'problema', label: 'Gargalo', title: 'Scroll, gestos e animações engasgavam',
          text: '<p>Eventos frequentes, como scroll e arrastar, atravessavam a bridge o tempo todo. Com a fila cheia, a resposta chegava atrasada e o frame era perdido.</p><p>Também não havia como fazer uma chamada <strong>síncrona</strong> ao nativo, mesmo quando fazia sentido.</p><p>No desenho: a seta da bridge para o nativo está em vermelho, porque a mensagem chega atrasada.</p>',
          scene: { type: 'diagram', on: ['bridge', 'nat1'], fail: ['e2'], badges: { nat1: 'frame atrasado' } }
        },
        {
          tag: 'tecnica', label: 'JSI', title: 'JSI: chamada direta, sem serializar',
          text: '<p>O <strong>JSI</strong> (JavaScript Interface) é uma camada em C++ que deixa o JavaScript segurar referências a objetos nativos e chamar seus métodos diretamente.</p><p>Sem JSON no meio. A chamada pode ser síncrona quando precisa, ou assíncrona.</p><p>No desenho: o caminho de baixo passa pela JSI, sem a etapa de serialização.</p>',
          tip: { title: 'Bom saber', text: 'A Nova Arquitetura é o padrão desde o React Native 0.76 (fim de 2024), e as versões mais recentes já rodam só nela. Bibliotecas antigas funcionam por uma camada de interoperabilidade.' },
          scene: { type: 'diagram', on: ['js2', 'jsi', 'nat2'], flow: ['e3', 'e4'], badges: { jsi: 'sem serialização' } }
        },
        {
          tag: 'conceito', label: 'As peças', title: 'Fabric, TurboModules, Codegen e Hermes',
          text: '<p>A Nova Arquitetura é um conjunto de peças. Saiba dizer em uma frase o que cada uma faz.</p>',
          scene: {
            type: 'table', head: ['Peça', 'O que faz'],
            rows: [
              ['JSI', 'Interface C++ que conecta o motor JS ao nativo sem serializar'],
              ['Fabric', 'Novo renderizador: monta a árvore de UI em C++ e suporta os recursos concorrentes do React'],
              ['TurboModules', 'Módulos nativos carregados sob demanda e chamados via JSI'],
              ['Codegen', 'Gera código tipado a partir de specs em TypeScript, garantindo o contrato JS ↔ nativo'],
              ['Hermes', 'Engine JS feita para mobile, com bytecode pré-compilado: inicialização mais rápida e menos memória']
            ]
          }
        },
        {
          tag: 'comparar', label: 'Expo ou bare', title: 'Expo ou projeto bare?',
          text: '<p>Hoje a documentação oficial do React Native recomenda começar com um framework, e o <strong>Expo</strong> é o principal.</p><p>Com <em>prebuild</em> e config plugins, o Expo ainda permite código nativo. O bare faz sentido quando o time precisa controlar os projetos iOS e Android à mão.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Expo', tone: 'green', icon: 'rocket', items: ['EAS Build e EAS Update (OTA)', 'Expo Modules API para código nativo', 'Config plugins alteram o nativo sem editar à mão', 'Menos manutenção de upgrade'] },
            right: { title: 'Bare (React Native CLI)', tone: 'orange', icon: 'cog', items: ['Pastas ios/ e android/ versionadas e editadas à mão', 'Controle total de build e dependências nativas', 'Upgrades de versão mais trabalhosos', 'Útil com SDKs nativos muito customizados'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como explicar a evolução',
          text: '<p>Conte em três tempos: como era (bridge + JSON), qual era o problema (gargalo em eventos frequentes) e o que mudou (JSI, Fabric, TurboModules). Feche com sua escolha prática para um projeto novo.</p>',
          scene: { type: 'diagram', flow: ['e3', 'e4'], fail: ['e2'] }
        }
      ],
      quiz: {
        q: "Por que animações e gestos engasgavam na arquitetura antiga do React Native?",
        options: [
          "Porque o JavaScript é interpretado",
          "Porque o React Native renderiza dentro de uma WebView",
          "Porque toda comunicação passava pela bridge assíncrona, serializando JSON",
          "Porque o Hermes ainda não existia"
        ],
        answer: 2,
        why: "A bridge enfileirava mensagens JSON assíncronas entre JS e nativo. Com a JSI, o JS chama o nativo diretamente, sem serializar."
      },
      answer: 'No React Native antigo, o JavaScript e o nativo se comunicavam pela bridge, com mensagens assíncronas serializadas em JSON, o que gerava gargalo em listas, gestos e animações. Na Nova Arquitetura, que é padrão desde a versão 0.76, o JSI permite chamar o nativo diretamente, o Fabric renderiza a interface em C++ e os TurboModules carregam módulos sob demanda, com contratos tipados pelo Codegen. Em um projeto novo, eu começaria com Expo e Hermes e verificaria se as bibliotecas usadas suportam a Nova Arquitetura.',
      deep: [
        {
          type: 'code', title: 'Spec de um TurboModule (lida pelo Codegen)', lang: 'ts', file: 'NativeDeviceInfo.ts',
          code: `import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  getBatteryLevel(): Promise<number>; // assíncrono
  getDeviceName(): string;            // síncrono via JSI
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeDeviceInfo');`,
          hl: [5, 6]
        },
        {
          type: 'table', title: 'Antes e depois',
          head: ['Aspecto', 'Bridge (antiga)', 'Nova Arquitetura'],
          rows: [
            ['Comunicação', 'Mensagens JSON em fila', 'Chamada direta via JSI'],
            ['Síncrono', 'Não', 'Sim, quando necessário'],
            ['Carregamento de módulos', 'Todos na inicialização', 'Sob demanda (TurboModules)'],
            ['Contrato JS ↔ nativo', 'Sem tipagem', 'Tipado pelo Codegen'],
            ['Renderizador', 'Paper', 'Fabric']
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'rn-threads',
      title: 'Threads e animações',
      en: 'JS thread vs UI thread',
      subtitle: 'Por que a tela trava quando a JS thread está ocupada, e como animar sem depender dela.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'O papel da JS thread e da UI thread',
        'Por que trabalho pesado no JS congela toques e animações',
        'Como o Reanimated roda animações na UI thread',
        'Quando usar useNativeDriver no Animated'
      ],
      diagram: {
        w: 740, h: 380,
        nodes: [
          { id: 'user', x: 100, y: 200, label: 'Usuário', sub: 'toque e scroll', icon: 'user' },
          { id: 'ui', x: 330, y: 200, label: 'UI Thread', sub: 'main · desenha', icon: 'phone', tone: 'green' },
          { id: 'js', x: 600, y: 100, label: 'JS Thread', sub: 'React + sua lógica', icon: 'code', tone: 'orange' },
          { id: 'layout', x: 600, y: 300, label: 'Layout', sub: 'Yoga calcula', icon: 'layers', tone: 'violet' }
        ],
        edges: [
          { id: 'e1', from: 'user', to: 'ui', label: 'gesto' },
          { id: 'e2', from: 'ui', to: 'js', label: 'evento' },
          { id: 'e3', from: 'js', to: 'layout', label: 'nova árvore' },
          { id: 'e4', from: 'layout', to: 'ui', label: 'commit' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'Tela travada', title: 'O botão não responde e a animação engasga',
          text: '<p>Para parecer fluido, o app precisa entregar um frame a cada <strong>16,7 ms</strong> (60 Hz), ou 8,3 ms em telas de 120 Hz.</p><p>Quando um toque demora a responder, quase sempre a causa é a <strong>JS thread</strong> ocupada demais.</p>',
          scene: { type: 'diagram', on: ['user', 'ui', 'js'], badges: { ui: 'meta: 60 fps' } }
        },
        {
          tag: 'conceito', label: 'As threads', title: 'Quem faz o quê',
          text: '<p>O toque chega na <strong>UI thread</strong>, vira evento para a <strong>JS thread</strong>, o React calcula a nova árvore, o <strong>Yoga</strong> calcula o layout e o resultado é aplicado na tela.</p><p>No desenho: o toque vai da UI thread para a JS thread, que passa pelo layout e devolve a tela pronta.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'] }
        },
        {
          tag: 'problema', label: 'JS ocupada', title: 'Trabalho pesado bloqueia tudo',
          text: '<p>A JS thread roda um loop só, como o <a href="#event-loop">Event Loop</a> do Node. Um <code>JSON.parse</code> enorme ou um filtro em 50 mil itens segura essa thread.</p><p>Enquanto isso, eventos de toque ficam esperando e animações feitas em JS param.</p><p>No desenho: a seta da UI thread para a JS thread está em vermelho, porque a JS está presa no loop.</p>',
          scene: { type: 'diagram', on: ['ui', 'js'], fail: ['e2'], bad: ['js'], badges: { js: 'loop de 800 ms' } }
        },
        {
          tag: 'tecnica', label: 'Reanimated', title: 'Animar na UI thread com Reanimated',
          text: '<p>Com <strong>Reanimated</strong> e <strong>Gesture Handler</strong>, o gesto e a animação rodam em <em>worklets</em> na UI thread.</p><p>Mesmo que a JS thread esteja ocupada, o cartão continua acompanhando o dedo.</p>',
          scene: {
            type: 'code', lang: 'jsx',
            code: `import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

function Card() {
  const x = useSharedValue(0);

  const pan = Gesture.Pan()
    .onUpdate((e) => { x.value = e.translationX; }) // roda na UI thread
    .onEnd(() => { x.value = withSpring(0); });

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, style]} />
    </GestureDetector>
  );
}`,
            hl: [8, 11, 12, 13]
          }
        },
        {
          tag: 'pegadinha', label: 'useNativeDriver', title: 'Animated com useNativeDriver',
          text: '<p>Na API <code>Animated</code> do próprio React Native, <code>useNativeDriver: true</code> envia a animação inteira para o nativo antes de começar.</p><p>Pegadinha: só funciona com propriedades que não mexem no layout, como <code>transform</code> e <code>opacity</code>. <code>width</code> e <code>height</code> não são suportados.</p>',
          scene: {
            type: 'code', lang: 'jsx',
            code: `Animated.timing(opacity, {
  toValue: 1,
  duration: 300,
  useNativeDriver: true, // anima no nativo
}).start();`,
            hl: [4]
          }
        },
        {
          tag: "comparar",
          label: "No tempo",
          title: "Travando ou fluindo",
          text: "<p>O mesmo cálculo de 800 ms ocupa a JS thread. A animação feita com <code>Animated</code> em JS para de ganhar frames durante todo esse tempo.</p><p>A animação com Reanimated roda como worklet na UI thread e continua a 60 fps, porque não depende da JS thread.</p>",
          scene: {
            type: "seq",
            unit: "ms",
            tmax: 1000,
            note: "cálculo de 800 ms na JS thread",
            lanes: [
              {
                id: "js",
                label: "JS thread",
                sub: "lógica do app"
              },
              {
                id: "uia",
                label: "Animated em JS",
                sub: "depende da JS"
              },
              {
                id: "uir",
                label: "Reanimated",
                sub: "worklet na UI thread"
              }
            ],
            items: [
              {
                type: "span",
                lane: "js",
                from: 100,
                to: 900,
                label: "cálculo pesado (800 ms)",
                tone: "err"
              },
              {
                type: "span",
                lane: "uia",
                from: 0,
                to: 100,
                label: "ok",
                tone: "ok"
              },
              {
                type: "span",
                lane: "uia",
                from: 100,
                to: 900,
                label: "animação congelada",
                tone: "err"
              },
              {
                type: "span",
                lane: "uia",
                from: 900,
                to: 1000,
                label: "volta",
                tone: "ok"
              },
              {
                type: "span",
                lane: "uir",
                from: 0,
                to: 1000,
                label: "60 fps o tempo todo",
                tone: "ok"
              }
            ]
          }
        },
        {
          tag: 'solucao', label: 'JS leve', title: 'Mantenha a JS thread leve',
          text: '<p>A regra é tirar da JS thread tudo que não precisa estar lá.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Evite na JS thread', tone: 'rust', icon: 'x', items: ['Processar listas enormes no cliente', 'Parse de payloads gigantes', 'Animações controladas por setState', 'Re-renders em cascata a cada evento'] },
            right: { title: 'Prefira', tone: 'green', icon: 'check', items: ['Paginar e filtrar no backend', 'Payloads enxutos vindos da API', 'Reanimated ou useNativeDriver', 'Componentes memoizados (ver <a href="#memoizacao">memoização</a>)'] }
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como responder',
          text: '<p>Explique as duas threads, dê um exemplo concreto de travamento e diga como evitaria: trabalho pesado fora do JS, animações na UI thread.</p>',
          scene: { type: 'diagram', on: ['user', 'ui'], flow: ['e1'], good: ['ui'], badges: { ui: '60 fps mesmo com JS ocupada' } }
        }
      ],
      quiz: {
        q: "Um cálculo de 800 ms roda ao tocar num botão e a animação congela. Qual é a melhor correção?",
        options: [
          "Tirar o trabalho pesado da JS thread e animar com Reanimated na UI thread",
          "Aumentar o duration da animação",
          "Colocar setTimeout(0) dentro do loop",
          "Trocar a FlatList por ScrollView"
        ],
        answer: 0,
        why: "Com a JS thread bloqueada, a animação feita em JS não ganha frames. A animação na UI thread (worklet) continua fluindo, e o trabalho pesado deve sair da JS thread ou ser dividido."
      },
      answer: 'O React Native tem uma JS thread, onde roda o React e a lógica do app, e a UI thread, que desenha as views nativas e recebe os toques. Se a JS thread fica ocupada com trabalho pesado, o app deixa de responder e as animações engasgam. Por isso eu manteria a JS thread leve, moveria processamento pesado para o backend ou para o nativo, e faria animações e gestos com Reanimated e Gesture Handler, que rodam na UI thread. Na API Animated, usaria useNativeDriver para transform e opacity.',
      deep: [
        {
          type: 'table', title: 'Orçamento por frame',
          head: ['Taxa da tela', 'Tempo por frame'],
          rows: [['60 Hz', '16,7 ms'], ['90 Hz', '11,1 ms'], ['120 Hz', '8,3 ms']]
        },
        {
          type: 'table', title: 'Formas de animar',
          head: ['Opção', 'Onde roda', 'Quando usar'],
          rows: [
            ['setState a cada frame', 'JS thread', 'Evitar'],
            ['Animated + useNativeDriver', 'Nativo, após o start', 'Transições simples de transform e opacity'],
            ['Reanimated', 'UI thread (worklets)', 'Gestos, animações interativas e complexas']
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'rn-listas',
      title: 'Listas grandes',
      en: 'FlatList e FlashList',
      subtitle: 'Exibir um feed com milhares de itens sem estourar memória nem travar o scroll.',
      level: 'Base',
      minutes: 7,
      learn: [
        'Por que ScrollView com milhares de itens trava',
        'Como a virtualização renderiza só o que aparece na tela',
        'As props que mais importam na FlatList',
        'Quando usar FlashList',
        'Como fazer paginação infinita sem chamadas duplicadas'
      ],
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Um feed com 10 mil produtos',
          text: '<p>Com <code>ScrollView</code>, todos os filhos são renderizados de uma vez, mesmo os que estão a 200 telas de distância.</p><p>Resultado: abertura lenta, muita memória e scroll pesado em aparelhos Android mais simples.</p>',
          scene: {
            type: 'stats',
            items: [
              { k: 'Itens no feed', v: '10.000' },
              { k: 'Montados com ScrollView', v: '10.000', tone: 'rust' },
              { k: 'Montados com FlatList', v: '~ dezenas', tone: 'green' }
            ]
          }
        },
        {
          tag: 'conceito', label: 'Virtualização', title: 'Renderizar só o que está na tela',
          text: '<p>Listas virtualizadas montam apenas os itens visíveis e uma margem acima e abaixo. Ao rolar, itens que saem da janela são desmontados ou reciclados.</p><p>Teste na simulação: compare quantos itens ficam montados em cada modo.</p>',
          scene: { type: 'widget', name: 'virtualList', props: { platform: 'mobile' } }
        },
        {
          tag: 'tecnica', label: 'FlatList', title: 'Uma FlatList bem configurada',
          text: '<p><code>renderItem</code> estável com <code>useCallback</code> e o item com <code>React.memo</code> evitam re-renderizar linhas que não mudaram.</p><p>Se todas as linhas têm a mesma altura, <code>getItemLayout</code> evita medir cada uma.</p>',
          scene: {
            type: 'code', lang: 'jsx',
            code: `const ProductRow = React.memo(function ProductRow({ product }) {
  return <Text>{product.name}</Text>;
});

const renderItem = useCallback(
  ({ item }) => <ProductRow product={item} />,
  []
);

<FlatList
  data={products}
  keyExtractor={(item) => item.id}
  renderItem={renderItem}
  initialNumToRender={10}
  windowSize={5}
  getItemLayout={(_, index) => ({
    length: ROW_HEIGHT,
    offset: ROW_HEIGHT * index,
    index,
  })}
  onEndReached={loadNextPage}
  onEndReachedThreshold={0.5}
/>`,
            hl: [1, 5, 12, 16]
          }
        },
        {
          tag: 'conceito', label: 'Cada prop', title: 'O que cada prop faz',
          text: '<p>Saber o porquê de cada prop é o que diferencia quem decorou de quem entende.</p>',
          scene: {
            type: 'table', head: ['Prop', 'Para que serve'],
            rows: [
              ['keyExtractor', 'Chave estável por item; evita remontar linhas ao atualizar a lista'],
              ['renderItem + React.memo', 'Linhas que não mudaram não renderizam de novo'],
              ['getItemLayout', 'Altura fixa: pula a medição e deixa scrollToIndex instantâneo'],
              ['initialNumToRender', 'Quantos itens entram no primeiro frame (padrão 10)'],
              ['windowSize', 'Quantas "telas" ficam montadas ao redor da visível (padrão 21)'],
              ['onEndReached', 'Dispara a busca da próxima página perto do fim']
            ]
          }
        },
        {
          tag: 'comparar', label: 'Qual usar', title: 'ScrollView, FlatList ou FlashList',
          text: '<p>A <strong>FlashList</strong>, da Shopify, recicla as células em vez de desmontar e montar de novo. Em listas grandes e com itens variados, costuma ter scroll mais estável.</p>',
          scene: {
            type: 'table', head: ['Componente', 'Como funciona', 'Quando usar'],
            rows: [
              ['ScrollView', 'Renderiza todos os filhos', 'Poucos itens, como um formulário'],
              ['FlatList', 'Virtualiza: monta só a janela visível', 'Padrão para listas médias e grandes'],
              ['FlashList', 'Virtualiza e recicla células', 'Feeds grandes e itens de alturas variadas']
            ],
            hl: [2]
          }
        },
        {
          tag: 'pegadinha', label: 'Paginação', title: 'onEndReached pode disparar várias vezes',
          text: '<p>Durante o scroll, <code>onEndReached</code> pode ser chamado mais de uma vez antes da primeira página chegar. Sem proteção, o app busca a mesma página duas vezes e duplica itens.</p><p>Use uma trava e paginação por <strong>cursor</strong> no backend.</p>',
          scene: {
            type: 'code', lang: 'jsx',
            code: `const loading = useRef(false);

async function loadNextPage() {
  if (loading.current || !hasMore) return;
  loading.current = true;
  try {
    const page = await api.get(\`/products?cursor=\${cursor}\`);
    setProducts((prev) => [...prev, ...page.items]);
    setCursor(page.nextCursor);
    setHasMore(Boolean(page.nextCursor));
  } finally {
    loading.current = false;
  }
}`,
            hl: [4, 5, 12]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Do banco até a tela',
          text: '<p>Mostre que você enxerga o fluxo inteiro: a API pagina por cursor com <a href="#indices">índice</a>, a lista virtualiza e cada linha é memoizada.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'API paginada', s: 'cursor + LIMIT', tone: 'blue' },
              { t: 'FlatList / FlashList', s: 'virtualização', tone: 'green' },
              { t: 'Item memoizado', s: 'React.memo', tone: 'violet' },
              { t: 'Altura fixa', s: 'getItemLayout', tone: 'orange' }
            ]
          }
        }
      ],
      quiz: {
        q: "Um feed de 10 mil itens usa ScrollView com map e trava ao abrir. O que resolve?",
        options: [
          "Usar FlatList ou FlashList para virtualizar e montar só o que está visível",
          "Envolver o ScrollView com React.memo",
          "Carregar as imagens em resolução maior",
          "Montar a lista dentro de um useEffect"
        ],
        answer: 0,
        why: "ScrollView monta todos os itens de uma vez. Listas virtualizadas montam só a janela visível e reciclam as células."
      },
      answer: 'Para listas grandes, eu não usaria ScrollView, porque ele renderiza todos os itens de uma vez. Usaria FlatList ou FlashList, que virtualizam a lista e mantêm montados só os itens próximos da área visível. Configuraria keyExtractor estável, renderItem memoizado com React.memo no item e getItemLayout quando a altura é fixa. Para paginação infinita, protegeria o onEndReached contra chamadas duplicadas e usaria paginação por cursor no backend.',
      deep: [
        {
          type: 'code', title: 'Paginação por cursor no backend (PostgreSQL)', lang: 'sql',
          code: `-- Primeira página
SELECT id, name, price
FROM products
ORDER BY id
LIMIT 20;

-- Próximas páginas: continua depois do último id recebido
SELECT id, name, price
FROM products
WHERE id > $1
ORDER BY id
LIMIT 20;`,
          hl: [10]
        },
        { type: 'note', tone: 'blue', title: 'Por que cursor e não OFFSET?', html: 'Com <code>OFFSET 5000</code>, o banco ainda percorre e descarta 5.000 linhas. Com cursor (<code>WHERE id &gt; $1</code>) e índice, ele vai direto ao ponto. Além disso, itens inseridos durante a rolagem não fazem a lista pular ou repetir registros.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'rn-navegacao',
      title: 'Navegação',
      en: 'React Navigation',
      subtitle: 'Organizar telas de login e do app logado, stacks aninhados, foco de tela e deep links.',
      level: 'Base',
      minutes: 7,
      learn: [
        'Como montar o fluxo de autenticação trocando de navigator',
        'Como stacks e tabs se aninham',
        'Por que telas do stack continuam montadas',
        'O que passar em params',
        'Como funciona deep linking'
      ],
      diagram: {
        w: 780, h: 380,
        nodes: [
          { id: 'root', x: 380, y: 80, label: 'Navigation', sub: 'NavigationContainer', icon: 'layers', tone: 'violet' },
          { id: 'auth', x: 150, y: 210, label: 'Auth Stack', sub: 'Login, Cadastro', icon: 'lock', tone: 'orange' },
          { id: 'tabs', x: 470, y: 210, label: 'App Tabs', sub: 'Home, Pedidos, Perfil', icon: 'list', tone: 'green' },
          { id: 'home', x: 470, y: 320, label: 'Home Stack', sub: 'Lista → Detalhe', icon: 'layers', tone: 'blue' },
          { id: 'link', x: 690, y: 210, label: 'Deep link', sub: 'app://pedido/42', icon: 'link', tone: 'mint' }
        ],
        edges: [
          { id: 'e1', from: 'root', to: 'auth', label: 'sem token' },
          { id: 'e2', from: 'root', to: 'tabs', label: 'com token' },
          { id: 'e3', from: 'tabs', to: 'home' },
          { id: 'e4', from: 'link', to: 'home', label: 'Detalhe' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Telas de quem está logado e de quem não está',
          text: '<p>Quem não tem sessão vê login e cadastro. Quem tem vê as abas do app. E o botão voltar nunca pode levar alguém logado de volta para o login.</p>',
          scene: { type: 'diagram', on: ['root', 'auth', 'tabs'] }
        },
        {
          tag: 'tecnica', label: 'Auth flow', title: 'Trocar de telas conforme o token',
          text: '<p>Em vez de navegar manualmente para o login, renderize telas diferentes conforme o token. Quando o token muda, o React Navigation troca o conjunto de telas sozinho.</p><p>O histórico antigo some, então o voltar não retorna ao login.</p>',
          scene: {
            type: 'code', lang: 'jsx',
            code: `function RootNavigator() {
  const { token, isLoading } = useAuth();

  if (isLoading) return <SplashScreen />;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
        <Stack.Screen name="App" component={AppTabs} />
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
}`,
            hl: [8, 9, 10, 11]
          }
        },
        {
          tag: 'conceito', label: 'Aninhados', title: 'Tabs com stacks dentro',
          text: '<p>Cada aba costuma ter seu próprio stack. Na aba Home, você vai de Lista para Detalhe e volta, sem perder a posição das outras abas.</p><p>No desenho: a raiz abre as tabs, e a aba Home tem seu próprio stack.</p>',
          scene: { type: 'diagram', on: ['root', 'tabs', 'home'], flow: ['e2', 'e3'], badges: { home: 'Lista → Detalhe' } }
        },
        {
          tag: 'pegadinha', label: 'Foco de tela', title: 'A tela anterior continua montada',
          text: '<p>Ao ir de Lista para Detalhe, a Lista <strong>não é desmontada</strong>. Ao voltar, um <code>useEffect</code> com <code>[]</code> não roda de novo, então os dados podem estar velhos.</p><p>Para agir sempre que a tela ganha foco, use <code>useFocusEffect</code>.</p>',
          scene: {
            type: 'code', lang: 'jsx',
            code: `import { useFocusEffect } from '@react-navigation/native';

useFocusEffect(
  useCallback(() => {
    refetchOrders(); // roda sempre que a tela ganha foco

    return () => {
      // cleanup quando a tela perde o foco
    };
  }, [refetchOrders])
);`,
            hl: [3, 5]
          }
        },
        {
          tag: 'tecnica', label: 'Params', title: 'Passe ids, não objetos inteiros',
          text: '<p>Passe o <strong>id</strong> e deixe a tela de destino buscar os dados (ou ler do cache do TanStack Query).</p><p>Objetos inteiros em params ficam desatualizados e não combinam com deep links, que só carregam texto na URL.</p>',
          scene: {
            type: 'code', lang: 'jsx',
            code: `// Lista
navigation.navigate('OrderDetail', { orderId: 42 });

// Detalhe
function OrderDetail({ route }) {
  const { orderId } = route.params;
  const { data: order } = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => getOrder(orderId),
  });
  // ...
}`,
            hl: [2, 6]
          }
        },
        {
          tag: 'tecnica', label: 'Deep link', title: 'Abrir uma tela a partir de um link',
          text: '<p>Um link como <code>meuapp://pedido/42</code>, vindo de uma notificação ou e-mail, abre direto a tela de Detalhe.</p><p>Para links <code>https://</code> abrirem o app, configure Universal Links (iOS) e App Links (Android), com arquivos de verificação no seu domínio.</p><p>No desenho: o link abre direto a tela dentro da aba Home.</p>',
          scene: { type: 'diagram', on: ['link', 'home', 'tabs'], flow: ['e4'], badges: { link: 'push ou e-mail' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como responder',
          text: '<p>Mostre a estrutura (auth flow, tabs com stacks), cite a pegadinha do foco e explique o deep link. São três pontos que mostram experiência real.</p>',
          scene: { type: 'diagram', flow: ['e2', 'e3', 'e4'] }
        }
      ],
      quiz: {
        q: "Você volta do detalhe para a lista e o useEffect da lista não roda de novo para atualizar os dados. Por quê?",
        options: [
          "É um bug do React Navigation",
          "Faltou keyExtractor na FlatList",
          "O useEffect só roda em produção",
          "No stack, a tela anterior continua montada; use useFocusEffect para reagir ao foco"
        ],
        answer: 3,
        why: "A lista nunca desmontou, então o efeito de montagem não roda de novo. useFocusEffect dispara toda vez que a tela volta a ficar em foco."
      },
      answer: 'Eu usaria React Navigation com um navigator raiz que renderiza o fluxo de autenticação ou o app logado conforme o token, assim o histórico é trocado e o usuário não volta para o login. Dentro do app, organizaria abas com um stack por aba. Como as telas do stack continuam montadas, usaria useFocusEffect para recarregar dados quando a tela volta a ter foco. Passaria apenas ids nos params e configuraria deep linking com Universal Links e App Links para abrir telas a partir de notificações e e-mails.',
      deep: [
        {
          type: 'code', title: 'Configuração de deep linking', lang: 'jsx',
          code: `const linking = {
  prefixes: ['meuapp://', 'https://meuapp.com'],
  config: {
    screens: {
      App: {
        screens: {
          Home: {
            screens: {
              OrderDetail: 'pedido/:orderId',
            },
          },
        },
      },
    },
  },
};

<NavigationContainer linking={linking}>{/* ... */}</NavigationContainer>`,
          hl: [2, 9]
        },
        {
          type: 'table', title: 'Tipos de link',
          head: ['Tipo', 'Exemplo', 'Observação'],
          rows: [
            ['Custom scheme', 'meuapp://pedido/42', 'Simples, mas qualquer app pode registrar o mesmo esquema'],
            ['Universal Link (iOS)', 'https://meuapp.com/pedido/42', 'Exige o arquivo apple-app-site-association no domínio'],
            ['App Link (Android)', 'https://meuapp.com/pedido/42', 'Exige o arquivo assetlinks.json no domínio']
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'rn-performance',
      title: 'Performance no app',
      en: 'React Native performance',
      subtitle: 'Inicialização, re-renders, imagens e ferramentas para medir antes de otimizar.',
      level: 'Sênior',
      minutes: 8,
      learn: [
        'Por que medir em build de release num aparelho real',
        'Como reduzir o tempo de inicialização',
        'Como encontrar re-renders desnecessários',
        'Cuidados com imagens e logs em produção',
        'Quais ferramentas usar em cada caso'
      ],
      steps: [
        {
          tag: 'problema', label: 'Por onde começar', title: 'O app está lento. E agora?',
          text: '<p>Não comece otimizando no escuro. Meça em <strong>build de release</strong>, num <strong>Android intermediário</strong>. O modo debug e o simulador num computador potente escondem os problemas reais.</p>',
          scene: {
            type: 'flow', active: 0,
            items: [
              { t: 'Medir', s: 'release, aparelho real', tone: 'blue' },
              { t: 'Identificar', s: 'JS, UI, rede ou imagem?', tone: 'orange' },
              { t: 'Corrigir', s: 'uma coisa por vez', tone: 'green' },
              { t: 'Medir de novo', s: 'comparar antes e depois', tone: 'violet' }
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Inicialização', title: 'Abrir o app mais rápido',
          text: '<p>Tempo até a primeira tela útil é uma das métricas que mais pesam na percepção do usuário.</p>',
          scene: {
            type: 'table', head: ['Técnica', 'Efeito'],
            rows: [
              ['Hermes', 'Bytecode pré-compilado: menos trabalho para iniciar (padrão hoje)'],
              ['Carregar telas sob demanda', 'Não importar o app inteiro no arquivo de entrada'],
              ['Adiar SDKs não essenciais', 'Analytics e chat podem iniciar depois da primeira tela'],
              ['Buscar só o essencial', 'A tela inicial pede menos dados; o resto vem depois'],
              ['Reduzir dependências', 'Bundle menor carrega e é interpretado mais rápido']
            ]
          }
        },
        {
          tag: 'tecnica', label: 'Re-renders', title: 'Encontrar renderizações desnecessárias',
          text: '<p>Use o Profiler do <strong>React Native DevTools</strong> para ver quais componentes renderizam e quanto tempo levam. Depois aplique <a href="#memoizacao">memoização</a> onde a medição mostrar ganho.</p><p>Um vilão comum: objeto ou função criados no render passados para um item memoizado.</p>',
          scene: {
            type: 'code', lang: 'jsx',
            code: `// Ruim: novo objeto e nova função a cada render
<ProductRow style={{ padding: 8 }} onPress={() => open(item.id)} />

// Melhor: referências estáveis
const styles = StyleSheet.create({ row: { padding: 8 } });
const handlePress = useCallback((id) => open(id), [open]);

<ProductRow style={styles.row} id={item.id} onPress={handlePress} />`,
            hl: [2, 5, 6]
          }
        },
        {
          tag: 'problema', label: 'Imagens', title: 'Imagens pesadas derrubam memória e scroll',
          text: '<p>Uma foto de 4000 px exibida numa miniatura de 80 px é decodificada inteira na memória. Em uma lista, isso causa travamentos e até fechamentos do app.</p>',
          scene: {
            type: 'compare',
            left: { title: 'Sem cuidado', tone: 'rust', icon: 'x', items: ['Original de vários MB na miniatura', 'Baixa de novo a cada visita', 'Formato JPEG pesado', 'Tela em branco até carregar'] },
            right: { title: 'Com cuidado', tone: 'green', icon: 'check', items: ['Backend ou CDN entrega o tamanho certo', 'Cache em disco (por exemplo, expo-image)', 'WebP ou AVIF', 'Placeholder enquanto carrega'] }
          }
        },
        {
          tag: 'pegadinha', label: 'console.log', title: 'console.log em produção custa caro',
          text: '<p>Logar objetos grandes serializa dados na JS thread, mesmo sem ninguém vendo o console. Remova os logs no build de produção e use uma ferramenta de monitoramento para erros.</p>',
          scene: {
            type: 'code', lang: 'js', file: 'babel.config.js',
            code: `module.exports = {
  presets: ['babel-preset-expo'],
  env: {
    production: {
      plugins: ['transform-remove-console'],
    },
  },
};`,
            hl: [5]
          }
        },
        {
          tag: 'tecnica', label: 'Ferramentas', title: 'Qual ferramenta para qual problema',
          text: '<p>Cite ferramentas pelo problema que elas resolvem, não como lista decorada.</p>',
          scene: {
            type: 'table', head: ['Ferramenta', 'Para quê'],
            rows: [
              ['React Native DevTools', 'Profiler do React, inspeção de componentes e console'],
              ['Perf Monitor', 'FPS da JS thread e da UI thread em tempo real'],
              ['Android Studio Profiler / Xcode Instruments', 'CPU, memória e problemas no lado nativo'],
              ['Sentry ou Crashlytics', 'Crashes e performance de usuários reais em produção']
            ]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Mostre método, não truques',
          text: '<p>O entrevistador sênior quer ver processo: medir, achar o gargalo, corrigir e provar a melhora. Depois cite exemplos concretos de correção.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'Medir', s: 'release + aparelho real', tone: 'blue' },
              { t: 'Identificar', s: 'Profiler e Perf Monitor', tone: 'orange' },
              { t: 'Corrigir', s: 'memo, imagens, lazy', tone: 'green' },
              { t: 'Validar', s: 'métricas em produção', tone: 'violet' }
            ]
          }
        }
      ],
      quiz: {
        q: "O app ficou lento depois de uma feature nova. Qual é o primeiro passo?",
        options: [
          "Colocar useMemo em todos os componentes",
          "Medir com o profiler do React Native DevTools e achar onde o tempo é gasto",
          "Reescrever a tela em código nativo",
          "Remover todas as imagens"
        ],
        answer: 1,
        why: "Otimizar sem medir troca um problema por outro. O profiler mostra re-renderizações, tempo de inicialização e o que realmente custa."
      },
      answer: 'Antes de otimizar, eu mediria em build de release num aparelho Android intermediário, usando o Profiler do React Native DevTools e o Perf Monitor para saber se o gargalo está na JS thread, na UI thread, na rede ou nas imagens. Para inicialização, usaria Hermes, carregaria telas sob demanda e adiaria SDKs não essenciais. Para re-renders, estabilizaria referências e aplicaria memoização onde a medição mostrasse ganho. Também pediria imagens no tamanho certo com cache em disco, removeria console.log do build de produção e acompanharia a performance real com Sentry ou Crashlytics.',
      deep: [
        {
          type: 'list', title: 'Checklist rápido de performance',
          items: [
            'Medir em release, nunca em debug',
            'Listas com FlatList ou FlashList (ver <a href="#rn-listas">Listas grandes</a>)',
            'Animações na UI thread (ver <a href="#rn-threads">Threads e animações</a>)',
            'Imagens no tamanho de exibição, com cache',
            'Sem console.log no build de produção',
            'Payloads enxutos e paginados vindos da API'
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'rn-nativo',
      title: 'Módulos nativos e permissões',
      en: 'Native modules',
      subtitle: 'Quando sair do JavaScript, como expor código Swift e Kotlin, código por plataforma e permissões.',
      level: 'Sênior',
      minutes: 8,
      learn: [
        'Quando vale escrever um módulo nativo',
        'Como a Expo Modules API e os TurboModules expõem código nativo',
        'Como separar código por plataforma',
        'Como pedir permissões e lidar com a negação'
      ],
      diagram: {
        w: 740, h: 340,
        nodes: [
          { id: 'js', x: 110, y: 170, label: 'App JS', sub: 'TypeScript', icon: 'code', tone: 'orange' },
          { id: 'spec', x: 360, y: 170, label: 'Spec + Codegen', sub: 'contrato tipado', icon: 'file', tone: 'violet' },
          { id: 'ios', x: 610, y: 90, label: 'iOS', sub: 'Swift / Obj-C', icon: 'phone', tone: 'blue' },
          { id: 'android', x: 610, y: 250, label: 'Android', sub: 'Kotlin / Java', icon: 'phone', tone: 'green' }
        ],
        edges: [
          { id: 'e1', from: 'js', to: 'spec', label: 'chama' },
          { id: 'e2', from: 'spec', to: 'ios' },
          { id: 'e3', from: 'spec', to: 'android' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Não existe biblioteca para isso',
          text: '<p>O app precisa integrar uma maquininha de pagamento cujo SDK só existe em Swift e Kotlin. Nenhuma biblioteca JavaScript resolve.</p><p>Hora de escrever um <strong>módulo nativo</strong>.</p>',
          scene: { type: 'diagram', on: ['js'], badges: { js: 'SDK só nativo' } }
        },
        {
          tag: 'conceito', label: 'Quando', title: 'Quando ir para o nativo',
          text: '<p>Módulo nativo tem custo: duas plataformas para manter e testar. Use quando realmente precisar.</p>',
          scene: {
            type: 'table', head: ['Situação', 'Caminho'],
            rows: [
              ['Câmera, localização, notificações', 'Biblioteca pronta do Expo ou da comunidade'],
              ['SDK de terceiro só em Swift ou Kotlin', 'Módulo nativo próprio'],
              ['Cálculo pesado que trava a JS thread', 'Nativo ou C++ via JSI'],
              ['Widget na tela inicial, extensões do sistema', 'Código nativo e config plugin']
            ],
            hl: [1]
          }
        },
        {
          tag: 'tecnica', label: 'Expo Modules', title: 'Expondo código nativo com a Expo Modules API',
          text: '<p>Com a Expo Modules API você declara as funções em Swift e Kotlin com uma DSL simples, e chama do JavaScript como uma função assíncrona.</p>',
          scene: {
            type: 'code', lang: 'ts', file: 'Swift + TypeScript',
            code: `// ios/BatteryModule.swift
import ExpoModulesCore

public class BatteryModule: Module {
  public func definition() -> ModuleDefinition {
    Name("Battery")

    AsyncFunction("getLevel") { () -> Float in
      UIDevice.current.isBatteryMonitoringEnabled = true
      return UIDevice.current.batteryLevel
    }
  }
}

// src/battery.ts
import { requireNativeModule } from 'expo-modules-core';

const Battery = requireNativeModule('Battery');
const level = await Battery.getLevel();`,
            hl: [6, 8, 18]
          }
        },
        {
          tag: 'tecnica', label: 'Codegen', title: 'Um contrato, duas implementações',
          text: '<p>Sem Expo, o caminho é um <strong>TurboModule</strong>: você escreve a spec em TypeScript e o <strong>Codegen</strong> gera o código de ligação para iOS e Android.</p><p>Se o nativo não implementar o contrato, o build falha, em vez de quebrar em produção.</p><p>No desenho: o JS fala com a spec, e a spec leva às implementações de iOS e Android.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], badges: { spec: 'spec em TypeScript' } }
        },
        {
          tag: 'tecnica', label: 'Por plataforma', title: 'Código diferente para iOS e Android',
          text: '<p>Para pequenas diferenças, use <code>Platform.select</code>. Para componentes muito diferentes, crie arquivos <code>.ios.tsx</code> e <code>.android.tsx</code>: o bundler escolhe o certo.</p>',
          scene: {
            type: 'code', lang: 'jsx',
            code: `import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  card: {
    ...Platform.select({
      ios: { shadowOpacity: 0.15, shadowRadius: 8 },
      android: { elevation: 4 },
    }),
  },
});

// Ou arquivos separados:
// DatePicker.ios.tsx e DatePicker.android.tsx
import DatePicker from './DatePicker'; // o bundler escolhe`,
            hl: [5, 14]
          }
        },
        {
          tag: 'pegadinha', label: 'Permissões', title: 'Pedir permissão e lidar com o "não"',
          text: '<p>No iOS, o diálogo do sistema aparece <strong>uma vez só</strong>. Se o usuário negar, o app precisa explicar o motivo e oferecer abrir os Ajustes.</p><p>O app deve continuar funcionando sem o recurso, com uma alternativa.</p>',
          tip: { title: 'Bom saber', text: 'No iOS, cada permissão exige um texto explicando o uso no Info.plist (no Expo, em app.json). Sem ele, o app fecha ao pedir a permissão e pode ser rejeitado na revisão.' },
          scene: {
            type: 'code', lang: 'jsx',
            code: `import * as Location from 'expo-location';
import { Linking } from 'react-native';

async function getPosition() {
  const { status, canAskAgain } =
    await Location.requestForegroundPermissionsAsync();

  if (status !== 'granted') {
    if (!canAskAgain) Linking.openSettings();
    return null; // o app continua sem localização
  }

  return Location.getCurrentPositionAsync({});
}`,
            hl: [6, 9, 10]
          }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Como responder',
          text: '<p>Mostre critério: primeiro procuraria uma biblioteca mantida; só escreveria nativo quando necessário, com contrato tipado e testes nas duas plataformas.</p>',
          scene: {
            type: 'flow',
            items: [
              { t: 'Existe lib mantida?', s: 'Expo ou comunidade', tone: 'green' },
              { t: 'Não existe', s: 'módulo nativo', tone: 'orange' },
              { t: 'Contrato tipado', s: 'Expo Modules ou Codegen', tone: 'violet' },
              { t: 'Testar iOS e Android', s: 'aparelhos reais', tone: 'blue' }
            ]
          }
        }
      ],
      quiz: {
        q: "Você precisa integrar um SDK de pagamento que só existe em Swift e Kotlin. Qual caminho?",
        options: [
          "Reescrever o SDK em JavaScript",
          "Carregar o SDK dentro de uma WebView",
          "Criar um módulo nativo (Expo Modules API ou TurboModule) com um contrato em TypeScript",
          "Chamar o SDK pela bridge antiga com JSON"
        ],
        answer: 2,
        why: "O módulo nativo expõe o SDK ao JavaScript por um contrato único, com uma implementação em iOS e outra em Android por trás."
      },
      answer: 'Primeiro eu verificaria se existe uma biblioteca mantida, do Expo ou da comunidade, porque código nativo significa manter duas plataformas. Se fosse necessário, por exemplo para um SDK que só existe em Swift e Kotlin, escreveria um módulo com a Expo Modules API ou um TurboModule com spec em TypeScript e Codegen, garantindo um contrato tipado entre JavaScript e nativo. Para diferenças pequenas usaria Platform.select, e para permissões explicaria o motivo antes de pedir, trataria a negação sem quebrar o app e ofereceria abrir os Ajustes.',
      deep: [
        {
          type: 'flow', title: 'Fluxo de permissão',
          items: [
            { t: 'Explicar o motivo', s: 'tela própria do app', tone: 'blue' },
            { t: 'Pedir permissão', s: 'diálogo do sistema', tone: 'violet' },
            { t: 'Concedida', s: 'usar o recurso', tone: 'green' },
            { t: 'Negada', s: 'alternativa + Ajustes', tone: 'rust' }
          ]
        },
        {
          type: 'code', title: 'Texto de permissão no app.json (Expo)', lang: 'json',
          code: `{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSLocationWhenInUseUsageDescription": "Usamos sua localização para mostrar lojas próximas."
      }
    }
  }
}`,
          hl: [5]
        }
      ]
    }
  ]
});
})();
