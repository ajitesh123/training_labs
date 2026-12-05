'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'
import { PLAN } from './content'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// size the pilot: minutes, rep hours, and whether it fits one plan
// ------------------------------------------------------------------------------
const WEEKS_PER_MONTH = 52 / 12

type Inputs = { reps: number; sessions: number; minutes: number }

const DEFAULTS: Inputs = { reps: 15, sessions: 2, minutes: 10 }

export function PilotSizer() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [i, setI] = useState<Inputs>(DEFAULTS)
  const set = (k: keyof Inputs) => (v: number) => setI((p) => ({ ...p, [k]: v }))

  const monthly = i.reps * i.sessions * i.minutes * WEEKS_PER_MONTH
  const repHours = (i.sessions * i.minutes * WEEKS_PER_MONTH) / 60
  const over = Math.max(0, monthly - PLAN.minutes)
  const extraSeats = Math.max(0, i.reps - PLAN.seats)
  const fits = over === 0 && extraSeats === 0
  const fill = Math.min(monthly / PLAN.minutes, 1.6)
  const live = useReplay(inView, `${fits}-${over > 0}-${extraSeats > 0}`)

  return (
    <Figure
      title="Size the pilot: how many practice minutes a month, and does it fit one plan?"
      caption={`Example inputs. A month is ${WEEKS_PER_MONTH.toFixed(2)} weeks. The dashed line is the ${PLAN.minutes.toLocaleString('en-US')} minutes a month in Tough Tongue AI’s Business plan ($${PLAN.price} a month, ${PLAN.seats} seats); extra minutes on that plan cost $${PLAN.extraPerMin.toFixed(2)} each. Other vendors price by seat or quote pilots on request.`}
      source="toughtongueai.com/pricing, read December 5, 2026."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Reps in the pilot" value={i.reps} min={3} max={40} step={1} onChange={set('reps')} format={(n) => `${n}`} />
          <SliderField label="Sessions per rep, per week" value={i.sessions} min={1} max={5} step={1} onChange={set('sessions')} format={(n) => `${n}`} />
          <SliderField label="Minutes per session" value={i.minutes} min={5} max={20} step={1} onChange={set('minutes')} format={(n) => `${n} min`} />
        </div>

        <div className="border-2 border-ink bg-paper p-5">
          <p className="tl-mono text-[10px] text-ink-2">Practice minutes a month</p>
          <CountUp value={monthly} start={inView} className="block font-mono text-4xl font-bold text-ink" />
          <p className="mb-4 text-[13px] text-ink-2">
            <CountUp value={repHours} start={inView} format={(n) => `${n.toFixed(1)} hours`} className="font-semibold text-ink" /> of practice per rep
            a month
          </p>

          <div className="relative mb-2 h-7 border-2 border-ink bg-sheet">
            <div
              className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${over ? 'bg-peach' : 'bg-mint'}`}
              style={{ width: inView ? `${(fill / 1.6) * 100}%` : '0%' }}
            />
            <span className="absolute inset-y-[-5px] border-l-2 border-dashed border-ink" style={{ left: `${(1 / 1.6) * 100}%` }} />
          </div>
          <div className="relative mb-4 h-4">
            <span className="tl-mono absolute -translate-x-1/2 whitespace-nowrap text-[9.5px] text-ink-2" style={{ left: `${(1 / 1.6) * 100}%` }}>
              Plan minutes
            </span>
          </div>

          <div className="flex min-h-[64px] flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink pt-3">
            <p className="max-w-[60%] text-[13px] leading-snug text-ink">
              {fits && 'Fits one Business plan, with minutes left to roll over.'}
              {!fits && over > 0 && (
                <>
                  Over the plan by <strong className="font-mono">{Math.round(over).toLocaleString('en-US')}</strong> minutes, about{' '}
                  <strong className="font-mono">${Math.round(over * PLAN.extraPerMin).toLocaleString('en-US')}</strong> extra.{' '}
                </>
              )}
              {extraSeats > 0 && `Needs ${extraSeats} more seat${extraSeats > 1 ? 's' : ''} than the plan’s ${PLAN.seats}.`}
            </p>
            <span
              className={`tl-stamp text-[11px] ${fits ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(live, 0.3, fits ? '-6deg' : '5deg')}
            >
              {fits ? 'Fits' : 'Resize'}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
