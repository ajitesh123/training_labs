'use client'

import { CountUp, Figure, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// what pulls a skill out of the classroom: four crates, four distances
// ------------------------------------------------------------------------------
const PULLS = [
  { label: 'Someone coaches you on it', rho: 0.54, n: '4 studies, 615 people', fill: 'bg-butter' },
  { label: 'Colleagues back you up', rho: 0.35, n: '9 studies, 1,193 people', fill: 'bg-sky' },
  { label: 'Your manager is supportive', rho: 0.31, n: '18 studies, 3,096 people', fill: 'bg-sky' },
  { label: 'You’ll be in trouble if you don’t', rho: 0.21, n: '3 studies, 579 people', fill: 'bg-peach' },
]

export function TransferPull() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)

  return (
    <Figure
      title="What drags a new skill from the course to the job"
      caption="Distance is the corrected correlation between each kind of support and using the training at work, from 0 (no link) to 1 (a perfect one). These are links, not proof of cause, and the coaching figure rests on only four studies."
      source="Reinhold, Gegenfurtner and Lewalter, International Journal of Training and Development, 2018, Table 1."
    >
      <div ref={ref}>
        <div className="mb-2 flex justify-between">
          <span className="tl-mono border-2 border-ink bg-sheet px-2 py-1 text-[11px] font-semibold text-ink">The course</span>
          <span className="tl-mono border-2 border-ink bg-mint px-2 py-1 text-[11px] font-semibold text-ink">Real calls</span>
        </div>
        <ol className="space-y-4">
          {PULLS.map((p, i) => (
            <li key={p.label}>
              <p className="mb-1 text-[15px] font-semibold leading-snug text-ink">
                {p.label} <span className="whitespace-nowrap text-[12.5px] font-normal text-ink-2">({p.n})</span>
              </p>
              <div className="relative h-14 border-2 border-ink bg-paper">
                <div
                  className="absolute left-0 top-1/2 border-t-[3px] border-dashed border-ink/40 transition-[width] duration-[1400ms] ease-out motion-reduce:transition-none"
                  style={{ width: inView ? `${p.rho * 100}%` : '0%', transitionDelay: `${i * 260}ms` }}
                />
                <div className="absolute right-0 top-0 h-full w-2 bg-mint" />
                <div
                  className="absolute inset-y-1 left-1 right-[70px] transition-transform duration-[1400ms] ease-[cubic-bezier(0.3,0.7,0.3,1)] motion-reduce:transition-none"
                  style={{ transform: `translateX(${inView ? p.rho * 100 : 0}%)`, transitionDelay: `${i * 260}ms` }}
                >
                  <Crate value={p.rho} on={inView} fill={p.fill} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}

function Crate({ value, on, fill }: { value: number; on: boolean; fill: string }) {
  return (
    <div className={`relative flex h-full w-[62px] items-center justify-center border-2 border-ink ${fill}`}>
      <span className="absolute inset-x-0 top-[5px] border-t-2 border-ink/30" />
      <span className="absolute inset-x-0 bottom-[5px] border-t-2 border-ink/30" />
      <CountUp value={value} start={on} durationMs={1400} format={(n) => n.toFixed(2).replace(/^0/, '')} className="font-mono text-[18px] font-bold text-ink" />
    </div>
  )
}
