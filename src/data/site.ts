/**
 * Every link and every list of copy on the site lives here, so changing a URL
 * or a feature description never means hunting through components.
 */

const repo = "https://github.com/phravins/QuantumBilling";
const blob = `${repo}/blob/main`;

/** A path on this site, with the base path in front, so links also work under a sub-path. */
export const page = (path = "") => `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`;

/** The site's own pages. */
export const pages = {
  home: page(),
  docs: page("docs/"),
  contributing: page("contributing/"),
  codeOfConduct: page("code-of-conduct/"),
  license: page("license/"),
  accessibility: page("accessibility/"),
  security: page("security/"),
} as const;

/** One address for questions, ideas, conduct reports and private security reports. */
export const contact = {
  email: "hello@quantumbilling.info",
  mailto: "mailto:hello@quantumbilling.info",
} as const;

/** The product repository on GitHub. */
export const links = {
  repo,
  clone: `${repo}.git`,
  stars: `${repo}/stargazers`,
  /** GitHub's API for the repository; the star count comes from here. */
  repoApi: repo.replace("https://github.com/", "https://api.github.com/repos/"),
  fork: `${repo}/fork`,
  issues: `${repo}/issues`,
  pulls: `${repo}/pulls`,
  newBug: `${repo}/issues/new?template=bug_report.md`,
  newFeature: `${repo}/issues/new?template=feature_request.md`,
  newAccessibilityIssue: `${repo}/issues/new?template=bug_report.md&title=%5BAccessibility%5D%3A+`,
  reportVulnerability: `${repo}/security/advisories/new`,
  levelOneIssues: `${repo}/issues?q=is%3Aissue+is%3Aopen+label%3A%22level+1%22`,
  docsFolder: `${repo}/tree/main/docs`,
  gettingStarted: `${blob}/docs/getting-started.md`,
  businessGuide: `${blob}/docs/Business.md`,
  limits: `${blob}/docs/Business.md#18-current-implementation-limits`,
  configuration: `${blob}/docs/configuration.md`,
  database: `${blob}/docs/database.md`,
  architecture: `${blob}/docs/technical-architecture.md`,
  techStack: `${blob}/docs/tech-stack.md`,
  development: `${blob}/docs/development.md`,
  testing: `${blob}/docs/development.md#tests-and-verification`,
  deployment: `${blob}/docs/deployment.md`,
  dockerCompose: `${blob}/docs/deployment.md#docker-compose`,
  runAsService: `${blob}/docs/deployment.md#run-as-a-service`,
  hardening: `${blob}/docs/deployment.md#security-hardening`,
  backups: `${blob}/docs/deployment.md#backups-and-recovery`,
  coolify: `${blob}/docs/deployment-coolify.md`,
  api: `${blob}/docs/api.md`,
  webhooks: `${blob}/docs/webhooks.md`,
  agents: `${blob}/AGENTS.md`,
  contributingFile: `${blob}/CONTRIBUTING.md`,
  licenseFile: `${blob}/LICENSE`,
  codeOfConductFile: `${blob}/CODE_OF_CONDUCT.md`,
  accessibilityFile: `${blob}/ACCESSIBILITY.md`,
  siteRepo: "https://github.com/phravins/QB_site",
  osworks: "https://osworks.in",
  // Code of Conduct sources
  covenant: "https://www.contributor-covenant.org/version/2/1/code_of_conduct.html",
  covenantHome: "https://www.contributor-covenant.org",
  covenantFaq: "https://www.contributor-covenant.org/faq",
  covenantTranslations: "https://www.contributor-covenant.org/translations",
  mozillaLadder: "https://github.com/mozilla/diversity",
  ccBy: "https://creativecommons.org/licenses/by/4.0/",
  // Licence and accessibility references
  mitLicense: "https://opensource.org/license/mit",
  wcag: "https://www.w3.org/TR/WCAG22/",
  axe: "https://www.deque.com/axe/devtools/",
} as const;

export const site = {
  name: "QuantumBilling",
  title: "QuantumBilling: free, open-source GST billing for Indian businesses",
  description:
    "Send GST-correct invoices, register e-invoices, raise e-way bills and get paid, on a server you control. Free and open source under the MIT licence.",
  version: "v0.1.0",
} as const;

