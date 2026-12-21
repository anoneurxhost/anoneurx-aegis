import { useLocation, matchPath } from "react-router-dom";
import SEO from "./SEO";

/**
 * Site-wide SEO injector. Mounted once in PublicLayout, it looks up the current
 * pathname in the map below and injects a unique <SEO /> with title,
 * description, canonical, OG, Twitter and JSON-LD for that route.
 *
 * Pages that already render their own <SEO /> component simply override this
 * via react-helmet-async's dedupe on <title> / <meta name|property>.
 */

type Entry = {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: object | object[];
  /** Overrides the canonical/og:url path (used by /share/* aliases). */
  canonicalPath?: string;
  noindex?: boolean;
};

// Exact-path map. For dynamic routes we fall back to pattern matching below.
const map: Record<string, Entry> = {
  "/aegis": { title: "Aegis — AI Security", description: "Aegis is an AI security engineer: it finds bugs and vulnerabilities before you ship, blocks attacks as they happen, hardens your servers and proposes fixes your team can merge." },
  "/aegis/about": { title: "About Aegis", description: "Why Anoneurx is building Aegis, an AI security engineer for apps and servers, and the principles it is built on." },
  "/aegis/how-it-works": { title: "How Aegis works", description: "How Aegis connects to your code and servers, finds vulnerabilities, blocks attacks in production and proposes fixes." },
  "/aegis/trust": { title: "Aegis Trust & Privacy", description: "How Aegis protects your code, data and servers: least-privilege access, encryption, human approval, audit logs and responsible disclosure." },
  "/aegis/faq": { title: "Aegis FAQ", description: "Answers to common questions about Aegis: what it does, what it can access, and how fixes and blocking work." },
  "/aegis/early-access": { title: "Aegis Early Access", description: "Request early access to Aegis, the AI security engineer for your apps and servers." },
  "/auth": { title: "Sign in — Anoneurx", description: "Sign in to Anoneurx." },
  "/login": { title: "Log in — Anoneurx", description: "Log in to Anoneurx." },
  "/signup": { title: "Create your Anoneurx account", description: "Create a free Anoneurx account." },
};

// Pattern-based fallbacks for dynamic routes
const patterns: { pattern: string; build: (params: Record<string, string | undefined>) => Entry }[] = [
];

const NOINDEX_PREFIXES = ["/auth", "/login", "/signup", "/dashboard", "/checkout/thanks", "/blacklink/auth", "/blacklink/dashboard", "/share/"];
const isNoindexPath = (p: string) => NOINDEX_PREFIXES.some((x) => p === x || p.startsWith(x));

const RouteSEO = () => {
  const { pathname } = useLocation();
  const noindex = isNoindexPath(pathname);

  const exact = map[pathname];
  if (exact) {
    return <SEO title={exact.title} description={exact.description} path={pathname} image={exact.image} type={exact.type} jsonLd={exact.jsonLd} noindex={noindex || exact.noindex} />;
  }

  for (const p of patterns) {
    const match = matchPath(p.pattern, pathname);
    if (match) {
      const entry = p.build(match.params as Record<string, string | undefined>);
      return <SEO title={entry.title} description={entry.description} path={entry.canonicalPath ?? pathname} image={entry.image} type={entry.type} jsonLd={entry.jsonLd} noindex={noindex || entry.noindex} />;

    }
  }

  // Fallback — still unique per pathname
  return <SEO title={undefined} description={undefined} path={pathname} noindex={noindex} />;
};

export default RouteSEO;