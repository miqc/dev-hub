"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChartColumn,
  Cpu,
  Images,
  Infinity as InfinityIcon,
  Play,
  RefreshCw,
  Share2,
  SlidersHorizontal,
  Target,
  Zap,
} from "lucide-react";
import type { FlowDiagram, FlowPlatform, FlowStage, FlowStageId } from "@/lib/deck";

const ICONS = {
  planning: Target,
  preparation: Images,
  engine: Cpu,
  distribution: Share2,
  monitoring: ChartColumn,
  optimization: SlidersHorizontal,
};

const CATEGORY: Record<FlowStageId, string> = {
  planning: "Entrada",
  preparation: "Entrada",
  engine: "Processamento",
  distribution: "Distribuição",
  monitoring: "Controle",
  optimization: "Otimização",
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

const engineRise: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

/** Circuito completo: entrada → motor → distribuição → controle → realimentação. */
export function FlowDiagram({ flow, live }: { flow: FlowDiagram; live: boolean }) {
  const reduce = useReducedMotion();
  const animate = live && !reduce;

  const stage = (id: FlowStageId) => flow.stages.find((item) => item.id === id);
  const number = (id: FlowStageId) => flow.stages.findIndex((item) => item.id === id) + 1;

  const planning = stage("planning");
  const preparation = stage("preparation");
  const engine = stage("engine");
  const distribution = stage("distribution");
  const monitoring = stage("monitoring");
  const optimization = stage("optimization");

  if (!planning || !preparation || !engine || !distribution || !monitoring || !optimization) {
    return null;
  }

  return (
    <motion.div
      variants={container}
      initial={animate ? "hidden" : false}
      animate="show"
      className="relative flex flex-1 flex-col pl-8"
    >
      <FlowLoop />

      {/* Entrada e processamento */}
      <div className="flex flex-1 items-stretch">
        <motion.div variants={rise} className="flex flex-1">
          <StageCard stage={planning} index={number("planning")} category={CATEGORY.planning} />
        </motion.div>
        <ArrowConnector direction="right" />
        <motion.div variants={rise} className="flex flex-1">
          <StageCard stage={preparation} index={number("preparation")} category={CATEGORY.preparation} />
        </motion.div>
        <ArrowConnector direction="right" />
        <motion.div variants={engineRise} className="flex flex-[2]">
          <EngineCard stage={engine} index={number("engine")} />
        </motion.div>
      </div>

      <SplitConnector />

      {/* Distribuição */}
      <div className="flex flex-[0.9] items-stretch">
        <div className="flex-[2]" />
        <div className="w-8 shrink-0" />
        <motion.div variants={rise} className="flex min-w-0 flex-[2] flex-col">
          <div className="grid flex-1 grid-cols-2 gap-2">
            {distribution.platforms?.map((platform) => (
              <PlatformCard key={platform.name} platform={platform} />
            ))}
          </div>
        </motion.div>
      </div>

      <MergeConnector />

      {/* Controle e otimização */}
      <div className="flex flex-1 items-stretch">
        <motion.div variants={rise} className="flex flex-[2.1]">
          <StageCard stage={optimization} index={number("optimization")} category={CATEGORY.optimization} />
        </motion.div>
        <ArrowConnector direction="left" />
        <motion.div variants={rise} className="flex flex-[2]">
          <StageCard stage={monitoring} index={number("monitoring")} category={CATEGORY.monitoring} tone="emerald" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function StageCard({
  stage,
  index,
  category,
  tone = "blue",
}: {
  stage: FlowStage;
  index: number;
  category: string;
  tone?: "blue" | "emerald";
}) {
  const Icon = ICONS[stage.id];
  const emerald = tone === "emerald";

  return (
    <article className="flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-white/[0.08] bg-gradient-to-b from-white/[0.045] to-white/[0.015] p-2.5">
      <div className="flex items-center gap-2">
        <span
          className={`grid size-7 shrink-0 place-items-center rounded-lg border ${
            emerald
              ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
              : "border-blue-400/25 bg-blue-500/10 text-blue-300"
          }`}
        >
          <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p
            className={`text-[7px] font-bold uppercase tracking-[.2em] ${
              emerald ? "text-emerald-300/60" : "text-blue-300/60"
            }`}
          >
            {category} · Etapa {String(index).padStart(2, "0")}
          </p>
          <h3 className="mt-0.5 font-display text-[clamp(.82rem,1.05vw,1rem)] font-semibold leading-tight tracking-tight text-white">
            {stage.title}
          </h3>
        </div>
      </div>

      <ul className="mt-2 space-y-1">
        {stage.items?.map((item) => (
          <li key={item} className="flex gap-1.5 text-[clamp(.68rem,.9vw,.84rem)] leading-snug text-slate-400">
            <span className="mt-[6px] size-1 shrink-0 rounded-full bg-blue-400/60" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function EngineCard({ stage, index }: { stage: FlowStage; index: number }) {
  return (
    <article className="relative flex min-w-0 flex-1 flex-col justify-center overflow-hidden rounded-xl border border-blue-400/35 bg-[radial-gradient(circle_at_18%_15%,rgba(37,99,235,0.3),rgba(8,12,20,0.2)_72%)] p-2.5 shadow-[0_0_45px_-16px_rgba(59,130,246,0.6)]">
      <span
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/70 to-transparent"
        aria-hidden="true"
      />

      <div className="flex items-center gap-2.5">
        <div className="relative grid size-11 shrink-0 place-items-center lg:size-12">
          <span
            className="flow-ring absolute inset-0 rounded-full border border-dashed border-blue-400/45"
            aria-hidden="true"
          />
          <span className="absolute inset-2 rounded-full border border-blue-400/20" aria-hidden="true" />
          <span className="relative grid size-8 place-items-center rounded-full bg-blue-500/15 text-blue-200 ring-1 ring-blue-400/40 lg:size-9">
            <Cpu size={16} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <span
            className="flow-dot absolute right-0 top-0.5 size-1.5 rounded-full bg-blue-300 shadow-[0_0_10px_rgba(96,165,250,0.9)]"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0">
          <p className="text-[7px] font-bold uppercase tracking-[.2em] text-blue-300/70">
            {CATEGORY.engine} · Etapa {String(index).padStart(2, "0")} · núcleo
          </p>
          <h3 className="mt-0.5 font-display text-[clamp(.9rem,1.15vw,1.08rem)] font-semibold leading-tight tracking-tight text-white">
            {stage.title}
          </h3>
          <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-1.5 py-0.5 text-[6.5px] font-semibold uppercase tracking-[.14em] text-emerald-300">
            <span className="size-1 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
            automação ativa
          </span>
        </div>
      </div>

      <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
        {stage.items?.map((item) => (
          <li
            key={item}
            className="flex items-center gap-1.5 text-[clamp(.6rem,.8vw,.74rem)] leading-snug text-slate-300/85"
          >
            <span className="size-1 shrink-0 rounded-full bg-blue-400/70" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function PlatformCard({ platform }: { platform: FlowPlatform }) {
  const google = platform.brand === "google";
  const Icon = google ? Play : InfinityIcon;
  const tint = google ? "#4285F4" : "#0866FF";

  return (
    <div
      className="flex min-w-0 flex-col justify-center rounded-lg border p-2"
      style={{ borderColor: `${tint}33`, backgroundColor: `${tint}0d` }}
    >
      <div className="flex items-center gap-1.5">
        <span
          className="grid size-5 shrink-0 place-items-center rounded-md"
          style={{ backgroundColor: `${tint}22`, color: tint }}
        >
          <Icon size={11} strokeWidth={2.2} aria-hidden="true" />
        </span>
        <p className="truncate font-display text-[clamp(.68rem,.85vw,.82rem)] font-semibold text-white">
          {platform.name}
        </p>
      </div>

      <ul className="mt-1.5 space-y-0.5">
        {platform.items.map((item, position) => {
          const highlight = position === platform.items.length - 1;
          return (
            <li
              key={item}
              className={`flex items-start gap-1 text-[clamp(.58rem,.72vw,.7rem)] leading-snug ${
                highlight ? "font-medium text-emerald-300" : "text-slate-400"
              }`}
            >
              {highlight ? (
                <Zap size={8} className="mt-[3px] shrink-0" aria-hidden="true" />
              ) : (
                <span className="mt-[5px] size-0.5 shrink-0 rounded-full bg-blue-400/60" aria-hidden="true" />
              )}
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ArrowConnector({ direction }: { direction: "left" | "right" }) {
  const Icon = direction === "left" ? ArrowLeft : ArrowRight;

  return (
    <div className="relative hidden w-4 shrink-0 items-center justify-center sm:flex" aria-hidden="true">
      <span className="h-px w-full bg-gradient-to-r from-blue-400/15 via-blue-400/55 to-blue-400/15" />
      <Icon size={11} className="absolute text-blue-400/80" />
    </div>
  );
}

function SplitConnector() {
  return (
    <div className="relative h-6 w-full shrink-0">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full text-blue-400/45"
        aria-hidden="true"
      >
        <path
          d="M76 0 V45 M64 45 H88 M64 45 V100 M88 45 V100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ArrowDown size={9} className="absolute bottom-0 left-[64%] -translate-x-1/2 text-blue-400/80" aria-hidden="true" />
      <ArrowDown size={9} className="absolute bottom-0 left-[88%] -translate-x-1/2 text-blue-400/80" aria-hidden="true" />
    </div>
  );
}

function MergeConnector() {
  return (
    <div className="relative h-6 w-full shrink-0" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full text-blue-400/45">
        <path
          d="M64 0 V55 M88 0 V55 M64 55 H88 M76 55 V100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ArrowDown size={9} className="absolute bottom-0 left-[76%] -translate-x-1/2 text-blue-400/80" />
    </div>
  );
}

function FlowLoop() {
  return (
    <div
      className="pointer-events-none absolute bottom-[15%] left-0 top-[15%] w-8"
      role="img"
      aria-label="Realimentação: os dados voltam da otimização para o planejamento"
    >
      <span className="absolute left-[5px] top-0 h-full border-l border-dashed border-blue-400/35" />
      <span className="absolute left-[5px] top-0 h-px w-[26px] bg-blue-400/40" />
      <ArrowRight size={9} className="absolute left-[24px] top-0 -translate-y-1/2 text-blue-400/80" />
      <span className="absolute bottom-0 left-[5px] h-px w-[26px] bg-blue-400/40" />
      <span className="absolute left-[5px] top-1/2 grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-blue-400/30 bg-[#080c14] text-blue-300/80">
        <RefreshCw size={8} aria-hidden="true" />
      </span>
    </div>
  );
}
