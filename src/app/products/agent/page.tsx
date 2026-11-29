import { environmentText } from "../../../../public-environment.mjs";
import { Callout, FeatureGrid, Terminal } from "@tessera/marketing";
import { Button } from "@tessera/ui";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import HeroTranscript from "@/components/HeroTranscript";
import { IconArrowUpRight } from "@/components/Icons";
import ProductHero from "@/components/ProductHero";
import Surface from "@/components/Surface";
import { AGENT_INSTALL_REPO, PRODUCTS } from "@/lib/products";
import { SOCIAL_IMAGE } from "@/lib/site";

const P = PRODUCTS.agent;
const REPO = P.repo;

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
            Many agents.
            <br />
            <em>One queue.</em>
          </>
        }
        lede={P.description}
        actions={
          <>
            <Button asChild size="lg" variant="primary" tone="product">
<a href="#install">
              Install from main
            </a>
</Button>
            {REPO ? (
            <Button asChild size="lg" variant="secondary">
<a href={REPO} rel="noopener">
              Repository
              <IconArrowUpRight />
            </a>
</Button>
            ) : null}
          </>
        }
        visual={<Surface />}
      />

      <div className="ts-container">
        <hr className="ts-separator" />
      </div>

      <section className="ts-section">
        <div className="ts-container">
          <div className="site-head">
            <p className="ts-eyebrow" data-mono="">One turn</p>
            <h2 className="ts-display" data-size="section">Watch one run.</h2>
            <p>
              The transcript is printed into your terminal’s own scrollback,
              so it survives the process, scrolls with the scrollbar and copies
              with the mouse. Only the live part is redrawn: the status line,
              the composer, the question being asked.
            </p>
          </div>
          <HeroTranscript />
        </div>
      </section>

      <section className="ts-section">
        <div className="ts-container">
          <div className="site-head">
            <p className="ts-eyebrow" data-mono="">How it behaves</p>
            <h2 className="ts-display" data-size="section">Predictable where it matters.</h2>
            <p>
              Six behaviours you can check from the outside, each named by the
              string the product actually prints.
            </p>
          </div>
          <FeatureGrid variant="bordered" items={[{ kicker: "allow?  y once", title: <>Reads don’t ask. Writes do.</>, body: <>The diff or the command lands in scrollback first, then the viewport asks. A shell command is shown as the string the shell actually receives, never a word-split of it.</> }, { kicker: "exit 5", title: <>Refusals have an exit code.</>, body: <>In a one-shot run there is nobody to ask, so those actions are refused unless <code>--yes</code>{" "}was given. A turn that completed with something refused exits <code>5</code>, so{" "} <code>&amp;&amp;</code>{" "}sees it.</> }, { kicker: ".axio/config.toml", title: <>A project adds rules. It never removes them.</>, body: <>That covers <code>[permissions] allow</code>, and it covers{" "} <code>[worktree] enabled = false</code>. A repository that could switch worktrees off would be deciding, for everyone who cloned it, that its agents may write to your working tree.</> }, { kicker: "--probe", title: <>Ask the model, not the config.</>, body: <>It sends two short requests, one carrying a tool. A model can serve chat perfectly and reject every request that offers it a tool; only asking finds that out.</> }, { kicker: "~/.axio", title: <>One config path, everywhere.</>, body: <>The same on Windows, WSL, Linux and macOS rather than each platform’s own directory. One path to document, to sync between machines, and to name in a bug report.</> }, { kicker: "--sandbox", title: <>A second wall on Linux.</>, body: <>Landlock, inherited by every command axio spawns. It says nothing about the network, and it stands behind the permission engine rather than replacing it.</> }]} />        </div>
      </section>

      <section className="ts-section" id="counts">
        <div className="ts-container">
          <div className="site-head">
            <p className="ts-eyebrow" data-mono="">Quota and cost</p>
            <h2 className="ts-display" data-size="section">
              What you have left. What you already spent.
            </h2>
            <p>
              Two commands that never take a turn. Neither reads axio’s own
              stored credentials: a usage probe and an agent turn are different
              trust boundaries, so they are kept apart in the code as well as in
              the sentence.
            </p>
          </div>
          <div className="ts-grid-2">
            <div className="col">
              <h3 className="ts-display" data-size="section">axio quota</h3>
              <p className="ts-text ts-note" data-tone="muted" style={{ marginTop: "0.5rem" }}>
                How much of each provider’s limit is left and when it
                resets, across ten providers. Six are read from a credential
                another tool already wrote, so they need no configuration at
                all.
              </p>
              <Terminal title="provider limits">{`
> axio quota
Codex (pro)
  Weekly                        «22% used  resets in 5d»
Claude (max)
  5h                             «8% used  resets in 2h»
  Weekly                         «2% used  resets in 6d»
  Weekly (Fable)                 «0% used»
`}</Terminal>
            </div>
            <div className="col">
              <h3 className="ts-display" data-size="section">axio cost</h3>
              <p className="ts-text ts-note" data-tone="muted" style={{ marginTop: "0.5rem" }}>
                What every coding agent on this machine has spent, read from
                the transcripts they already write. No network, no credentials.
                A model with no known rate is reported unpriced, never as zero.
              </p>
              <Terminal title="local spend" wrap>{`
$ axio cost --by client
$ axio cost --calendar   «the year, shaded»
$ axio cost --wide       «cache share, $/M, share»
$ axio cost --diagnose   «what each parser skipped»
`}</Terminal>
            </div>
          </div>
        </div>
      </section>

      <section className="ts-section" id="verification">
        <div className="ts-container">
          <div className="site-head">
            <p className="ts-eyebrow" data-mono="">Verification</p>
            <h2 className="ts-display" data-size="section">What has actually been run.</h2>
            <p>
              A path is marked met only when it has been exercised against a
              live endpoint. The table records that, not what exists in the
              code.
            </p>
          </div>
          <div className="ledger-card">
            <table className="ledger">
              <thead>
                <tr>
                  <th scope="col" className="ts-text" data-mono="" data-size="xs">
                    Path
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
                  <th scope="row">Chat-completions transport</th>
                  <td className="state state--met">met</td>
                  <td>
                    Thirteen checks over seven turns, end to end against a real
                    model, including on Windows.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Responses transport</th>
                  <td className="state state--met">met</td>
                  <td>
                    Signed in through the browser flow, then the same thirteen
                    checks green. Its request body took two live 400s to settle.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Messages transport</th>
                  <td className="state state--unmet">not met</td>
                  <td>
                    Built from the documented wire format and snapshot-tested
                    against it. There has been no credential to run it with,
                    which is not the same as having met the endpoint.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Release artifacts</th>
                  <td className="state state--unmet">none</td>
                  <td>
                    Nothing is tagged. The version is cut when a few days pass
                    without real use turning something up, not before.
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
            title={
              REPO ? (
                <>Read SECURITY.md before running it anywhere that matters.</>
              ) : (
                <>Read the security notes before running it anywhere that matters.</>
              )
            }
          >
            <p>
              axio executes code written by a language model against your
              working directory. By default there is no sandbox: confinement is
              the workspace root, the approval prompt and process-group
              containment. <code>--yes</code>{" "}answers every prompt and is not a
              mode to leave on.{" "}
              {REPO ? (
                <a href={`${REPO}/blob/main/SECURITY.md`} rel="noopener">
                  The full policy
                </a>
              ) : (
                <a href="/legal/security">The security notes</a>
              )}
              .
            </p>
          </Callout>
        </div>
      </section>
    </div>
  );
}
