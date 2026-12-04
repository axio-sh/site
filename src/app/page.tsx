import { CtaBand, FeatureGrid, Ledger, SectionHeader } from "@tessera/marketing";
import { Button, StatusBadge as Badge, icons } from "@tessera/ui";
import type { CSSProperties } from "react";
import ApprovalTranscript from "@/components/ApprovalTranscript";
import NetworkTable from "@/components/NetworkTable";
import PolarisVideo from "@/components/PolarisVideo";
import ProductRail from "@/components/ProductRail";
import AppShot from "@/components/AppShot";
import IconList from "@/components/IconList";
import { WAYS } from "@/content/ways";
import { APP_SHOTS } from "@/lib/app";
import { FAMILY, PRODUCTS } from "@/lib/products";
import { UMBRA } from "@/lib/site";

// The rules every product keeps, each keyed by something a product actually
// prints or writes. The string is the marker: a rule you can check from the
// outside has evidence, and the evidence is what identifies it here. The
// product pages carry the same strings beside the behaviour they name.
const RULES = [
  {
    key: "? Run `cargo test`?",
    title: "Ask before acting",
    body: "The agent shows the exact command, or the change it would make to a file, and asks before it runs or makes it. Deck records the previous state before its first change. Analyst shows the snapshot before a byte is sent.",
  },
  {
    key: "~/.axio",
    title: "Local-first, by construction",
    body: "Every product runs on your machine and keeps its state in a directory you can list. Each product page says when a requested feature, a provider or an update uses the network.",
  },
  {
    key: "GET /releases/latest",
    title: "No telemetry, anywhere",
    body: "None of the products reports usage. What leaves the machine is what you pointed the tool at: a model provider, an online feature, licensing, or an update check.",
  },
  {
    key: "not run:",
    title: "Refusals are visible",
    body: "A one-shot agent run has no one to ask, so a call that needs permission is refused, and the refusal says how to allow it. Deck refuses the changes that break machines at apply time and says which.",
  },
  {
    key: "0.x",
    title: "Honest about status",
    body: "The agent is a public beta and its version says so. Its desktop app is in development and has no download. Each verification table records what has actually been run, including what has not.",
  },
  {
    key: "LICENSE",
    title: "Open where it ships",
    body: "A product offered for download states its licence: Apache-2.0 for the agent and Capture, MIT for Analyst, a personal licence for Polaris. Deck has none because it is not distributed.",
  },
];

