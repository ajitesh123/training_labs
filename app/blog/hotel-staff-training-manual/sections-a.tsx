import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { CardBeforeAfter, RoleBinder } from './figures-binder'
import { LawPages } from './figures-law'

// ------------------------------------------------------------------------------
// structure by role, the task card, the words pages, the law
// ------------------------------------------------------------------------------
export function ByRoleSection() {
  return (
    <Section id="by-role" title="How to organize a hotel staff training manual: by role, not by department">
      <p>
        Most manuals are organized the way the hotel is: one chapter per department, each written by whoever ran it. The trouble is the
        reader. A new room attendant does not need the night audit chapter, and a 200-page binder does not tell them which 20 pages matter
        on day one. Organize it by who reads it instead.
      </p>
      <DataTable
        columns={['Part', 'Who reads it', 'What goes in it']}
        rows={[
          ['Start here', 'Everyone, on day one', 'The property on one page: who to call, where things are, shift times, uniform'],
          ['Shared cards', 'Every role', 'Fire and evacuation, chemicals, injuries, guest privacy, trafficking signs, when to call the manager'],
          ['Role cards', 'One role each', 'One page per task for front desk, housekeeping, food and drink, maintenance, night audit'],
          ['Words pages', 'Guest-facing roles', 'What to say at the moments that go wrong, and the line not to say'],
          ['Training records', 'Managers', 'Which required training each person had, and when it falls due again'],
          ['Sign-off sheet', 'Trainee and supervisor', 'Each task through five stages, with initials and dates'],
        ]}
      />
      <RoleBinder />
      <p>
        In the example, a new housekeeper reads 17 cards on day one and a new night auditor 15. That is a manual someone can finish before
        their first shift ends. Brand standards, full menus and the system user guide still matter, but they are reference material: link
        to them from the card that needs them instead of reprinting them.
      </p>
      <p>
        Stayntouch’s <ExtLink href={SRC.stayntouch}>guide to writing a front office manual (September 2026)</ExtLink> makes the same
        point for the front desk, with separate learning paths for agents, night auditors and supervisors. The structure here applies it to
        the whole hotel and adds the two parts most manuals skip: the words and the sign-off.
      </p>
    </Section>
  )
}

export function TaskCardSection() {
  return (
    <Section id="task-card" title="One task, one page: how to write a task card">
      <p>
        The unit of a good manual is one task on one page. Use the same parts in the same order on every card, so a trainee always knows
        where to look:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Code and title</strong>, such as HK-04 Guest in the room. The code lets a supervisor say “run HK-04 again.”
        </li>
        <li>
          <strong>Who does it, and who checks it.</strong>
        </li>
        <li>
          <strong>When it happens, and what you need.</strong>
        </li>
        <li>
          <strong>Steps</strong>, one action per line, eight at most.
        </li>
        <li>
          <strong>The words</strong>: the sentence to say to the guest, written out.
        </li>
        <li>
          <strong>Never say or do</strong>: the one move that turns a small problem into a complaint.
        </li>
        <li>
          <strong>The common mistake</strong> new staff make.
        </li>
        <li>
          <strong>The pass mark</strong>: what a supervisor can see or hear that means it was done right.
        </li>
      </ol>
      <p>
        Hotelify’s <ExtLink href={SRC.hotelify}>SOP template (November 2026)</ExtLink> uses a similar layout for the steps. The last four
        parts are the ones most manuals leave out, and they are what a new hire needs most. Here is the difference on one maintenance task:
      </p>
      <CardBeforeAfter />
      <p>
        The paragraph is not wrong. Everything in it is true. But a technician reading it on a phone in a corridor has to dig out five
        steps, cannot find a sentence to say, and has no way to know what “courteous” looks like. The card answers all three in the time
        it takes to read it.
      </p>
    </Section>
  )
}

export function WordsSection() {
  return (
    <Section id="words" title="The words pages: what staff say when the moment goes wrong">
      <p>
        Steps cover what to do. Guests remember what was said. For every guest-facing role, add a words page: the moments that go wrong
        often, the line that works, and the line that makes it worse. A few from the example manual:
      </p>
      <DataTable
        columns={['Role', 'Moment', 'Say', 'Not']}
        rows={[
          ['Housekeeping', 'A guest opens the door half-dressed', '“I’m sorry to disturb you. I’ll come back. What time suits you?”', 'Staying in the doorway to finish the sentence'],
          ['Housekeeping', 'Do Not Disturb sign up all day', 'Follow the property’s welfare check policy and tell the supervisor', 'Knocking and going in alone'],
          ['Food and drink', 'A guest asks if a dish contains nuts', '“Let me check with the kitchen and come straight back.”', '“I think it’s fine.”'],
          ['Maintenance', 'A guest asks when the air conditioning will work', '“I’ll check it now and tell you what I find before I leave.”', 'Promising a time you cannot keep'],
          ['Night audit', 'A caller asks which room a guest is in', '“I can’t share that, but I can connect you or take a message.”', 'Reading the room number out loud'],
        ]}
      />
      <p>
        For the front desk, our{' '}
        <Link href="/blog/front-desk-role-play-script" className={LINK}>
          front desk role play scripts
        </Link>{' '}
        give twelve of these in full, from fee questions to service animals, with pass marks. Use them as the front desk’s words pages
        instead of writing new ones.
      </p>
    </Section>
  )
}

export function LawSection() {
  return (
    <Section id="law" title="What training the law requires, and where it goes in the manual">
      <p>
        Some pages are not optional. OSHA’s <ExtLink href={SRC.hazcom}>hazard communication standard</ExtLink> requires employers to train
        employees on the hazardous chemicals in their work area at their initial assignment and whenever a new chemical hazard is
        introduced. In most hotels that includes housekeeping, laundry, pool and maintenance staff. Where OSHA requires an{' '}
        <ExtLink href={SRC.eap}>emergency action plan</ExtLink>, the employer must review it with each covered employee when they are
        first assigned, when their duties under it change and when the plan changes. Those two rules are the shared cards ALL-02 and ALL-03.
      </p>
      <p>States and cities add more. Pick a location to see how the list grows:</p>
      <LawPages />
      <p>
        California’s <ExtLink href={SRC.caTrafficking}>Government Code 12950.3</ExtLink> requires hotels and motels to give at least 20
        minutes of interactive human trafficking awareness training to staff likely to meet victims, naming reception, housekeeping, bell
        staff and drivers, within six months of starting and every two years. Cal/OSHA’s{' '}
        <ExtLink href={SRC.calOsha}>housekeeping injury rule</ExtLink> requires training for housekeepers and their supervisors at hire and
        at least yearly, in a language they easily understand. <ExtLink href={SRC.laOrdinances}>Los Angeles</ExtLink> has required hotels
        to pay for 5.5 hours of training for room attendants, through a certified provider, since December 1, 2025.
      </p>
      <p>
        <ExtLink href={SRC.waTraining}>Washington</ExtLink> requires training before an employee works alone and every year after,
        including how to use a panic button, and the employer must document each person’s completion. New Jersey’s{' '}
        <ExtLink href={SRC.njPanic}>panic device law</ExtLink> requires a free device for every employee assigned to work alone in a guest
        room. Put each rule in two places: on the card the trainee reads (HK-08 Your panic device), and on the training record page with
        the date it falls due again. The second page is the one an inspector asks to see.
      </p>
    </Section>
  )
}
