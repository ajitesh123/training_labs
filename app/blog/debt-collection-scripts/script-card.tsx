import type { ReactNode } from 'react'

// ------------------------------------------------------------------------------
// one printed script: the lines, the must-say line, the never list and the pass mark
// ------------------------------------------------------------------------------
export type ScriptLine = { who: 'Agent' | 'Consumer' | 'Other'; text: string; must?: boolean; note?: boolean }

type ScriptCardProps = {
  n: number
  title: string
  lines: ScriptLine[]
  never: string[]
  pass: string
  rule: ReactNode
}

/** A word-for-word script with the line the agent must say highlighted and a pass mark to score. */
export function ScriptCard({ n, title, lines, never, pass, rule }: ScriptCardProps) {
  return (
    <div className="my-6 border-2 border-ink bg-sheet">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink bg-paper px-4 py-2.5">
        <p className="tl-mono text-[12px] font-bold text-ink">
          Script {n} · {title}
        </p>
        <p className="tl-mono text-[10px] font-semibold text-ink-2">{rule}</p>
      </div>
      <div className="space-y-1.5 px-4 py-3">
        {lines.map((l) =>
          l.note ? (
            <p key={l.text} className="text-[13px] italic text-ink-2">
              {l.text}
            </p>
          ) : (
            <p key={l.text} className="text-[14px] leading-snug text-ink">
              <span className="tl-mono mr-2 inline-block w-[72px] text-[10px] font-bold text-ink-2">{l.who}</span>
              <span className={l.must ? 'bg-butter px-0.5 font-semibold' : ''}>{l.text}</span>
            </p>
          ),
        )}
      </div>
      <div className="grid gap-0 border-t-2 border-ink sm:grid-cols-2">
        <div className="border-ink px-4 py-2.5 sm:border-r-2">
          <p className="tl-mono text-[10px] font-bold text-stamp-red">Never</p>
          <ul className="mt-1 space-y-0.5 text-[13px] leading-snug text-ink-2">
            {never.map((x) => (
              <li key={x}>
                <span className="line-through decoration-stamp-red decoration-2">{x}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-mint px-4 py-2.5 sm:border-t-0">
          <p className="tl-mono text-[10px] font-bold text-stamp-green">Pass mark</p>
          <p className="mt-1 text-[13px] leading-snug text-ink">{pass}</p>
        </div>
      </div>
    </div>
  )
}
