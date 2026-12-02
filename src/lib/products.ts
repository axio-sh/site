// The product registry. Every page that names a product reads it from here, so
// a status change, a version bump or a renamed repository is one edit.
//
// Content rule, inherited from the old single page: every claim here is in the
// product's own README, SECURITY.md or code. Where the two disagreed, the code
// won.

export type ProductStatus = "released" | "prerelease" | "private";

export type ProductId =
  | "agent"
  | "capture"
  | "analyst"
  | "deck"
  | "local"
  | "polaris";

export interface Product {
  id: ProductId;
  /** The name as it is written on the page. */
  name: string;
  /** The short form used in navigation and cards. */
  short: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  /** The status as a badge reads it. */
  statusLabel: string;
  /**
   * Public GitHub repository, or null while anonymous visitors cannot open it.
   * GitHub answers a private repository with 404, the same as a missing one.
   */
  repo: string | null;
  /** The licence the software ships under, or null while it is not distributed. */
  license: string | null;
  /** Where it runs. */
  platforms: string[];
  /** What it is written in. Stated because it is part of what people ask. */
  stack: string;
  /** Four things it does, each true today. */
  features: string[];
  /** The product colour. A CSS custom property so the stylesheet owns the value. */
  color: string;
  /** What leaves the machine, for the privacy policy and the product page. */
  network: string;
  /** Its documentation on this site, drawn from its own README. */
  docs: string;
  /** Its release notes on this site, when its repository keeps a changelog with a release in it. */
  changelog?: string;
}

export const AXIO_VERSION = "0.10.0";
export const CAPTURE_VERSION = "0.1.0";
export const ANALYST_VERSION = "0.9.0";
export const POLARIS_VERSION = "0.3.5";

/** The notarised Mac build, served by the deployment (404 under `next dev`). */
export const POLARIS_DOWNLOAD = `/downloads/polaris/Axio-Polaris-${POLARIS_VERSION}.dmg`;
/** Stripe checkout for the personal licence. Price and terms: /products/polaris/licence. */
export const POLARIS_BUY = "https://buy.stripe.com/dRm8wQ6GA7MWfcF4V73gk00";
export const POLARIS_PRICE = "A$59";

/** The coding agent's public repository, and the remote its install commands name. */
export const AGENT_INSTALL_REPO = "https://github.com/umbra-me/axio";

