/**
 * "Mini videos" for the Aegis page: short looping animations, built in
 * code, that each show one security feature at work. They pause when off
 * screen, offer a play/pause control, and hold a still frame for visitors who
 * prefer reduced motion.
 *
 * IP addresses come from the documentation ranges (RFC 5737), so nothing here
 * points at a real host.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Ban, Check, GitPullRequest, Pause, Play, ShieldCheck, TriangleAlert } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ frame */

/**
 * A framed picture with a live preview floating in front of it. On scroll the
 * frame wipes open, the preview rises into place and the picture drifts.
 */
export const VideoFrame = ({
  label,
  caption,
  image,
  tint,
  wide = false,
  children,
}: {
  label: string;
  caption: string;
  image: string;
  /** CSS background laid over the picture to give each scene its own mood. */
  tint: string;
  /** Wider, shorter shape for full-width sections. */
  wide?: boolean;
  children: (playing: boolean) => ReactNode;
}) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const opened = useInView(ref, { once: true, amount: 0.2 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = visible && !paused && !reduce;
  const show = opened || !!reduce;

  return (
    <figure ref={ref}>
      <motion.div
        initial={false}
        animate={{ clipPath: show ? "inset(0% 0% 0% 0% round 5px)" : "inset(12% 8% 12% 8% round 5px)", opacity: show ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 1.1, ease: EASE }}
        className="rounded-[5px] bg-white/[0.09] p-1.5 sm:p-2.5"
      >
        <div
          className={`relative h-[23rem] overflow-hidden rounded-[3px] sm:h-auto ${wide ? "sm:aspect-[16/10] lg:aspect-[2.2/1]" : "sm:aspect-[16/11]"}`}
          role="img"
          aria-label={label}
        >
          <motion.img src={image} alt="" loading="lazy" decoding="async" style={{ y: reduce ? 0 : drift }} className="absolute inset-x-0 -top-[10%] h-[120%] w-full max-w-none object-cover" />
          <div className="absolute inset-0" style={{ background: tint }} />
          <motion.div
            initial={false}
            animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 70, scale: 0.94 }}
            transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.35, ease: EASE }}
            className={`absolute inset-0 grid grid-cols-1 items-center p-4 ${wide ? "sm:px-16 lg:px-[16%]" : "sm:px-10 lg:px-14"}`}
          >
            {children(playing)}
          </motion.div>
        </div>
      </motion.div>
      <figcaption className="mt-3 flex items-start justify-between gap-6 text-[13px] leading-5 text-white/60">
        <span>{caption}</span>
        {!reduce && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? `Play: ${label}` : `Pause: ${label}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[5px] px-2 py-0.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </figcaption>
    </figure>
  );
};

/** Steps through `durations` (ms) in a loop while playing; returns the current step. */
const useLoop = (playing: boolean, durations: number[], stillStep: number) => {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step]);
    return () => clearTimeout(t);
  }, [playing, step, durations]);
  return reduce ? stillStep : step;
};

const Window = ({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) => (
  <div className={`flex flex-col overflow-hidden rounded-[5px] bg-[#08080d]/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10 backdrop-blur-xl ${className}`}>
    <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      <span className="ml-2 font-mono text-[11px] text-white/45">{title}</span>
    </div>
    <div className="relative min-h-0 flex-1">{children}</div>
  </div>
);

/* ------------------------------------------------------------ 1 code scan */

const CODE = [
  "export async function login(req, res) {",
  "  const { email, password } = req.body;",
  "  const user = await db.query(",
  '    "SELECT * FROM users WHERE email = \'" + email + "\'"',
  "  );",
  "  if (!user || !verify(password, user.hash)) {",
  "    return res.status(401).end();",
  "  }",
  "  return startSession(res, user);",
  "}",
];
const VULN = 3;
const SCAN_DURATIONS = [2600, 1800, 2400, 1600];

export const CodeScanVideo = ({ playing }: { playing: boolean }) => {
  const step = useLoop(playing, SCAN_DURATIONS, 2);
  const flagged = step >= 1;
  const fixed = step >= 2;
  return (
    <Window title="auth/login.ts — Aegis scan">
      <div className="relative overflow-hidden px-4 py-4 font-mono text-[10px] leading-[1.9] sm:text-[12.5px] sm:leading-[2.1]">
        {CODE.map((line, i) => {
          const isVuln = i === VULN;
          return (
            <div
              key={i}
              className={`relative flex gap-4 rounded px-1 transition-colors duration-500 ${
                isVuln && flagged && !fixed ? "bg-rose-400/10" : isVuln && fixed ? "bg-emerald-400/10" : ""
              }`}
            >
              <span className="w-4 shrink-0 select-none text-right text-white/25">{i + 1}</span>
              <span className={`truncate whitespace-pre ${isVuln && fixed ? "text-emerald-200/90" : isVuln && flagged ? "text-rose-200/90" : "text-white/65"}`}>
                {isVuln && fixed ? '    "SELECT * FROM users WHERE email = $1", [email]' : line}
              </span>
            </div>
          );
        })}

        {/* scan line */}
        {step === 0 && (
          <motion.div
            key="scan"
            className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-violet-300/20 to-transparent"
            initial={{ top: "-10%" }}
            animate={{ top: "100%" }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />
        )}

        <AnimatePresence>
          {flagged && (
            <motion.div
              key={fixed ? "fixed" : "flag"}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease: EASE }}
              className={`absolute right-4 top-[38%] flex items-center gap-2 rounded-xl border px-3 py-2 font-sans text-[11px] shadow-xl backdrop-blur-md sm:text-xs ${
                fixed ? "border-emerald-300/25 bg-emerald-950/70 text-emerald-100" : "border-rose-300/25 bg-rose-950/70 text-rose-100"
              }`}
            >
              {fixed ? <Check className="h-3.5 w-3.5" /> : <TriangleAlert className="h-3.5 w-3.5" />}
              {fixed ? "Fixed · parameterised query" : "SQL injection · high severity"}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Window>
  );
};

/* ------------------------------------------------------- 2 traffic shield */

type Req = { id: number; method: string; path: string; ip: string; bad: boolean };
const TRAFFIC: Omit<Req, "id">[] = [
  { method: "GET", path: "/dashboard", ip: "198.51.100.14", bad: false },
  { method: "POST", path: "/api/cart", ip: "198.51.100.27", bad: false },
  { method: "GET", path: "/static/../../etc/passwd", ip: "203.0.113.66", bad: true },
  { method: "GET", path: "/products?page=2", ip: "198.51.100.8", bad: false },
  { method: "POST", path: "/login  ' OR 1=1 --", ip: "203.0.113.91", bad: true },
  { method: "GET", path: "/account", ip: "198.51.100.40", bad: false },
  { method: "GET", path: "/search?q=<script>", ip: "203.0.113.12", bad: true },
  { method: "POST", path: "/api/orders", ip: "198.51.100.33", bad: false },
];

export const TrafficShieldVideo = ({ playing }: { playing: boolean }) => {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(reduce ? 5 : 0);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setTick((n) => n + 1), 950);
    return () => clearInterval(t);
  }, [playing]);

  const rows: Req[] = Array.from({ length: 5 }, (_, k) => {
    const n = tick - k;
    const base = TRAFFIC[((n % TRAFFIC.length) + TRAFFIC.length) % TRAFFIC.length];
    return { ...base, id: n };
  });
  const blocked = 1280 + Array.from({ length: tick + 1 }, (_, n) => TRAFFIC[n % TRAFFIC.length].bad).filter(Boolean).length;

  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
      <Window title="Live traffic — api.example.com">
        <ul className="relative h-[222px] space-y-1.5 overflow-hidden p-3 font-mono text-[10px] sm:h-[238px] sm:text-[12px]">
          <AnimatePresence initial={false} mode="popLayout">
            {rows.map((r) => (
              <motion.li
                key={r.id}
                layout
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${
                  r.bad ? "border-rose-300/20 bg-rose-400/[0.07]" : "border-white/[0.06] bg-white/[0.02]"
                }`}
              >
                <span className="w-10 shrink-0 text-white/40">{r.method}</span>
                <span className={`min-w-0 flex-1 truncate ${r.bad ? "text-rose-200/90 line-through decoration-rose-300/50" : "text-white/70"}`}>
                  {r.path}
                </span>
                <span className="hidden shrink-0 text-white/30 md:inline">{r.ip}</span>
                <span
                  className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                    r.bad ? "bg-rose-300/15 text-rose-200" : "bg-emerald-300/10 text-emerald-200/90"
                  }`}
                >
                  {r.bad ? "Blocked" : "200"}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Window>
      <div className="hidden flex-col items-center justify-center rounded-[5px] bg-[#08080d]/80 p-5 ring-1 ring-white/10 backdrop-blur-xl text-center sm:flex">
        <ShieldCheck className="h-8 w-8 text-white/80" />
        <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-white/45">Blocked today</p>
        <motion.p key={blocked} initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 font-mono text-3xl font-semibold text-white">
          {blocked.toLocaleString()}
        </motion.p>
        <p className="mt-2 text-[11px] text-white/45">0 reached your app</p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------- 3 server harden */

const CHECKS = ["Firewall: deny by default", "SSH: keys only", "TLS 1.3 enforced", "Security updates on"];
const HARDEN_DURATIONS = [700, 700, 700, 700, 700, 1800, 2400];

export const ServerHardenVideo = ({ playing }: { playing: boolean }) => {
  const step = useLoop(playing, HARDEN_DURATIONS, 6);
  const attempts = Math.min(step + 1, 5) * 3;
  const banned = step >= 5;
  const checksDone = Math.min(Math.max(step - 1, 0), CHECKS.length);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Window title="sshd — srv-01">
        <div className="flex h-[190px] flex-col justify-center gap-4 p-5">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/45">Failed logins · 203.0.113.24</p>
          <div className="flex items-end gap-3">
            <motion.span key={attempts} initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-4xl font-semibold text-white">
              {attempts}
            </motion.span>
            <span className="pb-1.5 text-xs text-white/45">in 60 s</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-rose-300/70" animate={{ width: `${Math.min(attempts / 15, 1) * 100}%` }} transition={{ duration: 0.5, ease: EASE }} />
          </div>
          <AnimatePresence>
            {banned && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex items-center gap-2 rounded-xl border border-rose-300/25 bg-rose-950/60 px-3 py-2 text-xs text-rose-100"
              >
                <Ban className="h-3.5 w-3.5" /> IP banned for 24 h
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Window>
      <Window title="Hardening — srv-01" className="hidden sm:flex">
        <ul className="space-y-3 p-5 text-sm">
          {CHECKS.map((c, i) => {
            const done = i < checksDone || banned;
            return (
              <li key={c} className="flex items-center gap-3">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors duration-500 ${
                    done ? "border-emerald-300/40 bg-emerald-300/15 text-emerald-200" : "border-white/15 text-transparent"
                  }`}
                >
                  <Check className="h-3 w-3" />
                </span>
                <span className={`transition-colors duration-500 ${done ? "text-white/85" : "text-white/40"}`}>{c}</span>
              </li>
            );
          })}
        </ul>
      </Window>
    </div>
  );
};

/* ---------------------------------------------------------- 4 auto fix */

const DIFF = [
  { t: " ", s: "const user = await db.query(" },
  { t: "-", s: '  "SELECT * FROM users WHERE email = \'" + email + "\'"' },
  { t: "+", s: '  "SELECT * FROM users WHERE email = $1", [email]' },
  { t: " ", s: ");" },
];
const FIX_DURATIONS = [900, 900, 900, 1200, 1200, 2400];
const PR_CHECKS = ["Tests", "Security re-scan", "Build"];

export const AutoFixVideo = ({ playing }: { playing: boolean }) => {
  const step = useLoop(playing, FIX_DURATIONS, 5);
  const shownDiff = Math.min(step + 1, DIFF.length);
  const checks = Math.max(step - 2, 0);
  const ready = step >= 5;
  return (
    <Window title="Pull request — aegis/fix-sql-injection">
      <div className="flex flex-col gap-4 p-4 sm:gap-5 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-white/85">
          <GitPullRequest className="h-4 w-4 text-white/60" />
          Use a parameterised query in <span className="font-mono text-white/60">auth/login.ts</span>
        </div>
        <div className="h-[96px] overflow-hidden rounded-[5px] border border-white/[0.07] font-mono sm:h-[144px] text-[10px] sm:text-[13px]">
          {DIFF.slice(0, shownDiff).map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className={`flex gap-3 px-3 py-1 sm:py-2 ${d.t === "-" ? "bg-rose-400/10 text-rose-200/90" : d.t === "+" ? "bg-emerald-400/10 text-emerald-200/90" : "text-white/55"}`}
            >
              <span className="w-3 shrink-0 select-none text-white/30">{d.t}</span>
              <span className="truncate whitespace-pre">{d.s}</span>
            </motion.div>
          ))}
        </div>
        <div className="flex min-h-7 flex-wrap items-center gap-2">
          {PR_CHECKS.map((c, i) => {
            const done = i < checks;
            return (
              <span
                key={c}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors duration-500 ${
                  done ? "border-emerald-300/30 bg-emerald-300/10 text-emerald-100" : "border-white/10 text-white/40"
                }`}
              >
                <Check className="h-3 w-3" /> {c}
              </span>
            );
          })}
          <AnimatePresence>
            {ready && (
              <motion.span
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="ml-auto rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-950"
              >
                Ready to merge
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Window>
  );
};
