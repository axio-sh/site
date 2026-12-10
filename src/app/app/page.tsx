import { longDate } from "@tessera/patterns/product-docs/content";
import { Button, StatusBadge as Badge } from "@tessera/ui";
import type { Metadata } from "next";
import AgentLogos from "@/components/AgentLogos";
import AppPoints from "@/components/AppPoints";
import AppShot from "@/components/AppShot";
import { APP_SHOTS, APP_SHOTS_TAKEN } from "@/lib/app";
import { APP_DMG, APP_DOWNLOAD, APP_RELEASE, APP_UPGRADE, APP_VERSION } from "@/lib/products";
import { SOCIAL_IMAGE } from "@/lib/site";

const DESCRIPTION = `A desktop app for running the Axio agent in several projects at once, with every question in one list. In development; version ${APP_VERSION} is out for macOS on Apple silicon.`;

export const metadata: Metadata = {
  title: "The Axio app",
  description: DESCRIPTION,
  alternates: { canonical: "/app" },
  openGraph: {
    title: "The Axio app",
    description: DESCRIPTION,
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Axio app",
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

export default function AppPage() {
  return (
    <>
      <section className="page-head">
        <div className="ts-container">
          <h1 className="ts-display" data-size="page">Many threads. One place to answer.</h1>
          <p>
            The Axio app is a window for running the agent in several
            projects at once. It brings every question the agent asks to one
            list. It is still being built; version {APP_VERSION} is out for
            macOS on Apple silicon.
          </p>
          <p><Badge tone="private" dot>In development</Badge></p>
          <div className="ts-split-hero__actions">
            <Button asChild size="lg" variant="primary" tone="product">
              <a href={APP_DOWNLOAD} rel="noopener">Download for macOS</a>
            </Button>
          </div>
          <p className="ts-text" data-tone="muted">
            <code>{APP_DMG}</code>, Apple silicon, signed and notarized ·{" "}
            <a href={APP_RELEASE} rel="noopener">release notes</a>. {APP_UPGRADE}
          </p>
        </div>
      </section>

      <div className="ts-container" style={{ marginBottom: "5rem" }}>
        <AppShot shot={APP_SHOTS.question} lead />
      </div>

      <section className="ts-section" data-ruled="" id="what">
        <div className="ts-container">
          <div className="ts-split">
            <div className="ts-split__text">
              <h2 className="ts-display" data-size="section">What it does.</h2>
              <AppPoints />
              <AgentLogos />
            </div>
            <AppShot shot={APP_SHOTS.thread} />
          </div>
        </div>
      </section>

      <section className="ts-section" data-ruled="" id="stands">
        <div className="ts-container">
          <div className="site-head">
            <h2 className="ts-display" data-size="section">Where it stands.</h2>
            <p>
              The app is in development, and {APP_VERSION} is its first
              download, for macOS on Apple silicon. It keeps itself up to date
              from signed releases. {APP_UPGRADE} It runs the agent you
              install: the same binary as the command and the terminal
              session.
            </p>
            <p>
              These are pictures of the app itself, not drawings, taken on{" "}
              {longDate(APP_SHOTS_TAKEN)}. They come from its demo, where a
              test agent plays a written session on a throwaway project. No
              model was called, which is why the agent in them is named
              scripted-agent.
            </p>
          </div>
          <div className="ts-split-hero__actions">
            <Button asChild size="lg" variant="primary" tone="product">
              <a href="/products/agent#install">Install the agent</a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="/docs">Read the docs</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
