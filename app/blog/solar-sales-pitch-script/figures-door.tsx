'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the door: one opener, five replies, and where each one should end
// ------------------------------------------------------------------------------
const OPENER = [
  'Hi, I’m Sam with BrightRoof Solar. We’re a private solar company, not the utility. Here’s my badge.',
  'We’re finishing a job on Elm Street. Do you own the home?',
  'Quick question and I’ll go: roughly what does your electric bill run in a summer month?',
]

type BranchId = 'not' | 'price' | 'rent' | 'partner' | 'credit'
type Branch = { id: BranchId; label: string; says: string; reply: string; goal: string; why: string }

const BRANCHES: Branch[] = [
  {
    id: 'not',
    label: 'Not interested',
    says: '“Not interested, thanks.”',
    reply:
      '“That’s fair. Is it the roof, the cost, or have you looked before? … Thanks for telling me. Here’s my card with our license number, in case that changes.”',
    goal: 'Leave well',
    why: 'A calm exit keeps the street open for the next door. Arguing on the porch gets you remembered for the wrong reason.',
  },
  {
    id: 'price',
    label: 'How much is it?',
    says: '“Just tell me what it costs.”',
    reply:
      '“Honest answer: EnergySage’s average for a home system is about $31,000 before incentives, and smaller homes need far less. Your bill decides it, so I’d rather show you your number than guess out here. Does Saturday at 10 work?”',
    goal: 'Book the table',
    why: 'Give a real range with its source, then move to the appointment. A savings figure guessed at the door is one you will have to defend at the table.',
  },
  {
    id: 'rent',
    label: 'We rent',
    says: '“We rent this place.”',
    reply: '“Then it’s your landlord’s decision, and I won’t take more of your time. Have a good evening.”',
    goal: 'Disqualify',
    why: 'Only the owner can sign. Ten minutes with a renter is ten minutes taken from the next door.',
  },
  {
    id: 'partner',
    label: 'Ask my partner',
    says: '“I’d have to talk to my partner.”',
    reply:
      '“Good, it should be a two-person decision. When are you both home? I’ll bring the numbers so you can pick them apart together.”',
    goal: 'Both at the table',
    why: 'A kitchen table with one of two owners tends to end in “we’ll think about it”. Book the time when both are there.',
  },
  {
    id: 'credit',
    label: 'The tax credit thing?',
    says: '“Is this the 30% tax credit thing?”',
    reply:
      '“No. The federal homeowner credit ended for systems installed after December 31, 2025. If anyone at your door says otherwise, ask them to show it on IRS.gov.”',
    goal: 'Truth first',
    why: 'The honest answer costs nothing at the door and buys the trust you need at the table.',
  },
]

export function DoorBranches() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [id, setId] = useState<BranchId>('price')
  const opener = useStepper(inView, OPENER.length, 650, 'opener')
  const live = useReplay(inView && opener >= OPENER.length, id)
  const b = BRANCHES.find((x) => x.id === id) ?? BRANCHES[0]

  return (
    <Figure
      title="One opener, five replies: pick what the homeowner says"
      caption="An example door script written for this guide. The company and rep are made up. The $31,000 figure is EnergySage’s national average for a typical 12 kW system before incentives, updated December 18, 2026."
      source="EnergySage Marketplace data (December 2026); IRS, Residential Clean Energy Credit (read December 2026)."
    >
      <div ref={ref}>
        <ol className="mb-4 space-y-1.5">
          {OPENER.map((line, i) => (
            <li key={line} className="grid grid-cols-[52px_1fr] items-start gap-2 border-2 border-ink bg-paper px-2.5 py-2">
              <p className="tl-mono pt-0.5 text-[10px] font-bold text-ink-2">Rep {i + 1}</p>
              <p className="tl-line text-[13.5px] leading-snug text-ink" style={printStyle(opener >= i + 1, 0)}>
                {line}
              </p>
            </li>
          ))}
        </ol>

        <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">The homeowner says</p>
        <div className="mb-4">
          <Segmented<BranchId>
            label="Homeowner reply"
            value={id}
            onChange={setId}
            options={BRANCHES.map((x) => ({ value: x.id, label: x.label }))}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_1.5fr]">
          <div className="self-start border-2 border-ink bg-peach p-3">
            <p className="tl-mono mb-1 text-[10px] font-bold text-ink-2">Homeowner</p>
            <p className="text-[15px] font-semibold leading-snug text-ink">{b.says}</p>
          </div>
          <div className="border-2 border-ink bg-sheet p-3 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-1 text-[10px] font-bold text-ink-2">Rep</p>
            <p className="tl-line text-[15px] font-semibold leading-snug text-ink" style={printStyle(live, 0.1)}>
              {b.reply}
            </p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <span className="tl-stamp text-stamp-green" style={stampStyle(live, 0.9, '-4deg')}>
                {b.goal}
              </span>
              <p className={`text-[12px] leading-snug text-ink-2 transition-opacity duration-500 ${live ? 'opacity-100' : 'opacity-0'}`}>
                {b.why}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
