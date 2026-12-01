import { longDate } from "@tessera/patterns/product-docs/content";
import { Button, StatusBadge as Badge } from "@tessera/ui";
import type { Metadata } from "next";
import AppShot from "@/components/AppShot";
import { APP_POINTS, APP_SHOTS, APP_SHOTS_TAKEN } from "@/lib/app";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Axio app",
  description: "A desktop app for running the Axio agent in several projects at once, with every question in one list. In development; it cannot be downloaded yet.",
  alternates: { canonical: "/app" },
  openGraph: {
    title: "The Axio app",
    description: "A desktop app for running the Axio agent in several projects at once, with every question in one list. In development; it cannot be downloaded yet.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Axio app",
    description: "A desktop app for running the Axio agent in several projects at once, with every question in one list. In development; it cannot be downloaded yet.",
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
            list. It is being built and cannot be downloaded yet.
          </p>
          <p><Badge tone="private" dot>In development</Badge></p>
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
              <ul>
                {APP_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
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
              The app is in development. There is no download, and this page
              names no date for one. It runs the agent you install: the same
              binary as the command and the terminal session, which you can
              use today.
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
