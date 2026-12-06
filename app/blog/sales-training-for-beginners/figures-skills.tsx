'use client'

import { useState } from 'react'
import { AnimatedBars, Figure, Segmented, StackedBar, useInView } from '@/components/blog/figures'
import { plan } from './content'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// feature, benefit, or the buyer's own words
// ------------------------------------------------------------------------------
type Product = 'software' | 'gym' | 'tutoring'
type Level = 'feature' | 'benefit' | 'tied'

const PRODUCTS: Record<Product, { label: string; said: string; lines: Record<Level, string> }> = {
  software: {
    label: 'Accounting software',
    said: '“Month-end eats my first three days. I’m matching invoices by hand.”',
    lines: {
      feature: '“It has automatic bank feeds and invoice matching.”',
      benefit: '“It matches invoices for you, so month-end takes hours instead of days.”',
      tied: '“You said month-end eats three days. The matching you do by hand is exactly what it automates, so you get those days back.”',
    },
  },
  gym: {
    label: 'Gym membership',
    said: '“I keep missing evening workouts because meetings run late.”',
    lines: {
      feature: '“We have 40 classes a week and open at 5 a.m.”',
      benefit: '“You can train before work, so late meetings never cancel a session.”',
      tied: '“You said late meetings keep killing your evenings. We open at 5, so your workout is done before anyone can book your time.”',
    },
  },
  tutoring: {
    label: 'Online tutoring',
    said: '“She understands it in class, then forgets it by the weekend.”',
    lines: {
      feature: '“Our tutors are certified and every session is recorded.”',
      benefit: '“Your daughter can replay any explanation before a test.”',
      tied: '“You said she forgets by the weekend. Every session is recorded, so she can rewatch the exact explanation on Sunday night.”',
    },
  },
}

const VERDICT: Record<Level, { reply: string; stamp: string; good: boolean }> = {
  feature: { reply: '“OK… so what?”', stamp: 'Feature dump', good: false },
  benefit: { reply: '“Maybe. Lots of people say that.”', stamp: 'Generic benefit', good: false },
  tied: { reply: '“That’s exactly my problem.”', stamp: 'Tied to the buyer', good: true },
}

export function BenefitTranslator() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [product, setProduct] = useState<Product>('software')
  const [level, setLevel] = useState<Level>('feature')
  const live = useReplay(inView, `${product}-${level}`)
  const p = PRODUCTS[product]
  const v = VERDICT[level]

  return (
    <Figure
      title="The same product, said three ways: which one does the buyer hear?"
      caption="Example lines written for this post. The point is the order: the buyer’s problem first, then the benefit in their words."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Product>
            label="Choose a product"
            value={product}
            onChange={setProduct}
            options={(Object.keys(PRODUCTS) as Product[]).map((k) => ({ value: k, label: PRODUCTS[k].label }))}
          />
          <Segmented<Level>
            label="How the seller says it"
            value={level}
            onChange={setLevel}
            options={[
              { value: 'feature', label: 'Feature' },
              { value: 'benefit', label: 'Benefit' },
              { value: 'tied', label: 'Their words' },
            ]}
          />
        </div>
        <div className="space-y-3">
          <div className="max-w-[85%] border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-1 text-[10px] text-ink-2">Buyer, two minutes earlier</p>
            <p className="text-[15px] leading-snug text-ink">{p.said}</p>
          </div>
          <div className={`ml-auto max-w-[90%] border-2 border-ink p-3 ${v.good ? 'bg-mint shadow-[5px_5px_0_var(--color-ink)]' : 'bg-sheet'}`}>
            <div className="mb-1 flex items-start justify-between gap-3">
              <p className="tl-mono text-[10px] text-ink-2">Seller</p>
              <span className={`tl-stamp text-[10px] ${v.good ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(live, 1, v.good ? '-5deg' : '4deg')}>
                {v.stamp}
              </span>
            </div>
            <p className="text-[15.5px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.1)}>
              {p.lines[level]}
            </p>
          </div>
          <div className="max-w-[85%] border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-1 text-[10px] text-ink-2">Buyer</p>
            <p className="text-[15px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.8)}>
              {v.reply}
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// where a one-day beginner course spends its time
// ------------------------------------------------------------------------------
// PTP "Sales - An Introduction" timetable, 09:30 to 16:30. The tea break is not timed.
const DAY = [
  { label: 'Teaching sessions', value: 240, colorClass: 'bg-sky' },
  { label: 'Role plays', value: 75, colorClass: 'bg-butter' },
  { label: 'Welcome and summary', value: 30, colorClass: 'bg-paper' },
  { label: 'Coffee and lunch', value: 75, colorClass: 'bg-peach' },
]

const planMinutes = plan.days * plan.calls * plan.minutes * plan.weeks

export function CourseDaySplit() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Figure
      title="One published beginner course day, minute by minute, and how much of it you spend selling"
      caption="Top: the timetable of PTP’s one-day Sales: An Introduction course. Bottom: example assumptions, not PTP data. If delegates role play in pairs, each sells for about half of the 75-minute block; in threes with an observer, about a third. The plan figure assumes three five-minute calls a day, five days a week, for four weeks."
      source="PTP, Sales: An Introduction, course page and timetable (read December 2026)."
    >
      <div ref={ref} className="space-y-6">
        <div>
          <p className="tl-mono mb-2 text-[10.5px] text-ink-2">The day, 09:30 to 16:30</p>
          <StackedBar segments={DAY} start={inView} format={(n) => `${Math.round(n)} min`} />
        </div>
        <div>
          <p className="tl-mono mb-3 text-[10.5px] text-ink-2">Minutes you spend selling out loud</p>
          <AnimatedBars
            format="int"
            items={[
              { label: 'Course role plays, in threes', value: 25 },
              { label: 'Course role plays, in pairs', value: 38 },
              { label: 'Four-week plan in this guide', value: planMinutes, highlight: true, note: '60 calls' },
            ]}
          />
        </div>
      </div>
    </Figure>
  )
}
