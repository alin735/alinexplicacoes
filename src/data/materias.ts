/**
 * A matéria de Matemática do 7.º ao 12.º ano, por ano e por tema, com os
 * vídeos do canal de YouTube.
 *
 * É a fonte única de /matematica, /matematica/[ano] e /matematica/[ano]/[tema].
 * Cada tema tem três tipos de vídeo:
 *  - `completo`: o vídeo com toda a matéria do tema (aparece grande, no topo);
 *  - `topicos`: os cortes, um por tópico, pela ordem da matéria;
 *  - `exercicios`: resoluções de exercícios e exames.
 *
 * Para acrescentar um vídeo: copia uma linha, troca o `id` (o que está em
 * youtube.com/watch?v=ID ou youtu.be/ID), o título, a `data` de publicação e
 * a `duracao` em segundos. A data e a duração são o que o Google pede para
 * mostrar o vídeo nos resultados de pesquisa.
 *
 * Vídeos ainda privados levam `privado: true`: ficam guardados aqui mas não
 * aparecem no site (um vídeo privado não se vê fora do YouTube). Quando o
 * tornares público, tira o `privado`, e acrescenta `data` e `duracao`.
 */

export type Video = {
  id: string;
  /** Título curto, sem o ano nem o tema (já estão na página). */
  titulo: string;
  /** Data de publicação no YouTube, ISO 8601. */
  data?: string;
  /** Duração em segundos. */
  duracao?: number;
  privado?: boolean;
  /**
   * Vídeos antigos sem miniatura em alta resolução no YouTube (1280×720).
   * Para esses usa-se a de 640×480. Os vídeos novos não precisam disto.
   */
  semMaxres?: boolean;
};

/** Uma ficha em PDF, guardada em public/fichas. */
export type Ficha = {
  titulo: string;
  /** Caminho público, ex.: "/fichas/ficha-1-numeros-complexos-12-ano.pdf". */
  ficheiro: string;
  paginas: number;
};

export type Tema = {
  slug: string;
  nome: string;
  completo?: Video;
  topicos: Video[];
  exercicios: Video[];
  /** Vídeo longo de exercícios (ex.: "Prepara-te para o teste"), em destaque no topo da coluna dos exercícios. */
  exercicioPrincipal?: Video;
  /** Fichas de exercícios do tema, mostradas no fim da página, por baixo dos vídeos. */
  fichas?: Ficha[];
};

export type Ano = {
  slug: string;
  /** "7.º ano", "Matemática A | 10.º ano" */
  nome: string;
  numero: number;
  temas: Tema[];
};

