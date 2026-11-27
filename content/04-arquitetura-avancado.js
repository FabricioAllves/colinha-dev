(() => {
const PYRAMID = '<div style="display:grid;gap:8px;justify-items:center;width:min(100%,480px)">'
  + '<div style="width:42%;padding:10px;border:1.5px solid var(--ink);border-radius:10px;background:var(--violet);box-shadow:var(--pop);text-align:center"><b>E2E</b><br><small>poucos · fluxos críticos</small></div>'
  + '<div style="width:70%;padding:10px;border:1.5px solid var(--ink);border-radius:10px;background:var(--blue);box-shadow:var(--pop);text-align:center"><b>Integração</b><br><small>app + banco, contratos</small></div>'
  + '<div style="width:100%;padding:10px;border:1.5px solid var(--ink);border-radius:10px;background:var(--green);box-shadow:var(--pop);text-align:center"><b>Unitários</b><br><small>muitos · rápidos · regras de negócio</small></div>'
  + '</div>';

const CICD = [
  { t: 'Pull Request', s: 'Alteração de código' },
  { t: 'Lint e Type Check', s: 'Validação estática' },
  { t: 'Testes automatizados', s: 'Unitários e integração' },
  { t: 'Build', s: 'Compilação e imagem Docker' },
  { t: 'Deploy HML', s: 'Validação em homologação' },
  { t: 'Deploy PROD', s: 'Disponibilização da versão' },
  { t: 'Monitoramento', s: 'Métricas, erros e rollback' }
];

COURSE.add({
  id: 'arquitetura', order: 6, num: '06',
  title: 'Arquitetura, testes e DevOps',
  icon: 'git',
  blurb: 'SOLID, Clean Architecture, testes, pipeline de CI/CD, observabilidade e deploy com rollback.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'solid',
      title: 'SOLID',
      en: 'SOLID principles',
      subtitle: 'Cinco princípios para código desacoplado, extensível e fácil de manter, aplicados a um checkout com vários gateways.',
      level: 'Pleno',
      minutes: 7,
      learn: [
        'O que cada letra do SOLID significa',
        'Como o if/else de gateways vira um contrato comum',
        'Open/Closed e Dependency Inversion na prática',
        'Onde o Strategy Pattern aparece'
      ],
      diagram: {
        w: 720, h: 360,
        nodes: [
          { id: 'svc', x: 105, y: 180, label: 'PaymentService', sub: 'regra de negócio', icon: 'card', tone: 'green' },
          { id: 'gw', x: 380, y: 180, label: 'PaymentGateway', sub: 'interface', icon: 'layers', tone: 'violet' },
          { id: 'pg', x: 600, y: 80, label: 'PagarmeGateway', sub: 'implements', icon: 'server' },
          { id: 'mp', x: 600, y: 180, label: 'MercadoPagoGateway', sub: 'implements', icon: 'server' },
          { id: 'st', x: 600, y: 280, label: 'StripeGateway', sub: 'implements', icon: 'server' }
        ],
        edges: [
          { id: 'e1', from: 'svc', to: 'gw', label: 'usa' },
          { id: 'e2', from: 'pg', to: 'gw', dash: true },
          { id: 'e3', from: 'mp', to: 'gw', dash: true },
          { id: 'e4', from: 'st', to: 'gw', dash: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Um if para cada gateway',
          text: '<p>Imagine que seu checkout suporta três gateways de pagamento. A forma ingênua espalha condições pelo código.</p><p>Cada gateway novo obriga a mexer na regra de negócio que já funciona. É aí que nascem os bugs.</p>',
          scene: { type: 'code', lang: 'ts', code: `if (provider === 'pagarme') {
  // ...
} else if (provider === 'mercadopago') {
  // ...
} else if (provider === 'stripe') {
  // ...
}`, hl: [1, 3, 5], caption: 'Cada provedor novo é mais um else if dentro do serviço.' }
        },
        {
          tag: 'conceito', label: 'As 5 letras', title: 'O que significa SOLID',
          text: '<p>São cinco princípios de design de software que ajudam a construir aplicações mais fáceis de manter.</p><p>Na entrevista, não recite a lista. Mostre um exemplo onde o princípio resolveu um problema real.</p>',
          scene: { type: 'table', head: ['Princípio', 'Explicação'], rows: [
            ['S — Single Responsibility', 'Uma classe ou módulo deve possuir uma razão principal para mudar'],
            ['O — Open/Closed', 'Aberto para extensão e fechado para modificações desnecessárias'],
            ['L — Liskov Substitution', 'Implementações substituíveis devem respeitar o contrato esperado'],
            ['I — Interface Segregation', 'Interfaces pequenas e específicas'],
            ['D — Dependency Inversion', 'Depender de abstrações, não de implementações concretas']
          ] }
        },
        {
          tag: 'solucao', label: 'Contrato', title: 'Crie um contrato comum',
          text: '<p>Em vez do <code>if/else</code>, defina uma interface <code>PaymentGateway</code> com o método que todo gateway precisa ter.</p><p>O serviço de pagamento passa a conhecer só esse contrato.</p>',
          scene: { type: 'code', lang: 'ts', code: `interface PaymentGateway {
  charge(data: PaymentData): Promise<Payment>;
}`, hl: [2] }
        },
        {
          tag: 'tecnica', label: 'Implementações', title: 'Uma classe por gateway',
          text: '<p>Cada integração vira uma classe independente que implementa o contrato.</p><p>Adicionar o Stripe é criar uma classe nova. Nada no <code>PaymentService</code> muda: isso é <strong>Open/Closed</strong>.</p>',
          scene: { type: 'code', lang: 'ts', code: `class PagarmeGateway implements PaymentGateway {
  async charge(data: PaymentData) {
    // Integração
  }
}

class MercadoPagoGateway implements PaymentGateway {
  async charge(data: PaymentData) {
    // Integração
  }
}`, hl: [1, 7] }
        },
        {
          tag: 'conceito', label: 'Dependências', title: 'Dependency Inversion no desenho',
          text: '<p>O <code>PaymentService</code> aponta para a abstração. As implementações também apontam para ela.</p><p>A regra de negócio fica no centro e os detalhes de cada provedor ficam na borda. Nos testes, basta passar uma implementação mock.</p><p>No desenho: as setas dos três gateways apontam para o contrato <strong>PaymentGateway</strong>, e o serviço só conhece o contrato.</p>',
          scene: { type: 'diagram', on: ['svc', 'gw', 'pg', 'mp', 'st'], flow: ['e1', 'e2', 'e3', 'e4'], badges: { gw: 'contrato estável' } }
        },
        {
          tag: 'pegadinha', label: 'Strategy', title: 'Isso também é o Strategy Pattern',
          text: '<p>Escolher a implementação em tempo de execução, mantendo o mesmo contrato, é o <strong>Strategy Pattern</strong>.</p><p>Vale citar na entrevista: mostra que você reconhece padrões, sem decorar nomes soltos.</p>',
          scene: { type: 'compare',
            left: { title: 'Sem abstração', tone: 'rust', icon: 'x', items: ['if/else espalhado pelo serviço', 'Gateway novo altera a regra de negócio', 'Difícil testar sem chamar o provedor real'] },
            right: { title: 'Com contrato', tone: 'green', icon: 'check', items: ['Serviço depende de PaymentGateway', 'Gateway novo é uma classe nova', 'Mock do contrato nos testes'] } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Fale do exemplo, não da definição',
          text: '<p>Use o caso dos gateways: o problema do <code>if/else</code>, o contrato, as implementações e o ganho em testes e manutenção.</p>',
          scene: { type: 'diagram', on: ['svc', 'gw', 'mp'], flow: ['e1', 'e3'], badges: { mp: 'trocável' } }
        }
      ],
      quiz: {
        q: "Seu checkout tem um if para cada gateway e agora vai entrar o Stripe. Qual mudança aplica Open/Closed e Dependency Inversion?",
        options: [
          "Adicionar mais um else if no PaymentService",
          "Criar a interface PaymentGateway e uma classe StripeGateway, e o serviço recebe o gateway por injeção",
          "Mover os ifs para um arquivo utils.ts",
          "Criar um microsserviço para cada gateway"
        ],
        answer: 1,
        why: "O serviço passa a depender do contrato, e um gateway novo entra como nova implementação, sem mexer na regra de negócio. É o Strategy Pattern com injeção de dependência."
      },
      answer: 'Aplicaria SOLID de forma pragmática. No checkout com vários gateways, por exemplo, criaria um contrato comum PaymentGateway e implementações independentes. Assim o serviço de pagamento depende da abstração, novos gateways entram sem alterar a regra de negócio principal e os testes podem usar uma implementação mock.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Veja também <a href="#injecao-dependencia">Injeção de dependência</a> e <a href="#clean-architecture">Clean Architecture</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'clean-architecture',
      title: 'Clean Architecture',
      en: 'Clean Architecture',
      subtitle: 'Separar as regras de negócio dos detalhes de infraestrutura, como Express, Prisma e gateways.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'Qual problema a Clean Architecture resolve',
        'Uma estrutura de pastas possível em Node.js',
        'Para onde apontam as dependências',
        'Quando o excesso de camadas vira overengineering'
      ],
      diagram: {
        w: 720, h: 340,
        nodes: [
          { id: 'pres', x: 120, y: 90, label: 'Presentation', sub: 'controllers, routes', icon: 'globe', tone: 'violet' },
          { id: 'app', x: 360, y: 90, label: 'Application', sub: 'use-cases', icon: 'cog', tone: 'blue' },
          { id: 'dom', x: 600, y: 170, label: 'Domain', sub: 'entities, repositories', icon: 'box', tone: 'green' },
          { id: 'infra', x: 360, y: 250, label: 'Infrastructure', sub: 'database, gateways', icon: 'server', tone: 'orange' },
          { id: 'db', x: 120, y: 250, label: 'PostgreSQL', sub: 'detalhe', icon: 'database' }
        ],
        edges: [
          { id: 'e1', from: 'pres', to: 'app', label: 'chama' },
          { id: 'e2', from: 'app', to: 'dom', label: 'usa' },
          { id: 'e3', from: 'infra', to: 'dom', dash: true },
          { id: 'e4', from: 'infra', to: 'db', label: 'SQL' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Regra de negócio presa ao framework',
          text: '<p>Quando a regra de criar pedido mora dentro do controller do Express e chama o Prisma direto, trocar qualquer peça mexe em tudo.</p><p>Testar a regra também exige subir HTTP e banco.</p>',
          scene: { type: 'diagram', on: ['pres', 'db'], badges: { pres: 'regra misturada aqui' }, bad: ['pres'] }
        },
        {
          tag: 'conceito', label: 'Pastas', title: 'Uma estrutura possível em Node.js',
          text: '<p>Clean Architecture procura separar as regras de negócio dos detalhes de infraestrutura.</p><p>Cada pasta tem um papel: <code>domain</code> guarda entidades e contratos, <code>application</code> os casos de uso, <code>infrastructure</code> banco e gateways, <code>presentation</code> a entrada HTTP.</p>',
          scene: { type: 'code', lang: 'txt', file: 'Estrutura', code: `src/
├── domain/
│   ├── entities/
│   └── repositories/
├── application/
│   └── use-cases/
├── infrastructure/
│   ├── database/
│   └── gateways/
└── presentation/
    ├── controllers/
    └── routes/`, hl: [2, 3, 4] }
        },
        {
          tag: 'tecnica', label: 'Fluxo', title: 'O caminho de uma requisição',
          text: '<p>O controller recebe a requisição e chama um caso de uso. O caso de uso aplica a regra usando entidades e contratos do domínio.</p><p>No desenho: a seta acesa vai da apresentação para a aplicação e dela para o domínio.</p>',
          scene: { type: 'diagram', on: ['pres', 'app', 'dom'], flow: ['e1', 'e2'] }
        },
        {
          tag: 'solucao', label: 'Dependências', title: 'A infraestrutura aponta para o domínio',
          text: '<p>O domínio não deve depender diretamente do Express, Prisma, PostgreSQL ou de um gateway de pagamento.</p><p>A infraestrutura <strong>implementa</strong> os contratos do domínio, como um <code>OrderRepository</code>. Trocar o banco é trocar a implementação.</p><p>No desenho: repare que a seta sai da infraestrutura em direção ao domínio, e não o contrário.</p>',
          scene: { type: 'diagram', on: ['infra', 'dom', 'db'], flow: ['e3', 'e4'], badges: { infra: 'implementa os contratos' }, good: ['dom'] }
        },
        {
          tag: 'trade', label: 'Trade-off', title: 'Cuidado com o overengineering',
          text: '<p>Camadas têm custo: mais arquivos, mais interfaces, mais indireção.</p><p>Um CRUD simples não precisa de quatro camadas. Ajuste o nível de abstração à complexidade do projeto.</p>',
          scene: { type: 'compare',
            left: { title: 'Vale a pena', tone: 'green', icon: 'check', items: ['Regras de negócio ricas, como checkout e pagamentos', 'Várias integrações que podem mudar', 'Time grande e projeto de longa duração'] },
            right: { title: 'Pode ser exagero', tone: 'orange', icon: 'alert', items: ['CRUD simples', 'Protótipo ou prova de conceito', 'Abstrações sem segunda implementação à vista'] } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Mostre o benefício e o limite',
          text: '<p>Explique a separação, cite o ganho em testes e evolução, e termine dizendo que adequaria o nível de abstração ao projeto.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'] }
        }
      ],
      quiz: {
        q: "Onde deve ficar a regra \"pedido acima de R$ 1.000 exige análise antifraude\" numa Clean Architecture?",
        options: [
          "No caso de uso ou na entidade de domínio, sem depender de Express ou Prisma",
          "No controller do Express",
          "Numa trigger do PostgreSQL",
          "No repositório que usa o Prisma"
        ],
        answer: 0,
        why: "Regra de negócio fica no domínio e na camada de aplicação. Controller e repositório são detalhes de entrega e de infraestrutura que podem mudar sem afetar a regra."
      },
      answer: 'Utilizaria Clean Architecture para separar regras de negócio dos detalhes de infraestrutura, facilitando testes e evolução da aplicação. Entretanto, adequaria o nível de abstração à complexidade do projeto para evitar overengineering.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'testes',
      title: 'Testes unitários, integração e E2E',
      en: 'Testing strategy',
      subtitle: 'O que cada tipo de teste valida e como dividir o esforço entre eles.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'A diferença entre teste unitário, de integração e E2E',
        'Um exemplo de cada com Jest, Supertest e Playwright',
        'Por que a pirâmide é referência, não regra',
        'Por que cobertura de comportamento vale mais que percentual'
      ],
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Como saber que nada quebrou?',
          text: '<p>Cada deploy pode quebrar o cálculo do desconto, a gravação do pedido ou o botão de comprar.</p><p>Testes diferentes pegam falhas em níveis diferentes. A pergunta é quanto investir em cada um.</p>',
          scene: { type: 'html', html: PYRAMID, caption: 'Pirâmide de testes: uma referência comum, não uma proporção obrigatória.' }
        },
        {
          tag: 'tecnica', label: 'Unitário', title: 'Teste unitário',
          text: '<p>Valida uma regra de negócio isoladamente. Roda em milissegundos e não depende de banco nem de rede.</p>',
          scene: { type: 'code', lang: 'js', file: 'discount.test.js', code: `it('should calculate the discount', () => {
  expect(calculateDiscount(100, 10)).toBe(90);
});`, hl: [2] }
        },
        {
          tag: 'tecnica', label: 'Integração', title: 'Teste de integração',
          text: '<p>Valida a interação entre componentes, como a aplicação e o banco de dados.</p><p>Com <strong>Supertest</strong> você chama a rota de verdade. Com <strong>Testcontainers</strong> sobe um PostgreSQL real só para o teste.</p>',
          scene: { type: 'code', lang: 'js', file: 'orders.test.js', code: `it('should create an order', async () => {
  const response = await request(app)
    .post('/orders')
    .send(orderData);

  expect(response.status).toBe(201);
});`, hl: [2, 3, 6] }
        },
        {
          tag: 'tecnica', label: 'E2E', title: 'Teste E2E',
          text: '<p>Valida o fluxo completo sob a perspectiva do usuário: navegador, frontend, API e banco.</p><p>É o mais lento e frágil. Reserve para os fluxos mais críticos, como o checkout.</p>',
          scene: { type: 'code', lang: 'js', file: 'checkout.spec.js', code: `await page.goto('/checkout');

await page.getByRole('button', {
  name: 'Comprar'
}).click();

await expect(
  page.getByText('Pedido criado')
).toBeVisible();`, hl: [1, 5, 9] }
        },
        {
          tag: 'comparar', label: 'Comparação', title: 'Cada tipo no seu lugar',
          text: '<p>Ferramentas comuns: Jest, Vitest, Supertest, Playwright, Cypress e Testcontainers.</p>',
          scene: { type: 'table', head: ['Tipo', 'Valida', 'Ferramentas'], rows: [
            ['Unitário', 'Comportamentos isolados e regras de negócio', 'Jest, Vitest'],
            ['Integração', 'Comunicação entre componentes e dependências', 'Supertest, Testcontainers'],
            ['E2E', 'Fluxos completos da aplicação', 'Playwright, Cypress']
          ] }
        },
        {
          tag: 'pegadinha', label: 'Cobertura', title: '100% de cobertura não garante nada',
          text: '<p>Um teste pode executar todas as linhas sem verificar nada importante.</p><p>Priorize <strong>cobertura de comportamento</strong>: os casos que importam para o negócio, incluindo erros e limites.</p>',
          scene: { type: 'compare',
            left: { title: 'Foco em percentual', tone: 'rust', icon: 'x', items: ['Testes que só executam linhas', 'Asserts fracos', 'Meta de número em vez de qualidade'] },
            right: { title: 'Foco em comportamento', tone: 'green', icon: 'check', items: ['Regras críticas cobertas', 'Casos de erro e limite testados', 'E2E nos fluxos que geram receita'] } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Uma estratégia, não uma lista',
          text: '<p>Diga o que cada camada de teste protege e onde você colocaria mais esforço no projeto.</p>',
          scene: { type: 'html', html: PYRAMID }
        }
      ],
      quiz: {
        q: "Você quer garantir que POST /orders grava no banco e responde 201. Qual teste é o mais adequado?",
        options: [
          "Teste unitário com o banco mockado",
          "Teste E2E com Playwright clicando na interface",
          "Teste de integração com Supertest e um banco real, por exemplo com Testcontainers",
          "Nenhum: 100% de cobertura já garante"
        ],
        answer: 2,
        why: "O que está em jogo é a interação entre a API e o banco, então é teste de integração. E2E é mais caro e fica para os fluxos críticos completos."
      },
      answer: 'Utilizaria testes unitários para regras de negócio, testes de integração para validar infraestrutura e contratos, e testes E2E para os fluxos mais críticos. Priorizaria qualidade e cobertura de comportamento, não apenas percentual de cobertura de código.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'ci-cd',
      title: 'CI/CD',
      en: 'Continuous Integration / Delivery',
      subtitle: 'Automatizar integração, validação e entrega, do Pull Request até a produção monitorada.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'As etapas de um pipeline típico',
        'A diferença entre Continuous Delivery e Continuous Deployment',
        'Por que homologação e produção ficam separadas',
        'Onde entram monitoramento e rollback'
      ],
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Deploy manual é arriscado',
          text: '<p>Rodar testes "quando lembrar" e subir a versão na mão gera erro humano e deploys raros e grandes.</p><p>CI/CD automatiza o processo de integração, validação e entrega de software.</p>',
          scene: { type: 'flow', items: CICD, caption: 'Um pipeline típico, do Pull Request ao monitoramento.' }
        },
        {
          tag: 'tecnica', label: 'Validação', title: 'Lint e Type Check',
          text: '<p>Cada Pull Request dispara o pipeline. A primeira barreira é a validação estática: <strong>lint</strong> e <strong>type check</strong> do TypeScript.</p><p>É barato e pega erros antes de qualquer teste rodar.</p>',
          scene: { type: 'flow', items: CICD, active: 1 }
        },
        {
          tag: 'tecnica', label: 'Testes', title: 'Testes automatizados',
          text: '<p>Testes unitários e de integração rodam em todo PR. Também vale incluir <strong>análise de vulnerabilidades</strong> das dependências.</p><p>Se algo falhar, o merge fica bloqueado.</p>',
          scene: { type: 'flow', items: CICD, active: 2 }
        },
        {
          tag: 'tecnica', label: 'Build', title: 'Build e imagem Docker',
          text: '<p>Com o código aprovado, o pipeline compila e gera uma imagem Docker versionada.</p><p>A mesma imagem segue para homologação e produção, o que evita o "na minha máquina funciona".</p>',
          scene: { type: 'flow', items: CICD, active: 3 }
        },
        {
          tag: 'solucao', label: 'Homologação', title: 'Deploy em homologação',
          text: '<p>Ambientes separados: a versão é validada em <strong>HML</strong> antes de chegar aos clientes.</p><p>Aqui rodam testes E2E e validações manuais quando necessário.</p>',
          scene: { type: 'flow', items: CICD, active: 4 }
        },
        {
          tag: 'solucao', label: 'Produção', title: 'Produção, monitoramento e rollback',
          text: '<p>O deploy em produção usa uma estratégia que reduz risco, como Rolling Update ou Canary.</p><p>Depois vem o <strong>monitoramento</strong>: métricas e erros dizem se a versão está saudável ou se é hora de rollback.</p>',
          scene: { type: 'flow', items: CICD, active: 6 }
        },
        {
          tag: 'comparar', label: 'Conceitos', title: 'CI, Delivery e Deployment',
          text: '<p>As três siglas são parecidas e aparecem em entrevista. A diferença está no último passo: alguém aprova ou o pipeline publica sozinho.</p>',
          scene: { type: 'table', head: ['Conceito', 'Significado'], rows: [
            ['Continuous Integration', 'Integrar e validar mudanças frequentemente'],
            ['Continuous Delivery', 'Manter o software pronto para implantação'],
            ['Continuous Deployment', 'Implantar automaticamente mudanças aprovadas pelo pipeline']
          ] }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Descreva o pipeline que você montaria',
          text: '<p>Percorra as etapas em ordem e feche com a estratégia de deploy e o plano de rollback.</p>',
          scene: { type: 'flow', items: CICD }
        }
      ],
      quiz: {
        q: "O deploy de sexta quebrou produção porque um teste falhava e ninguém viu. O que o pipeline deveria fazer?",
        options: [
          "Rodar os testes só depois do deploy em produção",
          "Bloquear o merge do Pull Request quando lint, type check ou testes falham",
          "Pedir para cada dev rodar os testes antes do push",
          "Desativar os testes que falham para não atrasar a entrega"
        ],
        answer: 1,
        why: "O CI valida toda mudança automaticamente e impede que código quebrado avance. Depender de disciplina manual é justamente o que ele elimina."
      },
      answer: 'Configuraria pipelines para executar lint, type check, testes, análise de vulnerabilidades e build. Utilizaria ambientes separados de homologação e produção, com estratégias de deploy e rollback que reduzam riscos.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Continue em <a href="#deploy-rollback">Estratégias de deploy e rollback</a> e <a href="#observabilidade">Observabilidade</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'observabilidade',
      title: 'Observabilidade',
      en: 'Observability',
      subtitle: 'Entender o comportamento interno do sistema a partir dos sinais que ele produz: logs, métricas e traces.',
      level: 'Sênior',
      minutes: 8,
      learn: [
        'Os três pilares: logs, métricas e traces',
        'Como escrever um log estruturado útil',
        'Como um Trace ID liga eventos de serviços diferentes',
        'Por que P95 e P99 importam mais que a média'
      ],
      diagram: {
        w: 720, h: 300,
        nodes: [
          { id: 'cli', x: 80, y: 120, label: 'Cliente', icon: 'user' },
          { id: 'api', x: 260, y: 120, label: 'Checkout API', sub: 'span 1', icon: 'server', tone: 'green' },
          { id: 'pay', x: 450, y: 120, label: 'payment-api', sub: 'span 2', icon: 'card', tone: 'violet' },
          { id: 'gw', x: 630, y: 120, label: 'Gateway', sub: 'span 3 · lento', icon: 'globe', tone: 'orange' },
          { id: 'obs', x: 360, y: 250, label: 'CloudWatch / Grafana', sub: 'logs, métricas, traces', icon: 'activity', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'cli', to: 'api' },
          { id: 'e2', from: 'api', to: 'pay' },
          { id: 'e3', from: 'pay', to: 'gw' },
          { id: 'e4', from: 'api', to: 'obs', dash: true },
          { id: 'e5', from: 'pay', to: 'obs', dash: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'A API está lenta. Onde?',
          text: '<p>Um cliente reclama que o pagamento demora. A requisição passou por três serviços e um gateway externo.</p><p>Sem sinais do sistema, você está adivinhando.</p>',
          scene: { type: 'diagram', on: ['cli', 'api', 'pay', 'gw'], flow: ['e1', 'e2', 'e3'], badges: { cli: '8 segundos?' } }
        },
        {
          tag: 'conceito', label: '3 pilares', title: 'Logs, métricas e traces',
          text: '<p>Cada pilar responde uma pergunta diferente. Juntos, eles levam do sintoma à causa.</p>',
          scene: { type: 'flow', items: [
            { t: 'Logs', s: 'O que aconteceu? Erros, eventos e informações de execução.', tone: 'orange' },
            { t: 'Métricas', s: 'Quanto aconteceu? CPU, latência, erros e requisições.', tone: 'green' },
            { t: 'Traces', s: 'Onde aconteceu? Caminho de uma requisição entre serviços.', tone: 'violet' }
          ] }
        },
        {
          tag: 'tecnica', label: 'Log estruturado', title: 'Logs em JSON, com contexto',
          text: '<p>Um log estruturado tem campos pesquisáveis em vez de uma frase solta.</p><p>Com <code>requestId</code> e <code>orderId</code> você filtra tudo o que aconteceu com aquele pedido.</p>',
          scene: { type: 'code', lang: 'js', code: `logger.error({
  requestId: 'req-123',
  orderId: 'order-456',
  service: 'payment-api',
  provider: 'pagarme',
  error: 'Gateway timeout'
});`, hl: [2, 3] }
        },
        {
          tag: 'tecnica', label: 'Tracing', title: 'Um Trace ID atravessa os serviços',
          text: '<p>Com um <strong>Correlation ID</strong> ou <strong>Trace ID</strong>, podemos relacionar eventos de diferentes serviços.</p><p>O trace mostra cada etapa (span) e quanto tempo levou. Aqui, o gargalo é o gateway.</p><p>No desenho: o mesmo trace-id acompanha a requisição da API até o gateway, e é ali que aparecem os 7,2 s.</p>',
          scene: { type: 'diagram', flow: ['e2', 'e3', 'e4', 'e5'], badges: { api: 'trace-id: req-123', gw: '7,2 s' }, bad: ['gw'] }
        },
        {
          tag: 'conceito', label: 'Métricas', title: 'Métricas importantes',
          text: '<p>Monitore principalmente latência, taxa de erros, throughput e saturação de recursos, com alertas para agir antes do incidente crescer.</p>',
          scene: { type: 'table', head: ['Métrica', 'Significado'], rows: [
            ['Throughput', 'Volume de operações por intervalo'],
            ['Error Rate', 'Percentual de operações com erro'],
            ['Latency', 'Tempo de resposta'],
            ['P95', '95% das operações terminam dentro desse tempo'],
            ['P99', '99% das operações terminam dentro desse tempo'],
            ['Saturation', 'Proximidade do limite de capacidade']
          ], hl: [3, 4] }
        },
        {
          tag: 'pegadinha', label: 'Percentis', title: 'A mediana engana',
          text: '<p>A mediana pode continuar baixa enquanto uma parcela dos usuários sofre com lentidão.</p><p>Por isso alertas olham <strong>P95</strong> e <strong>P99</strong>, não a média.</p>',
          scene: { type: 'widget', name: 'latencyChart' }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Do alerta à causa',
          text: '<p>Conte como você investigaria: métrica dispara o alerta, o trace mostra o serviço lento, os logs explicam o erro. Ferramentas: Grafana, Prometheus, CloudWatch, OpenTelemetry, Datadog e Sentry.</p>',
          scene: { type: 'diagram', on: ['api', 'pay', 'obs'], flow: ['e4', 'e5'], badges: { obs: 'alerta: P99 > 1 s' } }
        }
      ],
      quiz: {
        q: "A média de latência é 150 ms, mas usuários reclamam de lentidão. O que você olha primeiro?",
        options: [
          "Só a média, porque ela está boa",
          "O uso de disco do servidor de logs",
          "Reiniciar a API e observar",
          "P95/P99 e os traces das requisições lentas para achar o serviço culpado"
        ],
        answer: 3,
        why: "A média esconde a cauda. P95/P99 mostram quantos usuários sofrem, e o trace com Trace ID aponta em que serviço o tempo é gasto."
      },
      answer: 'Utilizaria logs estruturados, métricas e distributed tracing para acompanhar o comportamento da aplicação. Monitoraria principalmente latência, taxa de erros, throughput e saturação de recursos, configurando alertas para detectar problemas antes que se tornem incidentes maiores.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'deploy-rollback',
      title: 'Estratégias de deploy e rollback',
      en: 'Deployment strategies',
      subtitle: 'Publicar uma versão nova sem derrubar todo mundo, e voltar rápido quando algo dá errado.',
      level: 'Sênior',
      minutes: 7,
      learn: [
        'Recreate, Rolling Update, Blue/Green e Canary',
        'Como o Blue/Green permite rollback instantâneo',
        'Como liberar uma versão para uma parcela do tráfego',
        'Por que migrations precisam ser compatíveis entre versões'
      ],
      diagram: {
        w: 720, h: 320,
        nodes: [
          { id: 'users', x: 90, y: 160, label: 'Usuários', icon: 'users' },
          { id: 'lb', x: 300, y: 160, label: 'Load Balancer', sub: 'alterna o tráfego', icon: 'split', tone: 'violet' },
          { id: 'blue', x: 560, y: 80, label: 'Blue · v1', sub: 'versão atual', icon: 'server', tone: 'blue' },
          { id: 'green', x: 560, y: 240, label: 'Green · v2', sub: 'nova versão', icon: 'server', tone: 'green' }
        ],
        edges: [
          { id: 'e1', from: 'users', to: 'lb' },
          { id: 'e2', from: 'lb', to: 'blue' },
          { id: 'e3', from: 'lb', to: 'green' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Deploy que derruba produção',
          text: '<p>Desligar a versão antiga e subir a nova deixa o sistema fora do ar por um tempo. Se a nova tiver bug, todos os usuários são afetados ao mesmo tempo.</p>',
          scene: { type: 'diagram', on: ['users', 'lb', 'blue'], flow: ['e1', 'e2'], badges: { blue: '100% do tráfego' } }
        },
        {
          tag: 'comparar', label: 'Estratégias', title: 'Quatro formas de publicar',
          text: '<p>Cada estratégia troca simplicidade por segurança de um jeito diferente.</p>',
          scene: { type: 'table', head: ['Estratégia', 'Funcionamento'], rows: [
            ['Recreate', 'Remove a versão anterior e inicia a nova'],
            ['Rolling Update', 'Substitui instâncias gradualmente'],
            ['Blue/Green', 'Mantém dois ambientes e alterna o tráfego'],
            ['Canary', 'Libera a nova versão para uma pequena parcela do tráfego']
          ] }
        },
        {
          tag: 'tecnica', label: 'Blue/Green', title: 'Blue/Green: dois ambientes prontos',
          text: '<p>A versão nova (Green) sobe ao lado da atual (Blue) e é validada sem receber clientes.</p><p>Quando está pronta, o Load Balancer <strong>alterna o tráfego</strong> de uma vez.</p><p>No desenho: o Load Balancer agora manda o tráfego para o ambiente green, e o blue fica em espera.</p>',
          scene: { type: 'diagram', on: ['lb', 'blue', 'green'], flow: ['e1', 'e3'], badges: { green: '100% do tráfego', blue: 'em espera' } }
        },
        {
          tag: 'solucao', label: 'Rollback', title: 'Rollback é só voltar a chave',
          text: '<p>Se a Green apresentar problemas, o Load Balancer volta para a Blue, que ainda está rodando.</p><p>O custo é manter dois ambientes completos durante a transição.</p><p>No desenho: a seta para o green fica vermelha e o tráfego volta para o blue.</p>',
          scene: { type: 'diagram', on: ['lb', 'blue', 'green'], flow: ['e1', 'e2'], fail: ['e3'], badges: { blue: 'tráfego de volta' }, bad: ['green'] }
        },
        {
          tag: 'tecnica', label: 'Canary', title: 'Canary: comece com 10%',
          text: '<p>Libere a nova versão para uma pequena parcela do tráfego e observe as métricas.</p><p>Aumente gradualmente enquanto ela permanecer saudável. Se piorar, volte para 0%.</p>',
          scene: { type: 'widget', name: 'canary' }
        },
        {
          tag: "solucao",
          label: "No tempo",
          title: "Um Canary que deu errado, e tudo bem",
          text: "<p>A nova versão começa com 10% do tráfego. Aos 14 minutos a taxa de erro dela sobe para 4% e o monitoramento dispara o alerta.</p><p>O rollback devolve 100% do tráfego para a versão atual. Só uma pequena parte dos usuários foi afetada.</p>",
          scene: {
            type: "seq",
            unit: "min",
            tmax: 30,
            note: "libera para poucos, observa as métricas e volta rápido",
            lanes: [
              {
                id: "v1",
                label: "Versão atual",
                sub: "estável"
              },
              {
                id: "v2",
                label: "Nova versão",
                sub: "canary"
              },
              {
                id: "mon",
                label: "Monitoramento",
                sub: "erros e latência"
              }
            ],
            items: [
              {
                type: "span",
                lane: "v1",
                from: 0,
                to: 18,
                label: "90% do tráfego",
                tone: "info"
              },
              {
                type: "span",
                lane: "v2",
                from: 0,
                to: 12,
                label: "10% do tráfego",
                tone: "info"
              },
              {
                type: "span",
                lane: "v2",
                from: 12,
                to: 18,
                label: "25%",
                tone: "warn"
              },
              {
                type: "dot",
                lane: "mon",
                at: 5,
                label: "erros 0,2%",
                tone: "ok"
              },
              {
                type: "dot",
                lane: "mon",
                at: 14,
                label: "erros 4%",
                tone: "err"
              },
              {
                type: "msg",
                from: "mon",
                to: "v2",
                at: 16,
                at2: 18,
                label: "alerta → rollback",
                tone: "err"
              },
              {
                type: "dot",
                lane: "v2",
                at: 18,
                label: "desligada",
                tone: "err"
              },
              {
                type: "span",
                lane: "v1",
                from: 18,
                to: 30,
                label: "100% de novo",
                tone: "ok"
              }
            ]
          }
        },
        {
          tag: 'pegadinha', label: 'Migrations', title: 'O banco é compartilhado pelas duas versões',
          text: '<p>Durante a transição, v1 e v2 usam o mesmo banco. Uma migration que remove ou renomeia coluna quebra a versão antiga.</p><p>Faça migrations <strong>compatíveis</strong>: primeiro adicione, depois migre o código, só então remova.</p>',
          scene: { type: 'flow', items: [
            { t: '1. Adicionar', s: 'nova coluna, opcional', tone: 'green' },
            { t: '2. Publicar código', s: 'v2 usa a nova coluna', tone: 'blue' },
            { t: '3. Remover antiga', s: 'só quando ninguém usa', tone: 'orange' }
          ] }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Risco controlado e volta rápida',
          text: '<p>Cite a estratégia, o que você monitora depois da publicação e como faria rollback. Mencionar migrations compatíveis mostra experiência real.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3'], badges: { blue: '90%', green: '10%' } }
        }
      ],
      quiz: {
        q: "A nova versão recebe 10% do tráfego e a taxa de erro dela subiu para 4%. O que se espera num Canary?",
        options: [
          "Voltar o tráfego para a versão atual (rollback) e investigar",
          "Promover para 100% para diluir os erros",
          "Esperar o dia seguinte para ver se melhora",
          "Rodar as migrations de novo"
        ],
        answer: 0,
        why: "O Canary existe para errar com pouca gente. Métrica ruim significa voltar o tráfego e investigar antes de ampliar."
      },
      answer: 'Utilizaria estratégias como Rolling Update, Blue/Green ou Canary para reduzir riscos durante o deploy. Monitoraria indicadores após a publicação e manteria mecanismos de rollback. Também garantiria que migrations de banco fossem compatíveis com as versões da aplicação durante a transição.'
    }
  ]
});

