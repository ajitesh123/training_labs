'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { ROLE_CARDS, ROLE_LABEL, type Role, SHARED } from './data'
import { hlStyle, printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// what each role carries: shared cards plus its own
// ------------------------------------------------------------------------------
type CardRow = { code: string; title: string; rule?: boolean }

function CardList({ cards, fill, live, offset }: { cards: CardRow[]; fill: string; live: boolean; offset: number }) {
  return (
    <ul className="space-y-1.5">
      {cards.map((c, i) => (
        <li
          key={c.code}
          className={`flex items-center gap-2 border-2 border-ink px-2 py-1.5 transition-all duration-500 ${fill} ${
            live ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
          }`}
          style={{ transitionDelay: live ? `${(offset + i) * 45}ms` : '0ms' }}
        >
          <span className="w-12 shrink-0 font-mono text-[10.5px] font-bold text-ink">{c.code}</span>
          <span className="min-w-0 flex-1 text-[13px] leading-snug text-ink">{c.title}</span>
          {c.rule && <span className="tl-mono shrink-0 border border-ink bg-sheet px-1 text-[8.5px] font-bold text-ink">Law or safety</span>}
        </li>
      ))}
    </ul>
  )
}

export function RoleBinder() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [role, setRole] = useState<Role>('hk')
  const live = useReplay(inView, role)
  const mine = ROLE_CARDS[role]

  return (
    <Figure
      title="What one new hire reads: seven shared cards, plus their role’s own"
      caption="Example manual written for this post. Card lists and counts are illustrations; your property will have its own. “Law or safety” marks cards tied to a rule covered later in this guide."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Role>
            label="Role"
            value={role}
            onChange={setRole}
            options={(Object.keys(ROLE_LABEL) as Role[]).map((r) => ({ value: r, label: ROLE_LABEL[r] }))}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={SHARED.length + mine.length} start={inView} className="font-mono text-xl font-bold text-ink" /> pages on
            day one
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink">Every role reads ({SHARED.length})</p>
            <CardList cards={SHARED} fill="bg-sky-soft" live={inView} offset={0} />
          </div>
          <div>
            <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink">
              {ROLE_LABEL[role]} only ({mine.length})
            </p>
            <CardList cards={mine} fill="bg-butter" live={live} offset={0} />
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// before and after: the same procedure as a paragraph and as a task card
// ------------------------------------------------------------------------------
type View = 'paragraph' | 'card'
type Seg = { t: string; mark?: 'step' | 'who' | 'vague' }

const PARAGRAPH: Seg[] = [
  { t: 'When maintenance staff are required to attend to a guest room that is currently occupied, technicians should ensure that ' },
  { t: 'the guest has been contacted in advance', mark: 'step' },
  { t: ', either directly or via the front desk, and should always ' },
  { t: 'knock and identify themselves', mark: 'step' },
  { t: ' before entering. It is the policy of the property that ' },
  { t: 'doors remain open during the work', mark: 'step' },
  { t: ' and that guests are informed of the expected duration. Staff are expected to ' },
  { t: 'be courteous at all times', mark: 'vague' },
  { t: '. ' },
  { t: 'The chief engineer is responsible', mark: 'who' },
  { t: ' for ensuring this procedure is followed, and before leaving the room the technician should ' },
  { t: 'confirm with the guest', mark: 'step' },
  { t: ' that the issue has been resolved satisfactorily.' },
]

const CARD: { label: string; body: string; fill?: string }[] = [
  { label: 'Card', body: 'MT-03 Repair in an occupied room' },
  { label: 'Who', body: 'Technician. Checked by the chief engineer.' },
  { label: 'Steps', body: '1. Call the room before going up. 2. Knock and say “Maintenance.” 3. Leave the door open. 4. Say how long it will take. 5. Ask the guest to test it before you leave.' },
  { label: 'Words', body: '“Hi, I’m Sam from maintenance, here about the air conditioning. It should take about 15 minutes. Is now a good time?”', fill: 'bg-butter' },
  { label: 'Mistake', body: 'Starting work before saying how long it will take.', fill: 'bg-peach' },
  { label: 'Pass mark', body: 'The guest hears a name, the reason and the time before any work starts.', fill: 'bg-mint' },
]

const MISSING = ['The words to say', 'The common mistake', 'A pass mark']

export function CardBeforeAfter() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('paragraph')
  const live = useReplay(inView, view)
  let markIndex = 0

  return (
    <Figure
      title="The same procedure, written twice: what a new technician can find in each"
      caption="Example text written for this post. The paragraph imitates the style of many manuals; the card uses the layout described in this section. The name and the 15 minutes are illustrations."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<View>
            label="Format"
            value={view}
            onChange={setView}
            options={[
              { value: 'paragraph', label: 'Manual paragraph' },
              { value: 'card', label: 'Task card' },
            ]}
          />
        </div>
        {view === 'paragraph' ? (
          <div className="border-2 border-ink bg-paper p-4">
            <p className="text-[14.5px] leading-relaxed text-ink-2">
              {PARAGRAPH.map((s, i) => {
                if (!s.mark) return <span key={i}>{s.t}</span>
                const at = 0.4 + markIndex++ * 0.45
                if (s.mark === 'vague')
                  return (
                    <span key={i} className="text-ink underline decoration-stamp-red decoration-wavy decoration-2 underline-offset-4">
                      {s.t}
                    </span>
                  )
                return (
                  <span key={i} className={`tl-mark text-ink ${s.mark === 'who' ? 'font-semibold' : ''}`} style={hlStyle(live, at)}>
                    {s.t}
                  </span>
                )
              })}
            </p>
            <div className="mt-4 border-t-2 border-dashed border-ink/40 pt-3">
              <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink">Not in the paragraph</p>
              <div className="flex flex-wrap items-center gap-3">
                {MISSING.map((m, i) => (
                  <span key={m} className="tl-stamp text-stamp-red" style={stampStyle(live, 2.9 + i * 0.35, i % 2 ? '4deg' : '-4deg')}>
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="border-2 border-ink bg-sheet shadow-[5px_5px_0_var(--color-ink)]">
            {CARD.map((r, i) => (
              <div key={r.label} className={`grid grid-cols-[76px_1fr] border-b-2 border-ink last:border-b-0 sm:grid-cols-[96px_1fr] ${r.fill ?? ''}`}>
                <p className="tl-mono border-r-2 border-ink px-2 py-2 text-[10px] font-bold text-ink">{r.label}</p>
                <p className="px-3 py-2 text-[13.5px] leading-snug text-ink" style={printStyle(live, 0.15 + i * 0.4)}>
                  {r.body}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Figure>
  )
}