export const ANOS: Ano[] = [
  {
    slug: '7-ano',
    nome: '7.º ano',
    numero: 7,
    temas: [
    {
      slug: 'numeros-inteiros',
      nome: 'Números inteiros',
      completo: { id: 'QDSBP3zUuLs', titulo: 'Números inteiros: toda a matéria', data: '2026-10-02T08:30:09-07:00', duracao: 894 },
      topicos: [],
      exercicios: [],
    },
    { slug: 'numeros-racionais', nome: 'Números racionais', topicos: [], exercicios: [] },
    { slug: 'sequencias', nome: 'Sequências e regularidades', topicos: [], exercicios: [] },
    { slug: 'equacoes', nome: 'Equações do 1.º grau', topicos: [], exercicios: [] },
    { slug: 'funcoes', nome: 'Funções', topicos: [], exercicios: [] },
    { slug: 'estatistica-e-probabilidades', nome: 'Dados e probabilidades', topicos: [], exercicios: [] },
    { slug: 'figuras-planas-e-solidos', nome: 'Figuras planas e sólidos', topicos: [], exercicios: [] },
    { slug: 'semelhanca', nome: 'Semelhança de figuras', topicos: [], exercicios: [] },
    ],
  },
  {
    slug: '8-ano',
    nome: '8.º ano',
    numero: 8,
    temas: [
    {
      slug: 'numeros-racionais',
      nome: 'Números racionais',
      completo: { id: 'DPQTKAoGgHs', titulo: 'Números racionais: toda a matéria', data: '2026-10-02T08:00:18-07:00', duracao: 1440 },
      topicos: [
          { id: '8IjX4Vux_as', titulo: 'Dízimas e multiplicação e divisão de frações', data: '2026-10-02T12:00:28-07:00', duracao: 388 },
          { id: 'e5elgIONLTY', titulo: 'Potências e expressões numéricas', data: '2026-10-03T12:00:37-07:00', duracao: 542 },
          { id: 'znodkZcIrAM', titulo: 'Raízes quadradas e cúbicas', data: '2026-10-04T12:00:26-07:00', duracao: 285 },
          { id: 'k52G3Xk2caY', titulo: 'Notação científica', data: '2026-10-05T12:00:33-07:00', duracao: 281 },
      ],
      exercicios: [],
    },
    { slug: 'polinomios-e-equacoes', nome: 'Polinómios e equações', topicos: [], exercicios: [] },
    { slug: 'sistemas-de-equacoes', nome: 'Sistemas de equações', topicos: [], exercicios: [] },
    { slug: 'funcao-afim', nome: 'Função afim', topicos: [], exercicios: [] },
    { slug: 'estatistica-e-probabilidades', nome: 'Dados e probabilidades', topicos: [], exercicios: [] },
    { slug: 'teorema-de-pitagoras', nome: 'Teorema de Pitágoras', topicos: [], exercicios: [] },
    { slug: 'vetores-e-isometrias', nome: 'Vetores e isometrias', topicos: [], exercicios: [] },
    { slug: 'areas-e-volumes', nome: 'Áreas e volumes', topicos: [], exercicios: [] },
    ],
  },
  {
    slug: '9-ano',
    nome: '9.º ano',
    numero: 9,
    temas: [
    {
      slug: 'numeros-reais',
      nome: 'Números reais e inequações',
      completo: { id: 'JS3HkKt6ARc', titulo: 'Números reais e inequações: toda a matéria', data: '2026-09-26T08:54:41-07:00', duracao: 1498 },
      topicos: [
          { id: 'H3vbSgsY3Gc', titulo: 'Números reais: dízimas, conjuntos e ordenar', data: '2026-10-02T11:00:22-07:00', duracao: 626 },
          { id: 'nQ1GuhEf8CQ', titulo: 'Intervalos de números reais', data: '2026-10-03T08:00:02-07:00', duracao: 456 },
          { id: 'cNyOnxzmLnY', titulo: 'Inequações do 1.º grau', data: '2026-10-04T09:00:24-07:00', duracao: 448 },
      ],
      exercicios: [],
    },
    { slug: 'equacoes-do-2-grau', nome: 'Equações do 2.º grau', topicos: [], exercicios: [] },
    { slug: 'funcoes', nome: 'Funções', topicos: [], exercicios: [] },
    { slug: 'trigonometria', nome: 'Trigonometria', topicos: [], exercicios: [] },
    { slug: 'circunferencia-e-lugares-geometricos', nome: 'Circunferência e lugares geométricos', topicos: [], exercicios: [] },
    { slug: 'probabilidades', nome: 'Probabilidades', topicos: [], exercicios: [] },
    { slug: 'estatistica', nome: 'Estatística', topicos: [], exercicios: [] },
    ],
  },
  {
    slug: '10-ano',
    nome: 'Matemática A | 10.º ano',
    numero: 10,
    temas: [
    {
      slug: 'modelos-matematicos',
      nome: 'Modelos matemáticos',
      completo: { id: 'UD3fP74fmMk', titulo: 'Modelos matemáticos: toda a matéria', data: '2026-09-25T06:59:58-07:00', duracao: 1960 },
      topicos: [
          { id: 'oat9UYnC8eA', titulo: 'Tipos de votos e percentagens', data: '2026-09-28T14:15:39-07:00', duracao: 339 },
          { id: '_irKoTX_C1A', titulo: 'Eleições: maioria simples, maioria absoluta e método de Borda', data: '2026-09-29T12:00:40-07:00', duracao: 635 },
          { id: 'eZzBJkOMDC0', titulo: 'Método de Hondt e Sainte-Laguë', data: '2026-09-30T12:00:09-07:00', duracao: 306 },
          { id: 'OKFuaXxPlbI', titulo: 'Salários e IRS', data: '2026-10-01T11:00:39-07:00', duracao: 721 },
          { id: '0zk8jhfka8o', titulo: 'Juros simples e compostos', data: '2026-10-02T11:00:30-07:00', duracao: 676 },
      ],
      exercicioPrincipal: { id: 'UfYbMhYBZyY', titulo: 'Exercícios-tipo resolvidos passo a passo', data: '2026-10-21T08:00:01-07:00', duracao: 3807 },
      exercicios: [
          { id: '1LDI8emNVGo', titulo: 'Abstenção, votos válidos e maioria absoluta', data: '2026-10-21T03:00:31-07:00', duracao: 662 },
          { id: 'UNAvFm7O7hw', titulo: 'Capital acumulado em juros simples', data: '2026-10-21T04:00:22-07:00', duracao: 163 },
          { id: 'd7vOL0cf5Z4', titulo: 'Método de Borda, maioria simples e maioria absoluta', data: '2026-10-21T05:00:15-07:00', duracao: 667 },
          { id: 'JYyrMk9v2a8', titulo: 'Método de Hondt e Sainte-Laguë', data: '2026-10-21T06:00:06-07:00', duracao: 488 },
          { id: 'da-BvMp9G1Q', titulo: 'Juros compostos com capitalização anual e trimestral', data: '2026-10-21T07:00:05-07:00', duracao: 345 },
          { id: 'TuSy4wdv5Vs', titulo: 'Capital inicial com capitalização semestral', data: '2026-10-21T08:00:16-07:00', duracao: 285 },
          { id: '8dlbD220JPU', titulo: 'Juros de um empréstimo com capitalização anual e mensal', data: '2026-10-21T09:00:21-07:00', duracao: 413 },
          { id: 'RpS6lvhjChw', titulo: 'Remuneração horária, salário líquido e acerto do IRS', data: '2026-10-21T10:00:17-07:00', duracao: 939 },
      ],
      fichas: [
          { titulo: 'Ficha n.º 1', ficheiro: '/fichas/ficha-1-modelos-matematicos-10-ano.pdf', paginas: 4 },
      ],
    },
    {
      slug: 'funcoes',
      nome: 'Funções',
      completo: { id: 'PWnEzNq-Cfs', titulo: 'Funções: toda a matéria', data: '2026-10-10T06:00:37-07:00', duracao: 4578 },
      topicos: [
          { id: 'fiuClO4Mhsc', titulo: 'Domínio, contradomínio, zeros, sinal, extremos e monotonia', data: '2026-10-08T14:40:23-07:00', duracao: 1135 },
          { id: 'qId4akTqNPo', titulo: 'Função afim: declive e ordenada na origem', data: '2026-10-10T02:00:12-07:00', duracao: 443 },
          { id: 'B_GJ7aztAcE', titulo: 'Transformações da função quadrática', data: '2026-10-10T10:00:32-07:00', duracao: 186 },
          { id: 'dK_pUsL-Cuk', titulo: 'Completamento do quadrado', data: '2026-10-11T03:00:36-07:00', duracao: 334 },
          { id: 'b4VjQhK-igc', titulo: 'Equações do 2.º grau e fórmula resolvente', data: '2026-10-11T09:00:28-07:00', duracao: 399 },
          { id: 'OmN-8cJb4D8', titulo: 'Função quadrática: estudo completo', data: '2026-10-12T09:00:01-07:00', duracao: 1053 },
          { id: 'pDQEPDb3COs', titulo: 'Inequações do 2.º grau', data: '2026-10-12T11:00:07-07:00', duracao: 279 },
          { id: 'B3Fe2S9_wCQ', titulo: 'Funções definidas por ramos e função módulo', data: '2026-10-13T10:00:14-07:00', duracao: 866 },
      ],
      exercicios: [
          { id: 'y_MZxcgQdlY', titulo: 'Estudo de uma função a partir do gráfico', data: '2026-10-09T10:00:26-07:00', duracao: 442 },
      ],
    },
    { slug: 'geometria-analitica', nome: 'Geometria analítica', topicos: [], exercicios: [] },
    {
      slug: 'geometria-sintetica',
      nome: 'Geometria sintética',
      completo: { id: 'ncDdjOgmey0', titulo: 'Geometria sintética: toda a matéria', data: '2026-10-31T11:30:08-07:00', duracao: 1811 },
      topicos: [
          { id: 'iG8t08xGf4k', titulo: 'Pontos notáveis: incentro, circuncentro, ortocentro e baricentro', data: '2026-11-01T10:00:38-08:00', duracao: 1098 },
          { id: 's4Ik_RkBqb8', titulo: 'Reta de Euler', data: '2026-11-01T11:00:06-08:00', duracao: 279 },
          { id: 'Z88AtBVZV2U', titulo: 'Circunferência dos 9 pontos', data: '2026-11-01T12:00:36-08:00', duracao: 491 },
      ],
      exercicios: [],
    },
    { slug: 'estatistica', nome: 'Estatística', topicos: [], exercicios: [] },
    ],
  },
  {
    slug: '11-ano',
    nome: 'Matemática A | 11.º ano',
    numero: 11,
    temas: [
    {
      slug: 'trigonometria',
      nome: 'Trigonometria',
      completo: { id: '0aRBuXLSnco', titulo: 'Trigonometria: toda a matéria', data: '2026-09-27T13:25:51-07:00', duracao: 3229 },
      topicos: [
          { id: 'ORuL5Twt4-0', titulo: 'Ângulos orientados e generalizados', data: '2026-09-28T13:40:20-07:00', duracao: 365 },
          { id: '4kba1PJeozs', titulo: 'Círculo trigonométrico', data: '2026-09-29T11:00:03-07:00', duracao: 489 },
          { id: 'mrBejMMCfBU', titulo: 'Radianos', data: '2026-09-30T11:00:03-07:00', duracao: 311 },
          { id: 'N-1wGFOOnNE', titulo: 'Fórmulas da trigonometria', data: '2026-10-01T10:00:39-07:00', duracao: 550 },
          { id: '-p1d_R49RB4', titulo: 'Redução ao 1.º quadrante', data: '2026-10-02T10:00:06-07:00', duracao: 504 },
          { id: 't02HohIyqik', titulo: 'Funções trigonométricas', data: '2026-10-03T08:00:05-07:00', duracao: 377 },
          { id: '2A9N6GfG6Rk', titulo: 'Transformações de funções trigonométricas', data: '2026-10-03T09:00:09-07:00', duracao: 504 },
          { id: 'A9ze6Ku67eM', titulo: 'Zeros e extremos de funções trigonométricas', data: '2026-10-03T10:00:28-07:00', duracao: 573 },
      ],
      exercicioPrincipal: { id: 'hXQ7r1QmQMw', titulo: 'Prepara-te para o teste', data: '2026-10-19T08:50:57-07:00', duracao: 6443 },
      exercicios: [
          { id: 'EZVu4-KTbtU', titulo: 'Ângulo generalizado', data: '2026-10-19T02:00:09-07:00', duracao: 280 },
          { id: 'p66e2BZF4m4', titulo: 'Ângulo e arco no relógio', data: '2026-10-19T03:00:00-07:00', duracao: 338 },
          { id: 'XQBAczDJ48c', titulo: 'Tangente a partir do seno', data: '2026-10-19T04:00:28-07:00', duracao: 355 },
          { id: '8Rt0ZP44IYM', titulo: 'Valores exatos com redução ao 1.º quadrante', data: '2026-10-19T05:00:01-07:00', duracao: 669 },
          { id: 'qP9HhuP9qLY', titulo: 'Coordenadas de pontos na circunferência trigonométrica', data: '2026-10-19T06:00:26-07:00', duracao: 759 },
          { id: '134QBR7SJYY', titulo: 'Contradomínio', data: '2026-10-19T07:00:07-07:00', duracao: 240 },
          { id: 'L7B5-Dul89Y', titulo: 'Redução ao 1.º quadrante', data: '2026-10-19T08:00:17-07:00', duracao: 554 },
          { id: 'bvE3qAmdfi0', titulo: 'Área do trapézio na circunferência trigonométrica', data: '2026-10-19T08:30:39-07:00', duracao: 518 },
          { id: 'yR5R5eI5gT8', titulo: 'Zeros de sen(3x) num intervalo', data: '2026-10-19T09:00:21-07:00', duracao: 452 },
          { id: 'Ohg8r-2QpTo', titulo: 'Equação trigonométrica', data: '2026-10-19T09:30:32-07:00', duracao: 575 },
          { id: 'oLtxDaj6QZc', titulo: 'Contradomínio, período e maximizantes', data: '2026-10-19T10:00:39-07:00', duracao: 693 },
          { id: 'IQ8v2AXZPow', titulo: 'Roda gigante: altura máxima, mínima e período', data: '2026-10-19T10:30:14-07:00', duracao: 581 },
          { id: 'oGsWoWhmTJo', titulo: 'Inequação trigonométrica com a calculadora gráfica', data: '2026-10-19T11:30:25-07:00', duracao: 712 },
          { id: 'apz3wgPylAc', titulo: 'Problema sem ângulo reto', data: '2026-09-18T08:28:38-07:00', duracao: 458 },
          { id: 'iMtMnI8b5f8', titulo: 'O problema dos dois triângulos', data: '2026-09-18T08:23:43-07:00', duracao: 708 },
      ],
      fichas: [
          { titulo: 'Ficha n.º 1', ficheiro: '/fichas/ficha-1-trigonometria-11-ano.pdf', paginas: 5 },
      ],
    },
    { slug: 'produto-escalar', nome: 'Produto escalar', topicos: [], exercicios: [] },
    {
      slug: 'contagem',
      nome: 'Contagem',
      completo: { id: 'cNbU2GTu_vo', titulo: 'Contagem: toda a matéria e 12 tipos de exercícios', data: '2026-10-30T09:00:01-07:00', duracao: 5510 },
      topicos: [
          { id: '3BI_K9QYnto', titulo: 'Princípio da multiplicação e da adição', data: '2026-10-30T11:00:12-07:00', duracao: 256 },
          { id: 'Xv4JFg-uYpI', titulo: 'Fatorial', data: '2026-10-30T12:00:37-07:00', duracao: 353 },
          { id: 'HoiaZzWJK0c', titulo: 'Arranjos, permutações e combinações', data: '2026-10-30T13:00:16-07:00', duracao: 878 },
      ],
      exercicios: [
          { id: 'M0ER3zjovgA', titulo: 'Restrições de posição, pares e múltiplos de 5', data: '2026-10-31T08:00:10-07:00', duracao: 599 },
          { id: 'aV8egRxb3Ko', titulo: 'Ficar juntos, não ficar juntos e alternados', data: '2026-10-31T09:00:04-07:00', duracao: 589 },
          { id: 'oRJvl2eR7ks', titulo: 'Pelo menos um', data: '2026-10-31T10:00:20-07:00', duracao: 204 },
          { id: 's1Pc1hrvpHk', titulo: 'Comissões, grupos e equipas com combinações', data: '2026-11-01T07:00:31-08:00', duracao: 510 },
          { id: 'M7p57xDhJ0I', titulo: 'Anagramas com letras repetidas', data: '2026-11-01T08:00:33-08:00', duracao: 284 },
          { id: 'rnBwJwZT9Co', titulo: 'Bolas em caixas', data: '2026-11-01T09:00:24-08:00', duracao: 162 },
          { id: 'hG2RCane0us', titulo: 'Diagonais, triângulos, pintar e numerar faces', data: '2026-11-02T09:00:14-08:00', duracao: 933 },
          { id: 'nKqGIXLG21U', titulo: 'Caminhos de A a B', data: '2026-11-02T10:00:21-08:00', duracao: 218 },
          { id: 'LwUKxWFC2gE', titulo: 'Explicar uma expressão', data: '2026-11-02T11:00:21-08:00', duracao: 820 },
      ],
    },
    {
      slug: 'sucessoes',
      nome: 'Sucessões',
      completo: { id: 'JWr5IrvkNzk', titulo: 'Sucessões: toda a matéria', data: '2026-12-13T06:00:05-08:00', duracao: 4793 },
      topicos: [
          { id: '24gSswkckvw', titulo: 'Ordem, termo e termo geral', data: '2026-12-13T08:00:31-08:00', duracao: 652 },
          { id: 'aOJkkzkvacY', titulo: 'Sucessões definidas por recorrência', data: '2026-12-13T09:00:37-08:00', duracao: 310 },
          { id: 'vsAe9dCI_MQ', titulo: 'Progressões aritméticas', data: '2026-12-13T10:00:22-08:00', duracao: 2112 },
          { id: 'zmW4k__PGh4', titulo: 'Progressões geométricas', data: '2026-12-13T11:00:38-08:00', duracao: 1797 },
      ],
      exercicios: [],
    },
    { slug: 'funcoes-polinomiais-e-racionais', nome: 'Funções polinomiais e racionais', topicos: [], exercicios: [] },
    { slug: 'calculo-diferencial', nome: 'Cálculo diferencial', topicos: [], exercicios: [] },
    ],
  },
  {
    slug: '12-ano',
    nome: 'Matemática A | 12.º ano',
    numero: 12,
    temas: [
    {
      slug: 'numeros-complexos',
      nome: 'Números complexos',
      completo: { id: 'ydIteo7npAc', titulo: 'Números complexos: toda a matéria', data: '2026-09-24T12:32:12-07:00', duracao: 3173 },
      topicos: [
          { id: '3Av3tvnccrw', titulo: 'Potências de i', data: '2026-09-28T12:09:46-07:00', duracao: 292 },
          { id: 'A6VS747PGr8', titulo: 'Forma algébrica e plano complexo', data: '2026-09-29T10:00:04-07:00', duracao: 598 },
          { id: '4REWLFeJDh0', titulo: 'Forma trigonométrica: módulo e argumento', data: '2026-09-30T10:00:21-07:00', duracao: 615 },
          { id: 'xUamIop1Vx4', titulo: 'Operações na forma trigonométrica', data: '2026-10-01T09:00:14-07:00', duracao: 522 },
          { id: 'ek7rPSi5l4U', titulo: 'Raízes de números complexos', data: '2026-10-02T09:00:09-07:00', duracao: 481 },
          { id: 'CVhucjUtdN0', titulo: 'Condições no plano complexo', data: '2026-10-03T08:00:32-07:00', duracao: 1065 },
      ],
      exercicioPrincipal: { id: 'zya2UwFJ--s', titulo: 'Prepara-te para o teste', data: '2026-10-18T07:00:33-07:00', duracao: 9185 },
      exercicios: [
          { id: 'nRdcuV_fDPQ', titulo: 'Conjugado e igualdade com k e p', data: '2026-10-18T02:00:38-07:00', duracao: 375 },
          { id: 'sfk7VurrLvQ', titulo: 'Imaginário puro com o conjugado', data: '2026-10-18T03:00:13-07:00', duracao: 314 },
          { id: 'f9cXWqD5rdM', titulo: 'Módulo de um quociente sem calculadora', data: '2026-10-18T04:00:01-07:00', duracao: 414 },
          { id: 'dN-Ad75qxaw', titulo: 'Potências de i e divisão na forma algébrica', data: '2026-10-18T05:00:00-07:00', duracao: 454 },
          { id: '9s9kDdtGJJ8', titulo: 'Bissetriz dos quadrantes pares e potências de i', data: '2026-10-18T06:00:12-07:00', duracao: 599 },
          { id: 'IYL5qjfdNgs', titulo: 'Equação do 2.º grau com mudança de variável', data: '2026-10-18T07:30:23-07:00', duracao: 513 },
          { id: 'w04_nr_9zkE', titulo: 'Potências e forma trigonométrica', data: '2026-10-18T08:00:02-07:00', duracao: 1182 },
          { id: 'GKAsYLXzukg', titulo: 'Potências, forma trigonométrica e forma algébrica', data: '2026-10-18T08:30:38-07:00', duracao: 906 },
          { id: '-tzMBWdLPjM', titulo: 'Menor n para ser imaginário puro', data: '2026-10-18T14:20:47-07:00', duracao: 1028 },
          { id: '8CsVsHzhwtw', titulo: 'Forma trigonométrica e raízes quadradas', data: '2026-10-18T09:30:28-07:00', duracao: 1117 },
          { id: 'ofa_cx9uy4k', titulo: 'Raízes cúbicas e área do triângulo', data: '2026-10-18T10:00:17-07:00', duracao: 1190 },
          { id: 'm9E6-I4AsJI', titulo: 'Quadrado no plano complexo e vértice B', data: '2026-10-18T10:30:01-07:00', duracao: 672 },
          { id: '1jRPeD3Y_NU', titulo: 'Condição da circunferência no plano complexo', data: '2026-10-18T11:00:36-07:00', duracao: 705 },
      ],
      fichas: [
          { titulo: 'Ficha n.º 1', ficheiro: '/fichas/ficha-1-numeros-complexos-12-ano.pdf', paginas: 5 },
      ],
    },
    {
      slug: 'probabilidades',
      nome: 'Probabilidades',
      completo: { id: 'vDsjidL6jqo', titulo: 'Probabilidades: toda a matéria', data: '2026-11-10T07:00:35-08:00', duracao: 9280 },
      topicos: [
          { id: '8uYWZF0xRQ8', titulo: 'Experiência aleatória, espaço amostral e acontecimentos', data: '2026-11-10T12:00:25-08:00', duracao: 698 },
          { id: 'wSD_IxAUlhE', titulo: 'Operações com acontecimentos', data: '2026-11-10T13:00:12-08:00', duracao: 381 },
          { id: 'oYTFTK_r9QY', titulo: 'Regra de Laplace', data: '2026-11-11T07:00:08-08:00', duracao: 381 },
          { id: 'VhZYAEsI6AM', titulo: 'Propriedades: probabilidade da reunião e leis de De Morgan', data: '2026-11-11T09:00:16-08:00', duracao: 751 },
          { id: 'tyl9yKbsBCY', titulo: 'Probabilidade condicionada', data: '2026-11-13T10:00:08-08:00', duracao: 341 },
          { id: '6Jg8zNCRpiY', titulo: 'Tabelas de contingência', data: '2026-11-12T11:00:09-08:00', duracao: 880 },
          { id: 'mdieBFSw8mo', titulo: 'Árvore de probabilidades', data: '2026-11-12T11:00:04-08:00', duracao: 960 },
          { id: 'nmGaRnCsADY', titulo: 'Acontecimentos independentes', data: '2026-11-13T11:00:31-08:00', duracao: 504 },
          { id: 'm_eCYGJQJHc', titulo: 'Probabilidade total', data: '2026-11-13T12:00:39-08:00', duracao: 647 },
          { id: 'sWJvxDABNTE', titulo: 'Distribuição de probabilidades: valor médio e desvio-padrão', data: '2026-11-14T10:00:18-08:00', duracao: 1448 },
          { id: '79AJrMHggeI', titulo: 'Modelo normal', data: '2026-11-14T11:00:26-08:00', duracao: 947 },
      ],
      exercicios: [
          { id: 'wOWOmZoGrw8', titulo: 'Regra de Laplace com combinatória', data: '2026-11-11T08:00:08-08:00', duracao: 566 },
          { id: '64bTiIDnArw', titulo: '"Mostre que" com conjuntos', data: '2026-11-11T10:00:10-08:00', duracao: 314 },
          { id: '1_xMWxAyHWQ', titulo: 'Probabilidade condicionada tipo exame', data: '2026-11-12T12:00:29-08:00', duracao: 611 },
      ],
    },
    { slug: 'exponenciais-e-logaritmos', nome: 'Funções exponenciais e logarítmicas', topicos: [], exercicios: [] },
    { slug: 'limites-e-derivadas', nome: 'Limites e derivadas', topicos: [], exercicios: [] },
    ],
  },
];

