'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// the same practice brief written three ways; only the last line matters
// ------------------------------------------------------------------------------
type Version = 'copied' | 'trimmed' | 'invented'
type Field = { text: string; flag?: boolean }

const LABELS = ['Who', 'Age', 'Visit', 'Record', 'What happened']
const VERSIONS: Record<Version, { tab: string; fields: Field[]; stamp: string; good: boolean; read: string }> = {
  copied: {
    tab: 'Copied',
    fields: [
      { text: 'Maria Alvarez', flag: true },
      { text: '67' },
      { text: 'Admitted November 3', flag: true },
      { text: 'No. 4471902', flag: true },
      { text: 'Scan canceled twice. Nobody called her.' },
    ],
    stamp: 'Patient data',
    good: false,
    read: 'Pasted from a chart. The vendor now holds patient information, and needs a signed agreement before anyone presses start.',
  },
  trimmed: {
    tab: 'Name removed',
    fields: [
      { text: 'Mrs. M. A.', flag: true },
      { text: '67' },
      { text: 'Admitted November 3', flag: true },
      { text: 'Removed' },
      { text: 'Scan canceled twice. Nobody called her.' },
    ],
    stamp: 'Still patient data',
    good: false,
    read: 'It looks safe, and it isn’t. Initials fail the HIPAA test, and so does an admission date.',
  },
  invented: {
    tab: 'Invented',
    fields: [
      { text: 'Carol Whitfield' },
      { text: '58' },
      { text: 'Last month' },
      { text: 'None' },
      { text: 'Scan canceled twice. Nobody called her.' },
    ],
    stamp: 'A story',
    good: true,
    read: 'Nobody’s record, and nothing was lost. The line that makes the call hard never changed.',
  },
}
const PLAY: Version[] = ['copied', 'trimmed', 'invented']
const PLAY_MS = 3200

export function BriefThreeWays() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const [version, setVersion] = useState<Version>('copied')
  const [touched, setTouched] = useState(false)
  const { fields, stamp, good, read } = VERSIONS[version]

  // Plays through the three versions once, then waits for the reader.
  useEffect(() => {
    const next = PLAY[PLAY.indexOf(version) + 1]
    if (!inView || touched || !next) return
    const id = window.setTimeout(() => setVersion(next), PLAY_MS)
    return () => window.clearTimeout(id)
  }, [inView, touched, version])

  const choose = (v: Version) => {
    setTouched(true)
    setVersion(v)
  }

  return (
    <Figure
      title="One practice brief, written three ways"
      caption="An invented patient in all three. Red lines are identifiers on the HIPAA list. Removing identifiers properly takes more than this, so do not disguise a real person. Write a new one."
      source="HHS guidance on de-identification, read December 2026."
    >
      <div ref={ref}>
        <Segmented<Version>
          label="Version of the brief"
          value={version}
          onChange={choose}
          options={PLAY.map((v) => ({ value: v, label: VERSIONS[v].tab }))}
        />
        <div className="relative mt-4 border-2 border-ink bg-paper">
          <dl>
            {fields.map((f, i) => {
              const last = i === fields.length - 1
              return (
                <div key={LABELS[i]} className={`grid grid-cols-[92px_1fr] border-b-2 border-ink/15 last:border-b-0 sm:grid-cols-[140px_1fr] ${last ? 'bg-butter' : ''}`}>
                  <dt className="tl-mono px-3 py-3 text-[11px] font-semibold leading-tight text-ink-2 sm:px-4">{LABELS[i]}</dt>
                  <dd className="overflow-hidden px-2 py-2.5 sm:px-3">
                    <span
                      key={last ? 'same' : version}
                      className={`inline-block border-2 px-1.5 text-[16.5px] font-semibold leading-snug ${last ? '' : 'blog-fade-up'} ${
                        f.flag ? 'border-stamp-red text-stamp-red' : 'border-transparent text-ink'
                      }`}
                      style={last ? undefined : { animationDelay: `${i * 90}ms` }}
                    >
                      {f.text}
                    </span>
                  </dd>
                </div>
              )
            })}
          </dl>
          <span
            key={version}
            className={`tl-stamp absolute right-3 top-[58px] bg-sheet text-[13.5px] sm:right-6 sm:top-[50px] sm:text-[19px] ${good ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={{ ...stampStyle(inView, 0.7, good ? '4deg' : '-5deg'), mixBlendMode: 'normal' }}
          >
            {stamp}
          </span>
        </div>
        <p key={`${version}-read`} className="blog-fade-up mt-3 min-h-[70px] text-[15.5px] leading-snug text-ink sm:min-h-[48px]">
          {read}
        </p>
      </div>
    </Figure>
  )
}
