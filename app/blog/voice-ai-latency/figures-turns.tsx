'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// `tag` labels the block on the lane; `text` is the full line for the transcript.
type Block = { from: number; to: number; tag: string; text: string }
type Said = Block & { who: string }

const pos = (s: number, axis: number) => `${(s / axis) * 100}%`

/** One labeled lane of speech blocks on a shared time axis. */
function Lane({ who, blocks, axis, fill, on, overlaps = [] }: {
  who: string
  blocks: Block[]
  axis: number
  fill: string
  on: boolean
  overlaps?: Block[]
}) {
  return (
    <div className="grid grid-cols-[3.25rem_1fr] items-center gap-2">
      <span className="tl-mono text-[10px] font-semibold text-ink">{who}</span>
      <div className="relative h-9 border-2 border-ink bg-paper">
        {blocks.map((b, i) => (
          <div
            key={`${b.from}-${i}`}
            className={`absolute inset-y-0 origin-left overflow-hidden border-x-2 border-ink transition-transform duration-500 ease-out motion-reduce:transition-none ${fill}`}
            style={{
              left: pos(b.from, axis),
              width: pos(b.to - b.from, axis),
              transform: on ? 'scaleX(1)' : 'scaleX(0)',
              transitionDelay: on ? `${0.15 + b.from * 0.28}s` : '0s',
            }}
          >
            <span className="tl-mono absolute inset-0 hidden truncate px-1 pt-[9px] text-[9px] leading-none text-ink sm:block">{b.tag}</span>
          </div>
        ))}
        {overlaps.map((o) => (
          <div
            key={`o-${o.from}`}
            className="absolute inset-y-0 bg-stamp-red/35 transition-opacity duration-300"
            style={{ left: pos(o.from, axis), width: pos(o.to - o.from, axis), opacity: on ? 1 : 0, transitionDelay: on ? `${0.5 + o.from * 0.28}s` : '0s' }}
          />
        ))}
      </div>
    </div>
  )
}

function Ticks({ axis, step }: { axis: number; step: number }) {
  const n = Math.floor(axis / step)
  return (
    <div className="grid grid-cols-[3.25rem_1fr] gap-2">
      <span />
      <div className="tl-mono flex justify-between text-[9px] text-ink-2">
        {Array.from({ length: n + 1 }, (_, i) => (
          <span key={i}>{i * step} s</span>
        ))}
      </div>
    </div>
  )
}

/** The lines on the lanes, in time order, so they stay readable on small screens. */
function Transcript({ lines, on }: { lines: Said[]; on: boolean }) {
  const sorted = [...lines].sort((a, b) => a.from - b.from)
  return (
    <ol className="mt-3 space-y-1 border-t-2 border-dashed border-ink/30 pt-3">
      {sorted.map((l, i) => (
        <li
          key={`${l.who}-${l.from}`}
          className={`grid grid-cols-[2.75rem_2.25rem_1fr] gap-1.5 text-[12.5px] leading-snug ${on ? 'blog-fade-up' : 'opacity-0'}`}
          style={{ animationDelay: `${0.2 + i * 0.25}s` }}
        >
          <span className="tl-mono pt-0.5 text-[9.5px] text-ink-2">{l.from.toFixed(1)} s</span>
          <span className="tl-mono pt-0.5 text-[9.5px] font-semibold text-ink">{l.who}</span>
          <span className="text-ink">“{l.text}”</span>
        </li>
      ))}
    </ol>
  )
}

// ------------------------------------------------------------------------------
// the end-of-turn wait: cut-offs vs dead air
// ------------------------------------------------------------------------------
const SAY_A: Block = { from: 0, to: 1.6, tag: 'Part 1', text: 'We could do fifteen seats…' }
const SAY_B: Block = { from: 2.5, to: 4.6, tag: 'Part 2', text: '…if you match last year’s price.' }
const PAUSE = SAY_B.from - SAY_A.to
const REPLY = 1.7
const T_AXIS = 7
const MARKS = [
  { ms: 400, label: 'Vapi default', row: 0 },
  { ms: 600, label: 'Twilio minimum', row: 1 },
  { ms: 1000, label: 'Retell default', row: 0 },
]

