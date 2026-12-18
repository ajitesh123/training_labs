'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: four certificates that say the same thing, earned four different ways
// ------------------------------------------------------------------------------
const CERTS = [
  { how: 'Finished the lessons', example: 'Transformation Academy', price: '$197', watched: false },
  { how: 'Passed a quiz', example: 'GLI, online exam', price: '$399 to $599', watched: false },
  { how: 'Built a sales system', example: 'Strategy Sprints', price: '$7,500 to $9,000', watched: false },
  { how: 'Was watched coaching', example: 'Institute of Sales Coaching', price: '£2,250', watched: true },
]
// Sheets settle, the four lines print, four stamps land, then the last sheet lifts.
const LIFT_AT = 6

export function CertificatesHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const step = useStepper(inView, LIFT_AT, 650, 'certs')
  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Four ways to become a “certified sales coach” ]</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {CERTS.map((c, i) => (
          <Sheet key={c.how} cert={c} i={i} inView={inView} lifted={c.watched && step >= LIFT_AT} />
        ))}
      </div>
      <p className="mt-4 text-[13px] leading-snug text-ink-2">
        Same title on the wall. Only one of the four asked anyone to watch the person coach. Prices are list prices for one person, read
        December 18, 2026.
      </p>
    </div>
  )
}

type SheetProps = { cert: (typeof CERTS)[number]; i: number; inView: boolean; lifted: boolean }

function Sheet({ cert, i, inView, lifted }: SheetProps) {
  // The fade-up animation holds its final transform, so the lift lives on an inner box.
  return (
    <div className={inView ? 'blog-fade-up' : 'opacity-0'} style={{ animationDelay: `${i * 140}ms` }}>
      <div
        className={`relative flex h-full min-h-[200px] flex-col border-2 border-ink p-2.5 transition-[transform,box-shadow,background-color] duration-500 ease-out sm:p-3 ${
          lifted ? '-translate-x-[3px] -translate-y-[4px] bg-butter shadow-[6px_6px_0_var(--color-ink)]' : 'bg-paper'
        }`}
      >
        <div className="border-b-2 border-ink pb-1.5 text-center">
          <p className="tl-mono text-[9px] font-semibold text-ink-2">Certificate</p>
          <p className="font-mono text-[13px] font-bold uppercase leading-tight text-ink sm:text-[14px]">Sales Coach</p>
        </div>
        <p className="tl-mono mt-2 text-[9px] font-semibold text-ink-2">Awarded for</p>
        <p className="text-[14px] font-semibold leading-tight text-ink" style={printStyle(inView, 0.7 + i * 0.35)}>
          {cert.how}
        </p>
        <p className="mt-1 text-[11.5px] leading-tight text-ink-2">{cert.example}</p>
        <div className="mt-auto flex flex-col items-start gap-2 pt-3">
          <span
            className={`tl-stamp ml-1.5 bg-sheet text-[10px] sm:text-[11px] ${cert.watched ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={{ ...stampStyle(inView, 2.4 + i * 0.4, cert.watched ? '-6deg' : i % 2 ? '5deg' : '-4deg'), mixBlendMode: 'normal' }}
          >
            {cert.watched ? 'Watched' : 'Not watched'}
          </span>
          <span className="font-mono text-[11.5px] font-semibold text-ink">{cert.price}</span>
        </div>
      </div>
    </div>
  )
}
