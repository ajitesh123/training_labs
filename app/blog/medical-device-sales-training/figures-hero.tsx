'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: floor plan of an operating suite, and the rep's walk to the one legal spot
// ------------------------------------------------------------------------------
type Stop = { x: number; y: number; name: string; text: string }

const STOPS: Stop[] = [
  { x: 62, y: 62, name: 'Vendor desk', text: 'You sign in. Training, background check and health records are already on file.' },
  { x: 62, y: 172, name: 'Locker room', text: 'Scrubs, cap, mask and a photo badge.' },
  { x: 150, y: 282, name: 'The door', text: 'The surgeon has approved your visit. The patient has been told.' },
  { x: 262, y: 282, name: 'Inside', text: 'You are introduced to the whole team, and so is your reason for being there.' },
  { x: 262, y: 132, name: 'Your spot', text: 'Outside the sterile field. You point and you answer. You do not touch.' },
]
const TRAIL = 'M14 62 H62 V172 H150 V282 H262 V132'
// Share of the trail covered on arrival at each stop, in percent.
const DONE = [0, 8, 27, 61, 79, 100]
const LAST = STOPS.length + 2

export function TheatreWalkHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, LAST, 950, 'hero')
  const at = Math.min(step, STOPS.length)
  const here = at > 0 ? STOPS[at - 1] : { x: 14, y: 62 }
  const arrived = step > STOPS.length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Five stops to one square of floor ]</p>
        <p className="flex items-center gap-1.5 text-[12.5px] text-ink">
          <span className="h-3.5 w-3.5 border-2 border-ink bg-butter" /> You
          <span className="ml-2 h-3.5 w-3.5 rounded-full border-2 border-ink bg-sky-soft" /> Team
          <span className="ml-2 h-3.5 w-3.5 border-2 border-dashed border-ink bg-mint" /> Sterile field
        </p>
      </div>

      <div className="relative border-2 border-ink bg-paper">
        <svg viewBox="0 0 600 330" className="block w-full" role="img" aria-label="Floor plan. The rep walks from the vendor desk to a spot outside the sterile field.">
          <Room shown={inView} />
          <path
            d={TRAIL}
            pathLength={100}
            fill="none"
            stroke="var(--color-signal)"
            strokeWidth="5"
            strokeDasharray="100"
            className="transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none"
            style={{ strokeDashoffset: 100 - DONE[at] }}
          />
          {STOPS.map((s, i) => (
            <g key={s.name} className="transition-opacity duration-300" style={{ opacity: at > i ? 1 : 0.35 }}>
              <circle cx={s.x} cy={s.y} r="15" fill={at > i ? 'var(--color-sheet)' : 'var(--color-paper)'} stroke="var(--color-ink)" strokeWidth="3" />
              <text x={s.x} y={s.y + 6.5} textAnchor="middle" fontSize="18" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-ink)">
                {i + 1}
              </text>
            </g>
          ))}
          <line
            x1="282"
            y1="122"
            x2="382"
            y2="80"
            stroke="var(--color-stamp-red)"
            strokeWidth="4"
            pathLength={100}
            strokeDasharray="100"
            className="transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none"
            style={{ strokeDashoffset: arrived ? 0 : 100 }}
          />
          <g
            className="transition-transform duration-700 ease-in-out motion-reduce:transition-none"
            style={{ transform: `translate(${here.x}px, ${here.y}px)` }}
          >
            <rect x="-19" y="-19" width="38" height="38" fill="var(--color-butter)" stroke="var(--color-ink)" strokeWidth="4" />
            <text y="5" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-ink)">
              YOU
            </text>
          </g>
        </svg>
        <span
          className="tl-stamp absolute bottom-[3%] left-[61%] bg-sheet text-[10px] text-stamp-red sm:text-[13px]"
          style={{ ...stampStyle(arrived, 0.35, '-5deg'), mixBlendMode: 'normal' }}
        >
          Hands off
        </span>
      </div>

      <ol className="mt-4 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
        {STOPS.map((s, i) => (
          <li
            key={s.name}
            className={`flex gap-2.5 text-[14px] leading-snug text-ink transition-opacity duration-500 ${at > i ? 'opacity-100' : 'opacity-30'} ${
              i === STOPS.length - 1 ? 'border-2 border-ink bg-butter p-2.5 sm:col-span-2' : ''
            }`}
          >
            <span className="font-mono font-bold">{i + 1}</span>
            <span>
              <strong>{s.name}.</strong> {s.text}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Drawn from the American College of Surgeons statement (revised 2016), AORN’s position statement (reaffirmed 2025) and O’Connor
        and others, PLOS ONE, 2016. Layouts and policies differ by hospital.
      </p>
    </div>
  )
}

/** Walls, the sterile field and the people in it. */
function Room({ shown }: { shown: boolean }) {
  const ink = 'var(--color-ink)'
  return (
    <g className="transition-opacity duration-500" style={{ opacity: shown ? 1 : 0 }}>
      <path d="M0 117 H36 M88 117 H205 M0 227 H124 M176 227 H205" stroke={ink} strokeWidth="5" />
      <path d="M205 0 V248 M205 316 V330" stroke={ink} strokeWidth="9" />
      <path d="M205 248 L240 222" stroke={ink} strokeWidth="4" />
      <rect x="330" y="34" width="252" height="262" fill="var(--color-mint)" stroke={ink} strokeWidth="3" strokeDasharray="10 8" />
      {/* instrument table ---- */}
      <rect x="352" y="54" width="96" height="46" fill="var(--color-sheet)" stroke={ink} strokeWidth="3" />
      {[366, 382, 398, 414, 430].map((x) => (
        <line key={x} x1={x} y1="64" x2={x} y2="90" stroke={ink} strokeWidth="4" />
      ))}
      {/* patient on the table ---- */}
      <rect x="366" y="160" width="190" height="62" rx="10" fill="var(--color-sheet)" stroke={ink} strokeWidth="4" />
      <circle cx="532" cy="191" r="18" fill="var(--color-peach)" stroke={ink} strokeWidth="3" />
      <rect x="384" y="174" width="120" height="34" rx="16" fill="var(--color-sky)" stroke={ink} strokeWidth="3" />
      {/* team ---- */}
      {[
        [452, 134],
        [400, 134],
        [440, 250],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="17" fill="var(--color-sky-soft)" stroke={ink} strokeWidth="4" />
      ))}
    </g>
  )
}
