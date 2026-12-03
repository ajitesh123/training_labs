'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'
import { SCRIPTS, wordCount } from './scripts'

// ------------------------------------------------------------------------------
// the same "not interested" reply, written two ways, drawn one block per word
// ------------------------------------------------------------------------------
type Version = 'weak' | 'strong'
type Part = { label: string; text: string; fill: string }
type Check = { text: string; good: boolean }

const S = SCRIPTS[0]

const VERSIONS: Record<Version, { parts: Part[]; checks: Check[] }> = {
  weak: {
    parts: [
      { label: 'Argues with the no', text: 'Oh, no worries, but I promise this is quick.', fill: 'bg-peach' },
      {
        label: 'Feature pitch',
        text: 'We work with tons of restaurants and our platform has AI forecasting, shift swaps, labor cost tracking and a POS integration, so it’d really be worth a quick demo.',
        fill: 'bg-peach',
      },
      { label: 'Asks for time', text: 'What does your Thursday look like?', fill: 'bg-peach' },
    ],
    checks: [
      { text: 'Says “but” to their no', good: false },
      { text: 'Lists features, names no problem', good: false },
      { text: 'Asks for a meeting too soon', good: false },
    ],
  },
  strong: {
    parts: [
      { label: 'Agree', text: S.agree, fill: 'bg-butter' },
      { label: 'Reason', text: S.reason, fill: 'bg-sky' },
      { label: 'Question', text: S.question, fill: 'bg-mint' },
    ],
    checks: [
      { text: 'Agrees before anything else', good: true },
      { text: 'One reason, about their problem', good: true },
      { text: 'Ends on a question they can answer', good: true },
    ],
  },
}

export function ReplyAnatomy() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [version, setVersion] = useState<Version>('weak')
  const live = useReplay(inView, version)
  const { parts, checks } = VERSIONS[version]
  const words = parts.flatMap((p) => p.text.split(/\s+/).map((w) => ({ w, fill: p.fill })))
  const total = wordCount(parts.map((p) => p.text).join(' '))

  return (
    <Figure
      title="One reply to “I’m not interested,” written two ways"
      caption="Example replies written for this post. Each block is one word, colored by the job it does. The weak reply is longer and spends every word on the product; the strong one spends its words on the buyer."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Version>
            label="Reply version"
            value={version}
            onChange={setVersion}
            options={[
              { value: 'weak', label: 'Weak reply' },
              { value: 'strong', label: 'Strong reply' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={total} start={inView} className="font-mono text-2xl font-bold text-ink" /> words
          </p>
        </div>

        <div className="mb-4 flex min-h-[64px] flex-wrap gap-1 border-2 border-ink bg-paper p-3" aria-hidden>
          {words.map((x, i) => (
            <span
              key={`${version}-${i}`}
              className={`h-4 w-4 border-[1.5px] border-ink transition-all duration-300 motion-reduce:transition-none sm:h-5 sm:w-5 ${x.fill} ${
                live ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
              }`}
              style={{ transitionDelay: live ? `${i * 28}ms` : '0ms' }}
            />
          ))}
        </div>

        <div className="space-y-2.5">
          {parts.map((p) => (
            <div key={`${version}-${p.label}`} className="grid gap-2 sm:grid-cols-[150px_1fr]">
              <p className="tl-mono flex items-start gap-2 text-[10.5px] font-semibold text-ink">
                <span className={`mt-0.5 h-3 w-3 shrink-0 border-[1.5px] border-ink ${p.fill}`} />
                {p.label} · {wordCount(p.text)}
              </p>
              <p className="text-[14.5px] leading-snug text-ink">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-x-3 gap-y-4 border-t-2 border-ink pt-4">
          {checks.map((c, i) => (
            <span
              key={`${version}-${c.text}`}
              className={`tl-stamp text-[10.5px] ${c.good ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(live, 0.4 + i * 0.35, i % 2 ? '3deg' : '-4deg')}
            >
              {c.good ? '✓' : '✗'} {c.text}
            </span>
          ))}
        </div>
      </div>
    </Figure>
  )
}
