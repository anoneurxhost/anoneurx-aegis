import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, ArrowRight, Bug, ClipboardCheck, Code2, Eye, FileLock2, GitPullRequest, KeyRound, Layers, Lock, Mail,
  Plug, Radar, ScrollText, Server, ShieldCheck, ShieldHalf, Sparkles, UserCheck, Users, Workflow, Plus,
} from "lucide-react";
import { AegisCta, AegisPage, CardGrid, SectionTitle, inView, rise } from "./AegisUi";

/* ===================================================================== ABOUT */

export const AegisAboutPage = () => (
  <AegisPage
    path="/aegis/about"
    seoTitle="About Aegis"
    seoDescription="Why Anoneurx is building Aegis, an AI security engineer for apps and servers, and the principles it is built on."
    eyebrow="About Aegis"
    title="Defenders deserve automation too."
    intro="Attackers already use automation to probe every app on the internet. Aegis gives every team an AI security engineer that works just as tirelessly on the other side."
  >
    <section className="grid gap-12 lg:grid-cols-2">
      <SectionTitle eyebrow="Why we built it" title="Security work doesn't scale with headcount." />
      <motion.div initial="hidden" whileInView="show" viewport={inView} className="space-y-5 text-base leading-[1.8] text-white/70">
        <motion.p variants={rise}>
          Most teams ship faster than they can review. Security reviews queue up, scanners bury real problems under
          noise, and the servers apps run on drift away from their hardened baseline.
        </motion.p>
        <motion.p variants={rise} custom={1}>
          Aegis is our answer: an AI that reads code like a reviewer, watches traffic like an on-call engineer, and
          checks servers like an auditor, then hands your team fixes, not just findings.
        </motion.p>
      </motion.div>
    </section>

    <section className="space-y-10">
      <SectionTitle eyebrow="Principles" title="What Aegis is built on." />
      <CardGrid
        cols={2}
        items={[
          { icon: Eye, title: "Signal over noise", text: "A finding is only worth raising if it's real. Aegis explains why each issue matters and where it lives." },
          { icon: GitPullRequest, title: "Fix, don't just flag", text: "Every finding comes with a proposed change your team can review, test and merge." },
          { icon: UserCheck, title: "People decide", text: "Aegis proposes; your team approves. Nothing changes in your code without review." },
          { icon: Lock, title: "Private by design", text: "Aegis gets the least access it needs, and every action it takes is logged." },
        ]}
      />
    </section>

    <section className="space-y-10">
      <SectionTitle
        eyebrow="Part of Anoneurx"
        title="One security story across the stack."
        intro="Aegis sits alongside the rest of the Anoneurx platform."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { to: "/blacklink", title: "Black Link", text: "Secure, private access to the servers Aegis protects." },
          { to: "/blackwall", title: "Black Wall", text: "A hardened operating system built around the same principles." },
        ].map((l, i) => (
          <motion.div key={l.to} variants={rise} custom={i} initial="hidden" whileInView="show" viewport={inView}>
            <Link
              to={l.to}
              className="group flex h-full items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25 hover:bg-white/[0.05]"
            >
              <span>
                <span className="block text-base font-semibold text-white">{l.title}</span>
                <span className="mt-1 block text-sm text-white/60">{l.text}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>

    <AegisCta />
  </AegisPage>
);

/* ============================================================== HOW IT WORKS */

const FLOW = [
  { icon: Plug, title: "Connect", text: "Link your repositories and install a lightweight agent on the servers you want protected." },
  { icon: Radar, title: "Scan", text: "Aegis reviews code and dependencies on every change, and checks each server against a hardening baseline." },
  { icon: ShieldCheck, title: "Protect", text: "In production, it inspects live requests and login attempts, and blocks attacks before they reach your app." },
  { icon: GitPullRequest, title: "Fix", text: "Findings become pull requests with the patch, a re-scan and your tests already run." },
  { icon: ScrollText, title: "Report", text: "A clear record of what was found, blocked and fixed, for your team and your auditors." },
];

export const AegisHowItWorksPage = () => (
  <AegisPage
    path="/aegis/how-it-works"
    seoTitle="How Aegis works"
    seoDescription="How Aegis connects to your code and servers, finds vulnerabilities, blocks attacks in production and proposes fixes."
    eyebrow="How it works"
    title="From first scan to merged fix."
    intro="Aegis follows one loop for every app it protects: connect, scan, protect, fix and report."
  >
    <section className="space-y-10">
      <SectionTitle eyebrow="The loop" title="Five steps, running continuously." />
      <ol className="relative grid gap-4 lg:grid-cols-5">
        <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-white/5 via-white/25 to-white/5 lg:block" />
        {FLOW.map((s, i) => (
          <motion.li
            key={s.title}
            variants={rise}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="relative rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur-md"
          >
            <div className="flex items-center gap-3">
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.07] ring-1 ring-white/15">
                <s.icon className="h-5 w-5 text-white/85" />
              </span>
              <span className="font-mono text-xs text-white/40">0{i + 1}</span>
            </div>
            <h3 className="mt-5 text-base font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </section>

    <section className="space-y-10">
      <SectionTitle eyebrow="Coverage" title="What Aegis looks at." />
      <div className="grid gap-4 lg:grid-cols-3">
        {[
          { icon: Code2, title: "In your code", items: ["Injection (SQL, command, template)", "Broken authentication and sessions", "Cross-site scripting", "Hard-coded secrets and keys", "Vulnerable dependencies"] },
          { icon: Activity, title: "At runtime", items: ["Path traversal attempts", "Injection payloads in requests", "Script injection in inputs", "Abusive request rates", "Suspicious access patterns"] },
          { icon: Server, title: "On your servers", items: ["Brute-force login detection", "Automatic IP bans", "Firewall and open-port review", "SSH and TLS configuration", "Pending security updates"] },
        ].map((c, i) => (
          <motion.div
            key={c.title}
            variants={rise}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
          >
            <div className="flex items-center gap-3">
              <c.icon className="h-5 w-5 text-white/80" />
              <h3 className="text-base font-semibold text-white">{c.title}</h3>
            </div>
            <ul className="mt-5 space-y-2.5">
              {c.items.map((it) => (
                <li key={it} className="flex items-start gap-2.5 text-sm text-white/65">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/50" />
                  {it}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>

    <section className="space-y-10">
      <SectionTitle eyebrow="Fits your workflow" title="Works where your team already works." />
      <CardGrid
        items={[
          { icon: Workflow, title: "On every change", text: "Scans run on pull requests, so issues are caught in review, not in production." },
          { icon: Layers, title: "Severity that means something", text: "Findings are ranked by real-world impact, so the urgent ones are at the top." },
          { icon: Users, title: "Built for teams", text: "Assign findings, discuss fixes and track what's been resolved." },
        ]}
      />
    </section>

    <AegisCta />
  </AegisPage>
);

/* ===================================================================== TRUST */

export const AegisTrustPage = () => (
  <AegisPage
    path="/aegis/trust"
    seoTitle="Aegis Trust & Privacy"
    seoDescription="How Aegis protects your code, data and servers: least-privilege access, encryption, human approval, audit logs and responsible disclosure."
    eyebrow="Trust & privacy"
    title="A security tool has to be trustworthy first."
    intro="Aegis can see your code and your servers. Here's how we keep that access narrow, visible and under your control."
  >
    <section className="space-y-10">
      <SectionTitle eyebrow="Our commitments" title="How Aegis handles your code and servers." />
      <CardGrid
        items={[
          { icon: KeyRound, title: "Least-privilege access", text: "Aegis asks only for the permissions each feature needs, and you can revoke them at any time." },
          { icon: Lock, title: "Encrypted everywhere", text: "Data is encrypted in transit and at rest, and server connections use modern TLS." },
          { icon: FileLock2, title: "Your code stays yours", text: "Your code is used to protect your apps. You decide what Aegis can access and for how long." },
          { icon: UserCheck, title: "Human approval", text: "Fixes are proposed as pull requests. Nothing is merged without someone on your team approving it." },
          { icon: ClipboardCheck, title: "Complete audit log", text: "Every scan, block and change Aegis makes is recorded with its reason." },
          { icon: ShieldHalf, title: "Tunable protection", text: "Any blocking rule can be adjusted or switched off, per app and per environment." },
        ]}
      />
    </section>

    <section className="grid gap-10 lg:grid-cols-2">
      <SectionTitle
        eyebrow="Responsible disclosure"
        title="Found a vulnerability in Aegis?"
        intro="We take reports seriously and respond quickly. Please give us a chance to fix the issue before sharing it publicly."
      />
      <motion.div variants={rise} custom={1} initial="hidden" whileInView="show" viewport={inView} className="flex items-center">
        <a
          href="mailto:security@anoneurx.com"
          className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
        >
          <span className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.07] ring-1 ring-white/10">
              <Mail className="h-4 w-4 text-white/85" />
            </span>
            <span>
              <span className="block text-sm text-white/55">Report to</span>
              <span className="block text-base font-semibold text-white">security@anoneurx.com</span>
            </span>
          </span>
          <ArrowRight className="h-4 w-4 text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white" />
        </a>
      </motion.div>
    </section>

    <AegisCta title="Questions about security?" text="We're happy to walk your team through how Aegis handles access, data and approvals." />
  </AegisPage>
);

/* ======================================================================= FAQ */

const FAQ = [
  { q: "What is Aegis?", a: "Aegis is an AI security engineer. It finds bugs and vulnerabilities in your code, blocks attacks against your apps in production, hardens the servers they run on, and proposes fixes your team can review and merge." },
  { q: "Does Aegis change my code automatically?", a: "No. Aegis proposes fixes as pull requests. Nothing is merged without approval from someone on your team." },
  { q: "Will Aegis block real users?", a: "Aegis is designed to block attack traffic, not real users. Every blocking rule can be tuned or switched off, and every block is logged so you can review it." },
  { q: "What does Aegis need access to?", a: "Read access to the repositories you choose, and a lightweight agent on the servers you want protected. You can limit or revoke access at any time." },
  { q: "How is Aegis different from a traditional scanner?", a: "Scanners report issues. Aegis explains why each one matters, ranks it by real impact, protects you at runtime while it's open, and hands you the fix." },
  { q: "Is Aegis available now?", a: "Aegis is in development. Early access is opening to teams who want to try it on their apps and servers." },
];

const FaqItem = ({ q, a, i }: { q: string; a: string; i: number }) => {
  const [open, setOpen] = useState(i === 0);
  return (
    <motion.div variants={rise} custom={i % 3} initial="hidden" whileInView="show" viewport={inView} className="border-b border-white/10">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
      >
        <span className="text-base font-medium text-white sm:text-lg">{q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-white/60">
          <Plus className="h-5 w-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-6 text-sm leading-relaxed text-white/65 sm:text-base">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const AegisFaqPage = () => (
  <AegisPage
    path="/aegis/faq"
    seoTitle="Aegis FAQ"
    seoDescription="Answers to common questions about Aegis: what it does, what it can access, and how fixes and blocking work."
    eyebrow="FAQ"
    title="Questions, answered."
    intro="The things teams ask most before putting Aegis on their apps."
  >
    <section className="mx-auto max-w-4xl border-t border-white/10">
      {FAQ.map((f, i) => (
        <FaqItem key={f.q} q={f.q} a={f.a} i={i} />
      ))}
    </section>
    <AegisCta title="Still have questions?" text="Get in touch and we'll answer them directly." />
  </AegisPage>
);

/* ============================================================ EARLY ACCESS */

export const AegisEarlyAccessPage = () => (
  <AegisPage
    path="/aegis/early-access"
    seoTitle="Aegis Early Access"
    seoDescription="Request early access to Aegis, the AI security engineer for your apps and servers."
    eyebrow="Early access"
    title="Be among the first teams on Aegis."
    intro="We're opening Aegis to a small group of teams first, working closely with each one to get it right."
  >
    <section className="space-y-10">
      <SectionTitle eyebrow="What you get" title="Early access includes." />
      <CardGrid
        items={[
          { icon: Bug, title: "Code and dependency scanning", text: "Aegis reviews your repositories and flags real vulnerabilities with proposed fixes." },
          { icon: ShieldCheck, title: "Runtime protection", text: "Attack blocking for your apps, tuned with you for your traffic." },
          { icon: Sparkles, title: "A direct line to the team", text: "Work with the people building Aegis and shape what comes next." },
        ]}
      />
    </section>

    <section className="space-y-10">
      <SectionTitle eyebrow="How it works" title="Three steps to get started." />
      <ol className="grid gap-4 lg:grid-cols-3">
        {[
          ["Tell us about your stack", "Share what you build, where it runs and what you'd like Aegis to protect."],
          ["We set it up together", "We connect Aegis to your repositories and servers with the access you choose."],
          ["Review your first findings", "Aegis runs its first scan and walks you through what it found and how to fix it."],
        ].map(([t, d], i) => (
          <motion.li
            key={t}
            variants={rise}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md"
          >
            <span className="font-mono text-sm text-white/40">0{i + 1}</span>
            <h3 className="mt-3 text-base font-semibold text-white">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{d}</p>
          </motion.li>
        ))}
      </ol>
    </section>

    <motion.section
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-12 text-center backdrop-blur-xl sm:px-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Request early access</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/60">
        Send us a short note about your team and what you'd like Aegis to protect. We'll get back to you to set things up.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          to="/contact"
          className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-white/90"
        >
          Contact us
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
        <Link
          to="/aegis/faq"
          className="inline-flex h-12 items-center rounded-full border border-white/20 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/45 hover:bg-white/10"
        >
          Read the FAQ
        </Link>
      </div>
    </motion.section>
  </AegisPage>
);
