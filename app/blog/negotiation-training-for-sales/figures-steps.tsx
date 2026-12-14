'use client'

import { useEffect, useState } from 'react'
import { CountUp, Figure, Segmented, formatNumber, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// the same $3,000, given away in two rhythms
// ------------------------------------------------------------------------------
type Buyer = 'open' | 'target'

const TOTAL = 3000
const RHYTHMS = [
  { name: 'Shrinking steps', cuts: [2500, 400, 100], open: 11081, target: 6941, fill: 'bg-mint' },
  { name: 'Equal steps', cuts: [1000, 1000, 1000], open: 10469, target: 6834, fill: 'bg-peach' },
]
const usd = (n: number) => formatNumber(n, 'usd')

export function ConcessionRhythm() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [buyer, setBuyer] = useState<Buyer>('open')
  const step = useStepper(inView, 5, 520, 'rhythm')

  return (
    <Figure
      title="A seller comes down from $15,000 to $12,000. What does the buyer offer next?"
      caption="An online used-car simulation with 514 people in it, and the seller’s offers were scripted. It shows how steps are read, not what your buyer will do."
      source="Tey, Schaerer, Madan and Swaab, Organizational Behavior and Human Decision Processes, 2021, Study 5."
    >
      <div ref={ref}>
        <Segmented<Buyer>
          label="The buyer"
          value={buyer}
          onChange={setBuyer}
          options={[
            { value: 'open', label: 'Buyers with no target' },
            { value: 'target', label: 'Buyers who wrote down $7,500' },
          ]}
        />
        <div className="mt-5 space-y-5">
          {RHYTHMS.map((r) => (
            <div key={r.name} className="border-2 border-ink bg-paper p-3.5 sm:p-4">
              <p className="mb-2 text-[15px] font-semibold text-ink">{r.name}</p>
              <div className="flex h-11 border-2 border-ink bg-sheet">
                {r.cuts.map((c, i) => (
                  <div
                    key={i}
                    className={`flex h-full items-center justify-center overflow-hidden border-r-2 border-ink transition-[width] duration-500 ease-out last:border-r-0 motion-reduce:transition-none ${r.fill}`}
                    style={{ width: step > i ? `${(c / TOTAL) * 100}%` : '0%' }}
                  >
                    {c >= 400 && <span className="whitespace-nowrap font-mono text-[11.5px] font-bold text-ink sm:text-[14px]">−{c.toLocaleString('en-US')}</span>}
                  </div>
                ))}
              </div>
              <p className="mt-1 text-[12px] leading-snug text-ink-2">
                Cuts of {usd(r.cuts[0])}, {usd(r.cuts[1])} and {usd(r.cuts[2])}
              </p>
              <div className="mt-3 flex items-baseline justify-between gap-3">
                <p className="text-[14px] text-ink">The buyer’s next offer, on average</p>
                <CountUp value={r[buyer]} start={step > 3} format={usd} className="font-mono text-[20px] font-bold text-ink" />
              </div>
              <div className="mt-1.5 h-3.5 border-2 border-ink bg-sheet">
                <div
                  className="h-full border-r-2 border-ink bg-sky transition-[width] duration-700 ease-out motion-reduce:transition-none"
                  style={{ width: step > 3 ? `${(r[buyer] / 12000) * 100}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
        <p
          className={`mt-4 border-2 border-ink bg-butter p-3.5 text-[15px] leading-snug text-ink transition-opacity duration-500 ${
            step > 4 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {buyer === 'open'
            ? 'Same total, same final price. Shrinking steps drew offers $612 higher, because people took them as a sign the seller was near the limit.'
            : 'With a target written down, the rhythm stopped mattering. That works for your buyer, and it works for you when they do this to you.'}
        </p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// silence: say the price, then do nothing for seven seconds
// ------------------------------------------------------------------------------
type Phase = 'ready' | 'running' | 'broke' | 'held'

const HOLD_S = 7
const TRACK_S = 10

export function HoldTheSilence() {
  const { ref, inView } = useInView<HTMLDivElement>(0.5)
  const [phase, setPhase] = useState<Phase>('ready')
  const [t, setT] = useState(0)

  useEffect(() => {
    if (inView) setPhase('running')
  }, [inView])

  useEffect(() => {
    if (phase !== 'running') return
    const t0 = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const s = Math.min((now - t0) / 1000, HOLD_S)
      setT(s)
      if (s >= HOLD_S) setPhase('held')
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [phase])

  return (
    <Figure
      title="You say the price. Now say nothing"
      caption="The call is an example. In the study, pauses of three seconds or more went with better deals for both sides, and the link was strongest from about 3.5 to 9.5 seconds. Silence did not change how the value was split."
      source="Curhan, Overbeck, Cho, Zhang and Yang, Silence Is Golden, Journal of Applied Psychology, 2022."
    >
      <div ref={ref}>
        <p className="ml-auto w-fit max-w-[88%] border-2 border-ink bg-mint px-3.5 py-2.5 text-[16px] leading-snug text-ink">
          “It’s $60,000 for the year.”
        </p>

        <div className="relative mt-12">
          <div className="absolute bottom-full mb-1.5 -translate-x-1/2" style={{ left: `${(3 / TRACK_S) * 100}%` }}>
            <p className="tl-mono whitespace-nowrap border-2 border-ink bg-sheet px-1.5 py-0.5 text-[10px] font-semibold text-ink">3 s</p>
          </div>
          <div className="relative h-12 border-2 border-ink bg-paper">
            <div className="absolute inset-y-0 bg-sky-soft" style={{ left: `${(3.5 / TRACK_S) * 100}%`, width: `${(6 / TRACK_S) * 100}%` }} />
            <div
              className={`absolute inset-y-0 left-0 border-r-[3px] border-ink ${phase === 'broke' ? 'bg-peach' : 'bg-butter'}`}
              style={{ width: `${(t / TRACK_S) * 100}%` }}
            />
            <div className="absolute inset-y-0 w-0.5 bg-ink" style={{ left: `${(3 / TRACK_S) * 100}%` }} />
          </div>
          <p className="absolute bottom-full right-0 mb-1 font-mono text-[20px] font-bold leading-none tabular-nums text-ink">{t.toFixed(1)} s</p>
        </div>

        <div className="mt-4 min-h-[128px]">
          {phase === 'running' && (
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => setPhase('broke')} className="tl-btn bg-peach">
                Offer 10% off
              </button>
              <p className="text-[14px] text-ink-2">Or leave the button alone.</p>
            </div>
          )}
          {phase === 'held' && (
            <div className="blog-fade-up">
              <p className="w-fit max-w-[88%] border-2 border-ink bg-sheet px-3.5 py-2.5 text-[16px] leading-snug text-ink">
                “Okay. It’s more than we had in mind. What would change if we went to two years?”
              </p>
              <p className="mt-2.5 text-[14px] leading-snug text-ink-2">
                They filled it, and they opened with something you can trade. It will not always go this well. It never does if you speak first.
              </p>
            </div>
          )}
          {phase === 'broke' && (
            <p className="blog-fade-up border-2 border-ink bg-sheet p-3.5 text-[15px] leading-snug text-ink">
              You gave away <strong>$6,000 after {t.toFixed(1)} seconds</strong>. The buyer had not said anything yet.
            </p>
          )}
          {(phase === 'held' || phase === 'broke') && (
            <button type="button" onClick={() => setPhase('running')} className="tl-btn tl-btn-sm mt-4">
              Say it again
            </button>
          )}
        </div>
      </div>
    </Figure>
  )
}