/**
 * As resoluções das provas e exames nacionais, separadas da matéria dos anos.
 * Aparecem em /matematica/exames, um grupo por ano de exame.
 */
export const EXAMES: { slug: string; nome: string; videos: Video[] }[] = [
  {
    slug: '9-ano',
    nome: 'Prova final do 9.º ano',
    videos: [
      { id: 'UqBaYSoR3RE', titulo: 'Prova final 2026: resolução completa', data: '2026-06-22T14:55:04-07:00', duracao: 3449 },
      { id: 'YyZxEvlN7qs', titulo: 'Prova de ensaio 2026: resolução completa', data: '2026-04-25T14:06:24-07:00', duracao: 2159 },
    ],
  },
  {
    slug: '12-ano',
    nome: 'Exame nacional de Matemática A (12.º ano)',
    videos: [
      { id: 'LLAqgLynzko', titulo: 'Exame nacional 2026: resolução completa', data: '2026-07-04T06:51:56-07:00', duracao: 10000 },
    ],
  },
];

/**
 * Os vídeos da calculadora gráfica, numa secção própria (/matematica/calculadora-grafica),
 * uma coluna por modelo. Servem o secundário todo, por isso não ficam dentro de um ano.
 */
export const CALCULADORAS: { slug: string; nome: string; videos: Video[] }[] = [
  {
    slug: 'casio-fx-cg50',
    nome: 'Casio fx-CG50',
    videos: [
      { id: '63UXDLa3aYU', titulo: 'Casio fx-CG50: introdução', data: '2026-09-17T10:35:36-07:00', duracao: 912 },
    ],
  },
  {
    slug: 'ti-nspire-cx-ii-t',
    nome: 'TI-Nspire CX II-T',
    videos: [
      { id: 'dyNURV3SVxE', titulo: 'TI-Nspire CX II-T: introdução', data: '2026-09-17T11:34:39-07:00', duracao: 1386 },
    ],
  },
  {
    slug: 'numworks',
    nome: 'NumWorks',
    videos: [
      { id: 'O0gcsVnXeCs', titulo: 'NumWorks: introdução', data: '2026-09-17T13:48:47-07:00', duracao: 876 },
    ],
  },
];

