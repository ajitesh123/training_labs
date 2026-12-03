'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the same 45 minutes, run two ways: feedback at the end, or pause and retry
// ------------------------------------------------------------------------------
type Mode = 'end' | 'pause'
type Block = { label: string; min: number; fill: string }

const TOTAL = 45

// Example run sheets written for this post. The 45 minutes and the end-feedback
// split follow NACE's suggestion; the pause-and-retry split follows Inside Higher Ed's tip.
const PLANS: Record<Mode, { blocks: Block[]; retryAt: number | null }> = {
  end: {
    blocks: [
      { label: 'Brief', min: 3, fill: 'bg-paper' },
      { label: 'Interview', min: 22, fill: 'bg-sky' },
      { label: 'Feedback', min: 17, fill: 'bg-butter' },
      { label: 'Plan', min: 3, fill: 'bg-mint' },
    ],
    retryAt: null,
  },
  pause: {
    blocks: [
      { label: 'Brief', min: 3, fill: 'bg-paper' },
      { label: 'Interview, part 1', min: 10, fill: 'bg-sky' },
      { label: 'Feedback', min: 7, fill: 'bg-butter' },
      { label: 'Part 2 + retry', min: 12, fill: 'bg-sky' },
      { label: 'Feedback', min: 10, fill: 'bg-butter' },
      { label: 'Plan', min: 3, fill: 'bg-mint' },
    ],
    retryAt: 20,
  },
}

const pct = (m: number) => `${(m / TOTAL) * 100}%`

export function SessionTimeline() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('pause')
  const live = useReplay(inView, mode)
  const { blocks, retryAt } = PLANS[mode]
  let elapsed = 0

  return (
    <Figure
      title="One 45-minute mock interview, run two ways"
      caption="Example run sheets written for this post. NACE’s practitioners suggest 45 minutes with 20 to 25 minutes of interview before feedback; Inside Higher Ed’s tip is to split the session in half so the student can apply feedback in the room. Minutes inside each block are examples."
      source="NACE (January 2019); Inside Higher Ed, Career Prep Tip: Innovating the Mock Interview (May 2024)."
    >
      <div ref={ref}>
        <div className="mb-6">
          <Segmented<Mode>
            label="Session format"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'end', label: 'Feedback at the end' },
              { value: 'pause', label: 'Pause and retry' },
            ]}
          />
        </div>

        <div className="relative mb-2 flex h-14 w-full border-2 border-ink bg-sheet">
          {blocks.map((b, i) => {
            const delay = elapsed * 25
            elapsed += b.min
            return (
              <div
                key={`${mode}-${i}`}
                className={`relative h-full overflow-hidden border-r-2 border-ink transition-[width] duration-500 ease-out last:border-r-0 motion-reduce:transition-none ${b.fill}`}
                style={{ width: live ? pct(b.min) : '0%', transitionDelay: live ? `${delay}ms` : '0ms' }}
                title={`${b.label}: ${b.min} min`}
              >
                <span className="tl-mono absolute inset-0 flex items-center justify-center px-0.5 text-center text-[9px] font-semibold leading-tight text-ink sm:text-[10.5px]">
                  {b.min}
                </span>
              </div>
            )
          })}
          {retryAt !== null && (
            <span
              className={`absolute -top-2 bottom-[-8px] w-0.5 bg-ink transition-opacity duration-300 ${live ? 'opacity-100' : 'opacity-0'}`}
              style={{ left: pct(retryAt), transitionDelay: live ? '1300ms' : '0ms' }}
            />
          )}
        </div>
        <div className="tl-mono mb-5 flex justify-between text-[9.5px] text-ink-2">
          <span>0 min</span>
          <span>15</span>
          <span>30</span>
          <span>45</span>
        </div>

        <ul className="mb-5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:grid-cols-3">
          {blocks.map((b, i) => (
            <li key={`${mode}-l-${i}`} className="flex items-center gap-2 text-ink-2">
              <span className={`h-3 w-3 shrink-0 border-[1.5px] border-ink ${b.fill}`} />
              {b.label} · {b.min} min
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 border-t-2 border-ink pt-4">
          <p className="text-sm text-ink">
            {retryAt !== null ? (
              <>
                First chance to use feedback: <strong className="font-mono">minute {retryAt}</strong>
              </>
            ) : (
              <>First chance to use feedback: <strong>the real interview</strong></>
            )}
          </p>
          <span
            key={mode}
            className={`tl-stamp text-[11px] ${retryAt !== null ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(live, 1.5, retryAt !== null ? '-4deg' : '4deg')}
          >
            {retryAt !== null ? 'Retry in the room' : 'No retry'}
          </span>
        </div>
      </div>
    </Figure>
  )
}