export const PRODUCTS: Record<ProductId, Product> = {
  agent: {
    id: "agent",
    name: "Axio",
    short: "Agent",
    tagline: "A minimal, fast coding agent in one Rust binary",
    description:
      "No runtime and no daemon. It asks before it runs a command or changes a file, and keeps its sessions on your machine. Start it as one command in a script or as a session in your terminal; a desktop app is in development.",
    status: "prerelease",
    statusLabel: `${AXIO_VERSION} public beta`,
    repo: AGENT_INSTALL_REPO,
    license: "Apache-2.0",
    platforms: ["macOS", "Linux", "Windows"],
    stack: "Rust, one binary",
    features: [
      "Asks before commands and file changes",
      "Anthropic, OpenAI-compatible endpoints, or a ChatGPT sign-in",
      "Sub-agents as separate small processes",
      "Hooks, skills and MCP servers in the formats you already use",
    ],
    color: "var(--ts-product-agent)",
    network:
      "Sends your conversation and what its tools read to the model provider you chose, and calls the MCP servers and web addresses a turn uses. It contacts GitHub only when you run its update.",
    docs: "/docs",
    changelog: "/changelog",
  },
  capture: {
    id: "capture",
    name: "Axio Capture",
    short: "Capture",
    tagline: "Region screenshots with a real editor",
    description:
      "Press the hotkey, drag a rectangle, annotate it, copy or save. Arrows, shapes, text, numbered steps and blur, on macOS, Windows and Linux, in a menu-bar app that keeps itself updated from signed releases.",
    status: "released",
    statusLabel: `${CAPTURE_VERSION} released`,
    repo: "https://github.com/umbra-me/axio-capture",
    license: "Apache-2.0",
    platforms: ["macOS", "Windows", "Linux"],
    stack: "Rust and Tauri 2",
    features: [
      "One hotkey, one drag, done",
      "Nine annotation tools with undo",
      "File-name patterns that sort by day",
      "Signature-checked updates from GitHub Releases",
    ],
    color: "var(--ts-product-capture)",
    network:
      "Captures stay on your machine. Its only outbound request is the update check against GitHub Releases.",
    docs: "/products/capture/docs",
    changelog: "/products/capture/changelog",
  },
  analyst: {
    id: "analyst",
    name: "Axio Analyst",
    short: "Analyst",
    tagline: "A provider-neutral analyst for Binary Ninja",
    description:
      "Builds a bounded, inspectable context snapshot around the function under the cursor, sends it to the Claude Code, Codex or Ollama command-line harness you already use, and renders the answer in a native sidebar. Read-only by design.",
    status: "prerelease",
    statusLabel: `${ANALYST_VERSION} pre-release`,
    repo: "https://github.com/umbra-me/axio-analyst",
    license: "MIT",
    platforms: ["Binary Ninja 5.x on macOS, Windows and Linux"],
    stack: "Python and PySide6",
    features: [
      "See the exact context before anything is sent",
      "Address citations become navigation",
      "Never reads a provider credential file",
      "Never writes to the database",
    ],
    color: "var(--ts-product-analyst)",
    network:
      "Sends the snapshot you previewed through the provider CLI you selected. Never reads that CLI's credentials.",
    docs: "/products/analyst/docs",
    changelog: "/products/analyst/changelog",
  },
  local: {
    id: "local", name: "Axio Local", short: "Local",
    tagline: "Your coding agent, your local models",
    description: "Launch Claude Code, Codex, OpenCode, Pi or Axio against a model server on your machine or its host, with an isolated configuration home and verified recovery of protected configuration files.",
    status: "prerelease", statusLabel: "Pre-release",
    repo: "https://github.com/umbra-me/axio-local", license: "Apache-2.0",
    platforms: ["macOS", "Linux", "WSL"], stack: "Rust",
    features: ["Five supported coding agents", "Separate orchestrator and worker models", "Isolated agent configuration", "Configuration snapshots and verified recovery"],
    color: "var(--ts-product-local)",
    network: "Connects to the model server you configure. Launched agents retain their own network behaviour and tool permissions; configuration isolation is not a network sandbox.",
    docs: "/products/local/docs",
  },
  deck: {
    id: "deck",
    name: "Axio Deck",
    short: "Deck",
    tagline: "A control surface for a Windows workstation",
    description:
      "Draws its own status bar on every monitor, owns its own global keybinds, drives komorebi tiling, manages packages across seven managers, and ships a debloat catalogue with an undo that restores the exact previous state. Private while it is being built.",
    status: "private",
    statusLabel: "Private, in development",
    repo: null,
    license: null,
    platforms: ["Windows 11"],
    stack: "Rust and Tauri 2",
    features: [
      "A real appbar on every monitor",
      "Every chord configurable, saved live",
      "Snapshot-first undo for system changes",
      "Refuses to touch Defender, Edge or Windows Update",
    ],
    color: "var(--ts-product-deck)",
    network: "Makes no network requests of its own.",
    docs: "/products/deck/docs",
  },
  polaris: {
    id: "polaris",
    name: "Axio Polaris",
    short: "Polaris",
    tagline: "A native Mac utility for the rest of your day",
    description:
      "Open tools from one launcher, keep useful things at the notch, and run local focus sessions that can hide selected apps. Polaris brings the small utilities around a Mac into one native place.",
    status: "released",
    statusLabel: `${POLARIS_VERSION} released`,
    repo: null,
    license: "Personal commercial licence",
    platforms: ["macOS 15+ on Apple Silicon"],
    stack: "Swift, SwiftUI and AppKit",
    features: [
      "Launcher, notch, shelf and quick notes",
      "Music, timers, calendar and to-dos",
      "Clipboard history and screen capture",
      "Local focus sessions, blocklists and breaks",
    ],
    color: "var(--ts-product-polaris)",
    network:
      "Core utility and focus state stays local. Requested online features, licensing and update checks use the network; the current Chromium companion stores its rules and usage only in the browser.",
    docs: "/products/polaris/docs",
    changelog: "/products/polaris/changelog",
  },
};

