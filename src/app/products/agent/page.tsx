import { environmentText } from "../../../../public-environment.mjs";
import { Callout, FeatureGrid, Terminal } from "@tessera/marketing";
import { Button, StatusBadge as Badge } from "@tessera/ui";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import HeroTranscript from "@/components/HeroTranscript";
import { IconArrowUpRight } from "@/components/Icons";
import ProductHero from "@/components/ProductHero";
import Surface from "@/components/Surface";
import { WAYS } from "@/content/ways";
import { AGENT_INSTALL_REPO, AXIO_RELEASE, AXIO_VERSION, PRODUCTS } from "@/lib/products";
import { SOCIAL_IMAGE } from "@/lib/site";

const P = PRODUCTS.agent;
const REPO = AGENT_INSTALL_REPO;

export const metadata: Metadata = {
  title: "Axio, the coding agent",
  description: `${P.tagline}. ${P.description}`,
  alternates: { canonical: "/products/agent" },
  openGraph: {
    title: "Axio, the coding agent",
    description: `${P.tagline}. ${P.description}`,
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio, the coding agent",
    description: `${P.tagline}. ${P.description}`,
    images: [SOCIAL_IMAGE],
  },
};

export default function AgentPage() {
  return (
    <div style={{ "--ts-product-color": P.color } as CSSProperties}>
      <ProductHero
        product={P}
        headline={
          <>
            One small binary.
            <br />
            <em>It asks first.</em>
          </>
        }
        lede={P.description}
        actions={
          <>
            <Button asChild size="lg" variant="primary" tone="product">
<a href="#install">
              Install
            </a>
</Button>
            <Button asChild size="lg" variant="secondary">
<a href={REPO} rel="noopener">
              Repository
              <IconArrowUpRight />
            </a>
</Button>
          </>
        }
        visual={<HeroTranscript />}
      />

      <div className="ts-container">
        <hr className="ts-separator" />
      </div>

      <section className="ts-section" id="ways">
        <div className="ts-container">
          <div className="site-head">
            <p className="ts-eyebrow" data-mono="">Three ways in</p>
            <h2 className="ts-display" data-size="section">One agent, however you start it.</h2>
            <p>
              The command and the terminal session are the same binary. The
              desktop app drives that binary too, and is in development.
            </p>
          </div>
          <FeatureGrid variant="bordered" items={WAYS} />
        </div>
      </section>

      <section className="ts-section">
        <div className="ts-container">
          <div className="site-head">
            <p className="ts-eyebrow" data-mono="">How it behaves</p>
            <h2 className="ts-display" data-size="section">Predictable where it matters.</h2>
            <p>
              Six behaviours you can check from the outside, each named by
              something the agent prints, reads or is called.
            </p>
          </div>
          <FeatureGrid variant="bordered" items={[{ kicker: "? Run `cargo test`?", title: <>Reads don’t ask. Commands and changes do.</>, body: <>It asks before it runs a command, changes a file, fetches a page or uses an MCP tool, and a change to a file is shown above its question. The answer can be yes, yes for the rest of the session, yes and don’t ask again in this project, or no.</> }, { kicker: "permissions.json", title: <>A project cannot grant itself anything.</>, body: <>A “don’t ask again” answer is saved in <code>~/.axio/agent/permissions.json</code>, never in the repository. A project’s own <code>.axio/</code>{" "}folder and <code>.mcp.json</code>{" "}can start programs, so they load only after you trust that project.</> }, { kicker: "axio-min · axio · axio-full", title: <>Three profiles, one binary.</>, body: <><code>minimal</code>{" "}is four tools: Read, Write, Edit and Bash. <code>standard</code>{" "}adds search, a task list, background commands and sub-agents. <code>full</code>{" "}adds web fetches and a sandbox.</> }, { kicker: "Agent", title: <>Sub-agents are separate small processes.</>, body: <>A sub-agent is another <code>axio</code>{" "}process of about 4 MB, with only the tools, instructions and context its role needs. Up to four run at once, and only the final answer comes back.</> }, { kicker: "axio import", title: <>It uses what you already have.</>, body: <>Hooks, plugins, skills and MCP servers take the formats Claude Code, Codex and Grok Build use. <code>axio import</code>{" "}lists what those harnesses and Pi have on this machine and asks before using any of it. It is off until you run it.</> }, { kicker: "sandbox", title: <>A sandbox when you want one.</>, body: <>The <code>sandbox</code>{" "}module confines commands to the project and temporary folders, with no network: Seatbelt on macOS, bubblewrap on Linux. It is part of the <code>full</code>{" "}profile, and there is none on Windows.</> }]} />        </div>
      </section>

      <section className="ts-section" id="models">
        <div className="ts-container">
          <div className="site-head">
            <p className="ts-eyebrow" data-mono="">Models and sessions</p>
            <h2 className="ts-display" data-size="section">
              Your provider. Your files.
            </h2>
            <p>
              The agent talks directly to the provider you choose, and keeps
              every session as a file you can read.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 26rem), 1fr))", gap: "2rem" }}>
            <div className="col">
              <p className="ts-eyebrow" data-mono="">Models</p>
              <p className="ts-text ts-note" data-tone="muted" style={{ margin: "0.5rem 0 1rem" }}>
                Anthropic’s Messages API, any OpenAI-compatible endpoint, or a
                ChatGPT subscription through OpenAI’s sign-in for third-party
                agents. Several can be signed in at once, and{" "}
                <code>/model</code>{" "}switches between them in the middle of a
                conversation.
              </p>
              <Terminal title="choosing a model" wrap>{`
$ axio auth set anthropic       «an API key, kept in auth.json»
$ axio -m openrouter/<vendor>/<id>
› /login chatgpt                «a ChatGPT subscription»
› /model                        «browse and switch»
`}</Terminal>
            </div>
            <div className="col">
              <p className="ts-eyebrow" data-mono="">Sessions</p>
              <p className="ts-text ts-note" data-tone="muted" style={{ margin: "0.5rem 0 1rem" }}>
                Each session is an append-only JSONL file under{" "}
                <code>~/.axio/agent/sessions</code>, grouped by folder. At 85%
                of the model’s context window, the conversation is replaced
                by your recent requests and a summary of the rest.
              </p>
              <Terminal title="coming back to work" wrap>{`
$ axio -c            «continue the last session here»
$ axio -r            «pick a recent one»
› /rewind            «go back to an earlier message»
› /compact           «summarise now»
`}</Terminal>
            </div>
          </div>
        </div>
      </section>

      <section className="ts-section" id="app">
        <div className="ts-container">
          <div className="ts-split">
            <div className="ts-split__text">
              <p style={{ margin: "0 0 0.75rem" }}><Badge tone="private" dot>In development</Badge></p>
              <h2 className="ts-display" data-size="section">The desktop app.</h2>
              <p className="ts-lede">
                A window for running the agent in several projects at once.
                It is being built and cannot be downloaded yet.
              </p>
              <ul>
                <li>
                  Threads side by side, each in its project’s folder or a Git
                  worktree of its own, with the ones that need you standing
                  out.
                </li>
                <li>
                  Approvals show the change or the command they are about.
                  Each turn leaves a checkpoint of the files, with a diff and
                  a way back.
                </li>
                <li>
                  A terminal beside each thread, and a Git panel that commits
                  the files you pick, pushes and opens a pull request with
                  your own GitHub command-line tool.
                </li>
                <li>
                  Everything stays on your machine: one local database, and a
                  server that listens on loopback only.
                </li>
              </ul>
            </div>
            <Surface />
          </div>
        </div>
      </section>

      <section className="ts-section" id="verification">
        <div className="ts-container">
          <div className="site-head">
            <p className="ts-eyebrow" data-mono="">Verification</p>
            <h2 className="ts-display" data-size="section">What is actually checked.</h2>
            <p>
              What runs on every change to the agent, what a release
              publishes, and what does not exist yet.
            </p>
          </div>
          <div className="ledger-card">
            <table className="ledger">
              <thead>
                <tr>
                  <th scope="col" className="ts-text" data-mono="" data-size="xs">
                    Check
                  </th>
                  <th scope="col" className="ts-text" data-mono="" data-size="xs">
                    State
                  </th>
                  <th scope="col" className="ts-text" data-mono="" data-size="xs">
                    Basis
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Unit and integration tests</th>
                  <td className="state state--met">every change</td>
                  <td>
                    Run on macOS, Linux and Windows for every pull request.
                    Provider streams are tested from recorded responses, never
                    from live calls.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Terminal checks</th>
                  <td className="state state--met">every change</td>
                  <td>
                    The real binary driven in pseudo-terminals against
                    stand-in model servers, on macOS and Linux. No model is
                    called.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Release binaries</th>
                  <td className="state state--met">{AXIO_VERSION}</td>
                  <td>
                    <a href={AXIO_RELEASE} rel="noopener">Five binaries</a>{" "}
                    for macOS, Linux and Windows, with a{" "}
                    <code>SHA256SUMS</code>{" "}file. The installer and{" "}
                    <code>axio update</code>{" "}refuse a binary that does not
                    match it.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Sandbox</th>
                  <td className="state state--unmet">macOS, Linux</td>
                  <td>
                    Seatbelt and bubblewrap. There is no sandbox on Windows,
                    where read-only sub-agents are held by permission rules
                    instead.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Desktop app</th>
                  <td className="state state--unmet">none</td>
                  <td>
                    In development. Nothing is published, signed for
                    distribution or available to download.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ts-section" id="install">
        <div className="ts-container">
          <div className="site-head">
            <p className="ts-eyebrow" data-mono="">Install</p>
            <h2 className="ts-display" data-size="section">Install a release.</h2>
            <p>
              Each release publishes a binary for macOS, Linux and Windows
              beside a <code>SHA256SUMS</code> file. The installer downloads
              the one for your machine and installs it only when its SHA-256
              matches. The binary lands in <code>~/.local/bin</code>, or in{" "}
              <code>%LOCALAPPDATA%\Programs\axio</code> on Windows.
            </p>
          </div>
          <div className="install">
            <Terminal title="macOS · Linux · WSL" wrap copy="macOS, Linux and WSL install">{environmentText(`
curl -fsSL https://axio.sh/install | sh
`)}</Terminal>
            <Terminal title="Windows · PowerShell" wrap copy="Windows PowerShell install">{environmentText(`
irm https://axio.sh/install.ps1 | iex
`)}</Terminal>
            <Terminal title="or with Homebrew" wrap copy="Homebrew install">{`
brew tap umbra-me/axio ${AGENT_INSTALL_REPO}
brew install umbra-me/axio/axio
`}</Terminal>
            <Terminal title="or build it yourself with cargo" wrap copy="cargo install">{`
cargo install --git ${AGENT_INSTALL_REPO} --locked axio
`}</Terminal>
          </div>
          <p className="ts-text ts-note" data-tone="muted">
            The installer runs as your own user: no sudo, nothing written
            outside the install folder, no changes to your <code>PATH</code>{" "}
            or shell profile. It says so when another <code>axio</code>{" "}
            comes first on your <code>PATH</code>. Where no binary is
            published for a platform, it builds from source with cargo.{" "}
            <a href="/install">Read it first</a>. That advice applies to every
            script anyone asks you to pipe into a shell, including this one.
          </p>
          <p className="ts-text ts-note" data-tone="muted">
            <code>cargo install axio</code>{" "}from crates.io does <strong>not</strong>{" "}
            work. That name belongs to an unrelated crate.
          </p>
        </div>
      </section>

      <section className="ts-section" data-tight="">
        <div className="ts-container">
          <Callout
            tone="warning"
            title={<>Read SECURITY.md before running it anywhere that matters.</>}
          >
            <p>
              axio runs the commands and edits a language model asks for, as
              your user, under the permission mode you choose. There is no
              sandbox unless you turn the module on, and none on Windows.{" "}
              <code>--dangerously-skip-permissions</code>{" "}never asks and is
              not a mode to leave on.{" "}
              <a href={`${REPO}/blob/main/SECURITY.md`} rel="noopener">
                The full policy
              </a>
              .
            </p>
          </Callout>
        </div>
      </section>
    </div>
  );
}
