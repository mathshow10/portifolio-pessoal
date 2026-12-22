/**
 * Tudo o que é "sobre você" fica aqui.
 * Projetos ficam em src/content/projetos/ (um arquivo .md por projeto).
 */

export const perfil = {
  nome: 'Matheus Lencione',
  cargo: 'Desenvolvedor com foco em automação',
  empresaAtual: 'DFATO GAMES',

  /**
   * Foto: coloque o arquivo em public/ (ex.: public/foto.jpg) e escreva 'foto.jpg' aqui.
   * Vazio = mostra as iniciais.
   */
  foto: 'foto.jpg',

  // Título principal. A segunda parte aparece em itálico, na cor de destaque.
  titulo: 'Crio ferramentas que cuidam do',
  tituloDestaque: 'trabalho repetitivo.',

  apresentacao:
    'Faço suporte técnico de um jogo online na DFATO GAMES, onde criei o Painel de Suporte para automatizar as tarefas que se repetem no atendimento. Nos meus projetos uso Python e JavaScript. Na FEPI, onde curso Análise e Desenvolvimento de Sistemas, trabalho com Java, Spring Boot e MySQL. A automação vem de antes: estudei Engenharia de Controle e Automação na UNIFEI e participei do projeto de drones autônomos da Black Bee Drones.',

  fatos: [
    { rotulo: 'Agora', valor: 'Suporte técnico na DFATO GAMES' },
    { rotulo: 'Formação', valor: 'TADS na FEPI · 2025 – 2027' },
    { rotulo: 'Stack principal', valor: 'Python · JavaScript · Java · SQL' },
    { rotulo: 'Base', valor: 'Itajubá, MG' },
  ],

  /** Deixe vazio para esconder. */
  email: 'matheuslencione@gmail.com',
  links: [
    { nome: 'GitHub', url: 'https://github.com/mathshow10' },
    { nome: 'GitLab', url: 'https://gitlab.com/mathshow10' },
    // { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/...' },
  ],
};

export type Experiencia = {
  periodo: string;
  detalhe?: string;
  cargo: string;
  lugar: string;
  descricao: string;
  /** ids de projetos (nome do arquivo .md, sem extensão) */
  projetos?: string[];
};

export const experiencias: Experiencia[] = [
  {
    periodo: 'Atual',
    detalhe: 'Prestação de serviços (PJ)',
    cargo: 'Suporte técnico',
    lugar: 'DFATO GAMES',
    descricao:
      'Suporte a um jogo online: atendimento técnico aos jogadores, testes de software e manutenção. Criei o Painel de Suporte, que uso no atendimento para achar a resposta certa, colar já formatada e resumir a conversa com IA.',
    projetos: ['painel-suporte'],
  },
  {
    periodo: '2025 – atual',
    detalhe: 'Graduação',
    cargo: 'Projetos acadêmicos',
    lugar: 'FEPI',
    descricao:
      'Nas disciplinas do curso de Análise e Desenvolvimento de Sistemas, construí uma API REST em Java com Spring Boot e MySQL, participei de um app mobile em equipe e fiz páginas responsivas, tudo versionado no Git.',
    projetos: ['api-payments', 'laboratorio-front-end', 'consulta-cep'],
  },
  {
    periodo: '2019 – 2020',
    detalhe: 'Projeto de extensão',
    cargo: 'Projeto de drones autônomos',
    lugar: 'Black Bee Drones · UNIFEI',
    descricao:
      'Equipe de drones autônomos da UNIFEI. Participei do projeto de drones autônomos para a IMAV (International Micro Air Vehicle Competition), apresentei o projeto na DroneShow, em São Paulo, e dei palestras no SESI, em Florianópolis.',
  },
];

/** A automação vem primeiro porque é o foco. Em "Outros conhecimentos" fica o que ainda não dá para ver no código dos projetos. */
export const habilidades = [
  { area: 'Automação', itens: ['Python', 'Tkinter', 'OpenCV', 'OCR', 'Extensão do Chrome', 'Testes automatizados'] },
  { area: 'Web', itens: ['JavaScript', 'HTML', 'CSS', 'Layout responsivo', 'Astro'] },
  { area: 'Back-end & dados', itens: ['Java', 'Spring Boot', 'APIs REST', 'JPA', 'SQL', 'MySQL', 'Flyway'] },
  { area: 'IA', itens: ['Integração com a API do Gemini', 'Desenvolvimento assistido por IA'] },
  { area: 'Ferramentas', itens: ['Git', 'GitHub', 'GitHub Actions', 'GitLab'] },
  { area: 'Outros conhecimentos', itens: ['Excel avançado', 'Figma', 'Flutter e Dart'] },
];

export const formacao = [
  {
    curso: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    lugar: 'FEPI',
    periodo: '2025 – 2027',
  },
  {
    curso: 'Engenharia de Controle e Automação',
    lugar: 'UNIFEI',
    periodo: 'Experiência acadêmica anterior',
  },
];

export const destaques = [
  { ano: '2019–20', texto: 'Exposição na DroneShow, em São Paulo, com a Black Bee Drones' },
  { ano: '2019–20', texto: 'Palestras no SESI, em Florianópolis, pela Black Bee Drones' },
];

export const idiomas = [
  { nome: 'Português', nivel: 'Nativo' },
  { nome: 'Inglês', nivel: 'Avançado (C1)' },
  { nome: 'Espanhol', nivel: 'Básico' },
];
