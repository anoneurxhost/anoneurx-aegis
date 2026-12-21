/**
 * Floating "live" cards for the Aegis hero. Each card drifts slowly on its own
 * layered motion, and plays a short internal loop (scan → finding, counter
 * ticking, checklist filling…) so it reads like a tiny clip of Aegis working.
 * Respects reduced motion: cards hold a still final frame.
 */
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Ban, Check, GitPullRequest, KeyRound, Package, ShieldCheck, TriangleAlert, type LucideIcon } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Steps through `durations` (ms) forever; reduced motion holds `still`. */
const useStep = (durations: number[], still: number, offset = 0) => {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step] + (step === 0 ? offset : 0));
    return () => clearTimeout(t);
  }, [step, durations, reduce, offset]);
  return reduce ? still : step;
};

/** Cross-fades between states with a soft blur, like a cut in a clip. */
const Swap = ({ k, children }: { k: string | number; children: ReactNode }) => (
  <AnimatePresence mode="wait" initial={false}>
    <motion.div
      key={k}
      initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);

type Tone = "threat" | "safe" | "neutral";
const TONE: Record<Tone, string> = { threat: "text-rose-200", safe: "text-emerald-200", neutral: "text-white/85" };

/** Card shell: glass panel with an icon that changes tone as the story plays. */
const Shell = ({ icon: Icon, tone, children }: { icon: LucideIcon; tone: Tone; children: ReactNode }) => (
  <div className="flex w-[15.5rem] items-start gap-3 rounded-2xl border border-white/10 bg-[#07090f]/75 px-3.5 py-3 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
      <Icon className={`h-4 w-4 transition-colors duration-500 ${TONE[tone]}`} />
    </span>
    <div className="min-w-0 flex-1">{children}</div>
  </div>
);

const Title = ({ children }: { children: ReactNode }) => <p className="truncate text-sm font-semibold text-white">{children}</p>;
const Sub = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`truncate font-mono text-[11px] text-white/50 ${className}`}>{children}</p>
);

/* ------------------------------------------------------------------ cards */

const ScanCard = () => {
  const step = useStep([2600, 2800], 1, 0);
  const found = step === 1;
  return (
    <Shell icon={TriangleAlert} tone={found ? "threat" : "neutral"}>
      <Swap k={step}>
        {found ? (
          <>
            <Title>SQL injection</Title>
            <Sub className="text-rose-200/70">auth/login.ts · line 4 · high</Sub>
          </>
        ) : (
          <>
            <Title>Scanning code…</Title>
            <Sub>auth/login.ts</Sub>
          </>
        )}
      </Swap>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
        {found ? (
          <div className="h-full w-full bg-rose-300/60" />
        ) : (
          <motion.div className="h-full w-1/3 rounded-full bg-white/60" initial={{ x: "-100%" }} animate={{ x: "300%" }} transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }} />
        )}
      </div>
    </Shell>
  );
};

const SPARK = [6, 10, 7, 13, 9, 15, 11, 17, 12, 16];
const BlockCard = () => {
  const reduce = useReducedMotion();
  const [n, setN] = useState(1284);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setN((v) => v + 1 + Math.floor(Math.random() * 3)), 1100);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <Shell icon={Ban} tone="threat">
      <Title>
        <motion.span key={n} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="tabular-nums">
          {n.toLocaleString()}
        </motion.span>{" "}
        requests blocked
      </Title>
      <Sub>path traversal · XSS · SQLi</Sub>
      <div className="mt-2 flex h-6 items-end gap-[3px]">
        {SPARK.map((h, i) => (
          <motion.span
            key={i}
            className="w-full rounded-sm bg-rose-300/50"
            animate={reduce ? { height: h } : { height: [h, SPARK[(i + 3) % SPARK.length], h] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.12 }}
          />
        ))}
      </div>
    </Shell>
  );
};

const HardenCard = () => {
  const step = useStep([700, 700, 700, 2600], 3, 300);
  const done = 9 + step;
  return (
    <Shell icon={ShieldCheck} tone={done === 12 ? "safe" : "neutral"}>
      <Swap k={done === 12 ? "done" : "work"}>
        <Title>{done === 12 ? "srv-01 hardened" : "Hardening srv-01…"}</Title>
      </Swap>
      <Sub>
        <span className="tabular-nums">{done}</span> of 12 checks
      </Sub>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
        <motion.div className="h-full rounded-full bg-emerald-300/70" animate={{ width: `${(done / 12) * 100}%` }} transition={{ duration: 0.6, ease: EASE }} />
      </div>
    </Shell>
  );
};

