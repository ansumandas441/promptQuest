"use client";

import type { LessonBlock } from "@/types/game";
import { CodeBlock } from "@/components/ui/CodeBlock";

export function LessonContent({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => (
        <LessonBlockRenderer key={i} block={block} />
      ))}
    </div>
  );
}

function LessonBlockRenderer({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2 className="text-xl font-bold text-white">{block.content}</h2>
      ) : (
        <h3 className="text-lg font-semibold text-slate-200">{block.content}</h3>
      );

    case "text":
      return (
        <p className="text-sm leading-relaxed text-slate-300">{block.content}</p>
      );

    case "prompt-example":
      return (
        <div className="space-y-2">
          <CodeBlock label="Prompt">{block.prompt}</CodeBlock>
          <CodeBlock label="Output" className="border-green-800/50">
            {block.output}
          </CodeBlock>
          {block.annotation && (
            <p className="text-xs italic text-slate-500">{block.annotation}</p>
          )}
        </div>
      );

    case "comparison":
      return (
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-semibold text-red-400">Before</p>
            <CodeBlock className="border-red-900/50">{block.before}</CodeBlock>
          </div>
          <div>
            <p className="mb-1 text-xs font-semibold text-green-400">After</p>
            <CodeBlock className="border-green-900/50">{block.after}</CodeBlock>
          </div>
          <p className="text-xs text-slate-400 md:col-span-2">
            {block.explanation}
          </p>
        </div>
      );

    case "key-concept":
      return (
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
          <p className="mb-1 text-xs font-bold uppercase text-blue-400">
            Key Concept
          </p>
          <p className="mb-1 font-semibold text-white">{block.title}</p>
          <p className="text-sm text-slate-300">{block.content}</p>
        </div>
      );

    case "tip":
      return (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
          <p className="text-sm text-amber-300">💡 {block.content}</p>
        </div>
      );
  }
}