/** The agent's release page for the advertised version. */
export const AXIO_RELEASE = `${AGENT_INSTALL_REPO}/releases/tag/v${AXIO_VERSION}`;

export const PRODUCT_LIST: Product[] = [
  PRODUCTS.agent,
  PRODUCTS.capture,
  PRODUCTS.analyst,
  PRODUCTS.deck,
  PRODUCTS.local,
  PRODUCTS.polaris,
];

export const productHref = (id: ProductId) => `/products/${id}`;

/** The rest of the family, for pages that lead with the agent. */
export const FAMILY: Product[] = PRODUCT_LIST.filter((p) => p.id !== "agent");

/**
 * The products a visitor can obtain today, and the ones still private. Pages
 * that state availability derive the sentence from these rather than writing
 * it out: the written version said "Deck and Polaris remain private" for two
 * weeks after Polaris went on sale.
 */
export const AVAILABLE: Product[] = PRODUCT_LIST.filter((p) => p.status !== "private");
export const PRIVATE: Product[] = PRODUCT_LIST.filter((p) => p.status === "private");

/** "Axio Deck", "Axio Deck and Axio Polaris", … for a sentence. */
export const listNames = (products: Product[]) =>
  products.map((p) => p.name).reduce((sentence, name, i, all) => {
    if (i === 0) return name;
    return i === all.length - 1 ? `${sentence} and ${name}` : `${sentence}, ${name}`;
  }, "");

/** Download assets for the current Capture release, by platform. */
export const CAPTURE_RELEASE = `https://github.com/umbra-me/axio-capture/releases/tag/v${CAPTURE_VERSION}`;
const captureAsset = (name: string) =>
  `https://github.com/umbra-me/axio-capture/releases/download/v${CAPTURE_VERSION}/${name}`;

export const CAPTURE_DOWNLOADS = [
  {
    platform: "macOS",
    note: "Apple Silicon",
    file: `Axio.Capture_${CAPTURE_VERSION}_aarch64.dmg`,
    href: captureAsset(`Axio.Capture_${CAPTURE_VERSION}_aarch64.dmg`),
  },
  {
    platform: "macOS",
    note: "Intel",
    file: `Axio.Capture_${CAPTURE_VERSION}_x64.dmg`,
    href: captureAsset(`Axio.Capture_${CAPTURE_VERSION}_x64.dmg`),
  },
  {
    platform: "Windows",
    note: "installer",
    file: `Axio.Capture_${CAPTURE_VERSION}_x64-setup.exe`,
    href: captureAsset(`Axio.Capture_${CAPTURE_VERSION}_x64-setup.exe`),
  },
  {
    platform: "Windows",
    note: "MSI",
    file: `Axio.Capture_${CAPTURE_VERSION}_x64_en-US.msi`,
    href: captureAsset(`Axio.Capture_${CAPTURE_VERSION}_x64_en-US.msi`),
  },
  {
    platform: "Linux",
    note: "Debian, Ubuntu",
    file: `Axio.Capture_${CAPTURE_VERSION}_amd64.deb`,
    href: captureAsset(`Axio.Capture_${CAPTURE_VERSION}_amd64.deb`),
  },
  {
    platform: "Linux",
    note: "Fedora, RHEL",
    file: `Axio.Capture-${CAPTURE_VERSION}-1.x86_64.rpm`,
    href: captureAsset(`Axio.Capture-${CAPTURE_VERSION}-1.x86_64.rpm`),
  },
  {
    platform: "Linux",
    note: "AppImage",
    file: `Axio.Capture_${CAPTURE_VERSION}_amd64.AppImage`,
    href: captureAsset(`Axio.Capture_${CAPTURE_VERSION}_amd64.AppImage`),
  },
];
