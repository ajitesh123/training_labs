'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// nine programs, filtered by what the certificate is awarded for
// ------------------------------------------------------------------------------
export type Proof = 'finish' | 'quiz' | 'build' | 'watched'

type Program = { name: string; by: string; price: string; format: string; proof: Proof }

export const PROGRAMS: Program[] = [
  { name: 'Sales Coach Certification', by: 'Transformation Academy', price: '$197', format: '25 hours, self-paced', proof: 'finish' },
  { name: 'RAIN Sales Coaching', by: 'RAIN Group', price: '$199 a month', format: '7 modules, under 2 months', proof: 'finish' },
  { name: 'Sales Leadership Accelerator', by: 'The Brooks Group', price: 'Quote', format: '6 two-hour sessions or 2 days', proof: 'finish' },
  { name: 'Sales Coaching Certified', by: 'Sales Enablement Collective', price: 'At checkout', format: '3+ hours, 35 exam questions', proof: 'quiz' },
  { name: 'Certified Sales Coach', by: 'Global Leadership Institute', price: '$399 or $599', format: '10 weeks, online exam', proof: 'quiz' },
  { name: 'Certified Sales Acceleration Coach', by: 'Strategy Sprints', price: '$7,500 to $9,000', format: '12 artifacts, 12 weeks or 2 days', proof: 'build' },
  { name: 'Level 1, Intermediate', by: 'Institute of Sales Coaching', price: '£2,250', format: '10 live sessions, logged coaching', proof: 'watched' },
  { name: 'Level 2, Advanced', by: 'Institute of Sales Coaching', price: '£2,750', format: 'Entry requirements apply', proof: 'watched' },
  { name: 'Associate Certified Coach', by: 'ICF (any kind of coaching)', price: '$175 to $625 to apply', format: '60 h training, 100 h coaching', proof: 'watched' },
]

export const PROOF_LABEL: Record<Proof, string> = {
  finish: 'Finished it',
  quiz: 'Passed a quiz',
  build: 'Built something',
  watched: 'Watched coaching',
}

type Filter = 'all' | Proof

export function ProgramGrid() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [filter, setFilter] = useState<Filter>('all')
  const watched = PROGRAMS.filter((p) => p.proof === 'watched').length
  const dim = (p: Program) => filter !== 'all' && p.proof !== filter

  return (
    <Figure
      title="Nine sales coaching certifications, by what earns the certificate"
      caption="List prices for one person. RAIN also showed a $99-a-month promotion that its page said would end the next day. The ICF fee is the application only; training and mentor coaching cost extra. ICF’s credential is for coaching in general, not sales."
      source="Program pages read December 18, 2026."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Filter>
            label="Filter by how the certificate is earned"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All' },
              { value: 'finish', label: 'Finish' },
              { value: 'quiz', label: 'Quiz' },
              { value: 'build', label: 'Build' },
              { value: 'watched', label: 'Watched' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={watched} start={inView} className="font-mono text-lg font-bold text-ink" /> of {PROGRAMS.length} watch you coach
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:grid-cols-3">
          {PROGRAMS.map((p, i) => (
            <div key={p.name} className={inView ? 'blog-fade-up' : 'opacity-0'} style={{ animationDelay: `${i * 70}ms` }}>
              <div
                className={`flex h-full flex-col gap-1.5 border-2 border-ink p-3 transition-all duration-500 ${
                  p.proof === 'watched' ? 'bg-mint' : 'bg-paper'
                } ${dim(p) ? 'scale-95 opacity-30' : ''}`}
              >
                <p className="tl-mono text-[10px] text-ink-2">{p.by}</p>
                <p className="text-[14.5px] font-semibold leading-snug text-ink">{p.name}</p>
                <p className="text-[12.5px] leading-snug text-ink-2">{p.format}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="font-mono text-[12px] font-semibold text-ink">{p.price}</span>
                  <span
                    className={`inline-block border-2 border-current px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider ${
                      p.proof === 'watched' ? '-rotate-2 text-stamp-green' : 'rotate-2 text-stamp-red'
                    }`}
                  >
                    {PROOF_LABEL[p.proof]}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