COURSE.add({
  id: 'avancado', order: 7, num: '07',
  title: 'Conceitos adicionais de System Design',
  icon: 'cloud',
  blurb: 'Teorema CAP, replicação e sharding, Saga e comunicação em tempo real: tópicos que diferenciam uma entrevista Sênior.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'teorema-cap',
      title: 'Teorema CAP',
      en: 'CAP theorem',
      subtitle: 'Durante uma partição de rede, um sistema distribuído precisa escolher entre consistência e disponibilidade.',
      level: 'Sênior',
      minutes: 6,
      learn: [
        'O que significam Consistency, Availability e Partition Tolerance',
        'Por que a escolha só aparece durante uma partição',
        'Como um sistema financeiro costuma escolher',
        'Como relacionar CAP com consistência eventual'
      ],
      diagram: {
        w: 720, h: 320,
        nodes: [
          { id: 'cli', x: 360, y: 75, label: 'Cliente', icon: 'user' },
          { id: 'na', x: 170, y: 235, label: 'Nó A', sub: 'saldo = 100', icon: 'database', tone: 'green' },
          { id: 'nb', x: 550, y: 235, label: 'Nó B', sub: 'saldo = 100', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'cli', to: 'na', label: 'escrita' },
          { id: 'e2', from: 'cli', to: 'nb', label: 'leitura' },
          { id: 'e3', from: 'na', to: 'nb', label: 'replicação' }
        ]
      },
      steps: [
        {
          tag: 'conceito', label: 'Normal', title: 'Dois nós sincronizados',
          text: '<p>Em condições normais, a escrita no Nó A é replicada para o Nó B. Qualquer leitura vê o mesmo valor.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e3', 'e2'] }
        },
        {
          tag: 'conceito', label: 'As 3 letras', title: 'Consistency, Availability, Partition Tolerance',
          text: '<p>O teorema CAP envolve três propriedades de sistemas distribuídos.</p>',
          scene: { type: 'table', head: ['Propriedade', 'Significado'], rows: [
            ['Consistency', 'Leituras observam um estado consistente segundo as garantias do modelo'],
            ['Availability', 'Requisições a nós operacionais recebem respostas'],
            ['Partition Tolerance', 'O sistema tolera falhas de comunicação entre nós']
          ] }
        },
        {
          tag: 'problema', label: 'Partição', title: 'A rede entre os nós caiu',
          text: '<p>O Nó A recebe um saque e o saldo vira 20. A replicação falha e o Nó B continua achando que o saldo é 100.</p><p>Uma leitura chega ao Nó B. O que ele responde?</p><p>No desenho: a ligação entre os dois nós está em vermelho, e cada nó ficou com uma versão do saldo.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2'], fail: ['e3'], badges: { na: 'saldo = 20', nb: 'ainda 100?' } }
        },
        {
          tag: 'trade', label: 'Escolha', title: 'Consistência ou disponibilidade',
          text: '<p>Durante uma partição de rede, não é possível garantir simultaneamente consistência linearizável e disponibilidade conforme as definições do teorema.</p>',
          scene: { type: 'compare',
            left: { title: 'Prioriza consistência (CP)', tone: 'blue', icon: 'lock', items: ['Nó B recusa ou espera', 'Ninguém lê dado errado', 'Parte das requisições falha'] },
            right: { title: 'Prioriza disponibilidade (AP)', tone: 'orange', icon: 'zap', items: ['Nó B responde 100', 'Sistema continua no ar', 'Dado pode estar desatualizado'] } }
        },
        {
          tag: 'solucao', label: 'Financeiro', title: 'Um sistema financeiro prefere recusar',
          text: '<p>Um sistema financeiro pode preferir rejeitar temporariamente uma operação a aprovar uma movimentação com dados inconsistentes.</p><p>Já um feed de notícias ou um catálogo pode responder com um dado um pouco antigo.</p>',
          scene: { type: 'diagram', on: ['cli', 'nb'], fail: ['e3', 'e2'], badges: { nb: '503 · tente de novo' } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Ligue a escolha ao negócio',
          text: '<p>Não diga "escolho CP" no vazio. Diga qual dado, qual risco e por quê. Relacione com <a href="#consistencia-eventual">consistência eventual</a> nas partes que toleram atraso.</p>',
          scene: { type: 'diagram', fail: ['e3'], badges: { na: 'consistência', nb: 'disponibilidade' } }
        }
      ],
      quiz: {
        q: "Durante uma partição de rede, o nó B não consegue confirmar o saldo com o nó A. Num sistema de pagamentos, o que é mais seguro?",
        options: [
          "Aprovar com o saldo antigo para manter a disponibilidade",
          "Executar a operação nos dois nós",
          "Recusar ou adiar a operação para não gerar inconsistência",
          "Ignorar a partição, porque ela é rara"
        ],
        answer: 2,
        why: "Em dinheiro, consistência vale mais que responder na hora. Recusar temporariamente evita aprovar uma movimentação com dados errados."
      },
      answer: 'Durante uma partição de rede é preciso escolher entre consistência e disponibilidade. Em operações financeiras, preferiria rejeitar temporariamente a operação a aprovar uma movimentação com dados inconsistentes. Em funcionalidades que toleram atraso, como catálogos e notificações, aceitaria disponibilidade com consistência eventual.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'replicacao-sharding',
      title: 'Replicação vs. Sharding',
      en: 'Replication vs. Sharding',
      subtitle: 'Copiar os dados para distribuir leituras, ou dividir os dados para distribuir volume e escrita.',
      level: 'Sênior',
      minutes: 6,
      learn: [
        'Como réplicas de leitura aliviam o banco principal',
        'O que é atraso de replicação e quando ele incomoda',
        'Como o sharding divide os dados entre servidores',
        'O custo de consultas e transações entre shards'
      ],
      diagram: {
        w: 720, h: 340,
        nodes: [
          { id: 'api', x: 100, y: 170, label: 'API', sub: 'Node.js', icon: 'server', tone: 'green' },
          { id: 'pri', x: 340, y: 90, label: 'Primário', sub: 'escritas', icon: 'database', tone: 'orange' },
          { id: 'r1', x: 590, y: 90, label: 'Réplica 1', sub: 'leituras', icon: 'database', tone: 'blue' },
          { id: 'r2', x: 590, y: 250, label: 'Réplica 2', sub: 'leituras', icon: 'database', tone: 'blue' }
        ],
        edges: [
          { id: 'e1', from: 'api', to: 'pri', label: 'escrita' },
          { id: 'e2', from: 'pri', to: 'r1', label: 'replicação' },
          { id: 'e3', from: 'pri', to: 'r2' },
          { id: 'e4', from: 'api', to: 'r2', label: 'leitura' }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'O banco principal não aguenta',
          text: '<p>Relatórios, listagens e páginas de produto fazem milhares de consultas. O mesmo banco ainda precisa gravar pedidos.</p>',
          scene: { type: 'diagram', on: ['api', 'pri'], flow: ['e1'], badges: { pri: 'CPU 95%' }, bad: ['pri'] }
        },
        {
          tag: 'tecnica', label: 'Replicação', title: 'Replicação: cópias dos dados',
          text: '<p>O primário recebe as escritas e replica para uma ou mais <strong>réplicas</strong>.</p><p>Permite distribuir leituras e aumentar a disponibilidade: se o primário cair, uma réplica pode ser promovida.</p>',
          scene: { type: 'diagram', on: ['pri', 'r1', 'r2'], flow: ['e2', 'e3'] }
        },
        {
          tag: 'solucao', label: 'Leituras', title: 'Leituras vão para as réplicas',
          text: '<p>A API grava no primário e lê das réplicas. O primário fica livre para as escritas.</p><p>No desenho: as escritas seguem para o primário e o SELECT vai para a réplica.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e4'], badges: { r2: 'SELECT', pri: 'INSERT / UPDATE' } }
        },
        {
          tag: 'pegadinha', label: 'Atraso', title: 'Pode haver atraso na replicação',
          text: '<p>A réplica recebe a mudança alguns milissegundos depois. O usuário cria um pedido e, ao listar logo em seguida, ele ainda não aparece.</p><p>Para leituras logo após a escrita, leia do primário.</p><p>No desenho: a cópia do primário para a réplica ainda não chegou, então a leitura não encontra o pedido.</p>',
          scene: { type: 'diagram', on: ['api', 'pri', 'r2'], flow: ['e1', 'e4'], fail: ['e3'], badges: { r2: 'pedido ainda não chegou' } }
        },
        {
          tag: 'tecnica', label: 'Sharding', title: 'Sharding: divisão dos dados',
          text: '<p>Quando o volume de dados ou de escrita passa do que uma instância suporta, o sharding distribui <strong>subconjuntos diferentes</strong> dos dados entre servidores.</p><p>Uma chave de shard, como o <code>customer_id</code>, decide onde cada registro mora.</p>',
          scene: { type: 'table', head: ['Chave de shard', 'Destino'], rows: [
            ['customer_id de 1 a 1M', 'Shard A'],
            ['customer_id de 1M a 2M', 'Shard B'],
            ['customer_id de 2M a 3M', 'Shard C']
          ], caption: 'Exemplo de divisão por faixa. Também é comum dividir por hash da chave.' }
        },
        {
          tag: 'comparar', label: 'Comparação', title: 'Cópias ou divisão?',
          text: '<p>Os dois podem coexistir: cada shard pode ter suas próprias réplicas.</p>',
          scene: { type: 'compare',
            left: { title: 'Replicação', tone: 'blue', icon: 'layers', items: ['Cópias completas dos dados', 'Escala leituras e disponibilidade', 'Escritas continuam em um primário', 'Pode haver atraso de replicação'] },
            right: { title: 'Sharding', tone: 'orange', icon: 'split', items: ['Cada servidor guarda uma parte', 'Escala volume de dados e escrita', 'JOIN entre shards fica difícil', 'Transações distribuídas mais complexas'] } }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Comece pelo mais simples',
          text: '<p>Primeiro réplicas de leitura e índices. Sharding só quando a escrita ou o volume exigirem, e explicando o custo.</p>',
          scene: { type: 'diagram', flow: ['e1', 'e2', 'e3', 'e4'] }
        }
      ],
      quiz: {
        q: "O usuário cria um pedido e, ao recarregar a lista (lida da réplica), o pedido não aparece. O que explica?",
        options: [
          "Bug no INSERT do pedido",
          "Atraso de replicação: a réplica ainda não recebeu o dado",
          "O sharding perdeu o pedido",
          "Cache do navegador"
        ],
        answer: 1,
        why: "Réplicas recebem as escritas com algum atraso. Para ler o que acabou de escrever, leia do primário ou trate a consistência eventual na interface."
      },
      answer: 'Utilizaria réplicas de leitura para aliviar a carga de consultas do banco principal. Consideraria Sharding quando o volume de dados ou de escrita ultrapassasse a capacidade de uma única instância, avaliando a complexidade de consultas e transações distribuídas.'
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'saga',
      title: 'Saga Pattern',
      en: 'Saga Pattern',
      subtitle: 'Coordenar uma operação de negócio entre serviços com bancos independentes, desfazendo passos com compensações.',
      level: 'Sênior',
      minutes: 8,
      learn: [
        'Por que não existe um rollback ACID entre microsserviços',
        'Como funcionam as operações compensatórias',
        'A diferença entre orchestration e choreography',
        'Por que as compensações também precisam ser idempotentes'
      ],
      diagram: {
        w: 760, h: 340,
        nodes: [
          { id: 'ord', x: 110, y: 110, label: 'Pedidos', sub: '1. criar pedido', icon: 'file', tone: 'green' },
          { id: 'est', x: 380, y: 110, label: 'Estoque', sub: '2. reservar', icon: 'box', tone: 'blue' },
          { id: 'pay', x: 650, y: 110, label: 'Pagamento', sub: '3. processar', icon: 'card', tone: 'violet' },
          { id: 'orc', x: 380, y: 270, label: 'Orquestrador', sub: 'Saga', icon: 'cog', tone: 'orange' }
        ],
        edges: [
          { id: 'f1', from: 'ord', to: 'est', label: 'evento' },
          { id: 'f2', from: 'est', to: 'pay', label: 'evento' },
          { id: 'c1', from: 'pay', to: 'est', label: 'liberar estoque', curve: -62 },
          { id: 'c2', from: 'est', to: 'ord', label: 'cancelar pedido', curve: -62 },
          { id: 'o1', from: 'orc', to: 'ord', dash: true },
          { id: 'o2', from: 'orc', to: 'est', dash: true },
          { id: 'o3', from: 'orc', to: 'pay', dash: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'Três serviços, três bancos',
          text: '<p>Uma compra passa por Pedidos, Estoque e Pagamento. Cada serviço tem seu próprio banco.</p><p>Não existe um <code>BEGIN ... COMMIT</code> que abranja os três. Se o pagamento falhar, como desfazer o resto?</p>',
          scene: { type: 'diagram', on: ['ord', 'est', 'pay'] }
        },
        {
          tag: 'conceito', label: 'Saga', title: 'Uma sequência de transações locais',
          text: '<p>Saga é um padrão para coordenar operações de negócio distribuídas entre serviços que possuem bancos independentes.</p><p>Cada passo é uma transação local que dispara o próximo.</p>',
          scene: { type: 'diagram', on: ['ord', 'est', 'pay'], flow: ['f1', 'f2'] }
        },
        {
          tag: 'problema', label: 'Falha', title: 'Pagamento recusado',
          text: '<p>O pedido foi criado e o estoque reservado, mas o pagamento foi recusado.</p><p>Os dois primeiros passos já foram confirmados nos seus bancos.</p><p>No desenho: a seta do Estoque para o Pagamento está em vermelho.</p>',
          scene: { type: 'diagram', on: ['ord', 'est', 'pay'], flow: ['f1'], fail: ['f2'], badges: { pay: 'pagamento recusado' }, bad: ['pay'] }
        },
        {
          tag: 'solucao', label: 'Compensação', title: 'Operações compensatórias',
          text: '<p>A Saga executa o caminho de volta: <strong>4. liberar estoque</strong> e <strong>5. cancelar pedido</strong>.</p><p>Não é um rollback do banco. É uma nova ação de negócio que leva o sistema a um estado aceitável.</p><p>No desenho: as setas acesas agora voltam, do Pagamento para o Estoque e dele para Pedidos.</p>',
          scene: { type: 'diagram', on: ['ord', 'est', 'pay'], flow: ['c1', 'c2'], badges: { est: 'estoque liberado', ord: 'pedido cancelado' } }
        },
        {
          tag: "tecnica",
          label: "No tempo",
          title: "A Saga vista na linha do tempo",
          text: "<p>Cada faixa é um serviço. Primeiro o fluxo vai para a frente: pedido criado, estoque reservado, cobrança.</p><p>Quando o pagamento é recusado, os eventos voltam e cada serviço executa sua compensação, na ordem inversa.</p>",
          scene: {
            type: "seq",
            unit: "ms",
            tmax: 1200,
            note: "ida em azul, falha em vermelho, compensações em laranja",
            lanes: [
              {
                id: "ord",
                label: "Pedidos",
                sub: "banco próprio"
              },
              {
                id: "est",
                label: "Estoque",
                sub: "banco próprio"
              },
              {
                id: "pay",
                label: "Pagamento",
                sub: "banco próprio"
              }
            ],
            items: [
              {
                type: "span",
                lane: "ord",
                from: 0,
                to: 150,
                label: "cria pedido",
                tone: "info"
              },
              {
                type: "msg",
                from: "ord",
                to: "est",
                at: 150,
                at2: 200,
                label: "PedidoCriado",
                tone: "info"
              },
              {
                type: "span",
                lane: "est",
                from: 200,
                to: 350,
                label: "reserva",
                tone: "info"
              },
              {
                type: "msg",
                from: "est",
                to: "pay",
                at: 350,
                at2: 400,
                label: "EstoqueReservado",
                tone: "info"
              },
              {
                type: "span",
                lane: "pay",
                from: 400,
                to: 620,
                label: "cobra o cartão",
                tone: "err"
              },
              {
                type: "dot",
                lane: "pay",
                at: 650,
                label: "recusado",
                tone: "err"
              },
              {
                type: "msg",
                from: "pay",
                to: "est",
                at: 680,
                at2: 730,
                label: "PagamentoRecusado",
                tone: "err"
              },
              {
                type: "span",
                lane: "est",
                from: 730,
                to: 880,
                label: "libera",
                tone: "warn"
              },
              {
                type: "msg",
                from: "est",
                to: "ord",
                at: 880,
                at2: 930,
                label: "EstoqueLiberado",
                tone: "warn"
              },
              {
                type: "span",
                lane: "ord",
                from: 930,
                to: 1080,
                label: "cancela",
                tone: "warn"
              },
              {
                type: "dot",
                lane: "ord",
                at: 1130,
                label: "estado aceitável",
                tone: "ok"
              }
            ]
          }
        },
        {
          tag: 'comparar', label: 'Abordagens', title: 'Orchestration ou Choreography',
          text: '<p>Existem duas abordagens principais. Com orquestrador, o fluxo fica explícito num lugar só. Com coreografia, os serviços ficam mais desacoplados, mas o fluxo é mais difícil de enxergar.</p>',
          scene: { type: 'table', head: ['Abordagem', 'Funcionamento'], rows: [
            ['Orchestration', 'Um coordenador controla as etapas'],
            ['Choreography', 'Os serviços reagem aos eventos uns dos outros']
          ] }
        },
        {
          tag: 'tecnica', label: 'Orquestrador', title: 'Orchestration no desenho',
          text: '<p>O orquestrador chama cada serviço, guarda o estado da Saga e decide quando disparar as compensações.</p>',
          scene: { type: 'diagram', on: ['orc', 'ord', 'est', 'pay'], flow: ['o1', 'o2', 'o3'], badges: { orc: 'estado: compensando' } }
        },
        {
          tag: 'pegadinha', label: 'Idempotência', title: 'Compensações também falham',
          text: '<p>A mensagem de "liberar estoque" pode chegar duas vezes ou falhar no meio.</p><p>Compensações precisam ser <a href="#idempotencia">idempotentes</a> e ter retry, senão o estoque é liberado em dobro.</p>',
          scene: { type: 'flow', items: [
            { t: '1. Criar pedido', tone: 'green' },
            { t: '2. Reservar estoque', tone: 'blue' },
            { t: '3. Processar pagamento', s: 'pagamento recusado', tone: 'rust' },
            { t: '4. Liberar estoque', s: 'compensação', tone: 'orange' },
            { t: '5. Cancelar pedido', s: 'compensação', tone: 'orange' }
          ], active: 3 }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'Rollback entre microsserviços',
          text: '<p>Se perguntarem "como fazer rollback entre microsserviços", a resposta é Saga com compensações, deixando claro que não existe um rollback ACID único entre serviços independentes.</p>',
          scene: { type: 'diagram', on: ['ord', 'est', 'pay'], flow: ['f1', 'c1', 'c2'], fail: ['f2'] }
        }
      ],
      quiz: {
        q: "Pedido criado, estoque reservado, pagamento recusado. Como desfazer numa Saga?",
        options: [
          "Dar ROLLBACK numa transação distribuída entre os três bancos",
          "Deixar o estoque reservado até alguém perceber",
          "Repetir o pagamento até ser aprovado",
          "Executar compensações: liberar o estoque e cancelar o pedido"
        ],
        answer: 3,
        why: "Não existe transação ACID entre serviços independentes. A Saga executa ações de negócio inversas, que precisam ser idempotentes."
      },
      answer: 'Utilizaria Saga para coordenar operações distribuídas que não podem participar da mesma transação ACID. Em caso de falha, executaria operações compensatórias para restabelecer um estado de negócio aceitável, garantindo idempotência e tratamento de falhas nessas compensações.',
      deep: [
        { type: 'note', tone: 'green', title: 'Lições relacionadas', html: 'Veja <a href="#transactional-outbox">Transactional Outbox</a> para publicar os eventos da Saga com segurança e <a href="#microsservicos">Microsserviços vs. Monolito</a>.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'websocket-sse-polling',
      title: 'WebSocket vs. SSE vs. Polling',
      en: 'Real-time communication',
      subtitle: 'Quatro formas de manter a tela atualizada, da mais simples à mais poderosa.',
      level: 'Pleno',
      minutes: 6,
      learn: [
        'Como funcionam Polling e Long Polling',
        'Quando SSE basta para atualizações do servidor',
        'Quando a comunicação bidirecional pede WebSocket',
        'Como escolher pelo caso de uso, não pela moda'
      ],
      diagram: {
        w: 720, h: 320,
        nodes: [
          { id: 'cli', x: 140, y: 160, label: 'Navegador', sub: 'React', icon: 'globe', tone: 'violet' },
          { id: 'srv', x: 560, y: 160, label: 'Servidor', sub: 'Node.js', icon: 'server', tone: 'green' }
        ],
        edges: [
          { id: 'req', from: 'cli', to: 'srv', label: 'GET /status', curve: 70 },
          { id: 'res', from: 'srv', to: 'cli', label: 'resposta / eventos', curve: 70 },
          { id: 'ws', from: 'cli', to: 'srv', label: 'WebSocket', both: true }
        ]
      },
      steps: [
        {
          tag: 'problema', label: 'O problema', title: 'A tela precisa refletir o servidor',
          text: '<p>Status de uma importação, notificações, progresso de processamento, chat. Em todos, o servidor sabe de algo novo e o navegador precisa ficar sabendo.</p>',
          scene: { type: 'diagram', on: ['cli', 'srv'], badges: { srv: 'algo mudou' } }
        },
        {
          tag: 'tecnica', label: 'Polling', title: 'Polling: perguntar de tempos em tempos',
          text: '<p>O cliente consulta periodicamente, por exemplo a cada 5 segundos.</p><p>Simples e funciona em qualquer lugar. Bom para o status de uma importação. O custo são muitas requisições vazias.</p><p>No desenho: pedido e resposta se repetem a cada 5 segundos, mesmo sem novidade.</p>',
          scene: { type: 'diagram', flow: ['req', 'res'], badges: { cli: 'a cada 5 s' } }
        },
        {
          tag: 'tecnica', label: 'Long Polling', title: 'Long Polling: o servidor segura a resposta',
          text: '<p>O servidor mantém a requisição aguardando até ter um dado novo (ou dar timeout). Assim que responde, o cliente abre outra.</p><p>Menos requisições vazias. Usado para notificações.</p><p>No desenho: só a seta de pedido está acesa; a resposta volta quando houver dado novo.</p>',
          scene: { type: 'diagram', flow: ['req'], badges: { srv: 'aguardando dado novo…' } }
        },
        {
          tag: 'tecnica', label: 'SSE', title: 'SSE: o servidor envia eventos',
          text: '<p>Com <strong>Server-Sent Events</strong>, o servidor envia eventos ao cliente continuamente pela mesma conexão HTTP.</p><p>É unidirecional: ótimo para progresso de processamento.</p><p>No desenho: só a seta do servidor para o cliente está acesa.</p>',
          scene: { type: 'diagram', flow: ['res'], badges: { cli: 'progresso: 42%' } }
        },
        {
          tag: 'tecnica', label: 'WebSocket', title: 'WebSocket: conversa nos dois sentidos',
          text: '<p>Uma conexão persistente e bidirecional. Cliente e servidor enviam mensagens a qualquer momento.</p><p>É o caso do chat em tempo real. Com várias instâncias, entra o Redis Pub/Sub (veja o <a href="#chat-tempo-real">cenário de chat</a>).</p><p>No desenho: a mesma conexão leva mensagens nos dois sentidos.</p>',
          scene: { type: 'diagram', flow: ['ws'], badges: { cli: 'envia mensagem', srv: 'envia mensagem' } }
        },
        {
          tag: "comparar",
          label: "Lado a lado",
          title: "Quando o cliente fica sabendo",
          text: "<p>O servidor muda o dado em <strong>2 s</strong> e em <strong>7 s</strong>. Cada faixa mostra quando o cliente recebe a novidade.</p><p>O Polling só descobre na próxima pergunta. Long Polling, SSE e WebSocket recebem praticamente na hora.</p>",
          scene: {
            type: "seq",
            unit: "s",
            tmax: 12,
            note: "mudanças no servidor em 2 s e em 7 s",
            lanes: [
              {
                id: "poll",
                label: "Polling",
                sub: "pergunta a cada 5 s"
              },
              {
                id: "long",
                label: "Long Polling",
                sub: "pedido fica aberto"
              },
              {
                id: "sse",
                label: "SSE",
                sub: "servidor → cliente"
              },
              {
                id: "ws",
                label: "WebSocket",
                sub: "nos dois sentidos"
              }
            ],
            items: [
              {
                type: "dot",
                lane: "poll",
                at: 0,
                label: "pergunta",
                tone: "muted"
              },
              {
                type: "dot",
                lane: "poll",
                at: 5,
                label: "vê a 1ª mudança (3 s depois)",
                tone: "warn"
              },
              {
                type: "dot",
                lane: "poll",
                at: 10,
                label: "vê a 2ª mudança",
                tone: "warn"
              },
              {
                type: "span",
                lane: "long",
                from: 0,
                to: 2,
                label: "aberto",
                tone: "info"
              },
              {
                type: "dot",
                lane: "long",
                at: 2,
                label: "resposta",
                tone: "ok"
              },
              {
                type: "span",
                lane: "long",
                from: 2.3,
                to: 7,
                label: "novo pedido aberto",
                tone: "info"
              },
              {
                type: "dot",
                lane: "long",
                at: 7,
                label: "resposta",
                tone: "ok"
              },
              {
                type: "span",
                lane: "sse",
                from: 0,
                to: 12,
                label: "canal aberto do servidor",
                tone: "info"
              },
              {
                type: "dot",
                lane: "sse",
                at: 2,
                label: "evento",
                tone: "ok"
              },
              {
                type: "dot",
                lane: "sse",
                at: 7,
                label: "evento",
                tone: "ok"
              },
              {
                type: "span",
                lane: "ws",
                from: 0,
                to: 12,
                label: "conexão nos dois sentidos",
                tone: "violet"
              },
              {
                type: "dot",
                lane: "ws",
                at: 2,
                label: "servidor envia",
                tone: "ok"
              },
              {
                type: "dot",
                lane: "ws",
                at: 4.5,
                label: "cliente envia",
                tone: "info"
              },
              {
                type: "dot",
                lane: "ws",
                at: 7,
                label: "servidor envia",
                tone: "ok"
              }
            ]
          }
        },
        {
          tag: 'comparar', label: 'Comparação', title: 'Qual usar em cada caso',
          text: '<p>Escolha pela direção e pela frequência das atualizações.</p>',
          scene: { type: 'table', head: ['Tecnologia', 'Funcionamento', 'Exemplo'], rows: [
            ['Polling', 'Cliente consulta periodicamente', 'Status de uma importação'],
            ['Long Polling', 'Servidor mantém a requisição aguardando dados', 'Notificações'],
            ['SSE', 'Servidor envia eventos ao cliente continuamente', 'Progresso de processamento'],
            ['WebSocket', 'Comunicação bidirecional persistente', 'Chat em tempo real']
          ] }
        },
        {
          tag: 'entrevista', label: 'Na entrevista', title: 'A mais simples que resolve',
          text: '<p>Comece pela opção mais simples que atende ao requisito e suba de nível só quando precisar.</p>',
          scene: { type: 'flow', items: [
            { t: 'Polling', s: 'baixa frequência', tone: 'paper' },
            { t: 'Long Polling', s: 'menos requisições vazias', tone: 'blue' },
            { t: 'SSE', s: 'servidor → cliente', tone: 'green' },
            { t: 'WebSocket', s: 'bidirecional', tone: 'violet' }
          ] }
        }
      ],
      quiz: {
        q: "Uma tela mostra o progresso de uma importação, e só o servidor envia atualizações. Qual opção resolve com menos complexidade?",
        options: [
          "WebSocket",
          "SSE (Server-Sent Events)",
          "Polling a cada 100 ms",
          "Recarregar a página de tempos em tempos"
        ],
        answer: 1,
        why: "O fluxo é de mão única, do servidor para o cliente. SSE usa HTTP comum e reconecta sozinho; WebSocket seria mais do que o necessário."
      },
      answer: 'Utilizaria Polling quando a frequência de atualização for baixa e a simplicidade for suficiente. Para atualizações unidirecionais em tempo real, avaliaria SSE. Para comunicação bidirecional persistente, utilizaria WebSocket.'
    }
  ]
});
})();
