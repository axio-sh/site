"use client";

import { TranscriptPlayer } from "@tessera/mocks";
import ReadableMock from "./ReadableMock";
import { TURN } from "@/content/transcripts";

const tool = (name: string, path: string) => <><span className="ts-terminal__acc">●</span>{` ${name} ${path}\n`}</>;

/** A turn, played once: a read, an edit's change and then its question, the reply, the prompt resting. */
export default function HeroTranscript() {
  const typedAt = 2300;
  const doneAt = typedAt + TURN.reply.length * 16 + 260;
  return (
    <ReadableMock>
      <TranscriptPlayer
      label="An example axio turn"
      title="a turn, played once"
      head={<><span className="ts-terminal__dim">{"$ "}</span>{"axio\n\n"}</>}
      steps={[
        { at: 400, kind: "line", key: "prompt", node: <><span className="ts-terminal__dim">{"› "}</span>{`${TURN.prompt}\n`}</> },
        { at: 900, kind: "line", key: "read", node: <>{tool(TURN.read.tool, TURN.read.path)}<span className="ts-terminal__dim">{`  ${TURN.read.result}\n`}</span></> },
        { at: 1400, kind: "line", key: "edit", node: <>{tool(TURN.edit.tool, TURN.edit.path)}{TURN.diff.map((line) => <span key={line.text} className={`diff-${line.kind}`}>{`  ${line.text}\n`}</span>)}</> },
        { at: 1900, kind: "line", key: "ask", node: <><span className="warn">?</span>{` ${TURN.question} `}<span className="ts-terminal__dim">{`${TURN.answer}\n`}</span></> },
        { at: typedAt, kind: "typed", key: "reply", text: TURN.reply, indent: "\n" },
        { at: doneAt, kind: "line", key: "rest", node: <>{"\n\n"}<span className="ts-terminal__dim">{"› "}</span>{"\n"}<span className="ts-terminal__dim">{`${TURN.footer}\n`}</span></> },
      ]}
      />
    </ReadableMock>
  );
}
