'use client'

import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// who owns the name: from PTC to the 2026 ruling
// ------------------------------------------------------------------------------
type Stop = { when: string; what: string; detail: string; fill: string; stamp?: string }

const STOPS: Stop[] = [
  { when: 'Early 1990s', what: 'MEDDIC is born at PTC', detail: 'A software company’s sales team turns its best habits into six letters.', fill: 'bg-butter' },
  { when: '2005', what: 'MEDDPICC is coined', detail: 'Former PTC employees add Paper process and Competition.', fill: 'bg-butter' },
  { when: '2017', what: 'MEDDIC Academy launches', detail: 'Darius Lahoutifard starts selling courses, and later registers MEDDPICC as a US trademark.', fill: 'bg-sky' },
  { when: '2020', what: 'MEDDICC Ltd is founded', detail: 'A UK firm sells competing courses. Trademark complaints follow, then a lawsuit in 2024.', fill: 'bg-sky' },
  { when: 'April 21, 2026', what: 'A US court rules on the name', detail: 'MEDDPICC names a sales method, not one company’s product. The registration is ordered cancelled.', fill: 'bg-mint', stamp: 'Generic term' },
  { when: 'July 16, 2026', what: 'Final judgment entered', detail: 'The April order is confirmed. A site covering the founder’s side says proceedings continue.', fill: 'bg-mint' },
]

export function NameTimeline() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const step = useStepper(inView, STOPS.length, 800, 'name')

  return (
    <Figure
      title="Who owns the name? Six dates behind the word “official”"
      caption="US registration only. MEDDIC Academy’s course page says MEDDPICC is a registered trademark in certain other countries."
      source="MEDDICC Ltd v. 01 Consulting LLC, No. 24-1836 (E.D. Pa.), opinion of April 21, 2026 and final judgment of July 16, 2026; meddpicc.net history page, October 2026."
    >
      <div ref={ref} className="relative pl-7 sm:pl-0">
        <div className="absolute bottom-2 left-[9px] top-2 w-0.5 bg-ink/15 sm:left-[136px]" aria-hidden />
        <div
          aria-hidden
          className="absolute left-[9px] top-2 w-0.5 origin-top bg-ink transition-[height] duration-700 ease-out motion-reduce:transition-none sm:left-[136px]"
          style={{ height: `calc(${(step / STOPS.length) * 100}% - 16px)` }}
        />
        <ol className="space-y-3">
          {STOPS.map((s, i) => {
            const on = step > i
            return (
              <li key={s.when} className="relative sm:grid sm:grid-cols-[112px_1fr] sm:gap-12">
                <p
                  className={`tl-mono text-[11px] font-bold text-ink transition-opacity duration-300 sm:pt-3 sm:text-right ${on ? 'opacity-100' : 'opacity-35'}`}
                >
                  {s.when}
                </p>
                <span
                  aria-hidden
                  className={`absolute -left-[26px] top-0 h-4 w-4 border-2 border-ink transition-colors duration-300 sm:left-[129px] sm:top-3 ${on ? s.fill : 'bg-sheet'}`}
                />
                <div
                  className={`mt-1 border-2 border-ink p-3 transition-all duration-500 ease-out motion-reduce:transition-none sm:mt-0 ${
                    on ? `translate-x-0 opacity-100 ${s.stamp ? 'bg-mint shadow-[5px_5px_0_var(--color-ink)]' : 'bg-paper'}` : 'translate-x-3 bg-paper opacity-30'
                  }`}
                >
                  <div className={`flex flex-wrap items-center justify-between gap-2.5 ${s.stamp ? 'mb-3' : ''}`}>
                    <p className="text-[15px] font-semibold text-ink">{s.what}</p>
                    {s.stamp && (
                      <span className="tl-stamp text-[10px] text-stamp-green" style={stampStyle(on, 0.5, '-4deg')}>
                        {s.stamp}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-ink-2">{s.detail}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}
