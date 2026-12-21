import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import SEO from "@/components/SEO";
import PageTransition from "@/components/PageTransition";
import HeroCards from "./HeroCards";
import clouds from "@/assets/aegis/scene-clouds.webp";
import coast from "@/assets/aegis/scene-coast.webp";
import globe from "@/assets/aegis/scene-globe.webp";
import lights from "@/assets/aegis/scene-lights.webp";
import rim from "@/assets/aegis/scene-rim.webp";
import { AutoFixVideo, CodeScanVideo, ServerHardenVideo, TrafficShieldVideo, VideoFrame } from "./MiniVideos";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: (i = 0) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, delay: 0.1 + i * 0.12, ease: EASE } }),
};
const inView = { once: true, amount: 0.3 } as const;

/* --------------------------------------------------------------- sections */

/** A statement whose words light up one by one as it scrolls through the screen. */
const LitWord = ({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return <motion.span style={{ opacity }} className="text-white">{children} </motion.span>;
};

const Statement = ({ text }: { text: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="max-w-5xl text-balance text-3xl font-semibold leading-[1.25] tracking-tight text-white sm:text-5xl sm:leading-[1.18]">
      {reduce
        ? text
        : words.map((w, i) => (
            <LitWord key={i} progress={scrollYProgress} range={[i / words.length, Math.min((i + 2) / words.length, 1)]}>
              {w}
            </LitWord>
          ))}
    </p>
  );
};

const Copy = ({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) => (
  <motion.div initial="hidden" whileInView="show" viewport={inView} className={className}>
    <motion.h2 variants={rise} className="text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
      {title}
    </motion.h2>
    <motion.p variants={rise} custom={1} className="mt-5 max-w-xl text-base leading-[1.75] text-white/75 sm:text-lg sm:leading-[1.75]">
      {children}
    </motion.p>
  </motion.div>
);

/** Text beside a framed preview; `flip` puts the preview first on large screens. */
const Split = ({ id, title, text, flip = false, children }: { id: string; title: string; text: ReactNode; flip?: boolean; children: ReactNode }) => (
  <section id={id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-14">
    <Copy title={title} className={`lg:col-span-4 ${flip ? "lg:order-2" : ""}`}>{text}</Copy>
    <div className="min-w-0 lg:col-span-8">{children}</div>
  </section>
);

/** Heading and text side by side above a full-width framed preview. */
const Wide = ({ id, title, text, children }: { id: string; title: string; text: ReactNode; children: ReactNode }) => (
  <section id={id} className="scroll-mt-28">
    <motion.div initial="hidden" whileInView="show" viewport={inView} className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-14">
      <motion.h2 variants={rise} className="text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
        {title}
      </motion.h2>
      <motion.p variants={rise} custom={1} className="max-w-xl text-base leading-[1.75] text-white/75 sm:text-lg sm:leading-[1.75]">
        {text}
      </motion.p>
    </motion.div>
    <div className="mt-10 sm:mt-14">{children}</div>
  </section>
);

/* ---------------------------------------------------------- you in control */

const glass = "rounded-[5px] bg-black/55 ring-1 ring-white/10 backdrop-blur-xl";
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

const Approve = () => {
  const [approved, setApproved] = useState(false);
  return (
    <div className={`w-full p-4 ${glass}`}>
      <p className="text-sm font-medium text-white">Use a parameterised query</p>
      <p className="mt-1 font-mono text-xs text-white/60">auth/login.ts</p>
      <button
        type="button"
        onClick={() => setApproved((a) => !a)}
        aria-pressed={approved}
        className={`mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-[5px] text-sm font-semibold transition-colors duration-300 ${focus} ${approved ? "bg-emerald-300 text-emerald-950" : "bg-white text-slate-950 hover:bg-white/90"}`}
      >
        {approved && <Check className="h-4 w-4" />}
        {approved ? "Approved by you" : "Approve fix"}
      </button>
    </div>
  );
};

const Rules = () => {
  const [on, setOn] = useState({ "Path traversal": true, "SQL injection": true, "Rate limits": false });
  return (
    <ul className={`w-full p-2 ${glass}`}>
      {(Object.keys(on) as (keyof typeof on)[]).map((r) => (
        <li key={r}>
          <button
            type="button"
            role="switch"
            aria-checked={on[r]}
            onClick={() => setOn((o) => ({ ...o, [r]: !o[r] }))}
            className={`flex w-full items-center justify-between rounded-[5px] px-3 py-2.5 text-left text-sm text-white transition-colors hover:bg-white/5 ${focus}`}
          >
            {r}
            <span className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors duration-300 ${on[r] ? "bg-violet-500" : "bg-white/25"}`}>
              <span className={`h-4 w-4 rounded-full bg-white transition-transform duration-300 ${on[r] ? "translate-x-4" : ""}`} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
};

const LOG = [
  ["10:42", "Flagged SQL injection"],
  ["10:43", "Proposed a fix"],
  ["10:51", "Fix approved by Sam"],
  ["10:52", "Re-scan passed"],
];
const AuditLog = () => (
  <motion.ul initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} className={`w-full space-y-2.5 p-4 ${glass}`}>
    {LOG.map(([t, e], i) => (
      <motion.li key={t} variants={rise} custom={i * 3} className="flex gap-3 text-sm text-white">
        <span className="font-mono text-xs leading-5 text-white/55">{t}</span>
        {e}
      </motion.li>
    ))}
  </motion.ul>
);

const CONTROLS = [
  { title: "Human review", text: "Every patch waits for your approval.", image: lights, position: "20% 60%", tint: "linear-gradient(to top, rgba(6,20,16,0.75), rgba(16,60,48,0.25))", Demo: Approve },
  { title: "Tunable rules", text: "Adjust or switch off any protection.", image: rim, position: "70% 20%", tint: "linear-gradient(to top, rgba(14,8,30,0.75), rgba(76,29,149,0.3))", Demo: Rules },
  { title: "Full audit log", text: "Every action is recorded with its reason.", image: coast, position: "60% 50%", tint: "linear-gradient(to top, rgba(24,10,6,0.7), rgba(120,40,20,0.15))", Demo: AuditLog },
];

/* --------------------------------------------------------------------- page */

const AegisHome = () => {
  return (
    <PageTransition>
      <SEO
        title="Aegis — AI Security"
        path="/aegis"
        description="Aegis is an AI security engineer: it finds bugs and vulnerabilities before you ship, blocks attacks as they happen, hardens your servers and proposes fixes your team can merge."
      />
      {/* ===================== HERO ===================== */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-20 pt-32 sm:px-6">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="max-w-xl">
          <motion.p variants={rise} initial="hidden" animate="show" custom={0} className="text-[11px] font-medium uppercase tracking-[0.4em] text-white/55">
            Aegis · AI security
          </motion.p>
          <motion.h1 variants={rise} initial="hidden" animate="show" custom={1} className="mt-5 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Meet Astra Aegis
          </motion.h1>
          <motion.p variants={rise} initial="hidden" animate="show" custom={2} className="mt-5 text-lg text-white/70 sm:text-xl">
            Find the flaw before attackers do.
          </motion.p>
          <motion.div variants={rise} initial="hidden" animate="show" custom={3} className="mt-9 flex flex-col items-start gap-3 sm:flex-row">
            <a
              href="#access"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-white/90 hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.5)]"
            >
              Secure your app
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how-it-works"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:border-white/45 hover:bg-white/10"
            >
              See how it works
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>
        </div>

        <HeroCards />
      </section>

      {/* ===================== SECTIONS ===================== */}
      {/* Scrim: the page background dims behind the content, fading in below the hero. */}
      <div className="relative overflow-x-clip bg-[linear-gradient(to_bottom,transparent,rgba(5,4,9,0.97)_22rem)] px-4 pb-28 pt-28 sm:px-6 sm:pt-40">
        <div className="mx-auto max-w-7xl space-y-32 sm:space-y-48">
          <section id="how-it-works" className="scroll-mt-28">
            <Statement text="An AI security engineer that works alongside your team. It reads your code, watches live traffic, hardens your servers, and hands you the fix." />
            <motion.p variants={rise} initial="hidden" whileInView="show" viewport={inView} className="mt-8 max-w-xl text-base leading-[1.75] text-white/75 sm:text-lg">
              Aegis is in development. The previews below use sample data to show how it is designed to work.
            </motion.p>
          </section>

          <Split
            id="find"
            title="Finds bugs before you ship"
            text="Aegis scans every change for the mistakes attackers look for: injection flaws, broken authentication, unsafe dependencies and leaked secrets. Each finding comes with a severity and the exact line."
          >
            <VideoFrame
              label="Aegis scanning a login handler, flagging an SQL injection and fixing it"
              caption="An SQL injection in a login handler, flagged and rewritten as a safe query."
              image={lights}
              tint="linear-gradient(135deg, rgba(76,29,149,0.6), rgba(10,6,24,0.25) 60%, rgba(109,40,217,0.35))"
            >
              {(playing) => <CodeScanVideo playing={playing} />}
            </VideoFrame>
          </Split>

          <Wide
            id="stop"
            title="Stops attacks as they happen"
            text="In production, Aegis sits in front of your app and inspects each request. Path traversal, injection and cross-site scripting are blocked before they reach your code. Real users pass straight through."
          >
            <VideoFrame
              wide
              label="Live request stream with malicious requests blocked"
              caption="Malicious requests are blocked. Ordinary traffic is untouched."
              image={rim}
              tint="linear-gradient(120deg, rgba(20,4,10,0.35), rgba(159,18,57,0.38) 70%, rgba(60,6,20,0.55))"
            >
              {(playing) => <TrafficShieldVideo playing={playing} />}
            </VideoFrame>
          </Wide>

          <Split
            id="harden"
            flip
            title="Hardens your servers"
            text="Aegis watches for brute-force logins and suspicious access, bans offending addresses, and checks every host against a baseline: firewall rules, key-only SSH, modern TLS and security updates."
          >
            <VideoFrame
              label="Failed SSH logins rising until the IP is banned, beside a hardening checklist"
              caption="Repeated failed logins trigger a ban while the checklist completes."
              image={clouds}
              tint="linear-gradient(160deg, rgba(8,30,56,0.35), rgba(12,74,110,0.35) 60%, rgba(4,10,22,0.5))"
            >
              {(playing) => <ServerHardenVideo playing={playing} />}
            </VideoFrame>
          </Split>

          <Wide
            id="fix"
            title="Fixes, not just alerts"
            text="Every finding can become a pull request. Aegis writes the patch, scans it again and runs your tests, so your team reviews a ready change instead of a ticket."
          >
            <VideoFrame
              wide
              label="A pull request with the security fix, checks passing"
              caption="A pull request with the fix. Tests and a second scan pass before merge."
              image={coast}
              tint="linear-gradient(140deg, rgba(10,6,20,0.45), rgba(40,14,50,0.2) 55%, rgba(6,40,32,0.45))"
            >
              {(playing) => <AutoFixVideo playing={playing} />}
            </VideoFrame>
          </Wide>

          <section id="control" className="scroll-mt-28">
            <Copy title="You stay in control">Aegis proposes, your team decides. Try the controls below.</Copy>
            <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-3">
              {CONTROLS.map(({ title, text, image, position, tint, Demo }, i) => (
                <motion.div key={title} variants={rise} custom={i * 1.5} initial="hidden" whileInView="show" viewport={inView} className="group">
                  <div className="rounded-[5px] bg-white/[0.09] p-1.5 sm:p-2">
                    <div className="relative flex h-72 items-center overflow-hidden rounded-[3px] p-5 lg:h-80 lg:p-7">
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: position }}
                        className="absolute inset-0 h-full w-full scale-125 object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.35]"
                      />
                      <div className="absolute inset-0" style={{ background: tint }} />
                      <div className="relative w-full"><Demo /></div>
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-base text-white/70">{text}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <section id="access" className="scroll-mt-28">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.1, ease: EASE }}
              className="rounded-[5px] bg-white/[0.09] p-1.5 sm:p-2.5"
            >
              <div className="relative flex min-h-[30rem] items-end overflow-hidden rounded-[3px] p-6 sm:p-14 lg:min-h-[36rem]">
                <img src={globe} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[70%_30%]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top_right,rgba(5,4,9,0.95)_15%,rgba(5,4,9,0.55)_50%,transparent_80%)]" />
                <div className="relative max-w-xl">
                  <h2 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">Be among the first teams on Aegis</h2>
                  <p className="mt-5 text-base leading-[1.75] text-white/80 sm:text-lg">
                    We're opening early access to teams that want an AI security engineer on their apps and servers.
                  </p>
                  <Link
                    to="/aegis/early-access"
                    className={`group mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 transition-colors duration-300 hover:bg-white/90 ${focus}`}
                  >
                    Request early access
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
};

export default AegisHome;
