import type { ReactNode } from 'react'
import { SCENARIOS, scenarioById } from './data'

/** One script as readable text: guest line, hidden fact, the passing line and its marks. */
export function ScenarioBlock({ id, children }: { id: string; children?: ReactNode }) {
  const s = scenarioById(id)
  const n = SCENARIOS.findIndex((x) => x.id === id) + 1
  return (
    <div className="border-2 border-ink bg-sheet p-4 sm:p-5">
      <h3 className="mb-3 font-mono text-[16px] font-bold uppercase leading-tight text-ink sm:text-[17px]">
        {n}. {s.title}
      </h3>
      <div className="space-y-2.5 text-[16px] leading-relaxed">
        <p>
          <span className="tl-mono mr-2 bg-peach px-1.5 text-[11px] font-bold">Guest</span>
          {s.guest}
        </p>
        <p className="text-ink-2">
          <span className="tl-mono mr-2 border border-dashed border-ink px-1.5 text-[11px] font-bold text-ink">Guest card</span>
          {s.hidden}
        </p>
        <p>
          <span className="tl-mono mr-2 bg-mint px-1.5 text-[11px] font-bold">Say</span>
          {s.strong}
        </p>
        <div>
          <p className="tl-mono mb-1 text-[11px] font-bold">Pass marks</p>
          <ul className="list-disc space-y-1 pl-6 text-[15px]">
            {s.pass.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        {children}
      </div>
    </div>
  )
}
