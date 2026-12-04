import type { StaticImageData } from "next/image";
import comparadorShot from "@/media/analisador.png";
import distritoShot from "@/media/distrito-financeiro.png";
import naroShot from "@/media/naro.png";

export type ProjectStackItem = { layer: string; tech: string };

/**
 * Fonte única dos projetos reais consumida pela home — assim o mesmo projeto
 * nunca aparece com dois textos diferentes.
 */
export type SiteProject = {
  id: string;
  name: string;
  /** Natureza do projeto. */
  kind: { pt: string; en: string };
  /** O que o projeto é, em uma linha. */
  summary: { pt: string; en: string };
  /** Chamada curta de impacto, exibida em destaque no card. */
  impact: { pt: string; en: string };
  /** Tecnologias por camada, quando o projeto é multiplataforma. */
  stack: ProjectStackItem[];
  /** Captura de tela, exibida nos cards. */
  image: StaticImageData;
  /** Link público, quando existe. */
  href?: string;
};

export const siteProjects: SiteProject[] = [
  {
    id: "distrito",
    name: "Distrito Financeiro",
    kind: { pt: "Automação para cliente", en: "Client automation" },
    summary: {
      pt: "A operação financeira da Barbearia Distrito no automático: lançamentos, despesas e catálogo em um só sistema, com API Node autenticada e deploy em Docker.",
      en: "Barbearia Distrito's finances on autopilot: entries, expenses, and catalog in one system, with an authenticated Node API and Docker deployment.",
    },
    impact: { pt: "Rotina financeira no automático", en: "Finance routine on autopilot" },
    stack: [
      { layer: "Frontend", tech: "TypeScript · Vite" },
      { layer: "Backend", tech: "Node sem framework" },
      { layer: "Dados", tech: "SQLite · PostgreSQL" },
      { layer: "Deploy", tech: "Docker · Render" },
    ],
    image: distritoShot,
    href: "https://github.com/miqc/financeiro-distrito",
  },
  {
    id: "comparador",
    name: "Comparador de Petições Jurídicas",
    kind: { pt: "Módulo de IA", en: "AI module" },
    summary: {
      pt: "IA que lê petições e defesas inteiras e entrega a comparação em segundos: o que levava horas de leitura manual vira cálculo vetorial.",
      en: "AI that reads entire petitions and defenses and delivers the comparison in seconds: hours of manual reading become vector math.",
    },
    impact: { pt: "Horas de leitura → segundos", en: "Hours of reading → seconds" },
    stack: [
      { layer: "Linguagem", tech: "Python" },
      { layer: "NLP", tech: "spaCy · vetorização" },
    ],
    image: comparadorShot,
    href: "https://github.com/miqc/comparador-de-peticoes",
  },
  {
    id: "naro",
    name: "NARO",
    kind: { pt: "Browser em Rust", en: "Rust browser" },
    summary: {
      pt: "Navegador escrito 100% em Rust, sem Chromium e com engine própria — feito para ser rápido, seguro e leve no consumo de memória.",
      en: "A browser written 100% in Rust, no Chromium and with its own engine — built to be fast, secure, and light on memory.",
    },
    impact: { pt: "Engine 100% própria", en: "100% own engine" },
    stack: [
      { layer: "Linguagem", tech: "Rust" },
      { layer: "Status", tech: "Em desenvolvimento" },
    ],
    image: naroShot,
    href: "https://github.com/miqc/naro",
  },
];
