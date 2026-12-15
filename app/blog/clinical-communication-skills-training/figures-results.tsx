'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// "what did you see?": four replies, three checks, and what the patient thinks
// ------------------------------------------------------------------------------
type Reply = { say: string; thinks: string; marks: [boolean, boolean, boolean] }

const CHECKS = ['True, and yours to say', 'Says who and when', 'Finds the worry']
const REPLIES: Reply[] = [
  { say: '“I’m not allowed to tell you.”', thinks: 'She saw something bad.', marks: [true, false, false] },
  { say: '“It all looks fine to me!”', thinks: 'Great. I can skip the follow-up, then.', marks: [false, false, false] },
  { say: '“Your doctor will be in touch.”', thinks: 'When? And what if nobody calls?', marks: [true, false, false] },
  {
    say: '“I take the pictures and a radiologist reads them. It should be in your portal by Thursday, maybe before your doctor calls. Is there something you’re worried it might be?”',
    thinks: 'Thursday. Okay. And yes, there is. My sister had the same scan.',
    marks: [true, true, true],
  },
]

export function ResultsReply() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [pick, setPick] = useState(0)
  const step = useStepper(inView, 5, 420, String(pick))
  const r = REPLIES[pick]

  return (
    <Figure
      title="The scan is over. The patient sits up and asks. Pick your reply"
      caption="The patient is invented and the three checks are ours. What you may say about findings depends on your job, your state or country, and your department’s policy."
    >
      <div ref={ref}>
        <p className="mr-auto w-fit border-2 border-ink bg-sky px-4 py-2.5 text-[20px] font-semibold leading-snug text-ink sm:text-[24px]">“So, what did you see?”</p>
        <div role="group" aria-label="Your reply" className="mt-4 space-y-2">
          {REPLIES.map((x, i) => (
            <button
              key={x.say}
              type="button"
              aria-pressed={pick === i}
              onClick={() => setPick(i)}
              className={`ml-auto block w-[94%] cursor-pointer border-2 border-ink px-3.5 py-2.5 text-left text-[15px] leading-snug text-ink transition-colors ${
                pick === i ? 'bg-butter font-semibold' : 'bg-sheet hover:bg-paper'
              }`}
            >
              {x.say}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1.05fr_1fr]">
          <div className="border-2 border-dashed border-ink bg-paper p-3.5">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">What they think next</p>
            <p key={pick} className="blog-fade-up mt-1 min-h-[52px] text-[17px] font-semibold leading-snug text-ink">
              {r.thinks}
            </p>
          </div>
          <ul className="border-2 border-ink bg-sheet">
            {CHECKS.map((c, i) => {
              const shown = step > i + 1
              return (
                <li key={c} className="flex items-center justify-between gap-3 border-t-2 border-ink px-3.5 py-2 text-[14px] leading-tight text-ink first:border-t-0">
                  {c}
                  <span
                    className={`w-[46px] shrink-0 border-2 border-ink py-0.5 text-center font-mono text-[12px] font-bold text-ink transition-[opacity,scale] duration-200 motion-reduce:transition-none ${
                      r.marks[i] ? 'bg-mint' : 'bg-peach'
                    } ${shown ? 'scale-100 opacity-100' : 'scale-150 opacity-0'}`}
                  >
                    {r.marks[i] ? 'Yes' : 'No'}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Figure>
  )
}
