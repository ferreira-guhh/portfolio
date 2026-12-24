// ═══════════════════════════════════════════════
// DADOS DO PORTFÓLIO — edite aqui para personalizar
// ═══════════════════════════════════════════════

export const profile = {
  name: 'Gustavo Ferreira Alexandrino',
  shortName: 'Gustavo Ferreira', // usado no destaque do topo (fica melhor no celular)
  role: 'Desenvolvedor Full Stack Júnior',
  tagline: 'Construo aplicações web completas: da interface em React à API e ao banco de dados.',
  bio: `Sou estudante de Ciência da Computação na UNIP, a caminho do 5º semestre, e desenvolvo aplicações web de ponta a ponta. Trabalho principalmente com React, TypeScript, Node.js e PostgreSQL.

Aprendo construindo. Já coloquei no ar o site de um cliente real, fiz um gerenciador financeiro com testes automatizados e desenvolvo sistemas em dupla com um amigo: ele cuida das ideias e do produto, eu cuido do front-end, do back-end e do banco de dados.

Busco uma vaga júnior ou estágio full stack, com foco em React. Também me adapto bem a outras linguagens e ferramentas.`,
  location: 'São José do Rio Preto e região, SP',
  availableForWork: true,
  email: 'gualexandrino13@gmail.com',
  github: 'https://github.com/ferreira-guhh',
  linkedin: 'https://www.linkedin.com/in/gustavo-ferreira-alexandrino/',
  whatsapp: '+5517981253926',
  resumeUrl: '/curriculo-gustavo-ferreira.pdf', // troque o arquivo em public/ para atualizar
}

// O projeto com `featured: true` vira o destaque. `image` fica em public/projetos (1200x750, WebP).
// Sem `repoUrl` o botão de código não aparece. `liveUrl` do LinkedIn vira botão "Ver post".
export const projects = [
  {
    id: 'financeiro',
    title: 'Financeiro',
    subtitle: 'Gestão financeira pessoal',
    description:
      'Controle completo do dinheiro: contas, cartões, parcelas, contas fixas, metas e investimentos, com previsão de saldo, simulador "E se?" e importação de extratos.',
    problem:
      'Fazer conta com dinheiro sem erro de arredondamento. Os valores ficam em NUMERIC no banco, nunca em ponto flutuante, e a fatura é sempre calculada a partir dos lançamentos.',
    tags: ['React', 'TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'Drizzle ORM', 'Vitest'],
    featured: true,
    image: '/projetos/financeiro.webp',
    imageAlt: 'Tela inicial do Financeiro com orçamento livre, saldo das contas e divisão dos gastos do mês',
    liveUrl: 'https://financeiro-phi-cyan.vercel.app/',
    repoUrl: 'https://github.com/ferreira-guhh/financeiro',
    color: 'electric',
    metrics: ['85 testes automatizados', 'Importa CSV, OFX e Excel', 'Simulador "E se?"'],
    tip: 'Clique em "Ver demonstração com dados fictícios" para entrar sem criar conta. O servidor é gratuito e pode levar até 1 minuto para acordar.',
  },
  {
    id: 'storecore',
    title: 'StoreCore',
    subtitle: 'E-commerce full stack',
    description:
      'Loja virtual com catálogo, busca, carrinho, favoritos, pedido pelo WhatsApp e painel administrativo. Nasceu de um site feito para a loja da minha família e virou uma demonstração com marca genérica.',
    problem:
      'Dar autonomia para a loja cuidar de produtos, destaques e banner sem mexer no código, com o painel protegido por login e perfis de acesso.',
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'REST API'],
    image: '/projetos/storecore.webp',
    imageAlt: 'Painel administrativo do StoreCore com totais e lista de produtos',
    liveUrl: 'https://storecore-ecommerce.vercel.app/',
    repoUrl: 'https://github.com/ferreira-guhh/storecore-ecommerce',
    color: 'pink',
    tip: 'Para ver o painel, clique no cadeado do rodapé e em "Acessar como Recrutador". A primeira visita pode levar até 1 minuto.',
  },
  {
    id: 'agromoreli',
    title: 'Agromoreli',
    subtitle: 'Cliente real',
    description:
      'Site e catálogo digital de uma loja de fertilizantes, com painel para o cliente cadastrar os produtos e contato direto pelo WhatsApp.',
    problem:
      'Levantar com o cliente o que ele precisava e entregar um catálogo rápido no celular, que ele mesmo atualiza, inclusive com envio de várias imagens de uma vez.',
    tags: ['React', 'Tailwind CSS', 'Firebase', 'Framer Motion', 'React Router'],
    image: '/projetos/agromoreli.webp',
    imageAlt: 'Página inicial do site da Agromoreli Fertilizantes',
    liveUrl: 'https://agromoreli-site.vercel.app/',
    repoUrl: 'https://github.com/ferreira-guhh/agromoreli-site',
    color: 'teal',
  },
  {
    id: 'treino',
    title: 'Treino',
    subtitle: 'App instalável (PWA)',
    description:
      'App de musculação para o celular: fichas, cronômetro de descanso, registro de corridas, histórico e gráficos de evolução. Funciona sem internet.',
    problem:
      'Sugerir a carga do próximo treino a partir do último e guardar tudo no próprio aparelho, sem conta nem servidor, com exportação de backup.',
    tags: ['React', 'TypeScript', 'PWA', 'IndexedDB', 'Recharts', 'Vitest'],
    image: '/projetos/treino.webp',
    imageAlt: 'Três telas do app Treino: início, registro de séries e gráfico de evolução',
    liveUrl: 'https://treino-one-sandy.vercel.app/',
    repoUrl: 'https://github.com/ferreira-guhh/treino',
    color: 'electric',
  },
  {
    id: 'vigia-de-preco',
    title: 'Vigia de Preço',
    subtitle: 'Estudo em Python',
    description:
      'Painel que reúne preços do Mercado Livre, cotações de criptomoedas e vagas de tecnologia, com alerta quando um preço cai.',
    problem:
      'Aprender a ler páginas e consumir APIs respeitando limites de requisição. O Mercado Livre passou a bloquear essa leitura, por isso o link leva ao post em que apresentei o projeto.',
    tags: ['Python', 'Flask', 'BeautifulSoup', 'CoinGecko API'],
    image: '/projetos/vigia-de-preco.webp',
    imageAlt: 'Painel do Vigia de Preço com cotações de criptomoedas e lista de vagas',
    liveUrl: 'https://www.linkedin.com/posts/gustavo-ferreira-alexandrino_python-flask-automation-activity-7405524969369030656-CN1b',
    repoUrl: 'https://github.com/ferreira-guhh/vigilante-dashboard',
    color: 'violet',
  },
]