export default function Page() {
  return (
    <>
      {/* The hero is the agent asking before it acts: the promise every
          product keeps, shown as the product's own interface rather than
          described. The text beside it says what Axio is. */}
      <section className="hero">
        <div className="ts-container hero__grid">
          <div>
            <p className="ts-eyebrow" data-mono="" data-dot="">A coding agent by Umbra
            </p>
            <h1 className="display">
              A coding agent that{" "}
              <span className="grad">stays on your machine.</span>
            </h1>
            <p className="ts-lede">
              Axio is a minimal, fast coding agent in one small Rust binary,
              with no runtime and no daemon. It asks before it runs a command
              or changes a file. Use it as one command, as a session in your
              terminal, or in a desktop app that is in development.
            </p>
            <div className="hero__actions">
              <Button asChild size="lg" variant="primary">
<a href="/products/agent#install">
                Install
              </a>
</Button>
              <Button asChild size="lg" variant="secondary">
<a href="/products/agent">
                About Axio
              </a>
</Button>
            </div>
            <p className="hero__cmd">
              <span className="dim">$</span>
              curl -fsSL https://axio.sh/install | sh
            </p>
          </div>
          <ApprovalTranscript />
        </div>
      </section>

      <section
        className="ts-section"
        id="ways"
        style={{ "--ts-product-color": PRODUCTS.agent.color } as CSSProperties}
      >
        <div className="ts-container">
          <SectionHeader size="page" scramble={false} reveal={false} title={<>Three ways in. One agent.</>} description={<>The same agent and the same permission rules, whichever way you start it.</>} />
          <FeatureGrid variant="bordered" items={WAYS} />
        </div>
      </section>

      <section
        className="ts-section" data-ruled=""
        id="app"
        style={{ "--ts-product-color": PRODUCTS.agent.color } as CSSProperties}
      >
        <div className="ts-container">
          <div className="ts-split">
            <div className="ts-split__text">
              <p style={{ margin: "0 0 0.75rem" }}><Badge tone="private" dot>In development</Badge></p>
              <h2 className="ts-display" data-size="section">Many threads. One place to answer.</h2>
              <p className="ts-lede">
                The desktop app runs the agent in several projects at once and
                brings every question it asks to one list. It is being built
                and cannot be downloaded yet.
              </p>
              <IconList
                items={[
                  { icon: <icons.HistoryIcon />, text: <>Each turn leaves a checkpoint of the files, with a diff and a way back.</> },
                  { icon: <icons.GitPullRequestIcon />, text: <>A terminal sits beside each thread, and Git goes through to a pull request.</> },
                  { icon: <icons.LockIcon />, text: <>It runs on your machine: one local database, and a server that listens on loopback only.</> },
                ]}
              />
              <div className="ts-split-hero__actions">
                <Button asChild size="lg" variant="primary" tone="product">
<a href="/app">
                  See the app
                </a>
</Button>
                <Button asChild size="lg" variant="secondary">
<a href="/products/agent#install">
                  Install the agent
                </a>
</Button>
              </div>
            </div>
            <AppShot shot={APP_SHOTS.question} />
          </div>
        </div>
      </section>

      <section className="ts-section" data-ruled="" id="products">
        <div className="ts-container">
          <SectionHeader size="page" scramble={false} reveal={false} title={<>More from Axio.</>} description={<>Five more tools, each with its own repository, its own release and its own colour. What they share with the agent is how they behave.</>} />
          <ProductRail products={FAMILY} />
        </div>
      </section>

      <section
        className="ts-section" data-ruled=""
        id="polaris"
        style={{ "--ts-product-color": PRODUCTS.polaris.color } as CSSProperties}
      >
        <div className="ts-container">
          <div className="ts-split" data-reverse="">
            <div className="ts-split__text">
              <h2 className="ts-display" data-size="section">
                A native Mac utility for the rest of your day.
              </h2>
              <p className="ts-lede">
                Polaris puts a launcher, timers, notes and a place to focus at
                the notch, in one native app. Your notes, tasks and clipboard
                stay on the Mac; there is no Polaris cloud.
              </p>
              <IconList
                items={[
                  { icon: <icons.ShieldIcon />, text: <>Signed and notarised for Apple Silicon, macOS 15 or newer.</> },
                  { icon: <icons.ClockIcon />, text: <>A 14-day trial that starts when you ask it to. No card.</> },
                  { icon: <icons.WalletIcon />, text: <>A$59 once, for two Macs. No subscription.</> },
                ]}
              />
              <div className="ts-split-hero__actions">
                <Button asChild size="lg" variant="primary" tone="product">
<a href="/products/polaris">
                  About Polaris
                </a>
</Button>
                <Button asChild size="lg" variant="secondary">
<a href="/products/polaris#pricing">
                  Pricing
                </a>
</Button>
              </div>
            </div>
            <PolarisVideo
              name="introduction"
              label="Polaris introduction: start a timer, pause, save a note and return to it"
              duration="20 seconds"
            />
          </div>
        </div>
      </section>

      {/* What each tool sends, from the same registry field the privacy
          policy is written from. */}
      <section className="ts-section" data-ruled="" id="network">
        <div className="ts-container">
          <SectionHeader size="page" scramble={false} reveal={false} title={<>What leaves your machine.</>} description={<>Nothing reports usage, so it is worth stating exactly what each tool does talk to. The{" "} <a href="/legal/privacy#software">privacy policy</a> has the same list with the endpoints named.</>} />
          <NetworkTable />
        </div>
      </section>

      <section className="ts-section" data-ruled="" id="rules">
        <div className="ts-container">
          <SectionHeader size="page" scramble={false} reveal={false} title={<>The rules every product keeps.</>} description={<>These are not aspirations. Each one is checkable from the outside, and the string beside it is where to look.</>} />
          <Ledger layout="grid" entries={RULES} />
        </div>
      </section>

      <section className="ts-section" data-ruled="">
        <div className="ts-container">
          <CtaBand title={<>Built independently, operated carefully.</>} body={<>Axio is one of Umbra’s product families. Umbra runs the website and the product record centrally; the tools themselves never phone home to it.</>} actions={<><Button asChild size="lg" variant="primary">
<a href="/about">
                About Axio
              </a>
</Button>
              <Button asChild size="lg" variant="secondary">
<a href={UMBRA} data-umbra-link="umbra-attribution">
                Visit umbra.me
              </a>
</Button></>} />
        </div>
      </section>
    </>
  );
}
