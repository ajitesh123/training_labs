'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'
import { TEMPLATE } from './data'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// a new housekeeper's sign-off sheet over ten shifts
// ------------------------------------------------------------------------------
const STAGES = [
  { long: 'Read', short: 'Read' },
  { long: 'Watched', short: 'Saw' },
  { long: 'Did with help', short: 'Help' },
  { long: 'Did alone', short: 'Alone' },
  { long: 'Signed off', short: 'Done' },
]

// Shift on which each stage was reached; null means not yet by shift 10.
const ROWS: { code: string; title: string; reached: (number | null)[] }[] = [
  { code: 'HK-03', title: 'Knock and announce', reached: [1, 1, 2, 3, 4] },
  { code: 'ALL-03', title: 'Chemicals and safety data sheets', reached: [1, 1, 2, 2, 3] },
  { code: 'HK-01', title: 'Departure room clean', reached: [1, 2, 3, 5, 7] },
  { code: 'HK-02', title: 'Stayover room service', reached: [1, 2, 4, 6, 8] },
  { code: 'HK-06', title: 'Lost and found', reached: [1, 3, 6, 8, 10] },
  { code: 'HK-04', title: 'Guest in the room', reached: [1, 3, 6, 9, null] },
]

const MAX_SHIFT = 10
const done = (r: number | null, shift: number) => r !== null && r <= shift

export function SignOffGrid() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const auto = useStepper(inView, MAX_SHIFT, 520, 'signoff')
  const [manual, setManual] = useState<number | null>(null)
  const shift = manual ?? Math.max(1, auto)
  const signed = ROWS.filter((r) => done(r.reached[4], shift)).length
  const stuck = shift === MAX_SHIFT && ROWS.some((r) => r.reached[4] === null)

  return (
    <Figure
      title="One new housekeeper’s sign-off sheet, shift by shift"
      caption="Example trainee written for this post; the shifts on which each stage is reached are illustrations. Drag the slider to replay. The last row shows why rare moments need a role play: a real guest may not be in the room during training."
    >
      <div ref={ref}>
        <div className="mb-4 grid items-end gap-4 sm:grid-cols-[1fr_auto]">
          <SliderField label="Shift" value={shift} min={1} max={MAX_SHIFT} step={1} onChange={setManual} format={(n) => `${n} of ${MAX_SHIFT}`} />
          <p className="text-sm text-ink-2">
            <CountUp value={signed} start={inView} className="font-mono text-xl font-bold text-ink" /> of {ROWS.length} signed off
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-2 border-ink text-left">
            <thead className="bg-paper">
              <tr>
                <th className="tl-mono border-b-2 border-ink px-2 py-2 text-[10px] font-bold text-ink">Task card</th>
                {STAGES.map((s) => (
                  <th key={s.long} className="tl-mono border-b-2 border-l border-ink/30 px-0.5 py-2 text-center text-[9px] font-bold text-ink sm:px-1 sm:text-[9.5px]">
                    <span className="sm:hidden">{s.short}</span>
                    <span className="hidden sm:inline">{s.long}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-sheet">
              {ROWS.map((r) => (
                <tr key={r.code} className="border-t border-ink/20">
                  <td className="px-1.5 py-1.5 text-[11.5px] leading-tight text-ink sm:px-2 sm:text-[12.5px]">
                    <span className="mr-1.5 block font-mono text-[10px] font-bold sm:inline">{r.code}</span>
                    {r.title}
                  </td>
                  {r.reached.map((at, i) => {
                    const on = inView && done(at, shift)
                    return (
                      <td key={i} className="border-l border-ink/20 px-0.5 py-1.5 sm:px-1">
                        <div
                          className={`mx-auto flex h-6 w-full max-w-[64px] items-center justify-center border-2 border-ink font-mono text-[10px] font-bold sm:text-[11px] text-ink transition-all duration-300 ${
                            on ? (i === 4 ? 'scale-100 bg-mint' : 'scale-100 bg-sky') : 'scale-90 bg-paper'
                          }`}
                        >
                          {on ? (i === 4 ? '✓' : `S${at}`) : ''}
                        </div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex min-h-[36px] flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-ink-2">Cells show the shift (S1 to S10) when each stage was reached.</p>
          <span className="tl-stamp text-stamp-red" style={stampStyle(stuck, 0.2, '-4deg')}>
            HK-04 not seen yet: role-play it
          </span>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// the task card template, to copy or download
// ------------------------------------------------------------------------------
const LINES = TEMPLATE.split('\n')
const DOWNLOAD = `data:text/plain;charset=utf-8,${encodeURIComponent(TEMPLATE)}`

// Older browsers and unfocused tabs refuse the async clipboard; fall back to a hidden textarea.
function copyWithTextarea(text: string): boolean {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  const ok = document.execCommand('copy')
  ta.remove()
  return ok
}

type CopyState = { status: 'idle' | 'copied' | 'blocked'; n: number }

export function TemplateCard() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [copy, setCopy] = useState<CopyState>({ status: 'idle', n: 0 })
  const live = useReplay(inView, 'template')

  const done = (ok: boolean) => setCopy((c) => ({ status: ok ? 'copied' : 'blocked', n: c.n + 1 }))
  const onCopy = () => {
    if (!navigator.clipboard) return done(copyWithTextarea(TEMPLATE))
    navigator.clipboard
      .writeText(TEMPLATE)
      .then(() => done(true))
      .catch(() => done(copyWithTextarea(TEMPLATE)))
  }

  return (
    <Figure
      title="Task card template: copy it, or download it as a text file"
      caption="Free to use and change. Paste it into your word processor, make one copy per task, and print the role’s cards as that role’s section of the manual."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onCopy} className="tl-btn tl-btn-sm bg-butter">
            Copy the template
          </button>
          <a href={DOWNLOAD} download="hotel-task-card-template.txt" className="tl-btn tl-btn-sm">
            Download .txt
          </a>
          <span key={copy.n} className="tl-stamp text-stamp-green" style={stampStyle(copy.status === 'copied', 0, '-5deg')}>
            Copied
          </span>
          {copy.status === 'blocked' && <span className="text-xs text-ink-2">Copy blocked by the browser: select the text below instead.</span>}
        </div>
        <div className="border-2 border-ink bg-paper p-3 shadow-[5px_5px_0_var(--color-ink)] sm:p-4">
          {LINES.map((line, i) => (
            <div
              key={i}
              className={`whitespace-pre-wrap break-words font-mono text-[11.5px] leading-[1.55] sm:text-[12.5px] ${
                /^[A-Z][A-Z ()]+$/.test(line.split('(')[0].trim()) && line.trim() ? 'font-bold text-ink' : 'text-ink-2'
              }`}
              style={printStyle(live, 0.05 + i * 0.07)}
            >
              {line || ' '}
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