// ─── Acesso ──────────────────────────────────────────────────────────────────

const publico = (v?: Video): v is Video => !!v && !v.privado;

/** Os vídeos de um tema que se podem ver, separados por tipo. */
export function videosDoTema(tema: Tema) {
  return {
    completo: publico(tema.completo) ? tema.completo : undefined,
    topicos: tema.topicos.filter(publico),
    exercicios: tema.exercicios.filter(publico),
    exercicioPrincipal: publico(tema.exercicioPrincipal) ? tema.exercicioPrincipal : undefined,
  };
}

export function todosOsVideos(tema: Tema): Video[] {
  const { completo, topicos, exercicios, exercicioPrincipal } = videosDoTema(tema);
  return [...(completo ? [completo] : []), ...topicos, ...(exercicioPrincipal ? [exercicioPrincipal] : []), ...exercicios];
}

export function getAno(slug: string) {
  return ANOS.find((a) => a.slug === slug);
}

export function getTema(anoSlug: string, temaSlug: string) {
  const ano = getAno(anoSlug);
  const tema = ano?.temas.find((t) => t.slug === temaSlug);
  return ano && tema ? { ano, tema } : undefined;
}

/** Só os temas com pelo menos um vídeo público têm página própria. */
export function temasComVideos(ano: Ano) {
  return ano.temas.filter((t) => todosOsVideos(t).length > 0);
}

