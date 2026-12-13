'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the results dip: the same start, two endings
// ------------------------------------------------------------------------------
type Mode = 'alone' | 'coached'
type Stop = { x: number; y: number; text: string }

// Coordinates in percent of the chart. The baseline (the old way) sits at y = 48.
const BASE = 48
const TALES: Record<Mode, { path: string; stops: Stop[]; stamp: string; ok: boolean }> = {
  alone: {
    path: 'M0 48 H16 C26 48 28 76 40 78 C52 80 54 48 66 48 H100',
    stops: [
      { x: 14, y: 48, text: 'Back from training. Tries the new opening on a real buyer.' },
      { x: 40, y: 78, text: 'It comes out stiff. Two calls go worse than usual.' },
      { x: 64, y: 48, text: 'Quarter end is close. Goes back to the line that always worked.' },
      { x: 92, y: 48, text: 'Same numbers as before. “The training didn’t work.”' },
    ],
    stamp: 'Old habit wins',
    ok: false,
  },
  coached: {
    path: 'M0 48 H16 C26 48 28 76 40 76 C54 76 56 40 70 27 C80 18 88 16 100 15',
    stops: [
      { x: 14, y: 48, text: 'Back from training. Tries the new opening on a real buyer.' },
      { x: 40, y: 76, text: 'It comes out stiff. Two calls go worse than usual.' },
      { x: 63, y: 35, text: 'The manager plays one clip, fixes one sentence, and they say it ten more times.' },
      { x: 92, y: 15.5, text: 'It sounds like them now. A buyer answers it properly.' },
    ],
    stamp: 'Kept',
    ok: true,
  },
}
const MS = 950

export function ResultsDip() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('alone')
  const tale = TALES[mode]
  const step = useStepper(inView, tale.stops.length + 1, MS, mode)
  // Uncover the line up to the stop being told, then run to the end.
  const shown = step === 0 ? 0 : step > tale.stops.length ? 100 : tale.stops[step - 1].x + 3

  return (
    <Figure
      title="The dip after training. Same rep, same first two weeks, two endings"
      caption="Shape drawn after Rackham’s two sketches of what should and what does happen to a new skill. His have no scale, so neither does this. The rep’s story is an example."
      source="Neil Rackham, The Coaching Controversy, Training and Development Journal, November 1979."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<Mode>
            label="What happens after the training"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'alone', label: 'Nobody follows up' },
              { value: 'coached', label: 'A manager follows up' },
            ]}
          />
        </div>
        <div className="relative h-52 border-2 border-ink bg-paper sm:h-64">
          <p className="tl-mono absolute left-2.5 top-2 text-[10px] font-semibold text-ink-2">Results on calls ↑</p>
          <p className="tl-mono absolute bottom-2 right-2.5 text-[10px] font-semibold text-ink-2">Weeks after training →</p>
          <div className="absolute inset-x-0 border-t-2 border-dashed border-ink/35" style={{ top: `${BASE}%` }} />
          <p className="tl-mono absolute right-2.5 text-[9.5px] text-ink-2" style={{ top: `calc(${BASE}% + 16px)` }}>
            The old way
          </p>
          <div
            className="absolute inset-0 transition-[clip-path] ease-linear motion-reduce:transition-none"
            style={{ clipPath: `inset(-12px ${100 - shown}% -12px 0)`, transitionDuration: step === 0 ? '0ms' : `${MS}ms` }}
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible" aria-hidden>
              <path
                d={tale.path}
                fill="none"
                stroke={tale.ok ? 'var(--color-stamp-green)' : 'var(--color-stamp-red)'}
                strokeWidth="5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          {tale.stops.map((s, i) => (
            <span
              key={`${mode}-${s.x}`}
              aria-hidden
              className={`absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-ink font-mono text-[12px] font-bold text-ink transition-[opacity,scale] duration-300 motion-reduce:transition-none ${
                step > i ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
              } ${i === 1 ? 'bg-peach' : 'bg-butter'}`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              {i + 1}
            </span>
          ))}
          <div className={`absolute ${tale.ok ? 'left-[40%] top-10' : 'right-3 top-3 sm:right-5 sm:top-5'}`}>
            <span
              key={`${mode}-${step > tale.stops.length}`}
              className={`tl-stamp bg-sheet text-[10px] sm:text-[12px] ${tale.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={{ ...stampStyle(step > tale.stops.length, 0, tale.ok ? '-4deg' : '4deg'), mixBlendMode: 'normal' }}
            >
              {tale.stamp}
            </span>
          </div>
        </div>
        <ol className="mt-4 grid gap-2 sm:grid-cols-2">
          {tale.stops.map((s, i) => (
            <li
              key={`${mode}-${s.text}`}
              className={`flex gap-2.5 text-[14px] leading-snug text-ink transition-opacity duration-500 ${step > i ? 'opacity-100' : 'opacity-25'}`}
            >
              <span className="font-mono font-bold">{i + 1}.</span>
              {s.text}
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}
