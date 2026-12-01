'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { ROLES, TAG_FILL, TAG_LABEL, type Tag, TOPICS } from './content'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// hero: 40 topics on one board, sorted by role, coloured by how they are learned
// ------------------------------------------------------------------------------
const TAGS: Tag[] = ['know', 'do', 'review']
const TILE_MS = 45
const SETTLE = (TOPICS.length * TILE_MS) / 1000 + 0.5

export function TopicBoardHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const count = (t: Tag) => TOPICS.filter((x) => x.tag === t).length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 px-1">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ 40 sales training topics, by role ]</p>
        <span
          className="tl-stamp px-2 py-1 text-[10px] text-stamp-green"
          style={stampStyle(inView, SETTLE + 0.3, '-4deg')}
        >
          {count('do')} of {TOPICS.length} need practice
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
        {ROLES.map((r) => (
          <div key={r.id} className="min-w-0">
            <p className="tl-mono mb-2 truncate border-b-2 border-ink pb-1 text-[9px] font-semibold text-ink sm:text-[10.5px]">
              <span className="sm:hidden">{r.id === 'am' ? 'AMs' : r.label}</span>
              <span className="hidden sm:inline">{r.label}</span>
            </p>
            <ol className="space-y-1 sm:space-y-1.5">
              {TOPICS.filter((t) => t.role === r.id).map((t) => {
                const delay = (t.n - 1) * TILE_MS
                return (
                  <li
                    key={t.n}
                    className={`flex h-7 items-center gap-1.5 border-2 border-ink px-1 transition-shadow duration-300 sm:h-8 sm:px-1.5 ${
                      TAG_FILL[t.tag]
                    } ${inView ? 'blog-fade-up' : 'opacity-0'} ${
                      inView && t.tag === 'do' ? 'shadow-[3px_3px_0_var(--color-ink)]' : ''
                    }`}
                    style={{
                      animationDelay: `${delay}ms`,
                      transitionDelay: inView ? `${SETTLE}s` : '0s',
                    }}
                    title={t.name}
                  >
                    <span className="font-mono text-[10px] font-bold text-ink sm:text-[11px]">{t.n}</span>
                    <span className="hidden truncate text-[11px] leading-none text-ink sm:inline">{t.short}</span>
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        {TAGS.map((t) => (
          <div key={t} className={`border-2 border-ink px-2.5 py-2 sm:px-3 ${TAG_FILL[t]}`}>
            <p className="font-mono text-[22px] font-bold leading-none text-ink">
              <CountUp value={count(t)} start={inView} durationMs={1400} />
            </p>
            <p className="tl-mono mt-1 text-[10px] font-semibold text-ink">{TAG_LABEL[t]}</p>
            <p className="mt-0.5 hidden text-[12px] leading-snug text-ink-2 sm:block">
              {t === 'know' ? 'Learn it from reading' : t === 'do' ? 'Rehearse it out loud' : 'Check it on real calls'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
