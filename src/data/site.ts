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
  /** The people who commit to it, for the live "Top contributors" ranking. */
  contributorsApi: `${repo.replace("https://github.com/", "https://api.github.com/repos/")}/contributors?per_page=100`,
  contributorsGraph: `${repo}/graphs/contributors`,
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
  { label: "How it works", href: "#how-it-works" },
  { label: "Contributors", href: "#contributors" },
  { label: "FAQ", href: "#faq" },
  { label: "Docs", href: pages.docs },
] as const;

/* ---- Hero ---------------------------------------------------------------- */

/* The sliding row at the foot of the hero: what the app is built on and connects to. */
export const worksWith = [
  { icon: "simple-icons:elixir", label: "Elixir" },
  { icon: "simple-icons:phoenixframework", label: "Phoenix" },
  { icon: "simple-icons:postgresql", label: "PostgreSQL" },
  { icon: "simple-icons:docker", label: "Docker" },
  { icon: "simple-icons:nginx", label: "nginx" },
  { icon: "simple-icons:razorpay", label: "Razorpay" },
  { icon: "simple-icons:googlecalendar", label: "Google Calendar" },
  { icon: "simple-icons:coolify", label: "Coolify" },
] as const;

/* The sentence that colours in, letter by letter, as the visitor scrolls. */
export const statement =
  "Stop wrestling spreadsheets and per-invoice fees. Send GST-correct invoices, raise e-way bills and get paid, on your own server.";

/* ---- Feature panels ------------------------------------------------------ */

export type ScreenshotKey = "invoice" | "e-way-bills" | "designer" | "recurring";

export const featurePanels: ReadonlyArray<{
  title: string;
  body: string;
  link: { label: string; href: string };
  shot: ScreenshotKey;
  alt: string;
}> = [
  {
    title: "GST invoicing",
    body: "CGST, SGST or IGST, worked out from the place of supply, in numbered series you control. Send a PDF or a public link.",
    link: { label: "Read the business guide", href: links.businessGuide },
    shot: "invoice",
    alt: "A paid GST tax invoice in QuantumBilling, with its tax breakdown and a demo IRN banner",
  },
  {
    title: "E-way bills",
    body: "Raise them straight from an invoice and track every consignment until it arrives. Try it in demo mode, then add your portal credentials.",
    link: { label: "See what's supported", href: links.limits },
    shot: "e-way-bills",
    alt: "The e-way bills list, showing route, value and status for each bill",
  },
  {
    title: "Invoice designer",
    body: "Letterheads, watermarks and layout blocks, with a live preview as you go. Start from a ready-made design or a blank page.",
    link: { label: "Get started on GitHub", href: links.repo },
    shot: "designer",
    alt: "The invoice designer with type, spacing, layout blocks and a live preview",
  },
  {
    title: "Recurring billing",
    body: "Monthly, quarterly or yearly profiles draft each invoice on its due date and can email it for you. Line items can't be added in the profile form yet.",
    link: { label: "See current limits", href: `${pages.docs}#limits` },
    shot: "recurring",
    alt: "Recurring billing profiles with frequency, next run date and status",
  },
];

/* ---- Advantages ---------------------------------------------------------- */

/* Six cards. The title breaks over two lines; the badge and tag sit at the foot. */
export const advantages = [
  {
    title: ["IRP", "e-invoices"],
    body: "Register invoices with the portal and get the IRN and signed QR code back on the document.",
    badge: { icon: "heroicons:qr-code", word: "IRN + QR", label: "On the invoice" },
    tag: "Demo mode included",
  },
  {
    title: ["GSTR-1", "export"],
    body: "Export your outward supplies for the month, table by table, ready for you to file.",
    badge: { icon: "heroicons:arrow-down-tray", word: "GSTR-1", label: "Outward supplies" },
    tag: "Month by month",
  },
  {
    title: ["HSN/SAC", "finder"],
    body: "Type what you sell and pick the code. Codes you have used before come up first.",
    badge: { icon: "heroicons:magnifying-glass", word: "HSN + SAC", label: "One search" },
    tag: "Goods and services",
  },
  {
    title: ["Online", "payments"],
    body: "Put a Razorpay payment link or a direct UPI QR code on your rupee invoices.",
    badge: { icon: "heroicons:currency-rupee", word: "UPI QR", label: "Scan to pay" },
    tag: "Razorpay links",
  },
  {
    title: ["Ten", "currencies"],
    body: "Bill in rupees, dollars, euros, pounds, dirhams, riyals or dinars, under GST or VAT.",
    badge: { icon: "heroicons:globe-alt", word: "₹ $ € £", label: "Ten to choose from" },
    tag: "GST or VAT",
  },
  {
    title: ["Teams", "and 2FA"],
    body: "Owner and Staff roles, email invitations, two-factor sign-in and an audit trail.",
    badge: { icon: "heroicons:lock-closed", word: "TOTP", label: "Two-factor sign-in" },
    tag: "Audit trail",
  },
] as const;

