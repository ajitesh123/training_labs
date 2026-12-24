'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { type DrillId, drillById } from './data'
import { hlStyle, printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// clip to drill: play a real-call clip turn by turn, mark the moment, name the drill
// ------------------------------------------------------------------------------
type ClipId = 'price' | 'discovery' | 'nextStep'
type Turn = { who: 'Buyer' | 'Rep'; line: string; moment?: boolean }

const CLIPS: Record<ClipId, { turns: Turn[]; drill: DrillId; why: string }> = {
  price: {
    turns: [
      { who: 'Buyer', line: '“Okay. And what does this cost?”' },
      { who: 'Rep', line: '“For your team, it’s $2,400 a year.”' },
      { who: 'Buyer', line: '“Hm.”' },
      { who: 'Rep', line: '“But I can do $1,900 if you sign this month.”', moment: true },
      { who: 'Buyer', line: '“Let me think about it.”' },
    ],
    drill: 'priceStop',
    why: 'The discount came after one syllable of silence. Nobody asked for it.',
  },
  discovery: {
    turns: [
      { who: 'Rep', line: '“What made you take this call?”' },
      { who: 'Buyer', line: '“Our new hires take too long to get going.”' },
      { who: 'Rep', line: '“Got it. So our platform has three modules…”', moment: true },
      { who: 'Buyer', line: '“Right. We have something like that already.”' },
    ],
    drill: 'twoDown',
    why: 'The rep pitched after the first answer. The real problem was at least one question deeper.',
  },
  nextStep: {
    turns: [
      { who: 'Buyer', line: '“This looks good. Send me something and I’ll look at it.”' },
      { who: 'Rep', line: '“Sure, I’ll send the deck today.”', moment: true },
      { who: 'Buyer', line: '“Great, thanks.”' },
      { who: 'Rep', line: '“Thanks for your time!”' },
    ],
    drill: 'nextStep',
    why: 'A good call ended with no date, no attendees and no decision to make.',
  },
}

const TURN_S = 0.75

export function ClipToDrill() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [clip, setClip] = useState<ClipId>('price')
  const live = useReplay(inView, clip)
  const { turns, drill, why } = CLIPS[clip]
  const d = drillById(drill)
  const markAt = 0.3 + turns.length * TURN_S
  const pop = (at: number) => ({ opacity: 0, ...(live ? { animation: `tl-pop 0.35s ${at}s ease-out forwards` } : {}) })

  return (
    <Figure
      title="From a call clip to this week’s drill: find the moment, then name the drill"
      caption="Example clips written for this post. In your meeting, use 60 seconds of a real call from the past week, stopped just after the moment."
    >
      <div ref={ref}>
        <Segmented<ClipId>
          label="Example clip"
          value={clip}
          onChange={setClip}
          options={[
            { value: 'price', label: 'Clip 1: price' },
            { value: 'discovery', label: 'Clip 2: discovery' },
            { value: 'nextStep', label: 'Clip 3: wrap-up' },
          ]}
        />
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <ol className="space-y-2 border-2 border-ink bg-paper p-3">
            {turns.map((t, i) => (
              <li key={`${clip}-${i}`} className="grid grid-cols-[3.2rem_1fr] items-start gap-2" style={pop(0.3 + i * TURN_S)}>
                <span className={`tl-mono border-2 border-ink px-1 py-0.5 text-center text-[10px] font-bold ${t.who === 'Buyer' ? 'bg-peach' : 'bg-sky'}`}>
                  {t.who}
                </span>
                <p className="text-[14px] leading-snug text-ink">
                  {t.moment ? (
                    <span className="tl-mark" style={hlStyle(live, markAt)}>
                      {t.line}
                    </span>
                  ) : (
                    t.line
                  )}
                  {t.moment && (
                    <span className="tl-mono ml-2 bg-ink px-1.5 py-0.5 text-[9.5px] font-bold text-sheet" style={pop(markAt + 0.4)}>
                      The moment
                    </span>
                  )}
                </p>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-2 border-2 border-ink bg-sheet p-4 shadow-[5px_5px_0_var(--color-ink)]" style={pop(markAt + 0.9)}>
            <p className="text-[13px] leading-snug text-ink-2">{why}</p>
            <p className="tl-mono mt-1 text-[10.5px] font-bold text-ink-2">
              This week: drill {d.n} · {d.minutes} min
            </p>
            <p className="text-base font-semibold text-ink">{d.name}</p>
            <p className="border-t-2 border-ink pt-2 text-[13px] leading-snug text-ink">
              <span className="tl-mono mr-1.5 text-[10px] font-bold text-stamp-green">Pass mark</span>
              {d.pass}
            </p>
            <span className="tl-stamp mt-1 self-start text-stamp-green" style={stampStyle(live, markAt + 1.4, '-4deg')}>
              Keep 3 weeks
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// objection relay: three replies print in, the room votes, the stamps land
// ------------------------------------------------------------------------------
type Objection = 'cheaper' | 'sendInfo' | 'badTime'
type Reply = { who: string; line: string; pass: boolean; why: string }

const RELAY: Record<Objection, { buyer: string; replies: Reply[] }> = {
  cheaper: {
    buyer: '“We have a quote that’s 20% cheaper.”',
    replies: [
      { who: 'Rep A', line: '“We cost more because we’re better. Our support is the best in the market.”', pass: false, why: 'Defends before knowing what the quote covers' },
      { who: 'Rep B', line: '“Worth checking. What does their quote include that you’re comparing us on?”', pass: true, why: 'Asks what the objection means first' },
      { who: 'Rep C', line: '“I can probably match that if you sign this month.”', pass: false, why: 'Discounts in the first reply' },
    ],
  },
  sendInfo: {
    buyer: '“Just send me some information.”',
    replies: [
      { who: 'Rep A', line: '“Sure, I’ll email the deck right now.”', pass: false, why: 'Ends the call with no reason to talk again' },
      { who: 'Rep B', line: '“Our deck won’t explain it. Can I take ten minutes now instead?”', pass: false, why: 'Pushes past the request' },
      { who: 'Rep C', line: '“Happy to. So I send the right thing, is it pricing or how it fits your setup?”', pass: true, why: 'Says yes, then asks which thing matters' },
    ],
  },
  badTime: {
    buyer: '“Now isn’t a good time.”',
    replies: [
      { who: 'Rep A', line: '“Understood. Is later today better, or Thursday morning?”', pass: true, why: 'Respects the no and offers two times' },
      { who: 'Rep B', line: '“This will only take two minutes, I promise.”', pass: false, why: 'Ignores what the buyer said' },
      { who: 'Rep C', line: '“No problem, I’ll try you again sometime.”', pass: false, why: 'No time agreed' },
    ],
  },
}

export function ObjectionRelay() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [objection, setObjection] = useState<Objection>('cheaper')
  const [run, setRun] = useState(0)
  const live = useReplay(inView, `${objection}-${run}`)
  const { buyer, replies } = RELAY[objection]
  const voteAt = 0.5 + replies.length * 0.9

  return (
    <Figure
      title="An objection relay, turn by turn: three replies, one vote, one pass mark"
      caption="Example replies written for this post. The pass mark for the relay is the same every week: the first sentence is a question that finds out what the objection means."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Objection>
            label="Objection"
            value={objection}
            onChange={setObjection}
            options={[
              { value: 'cheaper', label: 'Cheaper quote' },
              { value: 'sendInfo', label: 'Send info' },
              { value: 'badTime', label: 'Bad time' },
            ]}
          />
          <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
            Replay
          </button>
        </div>
        <div className="border-2 border-ink bg-peach px-4 py-3">
          <p className="tl-mono text-[10.5px] font-bold text-ink-2">Buyer, on the board</p>
          <p className="text-[15px] font-semibold text-ink">{buyer}</p>
        </div>
        <div className="mt-3 space-y-2.5">
          {replies.map((r, i) => (
            <div
              key={`${objection}-${r.who}`}
              className={`grid gap-2 border-2 border-ink p-3 transition-colors duration-500 sm:grid-cols-[1fr_auto] sm:items-center ${
                r.pass && live ? 'bg-mint' : 'bg-sheet'
              }`}
              style={{ transitionDelay: r.pass && live ? `${voteAt}s` : '0s' }}
            >
              <div>
                <p className="tl-mono text-[10px] font-bold text-ink-2">
                  {r.who} · 30 seconds
                </p>
                <p className="text-[14px] leading-snug text-ink" style={printStyle(live, 0.3 + i * 0.9)}>
                  {r.line}
                </p>
                <p className="mt-1 text-[12px] text-ink-2" style={{ opacity: 0, ...(live ? { animation: `tl-pop 0.3s ${voteAt + 0.3}s ease-out forwards` } : {}) }}>
                  {r.why}
                </p>
              </div>
              <span
                className={`tl-stamp justify-self-start ${r.pass ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(live, voteAt + i * 0.2, r.pass ? '-5deg' : '4deg')}
              >
                {r.pass ? 'Pass' : 'Miss'}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-2">
          Then everyone in the room says the passing reply once, in their own words. That last step is the practice; the vote only picks the
          line.
        </p>
      </div>
    </Figure>
  )
}
