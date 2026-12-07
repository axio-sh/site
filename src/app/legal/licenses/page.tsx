import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { PRODUCT_LIST } from "@/lib/products";
import { COMPANY, SOCIAL_IMAGE } from "@/lib/site";

/** OpenCode's licence, for its mark (anomalyco/opencode, LICENSE). */
const OPENCODE_LICENCE = `MIT License

Copyright (c) 2025 opencode

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

export const metadata: Metadata = {
  title: "Licences and attributions",
  description:
    "The licence each Axio product ships under, the third-party software it depends on, and what the licences do not cover.",
  alternates: { canonical: "/legal/licenses" },
  openGraph: {
    title: "Licences and attributions",
    description: "The licence each Axio product ships under, the third-party software it depends on, and what the licences do not cover.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Licences and attributions",
    description: "The licence each Axio product ships under, the third-party software it depends on, and what the licences do not cover.",
    images: [SOCIAL_IMAGE],
  },
};

export default function LicensesPage() {
  return (
    <LegalPage
      title="Licences and attributions"
      summary="What each product is licensed under, what third-party software it depends on, and the one thing the open-source licences do not grant."
      current="/legal/licenses"
    >
      <h2>Product licences</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">Licence</th>
            <th scope="col">Source</th>
          </tr>
        </thead>
        <tbody>
          {PRODUCT_LIST.map((p) => (
            <tr key={p.id}>
              <th scope="row">{p.name}</th>
              <td>
                {p.license ?? "Not distributed; no licence granted"}
                {p.id === "polaris" ? (
                  <>
                    {" "}
                    (<a href="https://umbral.au/legal/terms#polaris">terms</a>)
                  </>
                ) : null}
              </td>
              <td>
                {p.repo ? (
                  <a href={p.repo} rel="noopener">
                    {p.repo.replace("https://github.com/", "")}
                  </a>
                ) : (
                  "Private"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Copyright in the Axio products is held by {COMPANY.name}, 2026. The full
        text of each licence is in the product’s repository as{" "}
        <code>LICENSE</code>, and where a product carries attributions, as{" "}
        <code>NOTICE</code>.
      </p>

      <h2>Third-party software</h2>
      <p>
        The coding agent has three direct dependencies: <code>serde</code>{" "}
        and <code>serde_json</code>{" "}for JSON, and <code>ureq</code>{" "}for
        HTTPS. Each product’s compiled dependencies carry their own
        licences, recorded in its lockfile.
      </p>

      <h2>This website</h2>
      <p>
        The site’s own source is public so that it can be read, and carries
        no open-source licence; see the <a href="https://umbral.au/legal/terms#axio">terms</a>.
      </p>
      <ul>
        <li>
          Built with{" "}
          <a href="https://nextjs.org" rel="noopener">
            Next.js
          </a>{" "}
          and React, MIT licensed.
        </li>
        <li>
          Set in{" "}
          <a href="https://vercel.com/font" rel="noopener">
            Geist and Geist Mono
          </a>
          , copyright Vercel in collaboration with basement.studio, under the
          SIL Open Font License 1.1, and served from this domain.
        </li>
        <li>
          Every icon, illustration and generated image on the site is drawn in
          the site’s own source or in Tessera, Umbra’s own design system. No
          stock imagery and no third-party icon library.
        </li>
        <li>
          The marks of the agents the Axio app runs are their makers’ own:
          Claude’s and OpenAI’s from{" "}
          <a href="https://simpleicons.org" rel="noopener">
            Simple Icons
          </a>{" "}
          under CC0 1.0, and OpenCode’s from{" "}
          <a href="https://github.com/anomalyco/opencode" rel="noopener">
            its own repository
          </a>{" "}
          under the MIT licence below.
        </li>
      </ul>
      <pre className="licence-text">{OPENCODE_LICENCE}</pre>

      <h2>Trademarks</h2>
      <p>
        <strong>Axio</strong>, <strong>Umbra</strong>, the Axio mark and the
        product names are trademarks of {COMPANY.name}. The Apache and MIT
        licences grant rights in the code and, in Apache-2.0’s own words,
        do not grant permission to use the trade names, trademarks or product
        names of the licensor except as required to describe the origin of the
        work. Describing a fork as a fork is fine; presenting one as Axio is
        not.
      </p>
      <p>
        Anthropic and Claude, OpenAI and Codex, OpenCode, Ollama, Vector 35 and Binary
        Ninja, komorebi, ShareX, GitHub, Microsoft and Windows, Apple and macOS,
        and Linux are the names and marks of their respective owners. They
        appear on this site to describe what the products work with, and no
        affiliation or endorsement is implied.
      </p>
    </LegalPage>
  );
}
