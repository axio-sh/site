"use client";

import { TranscriptPlayer } from "@tessera/mocks";
import ReadableMock from "./ReadableMock";
import { ASK } from "@/content/transcripts";

/**
 * The moment the site is about, played the way the real one runs: a prompt,
 * and then the agent asking before it runs the command, with the answers it
 * offers. It stops there. The page cannot answer for you, and that is the
 * point.
 */
export default function ApprovalTranscript() {
  return (
    <ReadableMock>
      <TranscriptPlayer
      label="axio asking before it runs a command"
      title="a turn, stopped at the question"
      className="hero__figure"
      head={<><span className="ts-terminal__dim">{"$ "}</span>{"axio\n\n"}</>}
      steps={[
        { at: 500, kind: "line", key: "prompt", node: <><span className="ts-terminal__dim">{"› "}</span>{`${ASK.prompt}\n`}</> },
        { at: 1300, kind: "line", key: "ask", node: <><span className="warn">?</span>{` ${ASK.question}`}<span className="ts-terminal__dim">{`  ${ASK.hint}`}</span>{"\n"}</> },
        { at: 1300, kind: "line", key: "answers", node: ASK.options.map((option, i) => i === 0 ? <span key={option}><span className="ts-terminal__acc">{"› "}</span>{`${option}\n`}</span> : <span key={option} className="ts-terminal__dim">{`  ${option}\n`}</span>) },
      ]}
      />
    </ReadableMock>
  );
}
