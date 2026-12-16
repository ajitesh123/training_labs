'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// six sentences from a one-to-one: which tray does each belong in?
// ------------------------------------------------------------------------------
type Tray = 'you' | 'hr'
type Sentence = { text: string; tray: Tray; why: string }

const SENTENCES: Sentence[] = [
  {
    text: '“I can’t get in on time at the moment. It’s the medical treatment.”',
    tray: 'hr',
    why: 'The EEOC uses almost this exact sentence as an example of a request for accommodation. No form and no legal words needed.',
  },
  {
    text: '“Could I get a new chair? This one’s really uncomfortable.”',
    tray: 'you',
    why: 'Also an EEOC example. With no health reason attached, it is a request for a chair. Order the chair. If a bad back comes up, it moves to the other tray.',
  },
  {
    text: '“My dad’s having heart surgery. I’ll have to be away for a few weeks.”',
    tray: 'hr',
    why: 'This may be protected leave. The first time someone asks, they do not have to say “FMLA”.',
  },
  {
    text: '“I’m so bored of doing the Monday numbers.”',
    tray: 'you',
    why: 'This is a conversation about work, and a good one to have. Ask what they would rather be doing.',
  },
  {
    text: '“Can I tell you something, and you won’t pass it on? It’s about Rob’s comments.”',
    tray: 'hr',
    why: 'Do not promise. Say “I may have to act on it, and I’ll only tell people who need to know.” Then listen, and report it today.',
  },
  {
    text: '“Kim changed the rota again without asking me.”',
    tray: 'you',
    why: 'An ordinary argument. Get the two of them in a room. If Kim only does this to people of one sex, race or religion, that is a different sentence.',
  },
]
const TRAYS: Record<Tray, { label: string; fill: string }> = {
  you: { label: 'Mine to handle', fill: 'bg-mint' },
  hr: { label: 'HR, today', fill: 'bg-peach' },
}

export function WhoseConversation() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<Tray[]>([])
  const card = SENTENCES[at]
  const answered = answers.length > at
  const finished = answers.length === SENTENCES.length
  const right = answers.filter((a, i) => a === SENTENCES[i].tray).length

  const next = () => {
    if (!finished) return setAt(at + 1)
    setAt(0)
    setAnswers([])
  }

  return (
    <Figure
      title="You hear this in a one-to-one. Whose conversation is it now?"
      caption="Examples for employers in the United States. General information, not legal advice. Your own HR team’s rules come first."
      source="EEOC enforcement guidance on reasonable accommodation, EEOC harassment policy tips, and Department of Labor Fact Sheet 28E, read December 2026."
    >
      <div ref={ref}>
        <div className="flex items-center justify-between gap-3">
          <p className="tl-mono text-[11.5px] font-semibold text-ink-2">
            Sentence {at + 1} of {SENTENCES.length}
          </p>
          <p className="font-mono text-[14px] font-semibold text-ink">{right} right</p>
        </div>
        <div key={at} className={`mt-2 flex min-h-[112px] items-center border-2 border-ink bg-butter p-4 sm:min-h-[96px] ${inView ? 'blog-fade-up' : 'opacity-0'}`}>
          <p className="text-[19px] font-semibold leading-snug text-ink sm:text-[22px]">{card.text}</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {(Object.keys(TRAYS) as Tray[]).map((t) => (
            <TrayButton key={t} tray={t} answers={answers} disabled={answered} onPick={() => setAnswers([...answers, t])} />
          ))}
        </div>
        <div className="mt-3 flex min-h-[176px] flex-col justify-between gap-3 border-2 border-ink bg-paper p-3.5 sm:min-h-[128px]">
          {answered ? (
            <>
              <p className="blog-fade-up text-[15.5px] leading-snug text-ink">
                <span className={`tl-mono mr-1.5 text-[11px] font-bold ${answers[at] === card.tray ? 'text-stamp-green' : 'text-stamp-red'}`}>
                  {answers[at] === card.tray ? 'Yes' : `No: ${TRAYS[card.tray].label}`}
                </span>
                {card.why}
              </p>
              <button type="button" onClick={next} className="tl-btn tl-btn-sm self-start bg-butter">
                {finished ? 'Start again' : 'Next sentence'}
              </button>
            </>
          ) : (
            <p className="text-[15.5px] leading-snug text-ink-2">Pick a tray. You have about as long as you would in the real conversation.</p>
          )}
        </div>
      </div>
    </Figure>
  )
}

type TrayButtonProps = { tray: Tray; answers: Tray[]; disabled: boolean; onPick: () => void }

/** A tray that fills with one slip per sentence you put in it. */
function TrayButton({ tray, answers, disabled, onPick }: TrayButtonProps) {
  return (
    <button
      type="button"
      onClick={onPick}
      disabled={disabled}
      className={`border-2 border-ink px-3 pb-3 pt-2.5 text-left transition-[transform,box-shadow] duration-150 ${TRAYS[tray].fill} ${
        disabled ? 'cursor-default' : 'cursor-pointer shadow-[4px_4px_0_var(--color-ink)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-ink)]'
      }`}
    >
      <span className="tl-mono block text-[12.5px] font-bold text-ink sm:text-[14px]">{TRAYS[tray].label}</span>
      <span className="mt-2 flex h-5 gap-1.5">
        {answers.map((a, i) =>
          a === tray ? (
            <span
              key={i}
              className={`blog-fade-up h-5 w-3.5 border-2 border-ink sm:w-5 ${a === SENTENCES[i].tray ? 'bg-sheet' : 'bg-stamp-red'}`}
            />
          ) : null
        )}
      </span>
    </button>
  )
}
