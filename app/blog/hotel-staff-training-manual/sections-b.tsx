import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { SignOffGrid, TemplateCard } from './figures-signoff'

// ------------------------------------------------------------------------------
// sign-off, the template, keeping it current, practice
// ------------------------------------------------------------------------------
export function SignOffSection() {
  return (
    <Section id="sign-off" title="The sign-off sheet: observed, not quizzed">
      <p>
        A quiz tells you what someone remembers. A sign-off tells you what they can do. Track each task through five stages: read the card,
        watched someone do it, did it with help, did it alone, and signed off by a supervisor who saw it done to the pass mark.
      </p>
      <SignOffGrid />
      <p>
        Two things show up when you track it this way. Common tasks sign off fast, because they happen every shift. Rare ones, like a guest
        in the room or a lost passport, may not come up during training at all. Those are the cards to rehearse as role plays, so the first
        real one is not also the first try.
      </p>
      <p>
        Keep one rule from our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>
        : a card with a safety or legal line is not signed off if that line was missed, however smooth the rest was. A housekeeper who
        cleans a perfect room but walks in after one knock has not passed HK-03.
      </p>
    </Section>
  )
}

export function TemplateSection() {
  return (
    <Section id="template" title="Hotel staff training manual template">
      <p>
        Here is the task card as plain text. Make one copy per task. For a whole manual, start from the parts table above, write the seven
        shared cards first, then the cards for the role you hire most often.
      </p>
      <TemplateCard />
      <p>
        Write each card by watching your best person do the task, not from memory. Ask them what they say, word for word, and what new
        staff get wrong. Then hand the draft to someone new and watch whether they can follow it without asking. Every question they ask
        is a missing line.
      </p>
    </Section>
  )
}

export function KeepCurrentSection() {
  return (
    <Section id="keep-current" title="How to keep a hotel training manual current">
      <p>Manuals go stale quietly. Give each card an owner and a review date, and change it when one of these happens:</p>
      <DataTable
        columns={['Trigger', 'Cards to change', 'Why']}
        rows={[
          ['A new cleaning chemical', 'ALL-03 and the cards that use it', 'OSHA ties hazard communication training to new chemical hazards'],
          ['A change to the evacuation plan', 'ALL-02', 'OSHA requires a review with each employee when the plan changes'],
          ['A new property or key system', 'Front desk and night audit cards', 'Steps and screen names change'],
          ['A change to panic button procedures', 'HK-08 and the training record', 'Washington requires training before the change takes effect'],
          ['The same mistake three times', 'The card for that task', 'The card is missing a step or a line'],
          ['The yearly review', 'Every card', 'Catches what the triggers missed'],
        ]}
      />
      <p>
        The owner matters more than the schedule. A card owned by “management” is owned by nobody. A card owned by the head housekeeper,
        with a review date printed at the bottom, gets read again.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="Practice the words pages out loud">
      <Disclosure />
      <p>
        The words pages are the part of a manual that reading alone does not fix. A new hire can read “I can’t share that, but I can
        connect you” and still read a room number aloud at 2 a.m. when a confident caller insists. The fix is saying the line before it is
        needed: a colleague plays the guest, a supervisor watches for the pass mark. Our guide to{' '}
        <Link href="/blog/hospitality-training-for-hotel-staff" className={LINK}>
          hospitality training for hotel staff
        </Link>{' '}
        has a 15-minute drill format for this.
      </p>
      <p>
        When no colleague is free, which on nights is most of the time, an AI guest can play the part. In{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you can turn a words page into a practice guest who says the opening line,
        pushes back, and scores the run against your pass mark. Plans start at $20 a month for 150 minutes, with 25 free minutes to try
        (pricing page, December 2026).
      </p>
    </Section>
  )
}