export const nav = [
  { label: "Features", href: "#features" },
  { label: "Self-host", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Docs", href: pages.docs },
] as const;

/* ---- Hero ---------------------------------------------------------------- */

export const quickActions = [
  { icon: "heroicons:document-plus", title: "New invoice", hint: "CGST, SGST or IGST, worked out for you" },
  { icon: "heroicons:truck", title: "Generate e-way bill", hint: "Straight from the invoice" },
  { icon: "heroicons:magnifying-glass", title: "Find an HSN code", hint: "Search goods and services" },
  { icon: "heroicons:calendar-days", title: "Check due dates", hint: "GSTR-1, GSTR-3B and more" },
] as const;

/* ---- Open letter --------------------------------------------------------- */

export const letter = {
  greeting: "Hey Business Owner!",
  headline: "Your billing should work as hard as you do.",
  paragraphs: [
    "You started your business to build something of your own, not to wrestle spreadsheets at midnight or chase payments over the phone.",
    "Yet every month brings another return, another due date, another e-way bill, and tools that charge per invoice while keeping your records on their servers.",
    "Billing should be simple. Your data should be yours.",
  ],
  closing: "That's why we built QuantumBilling, and made it free for everyone.",
} as const;

/* Bubbles along the dashed wave under the letter: white circles, coloured icons. */
export const letterIcons = [
  { icon: "heroicons:receipt-percent", tone: "violet" },
  { icon: "heroicons:truck", tone: "orange" },
  { icon: "heroicons:calendar-days", tone: "red" },
  { icon: "heroicons:currency-rupee", tone: "green" },
  { icon: "heroicons:shield-check", tone: "blue" },
  { icon: "heroicons:qr-code", tone: "violet" },
  { icon: "heroicons:document-check", tone: "orange" },
] as const;

/* ---- Why ----------------------------------------------------------------- */

export const reasons = [
  {
    icon: "heroicons:heart",
    tone: "red",
    title: "Free, and open to everyone",
    body: "MIT licensed. No plans, no seats, no per-invoice fees. Read every line of code that touches your money.",
  },
  {
    icon: "heroicons:server-stack",
    tone: "blue",
    title: "Your server, your data",
    body: "Run it on your own machine or server. Each business keeps its books in its own PostgreSQL schema, and nothing leaves without you.",
  },
  {
    icon: "heroicons:receipt-percent",
    tone: "white",
    title: "Made for Indian GST",
    body: "CGST, SGST and IGST from the place of supply, IRP e-invoices, e-way bills and GSTR-1 export. VAT for the UAE, the Gulf, the UK and the EU as well.",
  },
  {
    icon: "heroicons:user-group",
    tone: "orange",
    title: "Built by a community",
    body: "A community project under OSWORKS, built in the open. Your ideas and bug reports shape what comes next.",
  },
] as const;

/* ---- Feature tabs -------------------------------------------------------- */

export type ScreenshotKey = "invoice" | "e-way-bills" | "designer" | "recurring";

export const featureTabs: ReadonlyArray<{
  id: string;
  icon: string;
  tone: LineTone;
  title: string;
  summary: string;
  shot: ScreenshotKey;
  alt: string;
}> = [
  {
    id: "invoicing",
    icon: "heroicons:document-text",
    tone: "blue",
    title: "GST invoicing",
    summary: "CGST, SGST or IGST worked out from the place of supply, in numbered series you control.",
    shot: "invoice",
    alt: "A paid GST tax invoice in QuantumBilling, with its tax breakdown and a demo IRN banner",
  },
  {
    id: "eway",
    icon: "heroicons:truck",
    tone: "orange",
    title: "E-way bills",
    summary: "Raise them straight from an invoice and track every consignment until it arrives.",
    shot: "e-way-bills",
    alt: "The e-way bills list, showing route, value and status for each bill",
  },
  {
    id: "designer",
    icon: "heroicons:paint-brush",
    tone: "violet",
    title: "Invoice designer",
    summary: "Letterheads, watermarks and layout blocks, with a live preview as you go.",
    shot: "designer",
    alt: "The invoice designer with type, spacing, layout blocks and a live preview",
  },
  {
    id: "recurring",
    icon: "heroicons:arrow-path",
    tone: "green",
    title: "Recurring billing",
    summary: "Monthly, quarterly or yearly invoices that create and send themselves.",
    shot: "recurring",
    alt: "Recurring billing profiles with frequency, next run date and status",
  },
];

/* ---- More features ------------------------------------------------------- */

export const moreFeatures = [
  { tone: "green", icon: "heroicons:check-badge", title: "IRP e-invoices", body: "Register invoices and get the IRN and signed QR." },
  { tone: "blue", icon: "heroicons:arrow-down-tray", title: "GSTR-1 export", body: "Export your outward supplies, ready to file." },
  { tone: "violet", icon: "heroicons:magnifying-glass", title: "HSN/SAC finder", body: "Find the right code for any product or service." },
  { tone: "red", icon: "heroicons:calendar-days", title: "Filing calendar", body: "Due dates and your own reminders, synced to Google Calendar." },
  { tone: "orange", icon: "heroicons:qr-code", title: "Get paid faster", body: "Razorpay payment links or a direct UPI QR on every invoice." },
  { tone: "blue", icon: "heroicons:globe-alt", title: "Seven currencies", body: "Bill in INR, AED, SAR, QAR, GBP, EUR or USD." },
  { tone: "violet", icon: "heroicons:lock-closed", title: "Teams and 2FA", body: "Owner and Staff roles, invitations, TOTP and an audit trail." },
  { tone: "green", icon: "heroicons:code-bracket", title: "REST API and webhooks", body: "Scoped API keys, idempotent writes and signed webhooks." },
  { tone: "orange", icon: "heroicons:cloud-arrow-up", title: "Backup and restore", body: "Export a whole business to JSON and bring it back any time." },
] as const;

/* ---- Self-host ("pricing") ----------------------------------------------- */

export const installOptions = [
  {
    name: "Run it locally",
    tagline: "Try it on your own machine",
    href: `${pages.docs}#run-locally`,
    cta: "Read the setup guide",
    recommended: false,
    points: [
      "Elixir 1.18, PostgreSQL 16 and Chromium",
      "A handful of commands from clone to running app",
      "Seed an account with your own password",
      "The best way to explore or contribute",
    ],
    command: "mix phx.server",
  },
  {
    name: "Docker Compose",
    tagline: "One host, one command",
    href: `${pages.docs}#docker-compose`,
    cta: "Deploy with Docker",
    recommended: true,
    points: [
      "PostgreSQL, migrations and the app, wired up",
      "Chromium and fonts for PDFs included",
      "Read-only containers, health checks, rotated logs",
      "Ready-made file for Coolify, too",
    ],
    command: "docker compose up -d --build",
  },
  {
    name: "OTP release",
    tagline: "Full control on your server",
    href: `${pages.docs}#otp-release`,
    cta: "Run it as a service",
    recommended: false,
    points: [
      "A single release, no Redis or worker service",
      "systemd unit and nginx config in the guide",
      "Security hardening and backup checklists",
      "Health check at /health",
    ],
    command: "bin/server",
  },
] as const;

/* ---- FAQ ----------------------------------------------------------------- */

export const faqs = [
  {
    q: "Is QuantumBilling really free?",
    a: "Yes. It is open source under the MIT licence. There are no plans, seats or invoice limits. You only pay for wherever you choose to run it.",
  },
  {
    q: "Do I need my own server?",
    a: "You need somewhere to run it: your laptop for a trial, or a small server or VPS for daily use. Docker Compose sets up the app and its database together on one host.",
  },
  {
    q: "Where is my data stored?",
    a: "In your own PostgreSQL database. Each business gets its own schema, and you can export any business to a JSON backup and restore it later.",
  },
  {
    q: "Will it file my GST returns?",
    a: "It prepares the data: the GSTR-1 export, tax summaries and a filing calendar. It does not file returns for you. IRP e-invoice registration and e-way bills run in a clearly labelled demo mode until you configure your portal credentials.",
  },
  {
    q: "Can I use it outside India?",
    a: "Yes. Each business charges either India GST or VAT (UAE, Gulf states, UK and EU) and can bill in seven currencies. VAT covers invoicing, rates, credit notes and reports, but not VAT return filing.",
  },
  {
    q: "What doesn't it do yet?",
    a: "There is no general ledger, purchase ITC, inventory or bank reconciliation yet. The business guide lists every current limit, and contributions are welcome.",
  },
] as const;

/* ---- Community ----------------------------------------------------------- */

const avatar = (id: number) => `https://avatars.githubusercontent.com/u/${id}?s=240&v=4`;

/*
 * Top contributors to the app, with their commit counts on GitHub as of 9 December 2026.
 * The maintainer and automated or AI accounts are left out. The Community section ranks
 * them by commits; people with the same count keep the order they have here.
 */
export const contributors = [
  { login: "WiseShrestha", avatar: avatar(84148379), commits: 22 },
  { login: "priyanshiy1312-ui", avatar: avatar(285353667), commits: 5 },
  { login: "Trunal2005", avatar: avatar(183263614), commits: 3 },
  { login: "Nandaninaulaa", avatar: avatar(159722679), commits: 2 },
  { login: "bhav-17", avatar: avatar(81704124), commits: 1 },
  { login: "jerittajancy08-eng", avatar: avatar(228553216), commits: 1 },
  { login: "CoderSoham345", avatar: avatar(184341131), commits: 1 },
] as const;

/* ---- Contributing -------------------------------------------------------- */

/* Every way to help, each with somewhere to start. Shown on the Contributing page. */
export const contributionWays = [
  {
    id: "star",
    icon: "heroicons:star",
    tone: "orange",
    title: "Star the repository",
    body: "One click on GitHub helps other businesses and developers find QuantumBilling.",
    href: links.repo,
    cta: "Star on GitHub",
  },
  {
    id: "fork",
    icon: "git-fork",
    tone: "violet",
    title: "Fork it",
    body: "Make your own copy to experiment, adapt it to your business, or prepare a pull request.",
    href: links.fork,
    cta: "Fork on GitHub",
  },
  {
    id: "feature",
    icon: "heroicons:light-bulb",
    tone: "orange",
    title: "Request a feature",
    body: "Tell us what your business needs and who else it would help. Small ideas count too.",
    href: links.newFeature,
    cta: "Suggest a feature",
  },
  {
    id: "bug",
    icon: "heroicons:bug-ant",
    tone: "red",
    title: "Report a bug",
    body: "A wrong total, a broken page, a confusing step? Tell us what you did and what you expected.",
    href: links.newBug,
    cta: "Report a bug",
  },
  {
    id: "security",
    icon: "heroicons:shield-check",
    tone: "green",
    title: "Report a security issue",
    body: "Found a vulnerability? Thank you. Report it privately, never in a public issue.",
    href: pages.security,
    cta: "How to report it",
  },
  {
    id: "docs",
    icon: "heroicons:book-open",
    tone: "blue",
    title: "Improve the docs",
    body: "Fix a step that didn't work for you, explain something better, or write a missing guide.",
    href: links.docsFolder,
    cta: "Open the docs folder",
  },
  {
    id: "testing",
    icon: "heroicons:beaker",
    tone: "violet",
    title: "Test it",
    body: "Install it, run your real workflows and tell us what broke. Or add the tests we're missing.",
    href: `${pages.docs}#run-locally`,
    cta: "Set it up locally",
  },
  {
    id: "code",
    icon: "heroicons:code-bracket",
    tone: "blue",
    title: "Write code",
    body: "Pick an open issue, ask for it, and send a pull request. Level 1 issues are made for a first one.",
    href: links.levelOneIssues,
    cta: "Find a level 1 issue",
  },
] as const satisfies ReadonlyArray<{ tone: LineTone } & Record<string, string>>;

/* ---- Site pages ---------------------------------------------------------- */

export type PageKey = "docs" | "contributing" | "codeOfConduct" | "license" | "accessibility" | "security";

/* The pages behind the footer links, also shown as "keep reading" cards at the foot of each one. */
export const sitePages: ReadonlyArray<{ key: PageKey; title: string; body: string; icon: string; tone: LineTone }> = [
  { key: "docs", title: "Documentation", body: "Install, configure and run QuantumBilling.", icon: "heroicons:book-open", tone: "blue" },
  { key: "contributing", title: "Contributing", body: "Every way to help, from a star to a pull request.", icon: "heroicons:heart", tone: "red" },
  { key: "codeOfConduct", title: "Code of Conduct", body: "How we treat each other, and how to report a problem.", icon: "heroicons:hand-raised", tone: "orange" },
  { key: "license", title: "License", body: "MIT: use it, change it and share it, free of charge.", icon: "heroicons:scale", tone: "violet" },
  { key: "accessibility", title: "Accessibility", body: "What works today, what doesn't yet, and how to tell us.", icon: "heroicons:eye", tone: "blue" },
  { key: "security", title: "Security", body: "How to report a vulnerability, and how the app protects data.", icon: "heroicons:shield-check", tone: "green" },
];

export const footerLinks = sitePages.map((p) => ({ label: p.title, href: pages[p.key] }));

/* Solid circles with a white icon (the "Why" cards). */
export const tones = {
  blue: "bg-tone-blue text-white",
  red: "bg-tone-red text-white",
  orange: "bg-tone-orange text-white",
  green: "bg-tone-green text-white",
  violet: "bg-tone-violet text-white",
  white: "bg-white text-[#080808]",
} as const;

export type Tone = keyof typeof tones;

/* Coloured icons on a plain circle (the wave, tabs and feature cards). */
export const lineTones = {
  blue: "text-tone-blue",
  red: "text-tone-red",
  orange: "text-tone-orange",
  green: "text-tone-green",
  violet: "text-tone-violet",
} as const;

export type LineTone = keyof typeof lineTones;
