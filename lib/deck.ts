import { siteProjects, type ProjectStackItem, type SiteProject } from "@/lib/projects";

/** mm:ss truncado; usado no rodapé de cada slide do deck. */
export function formatClock(value: number) {
  const safe = Math.max(0, Math.trunc(value));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

/**
 * Deck visual dos 180s.
 *
 * Estrutura: abertura (identidade) + os 7 eixos sugeridos na página 4 do documento
 * oficial + fechamento. Cada eixo nasce sem conteúdo — o espaço fica marcado para
 * ser preenchido com fato seu, nunca com texto genérico.
 *
 * Regra de projeção: o slide carrega a prova visual; a fala carrega a história.
 */

export type DeckSlide = {
  id: string;
  /** Segundos reservados para este slide. Somatório = TARGET_SECONDS. */
  seconds: number;
  /** Blocos do roteiro que exibem este slide. */
  blockIds: string[];
  kind: "identity" | "system" | "axis" | "closing";
  kicker: string;
  headline: string;
  support?: string;
  eyebrow?: string;
  /** Formação acadêmica, um item por curso. */
  education?: Education[];
  /** Experiência profissional que ancora o eixo. */
  internship?: Internship;
  /** Repositórios públicos que provam o eixo de projetos. */
  projects?: ProjectCard[];
  /** Competências: como a pessoa trabalha, cada uma provada por um fato. */
  competences?: Competence[];
  /** Conhecimentos técnicos agrupados por área, com nível declarado. */
  tech?: TechGroup[];
  /** Entrega profissional: o que foi construído, em blocos. */
  system?: { support: string; blocks: { label: string; detail: string }[] };
  /** Diagrama do fluxo de automação de tráfego pago. */
  flow?: FlowDiagram;
  /** Texto oficial do documento que define o que este eixo pede. */
  prompt?: string;
  /** Rótulo do espaço reservado; o conteúdo real ainda não existe. */
  empty?: string;
  place?: ResidenceBlock;
};

export type Internship = {
  organization: string;
  city: string;
  role: string;
  duration: string;
  /** O que a duração significa, sem inventar o que a pessoa faz lá. */
  note: string;
};

export type FlowStageId =
  | "planning"
  | "preparation"
  | "engine"
  | "distribution"
  | "monitoring"
  | "optimization";

/** Plataforma de destino da distribuição, com a marca usada só para cor e ícone. */
export type FlowPlatform = {
  name: string;
  brand: "google" | "meta";
  items: string[];
};

export type FlowStage = {
  id: FlowStageId;
  title: string;
  items?: string[];
  /** Presente apenas na etapa de distribuição. */
  platforms?: FlowPlatform[];
};

export type FlowDiagram = {
  stages: FlowStage[];
};

export type SkillLevel = "Básico" | "Intermediário" | "Avançado";

export type TechItem = { name: string; level: SkillLevel };

export type TechGroup = { area: string; items: TechItem[] };

/** Competência exibida no slide, com uma linha curta de descrição. */
export type Competence = {
  name: string;
  detail: string;
};

export type ProjectCard = {
  name: string;
  /** O que o projeto faz, em uma linha. */
  what: string;
  /** Natureza do projeto: cliente, acadêmico ou pessoal. */
  kind: string;
  /** Tecnologias por camada, quando o projeto é multiplataforma. */
  stack: ProjectStackItem[];
  /** Captura de tela do projeto. Ausente = o card mostra o espaço reservado. */
  image?: SiteProject["image"];
  /** Link público, quando existe. */
  href?: string;
};

export type Education = {
  course: string;
  institution: string;
  term: string;
};

/** Residência: onde mora e o que isso responde sobre mobilidade. */
export type ResidenceBlock = {
  city: string;
  /** Estado e país, em uma linha. */
  region: string;
  /** Vínculo com a cidade — a afirmação principal do slide. */
  bond: string;
  /** Consequência prática, em uma frase curta. */
  consequence: string;
};

/**
 * Experiência atual. Vive fora dos slides porque aparece em dois lugares:
 * na identidade (slide 1) e como contexto do eixo de Competências (slide 6).
 */
export const internship: Internship = {
  organization: "Prefeitura Municipal de São José dos Campos",
  city: "São José dos Campos · SP",
  role: "Estagiário de Desenvolvimento",
  duration: "Atual",
  note: "Em andamento",
};

/** Os eixos da página 4, com o texto do próprio documento. */
export const deckAxes: DeckSlide[] = [
  {
    id: "residencia",
    seconds: 5,
    blockIds: ["abertura"],
    kind: "axis",
    kicker: "Eixo 1 de 4",
    headline: "Sobre mim",
    prompt:
      "Um pouco sobre minha vida pessoal.",
    place: {
      city: "São José dos Campos",
      region: "São Paulo · Brasil",
      bond: "Joseense desde que nasci.",
      consequence: "Sem mudança de cidade, sem prazo de transição.",
    },
  },
  {
    id: "projetos",
    seconds: 15,
    blockIds: ["trajetoria"],
    kind: "axis",
    kicker: "Eixo 2 de 4",
    headline: "Entregas",
    prompt:
      "Projetos de minha autoria, que mostram minhas habilidades técnicas e criativas.",
    projects: siteProjects.map((project) => ({
      name: project.name,
      what: project.summary.pt,
      kind: project.kind.pt,
      stack: project.stack,
      image: project.image,
      href: project.href,
    })),
  },
  {
    id: "competencias",
    seconds: 25,
    blockIds: ["trajetoria"],
    kind: "axis",
    kicker: "Eixo 3 de 4",
    headline: "O que eu domino",
    prompt:
      "Competências que eu possuo e como elas se manifestam no meu trabalho.",
    competences: [
      {
        name: "Automação de Software",
        detail: "Aprendido na prática, no contexto real.",
      },
      {
        name: "Integração com agentes de IA",
        detail: "Com base em formação acadêmica e prática.",
      },
    ],
  },
  {
    id: "tecnicos",
    seconds: 14,
    blockIds: ["trajetoria", "dkf"],
    kind: "axis",
    kicker: "Eixo 4 de 4",
    headline: "Conhecimentos Técnicos",
    prompt:
      "Ferramentas e tecnologias que eu conheço e meu nível de conhecimento em cada uma delas.",
    tech: [
      {
        area: "Frontend",
        items: [
          { name: "TypeScript", level: "Avançado" },
          { name: "React · Next.js", level: "Avançado" },
          { name: "Tailwind CSS", level: "Intermediário" },
        ],
      },
      {
        area: "Backend",
        items: [
          { name: "Node.js", level: "Intermediário" },
          { name: "Python · Django", level: "Intermediário" },
          { name: "Java · Spring", level: "Básico" },
        ],
      },
      {
        area: "Dados e infra",
        items: [
          { name: "SQLite", level: "Intermediário" },
          { name: "PostgreSQL", level: "Intermediário" },
          { name: "Docker", level: "Básico" },
        ],
      },
    ],
  },
];

/** Estágio: entra logo antes de Projetos, para a bagagem vir antes dos repositórios. */
const internshipSlide: DeckSlide = {
  id: "estagio",
  seconds: 35,
  blockIds: ["trajetoria"],
  kind: "system",
  kicker: "Experiências",
  headline: "Experiência Profissional",
  system: {
    support: "Um pouco da minha experiência.",
    blocks: [
      {
        label: "Desenvolvedor Freelancer",
        detail: "Entrego soluções web e mobile, com foco em preço acessível, qualidade e prazo.",
      },
      {
        label: "Prefeitura de São José dos Campos",
        detail: "Estágio de Desenvolvimento, com foco em aplicações web e automação de processos.",
      },
      {
        label: "SaaS de Gestão de Projetos",
        detail: "Desenvolvimento de funcionalidades e manutenção de sistema web para gestão de projetos.",
      },
    ],
  },
  };

export const deckSlides: DeckSlide[] = [
  {
    id: "abertura",
    seconds: 15,
    blockIds: ["abertura"],
    kind: "identity",
    kicker: "DKF Digital",
    eyebrow: "Olá, eu sou",
    headline: "Micael Leal",
    support: "Desenvolvedor de Software",
    education: [
      {
        course: "Inteligência Artificial",
        institution: "UNICIVE",
        term: "Centro Universitário Cidade Verde",
      },
      {
        course: "Análise e Desenvolvimento de Sistemas",
        institution: "UNIP",
        term: "Universidade Paulista",
      },
    ],
    internship: internship,
  },
  ...deckAxes.slice(0, 1),
  internshipSlide,
  ...deckAxes.slice(1),
  {
    id: "fluxo-trafego",
    seconds: 180,
    blockIds: ["trajetoria"],
    kind: "axis",
    kicker: "Automação de tráfego pago",
    headline: "Um exemplo do meu trabalho:",
    prompt:
      "Do planejamento ao ciclo de otimização, com distribuição automática entre Google Ads e Meta Ads.",
    flow: {
      stages: [
        {
          id: "planning",
          title: "Planejamento",
          items: ["Objetivos", "Público-alvo", "Segmentação"],
        },
        {
          id: "preparation",
          title: "Preparação",
          items: ["Imagens", "Vídeos e textos", "Ofertas"],
        },
        {
          id: "engine",
          title: "Motor de automação",
          items: [
            "Recebimento de dados",
            "Processamento",
            "Regras e estratégias",
            "Configuração automática",
          ],
        },
        {
          id: "distribution",
          title: "Distribuição das campanhas",
          platforms: [
            {
              name: "Google Ads",
              brand: "google",
              items: ["Criação", "Público", "Orçamento", "Publicação automática"],
            },
            {
              name: "Meta Ads",
              brand: "meta",
              items: ["Criação", "Público", "Orçamento", "Publicação automática"],
            },
          ],
        },
        {
          id: "monitoring",
          title: "Monitoramento",
          items: ["Análise de métricas", "Acompanhamento de ROI", "Detecção de anomalias", "Geração de relatórios"],
        },
        {
          id: "optimization",
          title: "Otimização inteligente",
          items: ["Ajuste de lances", "Novos criativos", "Refinamento de público", "Resultados"],
        },
      ],
    },
  },
  {
    id: "fechamento",
    seconds: 8,
    blockIds: ["fechamento"],
    kind: "closing",
    kicker: "Fechamento",
    headline: "Obrigado!",
    support: "Micael Leal · Desenvolvedor de Software",
  },
];