const PatchCard = () => {
  const step = useStep([1800, 1800, 2600], 2, 600);
  const states = [
    { title: "Writing patch…", sub: "auth/login.ts", tone: "neutral" as Tone },
    { title: "Running tests…", sub: "+3 −1 · 1 file changed", tone: "neutral" as Tone },
    { title: "Patch ready", sub: "tests passed · re-scan clean", tone: "safe" as Tone },
  ];
  const s = states[step];
  return (
    <Shell icon={GitPullRequest} tone={s.tone}>
      <Swap k={step}>
        <Title>{s.title}</Title>
        <Sub className={step === 2 ? "text-emerald-200/70" : ""}>{s.sub}</Sub>
      </Swap>
      <div className="mt-2 flex gap-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-emerald-300/70" : "bg-white/10"}`} />
        ))}
      </div>
    </Shell>
  );
};

const BruteForceCard = () => {
  const step = useStep([900, 900, 900, 2800], 3, 1200);
  const tries = [6, 11, 15, 15][step];
  const banned = step === 3;
  return (
    <Shell icon={banned ? Ban : KeyRound} tone={banned ? "threat" : "neutral"}>
      <Swap k={banned ? "ban" : "watch"}>
        <Title>{banned ? "IP banned for 24 h" : "Failed SSH logins"}</Title>
      </Swap>
      <Sub>
        203.0.113.24 · <span className="tabular-nums">{tries}</span>/min
      </Sub>
    </Shell>
  );
};

const SecretCard = () => {
  const step = useStep([2600, 2800], 1, 1800);
  const rotated = step === 1;
  return (
    <Shell icon={KeyRound} tone={rotated ? "safe" : "threat"}>
      <Swap k={step}>
        <Title>{rotated ? "Secret rotated" : "API key exposed"}</Title>
        <Sub className={rotated ? "text-emerald-200/70" : "text-rose-200/70"}>{rotated ? "old key revoked" : "config/.env.example"}</Sub>
      </Swap>
    </Shell>
  );
};

const DependencyCard = () => {
  const step = useStep([2600, 2800], 1, 2400);
  const fixed = step === 1;
  return (
    <Shell icon={fixed ? Check : Package} tone={fixed ? "safe" : "threat"}>
      <Swap k={step}>
        <Title>{fixed ? "Dependency upgraded" : "Vulnerable package"}</Title>
        <Sub>{fixed ? "safe version · PR opened" : "1 known vulnerability"}</Sub>
      </Swap>
    </Shell>
  );
};

/* ------------------------------------------------------------ arrangement */

/**
 * Two layered loops per card (vertical and horizontal, different periods) give
 * a slow, organic drift that never visibly repeats.
 */
const Floater = ({ children, pos, delay, i }: { children: ReactNode; pos: string; delay: number; i: number }) => {
  const reduce = useReducedMotion();
  const dy = 8 + (i % 3) * 3;
  const dx = 4 + (i % 2) * 3;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.94, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.2, delay, ease: EASE }}
      className={`absolute ${pos}`}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -dy, 0, dy * 0.6, 0] }}
        transition={{ duration: 9 + i * 1.3, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          animate={reduce ? undefined : { x: [0, dx, 0, -dx, 0], rotate: [0, 0.6, 0, -0.6, 0] }}
          transition={{ duration: 13 + i * 1.7, repeat: Infinity, ease: "easeInOut" }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const CARDS: { el: ReactNode; pos: string }[] = [
  { el: <ScanCard />, pos: "left-[4%] top-[13%]" },
  { el: <BlockCard />, pos: "right-[5%] top-[7%]" },
  { el: <SecretCard />, pos: "left-[26%] top-[33%]" },
  { el: <BruteForceCard />, pos: "right-[2%] top-[38%]" },
  { el: <HardenCard />, pos: "left-[2%] bottom-[22%]" },
  { el: <DependencyCard />, pos: "left-[34%] bottom-[8%]" },
  { el: <PatchCard />, pos: "right-[6%] bottom-[16%]" },
];

const HeroCards = () => (
  <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] lg:block" aria-hidden="true">
    {CARDS.map((c, i) => (
      <Floater key={i} pos={c.pos} delay={0.5 + i * 0.14} i={i}>
        {c.el}
      </Floater>
    ))}
  </div>
);

export default HeroCards;
