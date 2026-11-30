'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// published latency vs latency measured at the caller's ear
// ------------------------------------------------------------------------------
type View = 'published' | 'measured'
type Vendor = { name: string; published: number; claim: string; measured: number }

// Openbenchmarks caller-side medians and each vendor's own figure, as tabled by Telnyx (Nov 2026).
const VENDORS: Vendor[] = [
  { name: 'Telnyx', published: 1000, claim: 'Under 1 s, method not published', measured: 1296 },
  { name: 'ElevenLabs', published: 75, claim: 'About 75 ms, speech synthesis only', measured: 1424 },
  { name: 'Bland', published: 400, claim: '400 ms homepage figure, no method', measured: 1520 },
  { name: 'Vapi', published: 500, claim: 'Under 500 ms p50, a target', measured: 1558 },
  { name: 'Retell', published: 600, claim: 'As low as about 600 ms', measured: 1740 },
]

const AXIS = 2000
const ms = (n: number) => `${Math.round(n).toLocaleString('en-US')} ms`

export function ClaimVsMeasuredFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('published')

  return (
    <Figure
      title="Five voice agent platforms: the number they publish vs the median gap a caller hears"
      caption="Published figures measure different things (a target, one component, or an unstated method), which is why they sit so far below the caller-side medians. Openbenchmarks dialed each platform and timed the gap at the caller’s end, with end-of-turn waits pinned low where the platform allowed it. Telnyx published this comparison and led its median."
      source="Telnyx, Voice AI Agents Compared on Latency: 2026 Benchmarks, citing Openbenchmarks (read November 2026)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<View>
            label="Which number"
            value={view}
            onChange={setView}
            options={[
              { value: 'published', label: 'What vendors publish' },
              { value: 'measured', label: 'Measured at the caller' },
            ]}
          />
        </div>
        <div className="relative space-y-3.5">
          <div
            aria-hidden
            className="absolute -bottom-1 top-0 z-10 hidden border-l-2 border-dashed border-ink/40 sm:block"
            style={{ left: `calc(7.5rem + 0.75rem + (100% - 8.25rem) * ${1000 / AXIS})` }}
          />
          {VENDORS.map((v, i) => {
            const value = view === 'published' ? v.published : v.measured
            return (
              <div key={v.name} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 sm:grid-cols-[7.5rem_1fr]">
                <p className="tl-mono text-[10.5px] font-semibold text-ink">{v.name}</p>
                <div>
                  <div className="h-5 border-2 border-ink bg-paper">
                    <div
                      className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${
                        view === 'published' ? 'bg-butter' : 'bg-peach'
                      }`}
                      style={{ width: inView ? `${Math.max((value / AXIS) * 100, 1.5)}%` : '0%', transitionDelay: `${i * 0.1}s` }}
                    />
                  </div>
                  <p className="mt-1 flex flex-wrap justify-between gap-x-3 text-[12px] text-ink-2">
                    <span>{view === 'published' ? v.claim : 'Openbenchmarks median, caller side'}</span>
                    <CountUp value={inView ? value : 0} start={inView} format={ms} className="font-mono font-semibold text-ink" />
                  </p>
                </div>
              </div>
            )
          })}
        </div>
        <p className="tl-mono mt-3 text-right text-[9.5px] text-ink-2">Scale 0 to 2,000 ms; dashed line at 1 s</p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// one coaching tool built two ways
// ------------------------------------------------------------------------------
type Persona = 'simple' | 'complex'
type Pair = { label: string; s2s: number; cascade: number; max: number; fmt: (n: number) => string }

const PAIRS: Pair[] = [
  { label: 'Median time to first audio', s2s: 1.4, cascade: 4.2, max: 8, fmt: (n) => `${n.toFixed(1)} s` },
  { label: '99th percentile time to first audio', s2s: 2.8, cascade: 7.6, max: 8, fmt: (n) => `${n.toFixed(1)} s` },
  { label: 'Estimated cost of a 10-turn session', s2s: 0.05, cascade: 0.39, max: 0.4, fmt: (n) => `$${n.toFixed(2)}` },
]

const TRAITS = [
  { label: 'Interruptions', s2s: 'Handled natively', cascade: 'Needs detection logic' },
  { label: 'Staying in character', s2s: 'Occasional breaks on complex personas', cascade: 'Judges favored it on role adherence and authenticity' },
  { label: 'Speech quality (UTMOS)', s2s: '4.43', cascade: '4.41' },
]

export function ArchitectureFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [persona, setPersona] = useState<Persona>('complex')
  const live = useReplay(inView, persona)
  const pick = persona === 'simple' ? 's2s' : 'cascade'

  return (
    <Figure
      title="One manager-coaching tool, built two ways"
      caption="Speech-to-speech: Amazon Nova Sonic 2. Cascaded: Amazon Transcribe, Claude Sonnet 4.5 and Amazon Polly, streaming at every stage. Latency was measured server side, so a caller would hear a little more. The verdict follows the paper’s own guidance; your scenario may differ."
      source="Conversation Coach: A Voice-enabled AI System that Helps Practice Difficult Workplace Conversations, EMNLP 2026 Industry Track."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Persona>
            label="Your scenario"
            value={persona}
            onChange={setPersona}
            options={[
              { value: 'simple', label: 'Straightforward persona' },
              { value: 'complex', label: 'Complex persona' },
            ]}
          />
          <span
            key={persona}
            className="tl-stamp text-stamp-green"
            style={stampStyle(live, 0.9, persona === 'simple' ? '-4deg' : '4deg')}
          >
            {persona === 'simple' ? 'Speech-to-speech fits' : 'Cascaded fits'}
          </span>
        </div>
        <div className="space-y-5">
          {PAIRS.map((p, i) => (
            <div key={p.label}>
              <p className="mb-1.5 text-sm text-ink">{p.label}</p>
              {(['s2s', 'cascade'] as const).map((k) => (
                <div key={k} className="mb-1 grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-2">
                  <span className={`tl-mono text-[9.5px] ${pick === k ? 'font-bold text-ink' : 'text-ink-2'}`}>
                    {k === 's2s' ? 'Speech-to-speech' : 'Cascaded'}
                  </span>
                  <div className="h-4 border-2 border-ink bg-paper">
                    <div
                      className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${
                        k === 's2s' ? 'bg-sky' : 'bg-butter'
                      }`}
                      style={{ width: inView ? `${(p[k] / p.max) * 100}%` : '0%', transitionDelay: `${i * 0.2}s` }}
                    />
                  </div>
                  <CountUp value={p[k]} start={inView} format={p.fmt} className="text-right font-mono text-[12px] font-semibold text-ink" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-3">
          {TRAITS.map((t) => (
            <div key={t.label} className="border-2 border-ink bg-paper p-3">
              <p className="tl-mono mb-1.5 text-[10px] font-semibold text-ink">{t.label}</p>
              <p className={`text-[12.5px] leading-snug ${pick === 's2s' ? 'font-semibold text-ink' : 'text-ink-2'}`}>
                <span className="tl-mono text-[9px]">S2S: </span>
                {t.s2s}
              </p>
              <p className={`mt-1 text-[12.5px] leading-snug ${pick === 'cascade' ? 'font-semibold text-ink' : 'text-ink-2'}`}>
                <span className="tl-mono text-[9px]">Cascaded: </span>
                {t.cascade}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
