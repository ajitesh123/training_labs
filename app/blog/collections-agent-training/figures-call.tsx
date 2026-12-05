'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// four hard moments: the weak reply, the strong reply, and why
// ------------------------------------------------------------------------------
type Moment = 'hardship' | 'dispute' | 'stop' | 'wrong'
type Version = 'weak' | 'strong'

type Reply = { line: string; stamp: string; why: string }
type Scene = { label: string; caller: string; rule: string; weak: Reply; strong: Reply }

const SCENES: Record<Moment, Scene> = {
  hardship: {
    label: 'I lost my job',
    caller: '“I lost my job last month. I can’t pay this.”',
    rule: 'No single rule; this is where most promises to pay are won or lost.',
    weak: {
      line: '“Everyone has problems right now. The full balance is still due by Friday.”',
      stamp: 'Call ends',
      why: 'The agent argues with the story instead of using it. The consumer hangs up with no plan, and the next call starts colder.',
    },
    strong: {
      line: '“I’m sorry to hear that. Let’s look at what is realistic. What could you put toward this each month without missing rent or food?”',
      stamp: 'Plan offered',
      why: 'Empathy in one sentence, then a question that moves to numbers. The consumer names an amount they can keep paying.',
    },
  },
  dispute: {
    label: 'This isn’t my debt',
    caller: '“That’s not my debt. I never had that card.”',
    rule: 'Not-owed complaints were 40.8% of CFPB debt collection complaints in 2025.',
    weak: {
      line: '“Our records show it’s yours, so I need a payment today to stop this going further.”',
      stamp: 'Complaint risk',
      why: 'The agent pushes for payment on a debt the consumer has just disputed, and hints at consequences.',
    },
    strong: {
      line: '“Thanks for telling me. I’ll record that you dispute it. The notice we sent explains how to dispute it in writing and by when. Would you like it resent?”',
      stamp: 'Dispute logged',
      why: 'The dispute is captured, the next step is clear, and the agent stops asking for money.',
    },
  },
  stop: {
    label: 'Stop calling me',
    caller: '“Stop calling my phone. I mean it.”',
    rule: 'Regulation F §1006.14(h): do not use a medium the person asked you not to use.',
    weak: {
      line: '“I have to keep calling until the account is resolved.”',
      stamp: 'Rule broken',
      why: 'The person has asked the collector not to use the phone. Calling again breaks the medium rule.',
    },
    strong: {
      line: '“Understood. I’ll note that you don’t want phone calls about this. Is mail or email better for you?”',
      stamp: 'Channel noted',
      why: 'The request is honored and recorded, and the agent offers another channel instead of ending contact by accident.',
    },
  },
  wrong: {
    label: 'Someone else answers',
    caller: '“Jordan’s not here. Who is this? I’m his roommate.”',
    rule: 'Regulation F §1006.6(d) limits what a collector may tell anyone other than the consumer.',
    weak: {
      line: '“I’m calling about Jordan’s overdue store card. Can you ask him to call us back about it?”',
      stamp: 'Debt disclosed',
      why: 'The agent tells a third party that Jordan has a debt in collection.',
    },
    strong: {
      line: '“I’m trying to reach Jordan Lee. Is there a better time to call back?”',
      stamp: 'Nothing shared',
      why: 'The agent gets what they need, a time to call back, and says nothing about the debt.',
    },
  },
}

export function HardMomentPlayer() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [moment, setMoment] = useState<Moment>('hardship')
  const [version, setVersion] = useState<Version>('strong')
  const live = useReplay(inView, `${moment}-${version}`)
  const scene = SCENES[moment]
  const reply = scene[version]
  const good = version === 'strong'

  return (
    <Figure
      title="Four moments that go wrong on collection calls: compare the weak reply and the strong one"
      caption="Example lines written for this post. They show the shape of a good reply, not approved scripts: have your compliance team approve wording for your accounts and markets."
      source="12 CFR 1006.6 and 1006.14 (eCFR, December 2026); CFPB complaint shares via Answered (July 2026)."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Moment>
            label="Choose a moment"
            value={moment}
            onChange={setMoment}
            options={(Object.keys(SCENES) as Moment[]).map((k) => ({ value: k, label: SCENES[k].label }))}
          />
          <Segmented<Version>
            label="Weak or strong reply"
            value={version}
            onChange={setVersion}
            options={[
              { value: 'weak', label: 'Weak reply' },
              { value: 'strong', label: 'Strong reply' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <div className="max-w-[85%] border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-1 text-[10px] text-ink-2">Consumer</p>
            <p className="text-[15px] leading-snug text-ink">{scene.caller}</p>
          </div>
          <div
            className={`ml-auto max-w-[90%] border-2 border-ink p-3 ${good ? 'bg-mint shadow-[5px_5px_0_var(--color-ink)]' : 'bg-peach'}`}
          >
            <div className="mb-1 flex items-start justify-between gap-3">
              <p className="tl-mono text-[10px] text-ink-2">Agent</p>
              <span
                className={`tl-stamp text-[10px] ${good ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(live, 0.9, good ? '-5deg' : '4deg')}
              >
                {reply.stamp}
              </span>
            </div>
            <p className="text-[15.5px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.1)}>
              {reply.line}
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="border-2 border-dashed border-ink bg-sheet p-3">
            <p className="tl-mono mb-1 text-[10px] text-ink-2">Why it {good ? 'works' : 'fails'}</p>
            <p className="text-[13.5px] leading-relaxed text-ink">{reply.why}</p>
          </div>
          <div className="border-2 border-dashed border-ink bg-sheet p-3">
            <p className="tl-mono mb-1 text-[10px] text-ink-2">The rule behind it</p>
            <p className="text-[13.5px] leading-relaxed text-ink">{scene.rule}</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
