/** Shared building blocks for the Aegis sub-pages (about, how it works, trust, FAQ, early access). */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, type LucideIcon } from "lucide-react";
import SEO from "@/components/SEO";
import PageTransition from "@/components/PageTransition";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const rise: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: (i = 0) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, delay: 0.08 + i * 0.1, ease: EASE } }),
};
export const inView = { once: true, amount: 0.25 } as const;

/** Page frame: SEO, a hero header over the globe, then content on a dark reading scrim. */
export const AegisPage = ({
  path,
  seoTitle,
  seoDescription,
  eyebrow,
  title,
  intro,
  children,
}: {
  path: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  children: ReactNode;
}) => (
  <PageTransition>
    <SEO title={seoTitle} path={path} description={seoDescription} />
    <header className="relative flex min-h-[62svh] items-end overflow-hidden px-4 pb-16 pt-36 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <motion.p variants={rise} initial="hidden" animate="show" custom={0} className="text-[11px] font-medium uppercase tracking-[0.4em] text-white/55">
            {eyebrow}
          </motion.p>
          <motion.h1 variants={rise} initial="hidden" animate="show" custom={1} className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
            {title}
          </motion.h1>
          <motion.p variants={rise} initial="hidden" animate="show" custom={2} className="mt-6 text-base leading-relaxed text-white/70 sm:text-lg">
            {intro}
          </motion.p>
        </div>
      </div>
    </header>
    <div className="relative bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.88)_10rem)] px-4 pb-32 pt-12 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-24">{children}</div>
    </div>
  </PageTransition>
);

export const SectionTitle = ({ eyebrow, title, intro }: { eyebrow?: string; title: ReactNode; intro?: ReactNode }) => (
  <motion.div initial="hidden" whileInView="show" viewport={inView} className="max-w-2xl">
    {eyebrow && (
      <motion.p variants={rise} className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/50">
        {eyebrow}
      </motion.p>
    )}
    <motion.h2 variants={rise} custom={1} className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
      {title}
    </motion.h2>
    {intro && (
      <motion.p variants={rise} custom={2} className="mt-4 text-base leading-relaxed text-white/65">
        {intro}
      </motion.p>
    )}
  </motion.div>
);

/** Grid of glass cards with an icon, title and text; reveals in a staggered wave. */
export const CardGrid = ({
  items,
  cols = 3,
}: {
  items: { icon: LucideIcon; title: string; text: string }[];
  cols?: 2 | 3;
}) => (
  <div className={`grid gap-4 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
    {items.map((it, i) => (
      <motion.div
        key={it.title}
        variants={rise}
        custom={i % cols}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-white/25 hover:bg-white/[0.05]"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.07] ring-1 ring-white/10">
          <it.icon className="h-4 w-4 text-white/85" />
        </span>
        <h3 className="mt-5 text-base font-semibold text-white">{it.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">{it.text}</p>
      </motion.div>
    ))}
  </div>
);

/** Closing call to action shared by every Aegis page. */
export const AegisCta = ({ title = "Put Aegis on your apps.", text }: { title?: string; text?: string }) => (
  <motion.div
    variants={rise}
    initial="hidden"
    whileInView="show"
    viewport={inView}
    className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-12 text-center backdrop-blur-xl sm:px-12"
  >
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/60">
      {text ?? "Aegis is in development. Early access is opening to teams that want an AI security engineer on their apps and servers."}
    </p>
    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <Link
        to="/aegis/early-access"
        className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-white/90"
      >
        Request early access
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </Link>
      <Link
        to="/aegis"
        className="inline-flex h-12 items-center rounded-full border border-white/20 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/45 hover:bg-white/10"
      >
        Back to Aegis
      </Link>
    </div>
  </motion.div>
);