// Níveis: 'dia a dia' (uso com frequência) · 'confortável' (já usei em projeto) · 'estudando'
export const skillLevels = {
  'dia a dia':   { label: 'uso no dia a dia', dots: 3 },
  'confortável': { label: 'já usei em projetos', dots: 2 },
  'estudando':   { label: 'estudando', dots: 1 },
}

export const skills = {
  frontend: [
    { name: 'React',         level: 'dia a dia' },
    { name: 'TypeScript',    level: 'confortável' },
    { name: 'Tailwind CSS',  level: 'dia a dia' },
    { name: 'Vite',          level: 'dia a dia' },
    { name: 'Framer Motion', level: 'confortável' },
    { name: 'React Router',  level: 'confortável' },
  ],
  backend: [
    { name: 'REST APIs', level: 'dia a dia' },
    { name: 'Node.js',   level: 'confortável' },
    { name: 'Express',   level: 'confortável' },
    { name: 'PostgreSQL', level: 'confortável' },
    { name: 'Python',    level: 'confortável' },
    { name: 'Firebase',  level: 'confortável' },
    { name: 'MongoDB',   level: 'estudando' },
  ],
  tools: [
    { name: 'Git/GitHub', level: 'dia a dia' },
    { name: 'VS Code',    level: 'dia a dia' },
    { name: 'Vercel',     level: 'dia a dia' },
    { name: 'Figma',      level: 'confortável' },
    { name: 'Postman',    level: 'confortável' },
  ],
}

// Linha do tempo (seção Skills) — atualize conforme for evoluindo
export const timeline = [
  { date: '2026 Q4', event: 'Financeiro no ar, com testes automatizados, e primeira versão do Treino, um app que funciona sem internet.', color: '#00aed4' },
  { date: '2026 Q1', event: 'Entrega do sistema para o Bazar Ana Paula e avanços práticos no 3º semestre de Ciência da Computação na UNIP.', color: '#00aed4' },
  { date: '2025 Q4', event: 'Desenvolvimento do catálogo do Agromoreli e arquitetura de um e-commerce funcional com carrinho.', color: '#7c5cfc' },
  { date: '2025 Q3', event: 'Construção do Vigia de Preço com scraping automatizado e integrações de API.', color: '#14b8a6' },
  { date: '2025 Q2', event: 'Criação do Portal de Jogos com IA local (Jogo da Velha) para solidificar lógica em JavaScript puro.', color: '#ec4899' },
  { date: '2025 Q1', event: 'Primeiros projetos estruturais com React e Tailwind, unindo estética e responsividade.', color: '#64748b' },
]
