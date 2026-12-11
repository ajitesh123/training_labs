'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { plan } from './content'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// rupee amounts: digits, lakh form and the spoken words
// ------------------------------------------------------------------------------
// Hindi number words for 1 to 10 and multiples of 5 up to 95: every value the slider can produce.
const WORDS: Record<number, [string, string]> = {
  1: ['ek', 'एक'],
  2: ['do', 'दो'],
  3: ['teen', 'तीन'],
  4: ['chaar', 'चार'],
  5: ['paanch', 'पाँच'],
  6: ['chhah', 'छह'],
  7: ['saat', 'सात'],
  8: ['aath', 'आठ'],
  9: ['nau', 'नौ'],
  10: ['das', 'दस'],
  15: ['pandrah', 'पंद्रह'],
  20: ['bees', 'बीस'],
  25: ['pachchees', 'पच्चीस'],
  30: ['tees', 'तीस'],
  35: ['paintees', 'पैंतीस'],
  40: ['chaalees', 'चालीस'],
  45: ['paintaalees', 'पैंतालीस'],
  50: ['pachaas', 'पचास'],
  55: ['pachpan', 'पचपन'],
  60: ['saath', 'साठ'],
  65: ['painsath', 'पैंसठ'],
  70: ['sattar', 'सत्तर'],
  75: ['pachhattar', 'पचहत्तर'],
  80: ['assi', 'अस्सी'],
  85: ['pachaasi', 'पचासी'],
  90: ['nabbe', 'नब्बे'],
  95: ['pachaanve', 'पचानवे'],
}

