import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { RolePlayCards } from './figures-roles'
import { WalkTheGuestReplay } from './figures-walk'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// conversations by role, walking a guest, the 15-minute drill, a four-week plan
// ------------------------------------------------------------------------------
export function ConversationsSection() {
  return (
    <Section id="conversations" title="Which guest conversations should hotel staff role-play?">
      <p>
        Start with the ones that happen every week and go wrong often enough to show up in reviews. Each
        role has its own set. A night auditor rarely upsells but regularly handles a declined card at
        midnight; a room attendant rarely discusses rates but often meets a guest who did not want anyone
        in the room. Pick a role to see three starting cards.
      </p>
      <RolePlayCards />
      <p>
        Each card has two parts. The guest’s opening line gives the person playing the guest something
        concrete to say, so the scene does not drift. The pass mark describes what an observer can see or
        hear, such as “removes a clear error on the spot,” rather than a quality like “was empathetic.”
        Observable pass marks are what make a role play gradeable, and our guide to the{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric
        </Link>{' '}
        explains how to write them for any conversation.
      </p>
      <p>
        Build your own list from your own evidence: the three most common complaints in last quarter’s
        reviews, the questions reservations agents get asked most, and anything your managers had to step
        in on. For the guest who escalates, the same moves used in{' '}
        <Link href="/blog/de-escalation-training-healthcare-workers" className={LINK}>
          de-escalation training for healthcare workers
        </Link>{' '}
        apply at a hotel desk: lower your voice, name what happened, and offer a specific next step.
      </p>
    </Section>
  )
}

export function WalkSection() {
  return (
    <Section id="walk" title="The hardest one: walking a guest on a sold-out night">
      <p>
        Hotels overbook on purpose to cover no-shows, and some nights more guests arrive than there are
        rooms. Moving a guest with a confirmed reservation to another hotel is called walking. Hotels are
        under no legal obligation, but as a Cornell lecturer told{' '}
        <ExtLink href={SRC.nyt}>The New York Times</ExtLink>, industry policy is to book the guest into a
        comparable property and pay for the room.
      </p>
      <p>
        It is the hardest front desk conversation because it is the hotel’s fault, it happens late, and
        the agent on duty is often the newest. Gabor Forgacs, a former general manager writing in two{' '}
        <ExtLink href={SRC.walkPrep}>articles on walking guests</ExtLink>, argues that the work happens in
        the afternoon: secure rooms nearby, prepare letters and directions, and have transport standing by
        before anyone arrives. In the{' '}
        <ExtLink href={SRC.walkTalk}>second article</ExtLink>, he advises taking the guest away from the
        line, being sincere and apologetic, and following up with a call. He also notes research finding
        only about 10% of overbooked hotels tell guests the real reason.
      </p>
      <WalkTheGuestReplay />
      <p>
        The improvised version is not rude. The agent is honest about the hotel being full and is trying
        to help. It fails because the guest learns the problem before the solution, in front of strangers,
        with a made-up reason. The prepared version leads with privacy, owns the mistake, and has the
        answer ready. <ExtLink href={SRC.costar}>CoStar’s guide</ExtLink> adds two checks worth training:
        scan the arrival list for duplicate or cancelled reservations before deciding anyone must walk, and
        bring multi-night guests back the next day with something extra.
      </p>
      <p>
        Because it is rare, nobody gets good at it on the job. Rehearse it on purpose, at least once per
        new hire, before their first late shift.
      </p>
    </Section>
  )
}

export function RunItSection() {
  return (
    <Section id="run-it" title="How to run a 15-minute role play drill">
      <p>
        Short and frequent beats long and rare, especially with turnover. One format that fits into a
        pre-shift meeting:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li><strong>Two minutes:</strong> hand out one card. The guest reads the brief; the agent does not.</li>
        <li><strong>Three minutes:</strong> run the scene at the desk, standing, with the real system open if possible.</li>
        <li><strong>Three minutes:</strong> the observer scores four things they could see or hear, and nothing else.</li>
        <li><strong>Three minutes:</strong> run it again with one change.</li>
        <li><strong>Four minutes:</strong> swap roles on a second card, or end and write down the one line that worked.</li>
      </ol>
      <p>
        For the observer’s four items, keep them behavioral: greeted and used the guest’s name; named the
        problem before solving it; apologized once, without excuses; offered a specific fix with a time.
        Stayntouch’s <ExtLink href={SRC.stayntouch}>front desk scenario guide (October 2026)</ExtLink>{' '}
        uses a similar three-person setup and a retry rule, built around its L.E.A.R.N. sequence: listen,
        empathize, apologize, resolve, notify. Any shared language works, as long as the whole desk uses
        the same one.
      </p>
      <Disclosure />
      <p>
        Two people and a quiet lobby are not always available, especially on nights. That is where an AI
        guest helps: an agent can rehearse a billing dispute or a walk out loud at 3 AM and get the same
        checklist back. Tough Tongue AI is one option; you describe the guest and the pass marks, and the
        new hire practices until they pass. It does not replace the supervisor session the Cornell study
        points to. It gives the supervisor something to review.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A four-week training plan for new front desk staff">
      <ul className="space-y-3">
        <li>
          <strong>Week 1, knowledge:</strong> property tour, room types, rate plans and policies; the AHLEI
          START front desk course; shadow an experienced agent for every shift.
        </li>
        <li>
          <strong>Week 2, system:</strong> supervised check-ins and check-outs in the property management
          system; the first two cards (room not ready, upgrade) in a daily 15-minute drill.
        </li>
        <li>
          <strong>Week 3, harder conversations:</strong> billing dispute, noise complaint and rate shopper
          cards, scored by an observer, with a retry whenever two or more items are missed.
        </li>
        <li>
          <strong>Week 4, solo with a safety net:</strong> solo shifts with a buddy on call; one walk-the-guest
          rehearsal; the supervisor reviews one real guest interaction a day; Guest Service Gold exam.
        </li>
      </ul>
      <p>
        After week four, keep one card in every pre-shift meeting and rotate through the list. That is the
        habit that survives the next round of turnover, because it does not depend on any one trainer still
        being there. To write the plan down for every role, our{' '}
        <Link href="/blog/hotel-staff-training-manual" className={LINK}>
          hotel staff training manual
        </Link>{' '}
        guide has a one-page task card template and a sign-off sheet.
      </p>
    </Section>
  )
}