export function EndpointFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [wait, setWait] = useState(700)
  const live = useReplay(inView, String(wait > PAUSE * 1000))
  const cut = wait < PAUSE * 1000
  const start = cut ? SAY_A.to + wait / 1000 : SAY_B.to + wait / 1000
  const ai: Block = { from: start, to: Math.min(start + REPLY, T_AXIS), tag: 'Reply', text: cut ? 'So fifteen seats, great…' : 'I can match it if you sign this month.' }
  const overlap = cut ? [{ from: start, to: Math.min(SAY_B.to, ai.to), tag: '', text: '' }] : []

  return (
    <Figure
      title="How long should the AI wait before it decides you have finished?"
      caption="Example sentence with a 0.9-second pause to think. The AI here starts talking after a fixed stretch of silence, the simple rule many systems use as one signal. Defaults marked under the slider are the out-of-the-box waits reported for each platform; vendors can tune them."
      source="Openbenchmarks via Telnyx (November 2026) for the Vapi and Retell defaults; Twilio ConversationRelay docs via Twilio’s blog (September 2026) for the 600 ms minimum."
    >
      <div ref={ref}>
        <div className="mb-5">
          <SliderField
            label="Silence the AI waits for"
            value={wait}
            min={200}
            max={2000}
            step={50}
            onChange={setWait}
            format={(n) => `${n} ms`}
          />
          <div className="relative mt-1 h-8">
            {MARKS.map((m) => (
              <span
                key={m.label}
                className="tl-mono absolute whitespace-nowrap border-l-2 border-ink pl-1 text-[8.5px] leading-tight text-ink-2"
                style={{ left: `${((m.ms - 200) / 1800) * 100}%`, top: m.row ? '14px' : '0' }}
              >
                {m.label}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <Lane who="You" blocks={[SAY_A, SAY_B]} axis={T_AXIS} fill="bg-sky" on={inView} />
          <Lane key={String(cut)} who="AI" blocks={[ai]} axis={T_AXIS} fill="bg-peach" on={live} overlaps={overlap} />
          <Ticks axis={T_AXIS} step={1} />
        </div>
        <Transcript
          key={`t-${cut}`}
          on={live}
          lines={[
            { ...SAY_A, who: 'You' },
            { ...SAY_B, who: 'You' },
            { ...ai, who: 'AI' },
          ]}
        />
        <div className="mt-5 grid items-center gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <div className="border-2 border-ink bg-paper px-3 py-2">
            <p className="tl-mono text-[9.5px] text-ink-2">Cut off mid-thought?</p>
            <p className={`font-mono text-lg font-bold ${cut ? 'text-stamp-red' : 'text-stamp-green'}`}>{cut ? 'Yes' : 'No'}</p>
          </div>
          <div className="border-2 border-ink bg-paper px-3 py-2">
            <p className="tl-mono text-[9.5px] text-ink-2">Silence added to every finished turn</p>
            <CountUp value={wait} start={inView} format={(n) => `${Math.round(n)} ms`} className="font-mono text-lg font-bold text-ink" />
          </div>
          <span key={String(cut)} className={`tl-stamp justify-self-start ${cut ? 'text-stamp-red' : 'text-stamp-green'}`} style={stampStyle(live, 0.9, cut ? '5deg' : '-4deg')}>
            {cut ? 'Cut you off' : 'Waited for you'}
          </span>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// interruptions: talk over, jump at "mm-hm", or yield when it counts
// ------------------------------------------------------------------------------
type Mode = 'none' | 'jumpy' | 'good'

const YOU: Block[] = [
  { from: 1.4, to: 2.1, tag: 'mm-hm', text: 'Mm-hm.' },
  { from: 3.2, to: 4.8, tag: 'Question', text: 'Sorry, I asked about monthly billing.' },
]

const AI: Record<Mode, Block[]> = {
  none: [{ from: 0, to: 6.4, tag: 'Pitch', text: 'Our standard contract is twelve months, billed annually, and it includes onboarding and…' }],
  jumpy: [
    { from: 0, to: 1.6, tag: 'Pitch', text: 'Our standard contract is…' },
    { from: 2.4, to: 3.4, tag: 'Restart', text: 'Sorry, as I was saying…' },
    { from: 5.3, to: 7.3, tag: 'Answer', text: 'Yes, monthly billing is available.' },
  ],
  good: [
    { from: 0, to: 3.6, tag: 'Pitch', text: 'Our standard contract is twelve months, billed…' },
    { from: 5.3, to: 7.3, tag: 'Answer', text: 'Yes, monthly billing is available.' },
  ],
}

const VERDICT: Record<Mode, { text: string; good: boolean; note: string }> = {
  none: { text: 'Talks over you', good: false, note: 'No barge-in: the AI finishes its line whatever you say, so you learn to wait instead of interrupting.' },
  jumpy: { text: 'Stops on “mm-hm”', good: false, note: 'Every small noise counts as a turn. The AI halts on “mm-hm”, restarts, and the call turns into false starts.' },
  good: { text: 'Stops when you mean it', good: true, note: 'It keeps going through “mm-hm”, stops about 0.4 s after a real cut-in, and answers the new point.' },
}

function overlapsOf(a: Block[], b: Block[]): Block[] {
  return a.flatMap((x) =>
    b.flatMap((y) => {
      const from = Math.max(x.from, y.from)
      const to = Math.min(x.to, y.to)
      return to > from ? [{ from, to, tag: '', text: '' }] : []
    })
  )
}

export function InterruptionFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('none')
  const live = useReplay(inView, mode)
  const v = VERDICT[mode]

  return (
    <Figure
      title="You say “mm-hm,” then you cut in with a real question. Three ways the AI can react."
      caption="Example exchange. Red marks where the AI is still talking over your real question; talking through a “mm-hm” is normal. The 0.4-second stop is an example; Evalgent suggests a pass bar of roughly half a second, set from your own use case."
      source="Twilio, How to handle real-time interruptions in your AI voice agent (September 2026); Evalgent, How to Evaluate Interruption Detection in Voice Agents (September 2026)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Mode>
            label="AI behavior"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'none', label: 'No barge-in' },
              { value: 'jumpy', label: 'Jumpy' },
              { value: 'good', label: 'Good turn-taking' },
            ]}
          />
        </div>
        <div className="space-y-2">
          <Lane key={mode} who="AI" blocks={AI[mode]} axis={8} fill="bg-peach" on={live} overlaps={overlapsOf(AI[mode], [YOU[1]])} />
          <Lane who="You" blocks={YOU} axis={8} fill="bg-sky" on={inView} />
          <Ticks axis={8} step={2} />
        </div>
        <Transcript key={`t-${mode}`} on={live} lines={[...AI[mode].map((b) => ({ ...b, who: 'AI' })), ...YOU.map((b) => ({ ...b, who: 'You' }))]} />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-md text-[13.5px] leading-snug text-ink-2">{v.note}</p>
          <span key={mode} className={`tl-stamp ${v.good ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(live, 1.4, v.good ? '-4deg' : '5deg')}>
            {v.text}
          </span>
        </div>
      </div>
    </Figure>
  )
}
