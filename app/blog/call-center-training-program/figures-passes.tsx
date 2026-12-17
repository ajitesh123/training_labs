'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// one call, five passes: the trainer hands over one job at a time
// ------------------------------------------------------------------------------
type Owner = 'trainer' | 'you'
type Pass = { name: string; talk: Owner; type: Owner; sheet: boolean; twist: boolean; how: string }

const PASSES: Pass[] = [
  { name: 'Watch', talk: 'trainer', type: 'trainer', sheet: true, twist: false, how: 'See and hear one good call, all the way to the note. Stop it whenever you like.' },
  { name: 'Type', talk: 'trainer', type: 'you', sheet: true, twist: false, how: 'The trainer talks to the caller. You only drive the screen, so you can think about one thing.' },
  { name: 'Talk', talk: 'you', type: 'trainer', sheet: true, twist: false, how: 'Now swap. You say every word and the trainer drives the screen.' },
  { name: 'Both', talk: 'you', type: 'you', sheet: false, twist: false, how: 'The whole call, and the cheat sheet goes in a drawer. Repeat until five in a row are right.' },
  { name: 'Twist', talk: 'you', type: 'you', sheet: false, twist: true, how: 'Same call, worse day. They are angry, they have no order number, or a child is shouting.' },
]

export function FivePasses() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const auto = useStepper(inView, PASSES.length - 1, 1700, 'passes')
  const [picked, setPicked] = useState<number | null>(null)
  const at = picked ?? auto
  const pass = PASSES[at]

  return (
    <Figure
      title="One call, five passes. Who does what?"
      caption="Watching, then doing one part, then doing the whole call comes from the simulation study below. The swap and the twist are our additions."
    >
      <div ref={ref}>
        <div role="group" aria-label="Pass" className="grid grid-cols-5 border-2 border-ink">
          {PASSES.map((p, i) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={at === i}
              onClick={() => setPicked(i)}
              className={`cursor-pointer border-r-2 border-ink px-0.5 py-2 text-center font-mono text-[14px] font-bold text-ink transition-colors duration-300 last:border-r-0 sm:text-[16px] ${
                at === i ? 'bg-ink text-sheet' : i < at ? 'bg-mint' : 'bg-sheet hover:bg-butter'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
          <Job label="Talking to the caller" owner={pass.talk} />
          <Job label="Working the screen" owner={pass.type} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4">
          <Flag on={pass.sheet} yes="Cheat sheet on the desk" no="Cheat sheet in the drawer" fill="bg-paper" />
          <Flag on={pass.twist} yes="Something goes wrong" no="A normal caller" fill="bg-peach" />
        </div>
        <p key={pass.name} className="blog-fade-up mt-3 min-h-[66px] text-[15.5px] leading-snug text-ink sm:min-h-[44px]">
          {pass.how}
        </p>
      </div>
    </Figure>
  )
}

/** A two-sided slider: the marker moves from the trainer's side to yours. */
function Job({ label, owner }: { label: string; owner: Owner }) {
  const mine = owner === 'you'
  return (
    <div className="border-2 border-ink bg-paper p-2.5 sm:p-3.5">
      <p className="min-h-[38px] text-[15px] font-semibold leading-tight text-ink sm:min-h-0">{label}</p>
      <div className="relative mt-2 h-11 border-2 border-ink bg-sheet">
        <span
          className={`absolute inset-y-0 w-1/2 transition-[left,background-color] duration-500 ease-[cubic-bezier(0.3,1.3,0.5,1)] motion-reduce:transition-none ${mine ? 'left-1/2 bg-butter' : 'left-0 bg-sky'}`}
        />
        <span className="relative grid h-full grid-cols-2 items-center text-center text-[14px] font-semibold text-ink sm:text-[15px]">
          <span className={mine ? 'opacity-45' : ''}>Trainer</span>
          <span className={mine ? '' : 'opacity-45'}>You</span>
        </span>
      </div>
    </div>
  )
}

function Flag({ on, yes, no, fill }: { on: boolean; yes: string; no: string; fill: string }) {
  return (
    <p className={`border-2 border-ink px-2.5 py-2 text-[14.5px] font-semibold leading-tight text-ink transition-colors duration-500 ${on ? fill : 'border-dashed bg-transparent'}`}>
      {on ? yes : no}
    </p>
  )
}