export function contarVideos(ano: Ano) {
  return ano.temas.reduce((n, t) => n + todosOsVideos(t).length, 0);
}

export const TOTAL_VIDEOS_EXAMES = EXAMES.reduce((n, e) => n + e.videos.filter(publico).length, 0);

export const TOTAL_VIDEOS_CALCULADORA = CALCULADORAS.reduce((n, c) => n + c.videos.filter(publico).length, 0);

export const TOTAL_VIDEOS = ANOS.reduce((n, a) => n + contarVideos(a), 0) + TOTAL_VIDEOS_EXAMES + TOTAL_VIDEOS_CALCULADORA;

/** "7.º ano" ou "12.º ano", sem o "Matemática A". */
export function anoCurto(ano: Ano) {
  return `${ano.numero}.º ano`;
}

/** Miniatura do YouTube na maior resolução disponível (1280×720, ou 640×480 nos antigos). */
export function thumbnailYoutube(video: Pick<Video, 'id' | 'semMaxres'> | string) {
  const v = typeof video === 'string' ? { id: video } : video;
  return `https://i.ytimg.com/vi/${v.id}/${'semMaxres' in v && v.semMaxres ? 'sddefault' : 'maxresdefault'}.jpg`;
}

export function urlYoutube(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

/**
 * Junta itens em "a, b e c" até caber em `limite` caracteres contando com o
 * prefixo. Serve para as meta descriptions: o Google corta por volta dos 155.
 */
export function listaQueCabe(prefixo: string, itens: string[], limite = 155) {
  const minus = itens.map((t) => t.charAt(0).toLowerCase() + t.slice(1));
  for (let n = minus.length; n > 0; n--) {
    const parte = minus.slice(0, n);
    const lista = parte.length === 1 ? parte[0] : `${parte.slice(0, -1).join(', ')} e ${parte[parte.length - 1]}`;
    const frase = `${prefixo}${lista}.`;
    if (frase.length <= limite) return frase;
  }
  return `${prefixo.replace(/[:,]\s*$/, '')}.`;
}

/** 894 → "14:54"; 3229 → "53:49" */
export function duracaoLegivel(segundos?: number) {
  if (!segundos) return '';
  const h = Math.floor(segundos / 3600);
  const m = Math.floor((segundos % 3600) / 60);
  const s = segundos % 60;
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

/** 894 → "PT14M54S", o formato que o schema.org pede. */
export function duracaoIso(segundos?: number) {
  if (!segundos) return undefined;
  const h = Math.floor(segundos / 3600);
  const m = Math.floor((segundos % 3600) / 60);
  const s = segundos % 60;
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s ? `${s}S` : ''}`;
}