function spoken(n: number, script: 0 | 1): string {
  const lakh = Math.floor(n / 100000)
  const thousand = Math.round((n % 100000) / 1000)
  const unit = script === 0 ? ['lakh', 'hazaar'] : ['लाख', 'हज़ार']
  const parts: string[] = []
  if (lakh > 0) parts.push(`${WORDS[lakh][script]} ${unit[0]}`)
  if (thousand > 0) parts.push(`${WORDS[thousand][script]} ${unit[1]}`)
  return parts.join(' ')
}

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`
const shortForm = (n: number) =>
  n >= 100000 ? `${Number((n / 100000).toFixed(2))} lakh` : `${n / 1000} hazaar`

type Months = '6' | '12' | '24'

export function RupeeDrill() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [amount, setAmount] = useState(120000)
  const [months, setMonths] = useState<Months>('12')
  const emi = amount / Number(months)

  return (
    <Figure
      title="Say the fee the way the customer counts it: drag the amount"
      caption="Example amounts. The EMI is the amount divided by the months, with no interest or processing fee, so it is a drill, not a quote. Hindi words are shown for every amount the slider can reach."
    >
      <div ref={ref} className="grid gap-5 lg:grid-cols-[1fr_1.25fr]">
        <div className="space-y-4">
          <SliderField label="Fee or premium" value={amount} min={25000} max={1000000} step={5000} onChange={setAmount} format={inr} />
          <div className="grid grid-cols-2 gap-2">
            <div className="border-2 border-ink bg-paper p-2.5">
              <p className="tl-mono text-[9.5px] font-semibold text-ink-2">Western digits</p>
              <p className="font-mono text-base font-bold text-ink-2">{amount.toLocaleString('en-US')}</p>
              {amount >= 100000 ? (
                <span className="tl-stamp mt-1.5 text-[8.5px] text-stamp-red" style={stampStyle(inView, 0.6, '-4deg')}>
                  Easy to misread
                </span>
              ) : (
                <span className="tl-mono mt-1.5 block text-[9px] font-semibold text-ink-2">Same below 1 lakh</span>
              )}
            </div>
            <div className="border-2 border-ink bg-sheet p-2.5">
              <p className="tl-mono text-[9.5px] font-semibold text-ink-2">Indian digits</p>
              <p className="font-mono text-base font-bold text-ink">{amount.toLocaleString('en-IN')}</p>
              <span className="tl-stamp mt-1.5 text-[8.5px] text-stamp-green" style={stampStyle(inView, 1, '4deg')}>
                Write it like this
              </span>
            </div>
          </div>
          <div className="border-2 border-ink bg-paper p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <p className="tl-mono text-[10px] font-semibold text-ink-2">Monthly EMI</p>
              <Segmented<Months>
                label="EMI months"
                value={months}
                onChange={setMonths}
                options={[
                  { value: '6', label: '6 mo' },
                  { value: '12', label: '12 mo' },
                  { value: '24', label: '24 mo' },
                ]}
              />
            </div>
            <p className="text-sm text-ink-2">
              <CountUp value={emi} start={inView} format={inr} className="font-mono text-xl font-bold text-ink" /> har
              mahine, {months} mahine
            </p>
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Short form</p>
            <p className="font-mono text-2xl font-bold text-ink">{shortForm(amount)}</p>
          </div>
          <div className="border-2 border-ink bg-butter p-3 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Say it (Hinglish)</p>
            <p key={amount} className="blog-fade-up text-xl font-semibold text-ink">
              “{spoken(amount, 0)}”
            </p>
          </div>
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Write it (Devanagari)</p>
            <p lang="hi" key={`d${amount}`} className="blog-fade-up text-xl text-ink">
              {spoken(amount, 1)}
            </p>
          </div>
          <p className="border-2 border-dashed border-ink bg-paper p-2.5 text-xs text-ink-2">
            Say the amount once, in the customer’s form, then send it in digits on WhatsApp or SMS so nobody does the
            maths twice.
          </p>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// practice minutes for the four-week plan
// ------------------------------------------------------------------------------
const CALL_MIN = 5

export function PracticeMinutes() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [reps, setReps] = useState(10)
  const [minutes, setMinutes] = useState(15)
  const [days, setDays] = useState(20)
  const total = reps * minutes * days
  const share = (total / plan.minutes) * 100
  const callsPerRep = (minutes * days) / CALL_MIN

  return (
    <Figure
      title="How many practice minutes does a month of the plan use?"
      caption={`Example inputs: 10 reps, 15 minutes a day, 20 working days. A practice call is counted as ${CALL_MIN} minutes. The plan line is Tough Tongue AI’s ${plan.name} plan (${plan.minutes.toLocaleString('en-US')} minutes and ${plan.seats} seats for $${plan.monthly} a month, December 2026); peer role play with a colleague uses no paid minutes at all.`}
      source="toughtongueai.com/pricing, read December 2026."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Reps practicing" value={reps} min={1} max={50} step={1} onChange={setReps} format={(n) => `${n}`} />
          <SliderField label="Minutes a day" value={minutes} min={5} max={30} step={5} onChange={setMinutes} format={(n) => `${n} min`} />
          <SliderField label="Practice days a month" value={days} min={10} max={26} step={1} onChange={setDays} format={(n) => `${n} days`} />
        </div>
        <div className="border-2 border-ink bg-paper p-4">
          <p className="tl-mono text-[10px] font-semibold text-ink-2">Team minutes a month</p>
          <CountUp value={total} start={inView} className="block font-mono text-4xl font-bold text-ink" />
          <p className="mb-4 text-sm text-ink-2">
            About <CountUp value={callsPerRep} start={inView} className="font-semibold text-ink" /> five-minute practice calls
            per rep
          </p>
          <div className="relative h-6 border-2 border-ink bg-sheet">
            <div
              className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${
                share > 100 ? 'bg-peach' : 'bg-mint'
              }`}
              style={{ width: inView ? `${Math.min(share, 100)}%` : '0%' }}
            />
          </div>
          <p className="tl-mono mt-2 text-[10px] text-ink-2">
            {share > 100
              ? `${(total - plan.minutes).toLocaleString('en-US')} minutes over the plan’s ${plan.minutes.toLocaleString('en-US')} · extra minutes billed at $0.10`
              : `${Math.round(share)}% of ${plan.minutes.toLocaleString('en-US')} plan minutes`}
            {reps > plan.seats ? ` · more than ${plan.seats} seats` : ''}
          </p>
        </div>
      </div>
    </Figure>
  )
}
