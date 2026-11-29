import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { PRODUCTS } from "@/lib/products";
import { CONTACT, SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How to report a vulnerability in an Axio product, what each product does to protect you, and what it does not.",
  alternates: { canonical: "/legal/security" },
  openGraph: {
    title: "Security",
    description: "How to report a vulnerability in an Axio product, what each product does to protect you, and what it does not.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security",
    description: "How to report a vulnerability in an Axio product, what each product does to protect you, and what it does not.",
    images: [SOCIAL_IMAGE],
  },
};

export default function SecurityPage() {
  const agentRepo = PRODUCTS.agent.repo;
  return (
    <LegalPage
      title="Security"
      summary="How to report a vulnerability, what each product does to protect you, and what it deliberately does not do. The second half matters as much as the first."
      updated="29 November 2026"
      current="/legal/security"
      contents={[{ id: "report", label: "Reporting a vulnerability" }, { id: "supported", label: "Supported versions" }, { id: "agent", label: "The coding agent" }, { id: "capture", label: "Axio Capture" }, { id: "analyst", label: "Axio Analyst" }, { id: "deck", label: "Axio Deck" }, { id: "polaris", label: "Axio Polaris" }, { id: "site", label: "This website" }]}
    >

      <h2 id="report">1. Reporting a vulnerability</h2>
      <p>
        Please report privately rather than in a public issue. Email{" "}
        <a href={`mailto:${CONTACT.security}`}>{CONTACT.security}</a>.
        {agentRepo ? (
          <>
            {" "}
            For the coding agent, you can instead open a{" "}
            <a href={`${agentRepo}/security/advisories/new`} rel="noopener">
              GitHub security advisory
            </a>{" "}
            on its repository.
          </>
        ) : null}
      </p>
      <p>
        Include the product and version, your platform, and a reproduction if
        you have one. Expect an acknowledgement within a few days. Do not
        include proprietary binaries, credentials, provider transcripts or
        personal data in a report; a minimal sanitised reproduction is enough.
      </p>
      <p>
        We do not run a bug bounty. We do credit reporters in the changelog if
        they want to be credited.
      </p>

      <h2 id="supported">2. Supported versions</h2>
      <table>
        <tbody>
          <tr>
            <th scope="row">Coding agent</th>
            <td>
              The latest release, while the agent is a public beta on{" "}
              <code>0.x</code>{" "}versions. <code>axio update</code>{" "}installs
              it.
            </td>
          </tr>
          <tr>
            <th scope="row">Axio Capture</th>
            <td>
              The latest release. Installed copies update themselves from
              signed artifacts.
            </td>
          </tr>
          <tr>
            <th scope="row">Axio Analyst</th>
            <td>
              Pre-release; the latest development version on <code>main</code>.
            </td>
          </tr>
          <tr>
            <th scope="row">Axio Local</th>
            <td>
              Pre-release; the latest <code>main</code>, installed from source.
            </td>
          </tr>
          <tr>
            <th scope="row">Axio Deck</th>
            <td>Private and not distributed.</td>
          </tr>
          <tr>
            <th scope="row">Axio Polaris</th>
            <td>
              The latest notarised release. Installed copies update themselves
              from signed builds.
            </td>
          </tr>
        </tbody>
      </table>

      <h2 id="agent">3. The coding agent</h2>
      <p>
        <strong>
          The agent executes code written by a language model against your
          working directory.
        </strong>{" "}
        Read that sentence again before running it anywhere that matters.{" "}
        {agentRepo ? (
          <>
            The full policy is{" "}
            <a href={`${agentRepo}/blob/main/SECURITY.md`} rel="noopener">
              SECURITY.md
            </a>{" "}
            in the repository; this is the shape of it.
          </>
        ) : (
          <>
            The repository copy of that policy is not publicly readable, so
            this page states it.
          </>
        )}
      </p>
      <h3>What it does</h3>
      <ul>
        <li>
          It asks before it runs a command, changes a file, fetches a page or
          uses an MCP tool. Reading and searching do not ask.
        </li>
        <li>
          Deny rules win over every permission mode, including the one that
          never asks.
        </li>
        <li>
          A “don’t ask again” answer is saved in your own folder,
          never in the repository, so a cloned project cannot grant itself
          anything. A project’s own configuration can start programs, so
          it loads only after you trust that project.
        </li>
        <li>
          On macOS and Linux, keys, sessions and logs under{" "}
          <code>~/.axio/agent/</code>{" "}are readable only by you.
        </li>
        <li>
          The <code>sandbox</code>{" "}module confines commands to the project
          and temporary folders with no network, using Seatbelt on macOS and
          bubblewrap on Linux.
        </li>
        <li>
          <code>axio update</code>{" "}and the install scripts install a release
          binary only when its SHA-256 matches the release’s{" "}
          <code>SHA256SUMS</code>.
        </li>
      </ul>
      <h3>What it does not do</h3>
      <ul>
        <li>
          <strong>There is no sandbox by default</strong>, and none on
          Windows. Without it, a command you approve can do anything your user
          account can do.
        </li>
        <li>
          Deny rules for commands see the command line, not what a program
          does. A script, an interpreter or a build tool can run a denied
          command, so treat them as a guard against mistakes and not as a
          hard boundary.
        </li>
        <li>
          Path rules are checked before a file is written. Another process
          that swaps a symlink between the check and the write can redirect
          it.
        </li>
        <li>
          <code>--dangerously-skip-permissions</code>{" "}never asks. With the
          shell tool it gives a model unattended access to your account. It
          exists because automation needs it; it is not a mode to leave on.
        </li>
        <li>
          Sessions and logs hold whatever the tools saw, secrets included.
          Treat them like the files themselves.
        </li>
        <li>
          The checksum guards against a damaged or swapped download, not
          against a compromised release.
        </li>
      </ul>

      <h2 id="capture">4. Axio Capture</h2>
      <ul>
        <li>
          Every update artifact is signature-checked against the minisign
          public key compiled into the app before it is installed. The private
          key is held outside every repository.
        </li>
        <li>
          Releases are built in CI from a tag and published as a draft first,
          so an artifact is reviewed before an installed copy can see it.
        </li>
        <li>
          macOS bundles are code-signed but not notarised, so Gatekeeper asks on
          first launch. Screen Recording permission is requested through the
          system prompt and cannot be granted by the app itself.
        </li>
        <li>
          The app has no uploader and no network path other than the updater.
        </li>
      </ul>

      <h2 id="analyst">5. Axio Analyst</h2>
      <ul>
        <li>
          No request is sent until you choose Ask or Explain, and the exact
          snapshot is shown before dispatch under a deterministic size cap.
        </li>
        <li>
          Prompts go to the harness on stdin rather than in a process command
          line, and only the binary’s base filename is included.
        </li>
        <li>
          The plugin never reads a provider credential file. Claude Code runs
          without tools, browser integration, slash commands or session
          persistence; Codex runs ephemerally in a read-only sandbox.
        </li>
        <li>
          Provider output is imported as Markdown with HTML disabled at the
          parser, so a tag in a response renders as inert text. Generic links
          are not opened; only validated address citations navigate.
        </li>
        <li>
          Version {PRODUCTS.analyst.statusLabel.split(" ")[0]} never writes to
          the BNDB, and the package split that enforces it is covered by
          contract tests.
        </li>
      </ul>

      <h2 id="deck">6. Axio Deck</h2>
      <ul>
        <li>
          The dashboard never elevates. Privileged changes run in a short-lived
          elevated helper, one UAC prompt per batch, by default.
        </li>
        <li>
          The opt-in background service is a standing escalation surface and is
          therefore capped at low and medium risk; <code>force</code>{" "}cannot
          lift the cap.
        </li>
        <li>
          A protected list of services and packages is refused at apply time:
          Defender, Edge, the Windows Update stack, WSL2 networking and the
          media codecs.
        </li>
        <li>
          Undo is snapshot-first and the snapshot is written once, so applying
          twice cannot record the modified state as the original.
        </li>
        <li>
          App removal has no automatic undo: it requires confirmation, cannot
          run through the unattended service, and needs a manual reinstall.
          Stored package inventories do not restore the original payload or
          data.
        </li>
      </ul>

      <h2 id="polaris">7. Axio Polaris</h2>
      <ul>
        <li>
          The Mac app is signed and notarised, and updates are signed builds
          checked before they are installed.
        </li>
        <li>
          Notes, tasks and clipboard history are local files. The licence
          service receives a purchase email, a key hash and activation
          identifiers, and never the content of those stores.
        </li>
        <li>
          Locked Focus sessions are a self-imposed control, not a security
          boundary: they cannot stop force quit, uninstall or an administrator.
          The product page says so where the feature is described.
        </li>
        <li>
          A licence key is a credential. Seat release and key recovery are
          served under this domain and ask for the key or the purchase email;
          support never asks for card details.
        </li>
      </ul>

      <h2 id="site">8. This website</h2>
      <ul>
        <li>
          Static build, no database, no accounts, no cookies or local storage,
          and no ads. Besides the first-party page counter, Cloudflare’s
          cookieless Web Analytics script loads from Cloudflare and reports
          page views and performance timing, including the page URL.
        </li>
        <li>
          Install scripts are served as <code>text/plain</code>{" "}with{" "}
          <code>nosniff</code>, so a browser shows the source instead of
          running or downloading it. Read them before piping them to a shell.
        </li>
        <li>The site exposes no product-owned administrative endpoint.</li>
        <li>
          The container image is labelled with the exact commit it was built
          from, and the control plane compares that label with the recorded
          pin after every deploy.
        </li>
      </ul>
    </LegalPage>
  );
}
