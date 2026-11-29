import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { COMPANY, CONTACT, SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What axio.sh and the Axio products collect, what leaves your machine, and who it goes to.",
  alternates: { canonical: "/legal/privacy" },
  openGraph: {
    title: "Privacy policy",
    description: "What axio.sh and the Axio products collect, what leaves your machine, and who it goes to.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy policy",
    description: "What axio.sh and the Axio products collect, what leaves your machine, and who it goes to.",
    images: [SOCIAL_IMAGE],
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      summary="The tools keep their core data on your machine. Purchases, licence activation and support use the limited personal information described below."
      updated="29 November 2026"
      current="/legal/privacy"
      contents={[{ id: "who", label: "Who we are" }, { id: "scope", label: "What this policy covers" }, { id: "site", label: "This website" }, { id: "software", label: "The software" }, { id: "third", label: "Third parties" }, { id: "rights", label: "Your rights" }, { id: "children", label: "Children" }, { id: "changes", label: "Changes" }, { id: "contact", label: "Contact" }]}
    >

      <h2 id="who">1. Who we are</h2>
      <p>
        Axio is a product family of {COMPANY.name}, {COMPANY.description} based
        in {COMPANY.location}. {COMPANY.name} operates this website,{" "}
        <strong>axio.sh</strong>, and publishes the Axio software. For anything
        in this policy, write to{" "}
        <a href={`mailto:${CONTACT.privacy}`}>{CONTACT.privacy}</a>.
      </p>

      <h2 id="scope">2. What this policy covers</h2>
      <p>
        It covers two things: this website, and the Axio software products
        described on it. The products are installed on and run from your own
        machine. {COMPANY.name} holds no Axio account for you and cannot see what
        you do with the tools. Where a product sends data somewhere, whether for
        a service you requested, licensing or an update, this policy says so
        below.
      </p>

      <h2 id="site">3. This website</h2>
      <h3>Page counts</h3>
      <p>
        The site counts page loads, and presses on a small number of marked
        links, as <strong>hourly totals</strong>. The collector is{" "}
        {COMPANY.name}’s own rather than a third party’s. It stores no
        cookie, no visitor identifier, no IP address, no fingerprint, no query
        string and no full referring address, only the referring site’s
        domain. A count cannot be traced back to a person, a device or a
        session. If your browser sends <strong>Do Not Track</strong>, the
        collector does nothing at all.
      </p>
      <h3>Connection logs</h3>
      <p>
        The web server that delivers this site, like any web server, sees the
        network address a request comes from, the path requested, and the time.
        Those records are kept briefly for security and fault-finding, are not
        combined with the page counts, and are not used to build a profile of
        anyone.
      </p>
      <h3>Cookies</h3>
      <p>
        The site sets no cookies and uses no local storage. There is no cookie banner.
      </p>
      <h3>Third-party content</h3>
      <p>
        Besides the first-party page counter from {COMPANY.name}’s own API
        domain, Cloudflare’s cookieless Web Analytics script loads from Cloudflare
        and reports page views and performance timing, including the page URL.
        It uses no cookies or local storage. The site loads no third-party
        fonts, embeds or advertising. Its typefaces are served from this domain.
      </p>
      <h3>Install scripts</h3>
      <p>
        <code>axio.sh/install</code>{" "}and <code>axio.sh/install.ps1</code>{" "}are
        static files. Fetching one is a page load like any other. The scripts
        themselves download the agent’s release binary from GitHub and check
        it on your machine; they send nothing back to us.
      </p>
      <h3>Administration</h3>
      <p>
        {COMPANY.name} manages this static site from its central control plane.
        The site exposes no administrative endpoint and stores no operator records. Website analytics are described above.
      </p>

      <h2 id="software">4. The software</h2>
      <p>
        None of the Axio products includes telemetry, crash reporting, usage
        analytics or an account system. Each product’s outbound behaviour is
        listed here. If this page and a product’s source ever disagree, the
        source is what runs; tell us and we will correct the page.
      </p>

      <h3>Axio, the coding agent</h3>
      <table>
        <tbody>
          <tr>
            <th scope="row">Model providers</th>
            <td>
              During a turn the agent sends your prompt, the parts of your
              workspace it reads, and its own tool results directly to the
              provider you configured: Anthropic, Ollama, an OpenAI Codex
              subscription, or any host you name that speaks the
              OpenAI-compatible dialect. That data is handled under that
              provider’s terms, not ours. There is no relay.
            </td>
          </tr>
          <tr>
            <th scope="row">Credentials</th>
            <td>
              Stored locally at <code>~/.axio/auth.json</code>, mode 0600 on
              Unix, or taken from an environment variable. Never printed, never
              sent anywhere except to the provider they belong to, and stripped
              from the environment of every child process.
            </td>
          </tr>
          <tr>
            <th scope="row">Sessions</th>
            <td>
              Transcripts are written to disk under <code>~/.axio</code>{" "}so a
              session can be resumed. <code>--ephemeral</code>{" "}records nothing.
              A built-in deny list keeps <code>.env</code>, private keys, and
              similar files out of both the answer and the transcript.
            </td>
          </tr>
          <tr>
            <th scope="row">Quota</th>
            <td>
              <code>axio quota</code>{" "}reads credentials that other tools already
              wrote to your machine and contacts each vendor’s usage
              endpoint with them. It never reads axio’s own credential
              store. In the desktop app, signing in to a vendor opens that
              vendor’s own page in a window; the credential goes only to the
              vendor.
            </td>
          </tr>
          <tr>
            <th scope="row">Cost</th>
            <td>
              <code>axio cost</code>{" "}reads the session transcripts that other
              coding agents keep on your machine. It makes no network request.
              Importing a price list is a manual step you run yourself.
            </td>
          </tr>
          <tr>
            <th scope="row">Attachments</th>
            <td>
              Importing a Capture export into the desktop app copies it into
              the app’s storage. Sending the first prompt that carries it
              supplies the image to the provider you configured, like any
              other part of a turn.
            </td>
          </tr>
          <tr>
            <th scope="row">Installer</th>
            <td>
              The install scripts fetch the release binary and its checksum
              list from GitHub. Where no binary is published for a platform,
              and with <code>cargo install</code>, source comes from GitHub
              and dependencies from crates.io. Those services see the
              requests under their own policies.
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Axio Local</h3>
      <table>
        <tbody>
          <tr>
            <th scope="row">Model server</th>
            <td>
              Local contacts the HTTP model server you configure, on your
              machine or its host, and nothing else of its own. The agents it
              launches keep their own network behaviour and tool permissions;
              configuration isolation is not a network sandbox.
            </td>
          </tr>
          <tr>
            <th scope="row">Configuration</th>
            <td>
              It writes an isolated configuration home for each launch and a
              snapshot of the protected configuration files it relocates, on
              your machine, and verifies their recovery when the agent exits.
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Axio Capture</h3>
      <table>
        <tbody>
          <tr>
            <th scope="row">Captures</th>
            <td>
              Stay on your machine: the clipboard, or the folder you chose. The
              app has no uploader. Uploaders are a later milestone and will be
              off unless you turn one on.
            </td>
          </tr>
          <tr>
            <th scope="row">Updates</th>
            <td>
              Installed copies fetch a small manifest from GitHub Releases
              shortly after launch and every six hours, and download an update
              from there when you accept one. GitHub sees those requests under
              its own policy. Every artifact is signature-checked before
              installation. The automatic check can be turned off in settings.
            </td>
          </tr>
          <tr>
            <th scope="row">Settings</th>
            <td>
              One JSON file in your platform’s configuration directory; the
              settings panel shows the path. Launch-at-login registers a login
              item, a Run key or an autostart entry, and nothing else.
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Axio Analyst</h3>
      <table>
        <tbody>
          <tr>
            <th scope="row">Requests</th>
            <td>
              When you choose Explain or Ask, the plugin sends a bounded
              snapshot to the command-line harness you selected, which sends it
              on to that provider: the binary’s base filename (never its
              path), architecture and platform, the current function’s
              name, address, type and HLIL, your question, and any context packs
              you enabled. The exact snapshot is shown before it is sent.
            </td>
          </tr>
          <tr>
            <th scope="row">Credentials</th>
            <td>
              The plugin never reads a provider’s credential files.
              Authentication, transport, retention and account policy belong to
              the CLI and the provider you chose.
            </td>
          </tr>
          <tr>
            <th scope="row">Catalogue</th>
            <td>
              Choosing Ollama Cloud queries ollama.com for the current model
              list, falling back to the local <code>ollama list</code>{" "}when
              offline.
            </td>
          </tr>
          <tr>
            <th scope="row">Transcripts</th>
            <td>
              Kept in memory by default. Restoring conversations for a binary is
              opt-in; when enabled, a bounded record is stored under Binary
              Ninja’s user directory, keyed by a content fingerprint rather
              than a path, and can be deleted from the sidebar. A transcript,
              and a Markdown export you choose to write, holds the provider’s
              unverified findings with the bounded context excerpts and
              provenance they were given.
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Axio Deck</h3>
      <table>
        <tbody>
          <tr>
            <th scope="row">Network</th>
            <td>
              Deck makes no network requests of its own. Tools it drives, such
              as git for reference-repository updates, do what they normally do.
            </td>
          </tr>
          <tr>
            <th scope="row">State</th>
            <td>
              Settings, the undo snapshots and a plain-text audit log live in{" "}
              <code>%LOCALAPPDATA%\AxioDeck</code>. Starting with Windows is an
              ordinary <code>Run</code>{" "}registry value that appears in the
              system’s own Startup list.
            </td>
          </tr>
          <tr>
            <th scope="row">Distribution</th>
            <td>Deck is private and not offered for download at this time.</td>
          </tr>
        </tbody>
      </table>

      <h3 id="polaris">Axio Polaris</h3>
      <table>
        <tbody>
          <tr>
            <th scope="row">Utility data</th>
            <td>
              Notes, to-dos, clipboard history, shelf items, focus rules,
              session history and user-selected audio stay on the Mac. Polaris
              uses system stores such as Calendar and Reminders only for the
              features and permissions you enable.
            </td>
          </tr>
          <tr>
            <th scope="row">Browser companion</th>
            <td>
              Blocklists, visits, budgets and optional daily usage totals stay
              in Chromium’s local extension storage. Session transfer from the
              Mac is an explicit file export and import, not live sync.
            </td>
          </tr>
          <tr>
            <th scope="row">Network</th>
            <td>
              Core utility and focus features require no backend. Requested
              online features, licence activation and verification, and signed
              update checks make network requests. The Chromium companion is
              not included in the Mac download.
            </td>
          </tr>
          <tr>
            <th scope="row">Distribution</th>
            <td>The signed Mac application is publicly downloadable; its source is private.</td>
          </tr>
        </tbody>
      </table>

      <h3>Polaris purchases and licensing</h3>
      <p>
        Stripe Managed Payments and Link handle payment details, receipts and
        transaction support under <a href="https://stripe.com/privacy">Stripe’s privacy policy</a>.
        We do not receive or store your full card number. Our licence service in
        Singapore stores your purchase email, Stripe order and payment identifiers,
        licence-key hash, activation identifiers, activation status, and fulfilment
        and refund records. These records issue and recover your key, enforce the
        two-Mac limit and apply refunds. They do not contain your notes, clipboard
        history or screen recordings.
      </p>
      <p>
        Licence emails pass through our transactional mail service to your email
        provider. The service processes network addresses for abuse prevention.
        Licensing records and encrypted backups persist to support your perpetual
        licence; they do not expire automatically. Contact
        <a href={`mailto:${CONTACT.privacy}`}> {CONTACT.privacy}</a> for access,
        correction or deletion requests. We will explain any records that must be
        retained and how deletion affects activation or recovery.
      </p>
      <h2 id="third">5. Third parties</h2>
      <p>
        We do not sell, rent or trade personal data. We do not run
        advertising. The third parties named above, model providers, GitHub,
        crates.io, ollama.com, and any update provider named by a product,
        receive requests from software running on your machine at your
        instruction, under their own privacy policies, and we are not a party
        to those requests. Stripe and Link process Polaris payments as
        described in section 4; the licence service and the transactional mail
        service that delivers keys are operated for {COMPANY.name}.
      </p>
      <p>
        If you email us, we keep the correspondence for as long as it is needed
        to deal with it. We do not add addresses to any list.
      </p>

      <h2 id="rights">6. Your rights</h2>
      <p>
        Website page counts, Cloudflare analytics and connection logs are
        described in section 3. We also hold the records section 4 describes
        for a Polaris purchase, and any email you send us. You may ask what we hold
        about you, ask for it to be corrected, or ask for it to be deleted, and
        we will do so unless the law requires otherwise; for a Polaris licence
        we will say which records must be kept for it to keep working and how
        deletion affects activation and recovery.
      </p>
      <p>
        {COMPANY.name} is based in Australia and handles any personal
        information it does receive in line with the Australian Privacy
        Principles. If you are in the European Economic Area,
        the United Kingdom, or another jurisdiction with its own data-protection
        law, you keep every right that law gives you, and you may complain to
        your local supervisory authority as well as to us.
      </p>

      <h2 id="children">7. Children</h2>
      <p>
        The site and the products are developer tools and are not directed at
        children. We do not knowingly collect personal information from children.
      </p>

      <h2 id="changes">8. Changes</h2>
      <p>
        When this policy changes, the date at the top changes with it, and the
        site’s public repository records what changed and when. A change
        that made a product send more than it does today would be announced in
        that product’s changelog before it shipped.
      </p>

      <h2 id="contact">9. Contact</h2>
      <p>
        <a href={`mailto:${CONTACT.privacy}`}>{CONTACT.privacy}</a>
      </p>
    </LegalPage>
  );
}
