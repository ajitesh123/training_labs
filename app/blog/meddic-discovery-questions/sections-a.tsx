import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LETTERS, LINK, SRC } from './content'
import { SpreadVsFrontload, WhoCanAnswer } from './figures-call'

// ------------------------------------------------------------------------------
// how many questions, which call, the questions by letter
// ------------------------------------------------------------------------------
export function HowManySection() {
  return (
    <Section id="how-many" title="How many MEDDIC questions should you ask on one call?">
      <p>
        Fewer than the lists suggest. The question banks that rank for this search run long:{' '}
        <ExtLink href={SRC.meddiccQuestions}>MEDDICC’s own page</ExtLink> lists 48, six per element, tagged by deal stage,
        and <ExtLink href={SRC.telemarketing}>Telemarketing.com’s checklist</ExtLink> prints three per letter. Both are
        useful banks. A rep who brings all of them to one call is running an interrogation.
      </p>
      <p>
        The best data on this comes from <ExtLink href={SRC.gong}>Gong Labs</ExtLink>, which analyzed over 519,000 recorded
        B2B calls. Discovery calls went best when the rep asked 11 to 14 targeted questions; above that, success dropped
        back to average. The top reps also spread their questions through the call, while average reps front-loaded them
        like a checklist. Gong itself warns that correlation is not causation, so treat 11 to 14 as a ceiling for one call,
        not a quota.
      </p>
      <SpreadVsFrontload />
      <p>
        Twelve questions across six letters is two per letter, with no room for follow-ups. That is the case for a plan:
        decide before the call which letters it is for, and leave the rest for later calls. MEDDICC’s advice points the
        same way: pick three to five questions for the elements you are least sure about, and follow the answers.
      </p>
    </Section>
  )
}

export function WhichCallSection() {
  return (
    <Section id="which-call" title="Which MEDDIC letters to ask on which call">
      <p>
        There is a second reason not to ask everything at once: your first contact cannot answer most of it.{' '}
        <ExtLink href={SRC.forrester}>Forrester’s State of Business Buying, 2026</ExtLink> puts the typical buying decision
        at 13 internal stakeholders and nine external influencers, more for complex purchases. The ops manager who booked
        your call knows the pain and the daily numbers. They often do not know who signs, or what legal will ask for.
      </p>
      <WhoCanAnswer />
      <p>So split the letters by who is likely to be in the room:</p>
      <DataTable
        columns={['Call', 'Letters to ask', 'Letters to confirm', 'Who should be there']}
        rows={[
          ['1. Discovery', 'Identify pain, Metrics, Decision criteria (first pass), Competition', 'None yet', 'Your first contact'],
          ['2. The team call', 'Economic buyer, Decision process, Champion (tested)', 'Metrics, Decision criteria', 'Your contact and the people who feel the problem'],
          ['3. Before the proposal', 'Paper process, a meeting with the economic buyer', 'Decision process dates, Competition', 'The economic buyer, or someone with their ear'],
        ]}
        note="Our recommended split for training, not a rule. If a buyer volunteers a letter early, take it and write it down."
      />
      <p>
        Here is the difference in practice. A weak first call asks “Who’s the decision maker, and what’s the budget?” in
        minute two, before the buyer has said why they took the call. A stronger one spends the first call on pain and
        metrics, earns the right to ask about money, and asks about the economic buyer on call two, about the past: who
        approved the last purchase this size.
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="MEDDIC discovery questions, letter by letter">
      <p>
        For each letter: the opening question, the vague answer you will most likely hear first, the follow-up that turns
        it into a fact, and the pass mark you write down. Some lists, such as{' '}
        <ExtLink href={SRC.rafiki}>Rafiki’s 30 questions</ExtLink>, add what a usable answer sounds like. This table adds
        the next question for when you do not get one. P and the second C are the MEDDPICC letters.
      </p>
      <DataTable
        columns={['Letter', 'Opening question', 'Vague answer', 'Follow-up', 'Pass mark']}
        rows={LETTERS.map((l) => [l.name, l.ask, l.vague, l.follow, l.pass])}
        note="Example wording for a made-up deal: field-service scheduling software for a 60-technician HVAC company. Keep the pass marks; put the questions in your own words."
      />
      <p>
        Read the follow-up column top to bottom and a pattern shows. Each follow-up asks for something that already
        happened, a unit, a name or a step, or, for the champion, an action. None asks the buyer to predict. For better wording of the first
        question, especially for the economic buyer, see the eight questions in our{' '}
        <Link href="/blog/meddic-certification" className={LINK}>
          MEDDIC certification
        </Link>{' '}
        guide.
      </p>
    </Section>
  )
}