/* ---- How it works -------------------------------------------------------- */

export const steps = [
  { title: "Install it", body: "Clone the repository and start it with Docker Compose, or run it on your own machine." },
  { title: "Add your business", body: "Enter your GSTIN, address and bank details, then add your logo and invoice numbering." },
  { title: "Send your first invoice", body: "Pick a client, add the items and check the tax. Email the PDF or share a link." },
  { title: "Get paid", body: "Your client pays by Razorpay or UPI, and the dashboard shows what is still due." },
] as const;

/* ---- Why (the sliding cards) --------------------------------------------- */

export const reasons = [
  {
    icon: "heroicons:heart",
    title: "Free, and open to everyone",
    body: "MIT licensed. No plans, no seats, no per-invoice fees. Read every line of code that touches your money.",
  },
  {
    icon: "heroicons:server-stack",
    title: "Your server, your data",
    body: "Each business keeps its books in its own PostgreSQL schema, on a machine you control.",
  },
  {
    icon: "heroicons:receipt-percent",
    title: "Made for Indian GST",
    body: "Place of supply, e-invoices, e-way bills and GSTR-1 export. VAT for the UAE, the Gulf, the UK and the EU as well.",
  },
  {
    icon: "heroicons:user-group",
    title: "Built by a community",
    body: "A community project under OSWORKS. Your ideas and bug reports shape what comes next.",
  },
  {
    icon: "heroicons:calendar-days",
    title: "Filing calendar",
    body: "GST due dates and your own reminders in one place, synced to Google Calendar if you like.",
  },
  {
    icon: "heroicons:code-bracket",
    title: "REST API and webhooks",
    body: "Scoped API keys, idempotent writes and signed webhooks, for connecting your other tools.",
  },
  {
    icon: "heroicons:cloud-arrow-up",
    title: "Backup and restore",
    body: "Export a whole business to JSON and bring it back any time.",
  },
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
    a: "Yes. Each business charges either India GST or VAT (UAE, Gulf states, UK and EU) and can bill in ten currencies. VAT covers invoicing, rates, credit notes and reports, but not VAT return filing.",
  },
  {
    q: "What doesn't it do yet?",
    a: "There is no general ledger, purchase ITC, inventory or bank reconciliation yet. The business guide lists every current limit, and contributions are welcome.",
  },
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

const sitePage = (key: PageKey) => ({ label: sitePages.find((p) => p.key === key)!.title, href: pages[key] });

export const footerColumns: ReadonlyArray<{ title: string; items: ReadonlyArray<{ label: string; href: string }> }> = [
  {
    title: "Product",
    items: [
      { label: "Features", href: `${pages.home}#features` },
      { label: "How it works", href: `${pages.home}#how-it-works` },
      { label: "Install options", href: `${pages.home}#pricing` },
      { label: "FAQ", href: `${pages.home}#faq` },
      sitePage("docs"),
    ],
  },
  {
    title: "Community",
    items: [
      { label: "GitHub", href: links.repo },
      { label: "Contributors", href: `${pages.home}#contributors` },
      sitePage("contributing"),
      { label: "Report a bug", href: links.newBug },
      { label: "Request a feature", href: links.newFeature },
    ],
  },
  {
    title: "Legal",
    items: [sitePage("license"), sitePage("codeOfConduct"), sitePage("accessibility"), sitePage("security")],
  },
];

/* Coloured icons on a plain circle (the cards on the long-form pages). */
export const lineTones = {
  blue: "text-tone-blue",
  red: "text-tone-red",
  orange: "text-tone-orange",
  green: "text-tone-green",
  violet: "text-tone-violet",
} as const;

export type LineTone = keyof typeof lineTones;
