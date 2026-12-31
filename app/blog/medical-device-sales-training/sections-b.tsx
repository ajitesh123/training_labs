import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { CommitteePath } from './figures-committee'
import { MinuteMath } from './figures-minutes'

// ------------------------------------------------------------------------------
// the committee, the math, five conversations, the plan, practice tools
// ------------------------------------------------------------------------------
export function CommitteeSection() {
  return (
    <Section id="committee" title="How do you sell to a value analysis committee?">
      <p>
        Mostly, you do not. Someone else does it for you, in a meeting you are not in. Advisory Board describes value analysis
        as <ExtLink href={SRC.advisory}>several weeks or months of data gathering</ExtLink> that ends in a vote at a meeting
        usually held once a month. One academic hospital, the{' '}
        <ExtLink href={SRC.uams}>University of Arkansas for Medical Sciences</ExtLink>, publishes its steps.
      </p>
      <CommitteePath />
      <p>
        New reps spend their practice time on the presentation they would give the committee. At a hospital like this one they
        will never give it. The skill to train is briefing a busy clinician so well that they can answer a nurse’s or a
        finance manager’s question without calling you. A weak brief is a folder of PDFs and “let me know if they need
        anything”. A stronger one is a two-minute rehearsal: “Pretend I’m the person from supply chain. Why can’t we keep using
        the one we have?”
      </p>
      <p>
        How long this takes depends on the product. Our{' '}
        <Link href="/blog/healthcare-sales-training" className={LINK}>
          healthcare sales training guide
        </Link>{' '}
        has target decision times by complexity, from 30 to 120 days.
      </p>
    </Section>
  )
}

export function MathSection() {
  return (
    <Section id="math" title="What math will the hospital check?">
      <p>
        The most common claim on a device slide is that it saves operating room time, multiplied by a large number per minute.
        A widely used figure comes from <ExtLink href={SRC.orCost}>a 2018 study of California hospitals</ExtLink>: $37.45 for
        one inpatient minute. The same paper explains why a finance team will not accept it as a saving. Only about $20.40 of
        that is direct cost, and the authors say more than half of the total cannot be changed in the short term.
      </p>
      <MinuteMath />
      <p>
        With the example numbers, the same device wins on your slide and loses in their spreadsheet. Show the lower rate
        first, and say which costs will not go away. It is better than your sponsor hearing it from finance.
      </p>
      <p>
        Saved minutes also have to turn into something. If they let the room fit one more operation in a day, show the
        schedule. If they mean the team goes home slightly earlier, lead with the clinical evidence instead.
      </p>
    </Section>
  )
}

export function ConversationsSection() {
  return (
    <Section id="conversations" title="Five medical device sales conversations to practice">
      <p>
        Product training tells a rep what is true. These are the moments where they have to say it to someone with less time
        and more authority. Each has a pass mark a manager can hear.
      </p>
      <DataTable
        columns={['Conversation', 'Weak', 'Stronger', 'Pass mark']}
        rows={[
          [
            'Two minutes with a surgeon between cases',
            '“Have you seen our new system?”',
            '“Which size do you run out of most often, and what happens then?”',
            'One question, no features, and leaves when the surgeon looks at the door',
          ],
          [
            'A case that is not going to plan',
            'Talks faster, offers three options at once',
            '“You have the next size up on the table. The longer screw is in the tray on your left.”',
            'Short sentences, one at a time, no opinion on the surgery',
          ],
          [
            'Training the night shift on a new device',
            'Reads the slides to eight tired people',
            '“You set it up. I’ll watch, and I’ll only speak if something is wrong.”',
            'Every person has done it once with their own hands',
          ],
          [
            'Briefing your clinician before the committee',
            '“I’ve sent you everything.”',
            '“What will you say when they ask what it replaces?”',
            'The clinician answers the three hardest questions without looking at you',
          ],
          [
            'Supply chain asks for a lower price',
            '“Let me see what I can do.”',
            '“If you can commit to one system across both sites, I can look at the price. Is that possible?”',
            'Nothing is given without something named in return',
          ],
        ]}
      />
      <p>
        The last one is a skill of its own. We wrote a separate guide to{' '}
        <Link href="/blog/negotiation-training-for-sales" className={LINK}>
          negotiation training for sales
        </Link>
        , including what buyers are taught to say to you.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A 90-day medical device sales training plan">
      <p>
        This is for a rep who has just been hired, and it runs alongside your own product training. Each stage ends in a gate.
        A rep who does not pass repeats the stage, and does not cover a case alone. Still on the other side of the offer? Our
        guide to{' '}
        <Link href="/blog/medical-device-sales-interview-questions" className={LINK}>
          medical device sales interview questions
        </Link>{' '}
        covers the stages, the role play and the field ride.
      </p>
      <DataTable
        columns={['When', 'Learn', 'Practice', 'Gate']}
        rows={[
          [
            'Weeks 1 to 2',
            'The procedure, the parts and their names. Start hospital credentialing on day one',
            'Name every instrument from a photo, then from across a room',
            'All parts named correctly, at three meters, with a laser pointer',
          ],
          [
            'Weeks 3 to 4',
            'What is cleared and what is not. OR conduct',
            'The six requests above, cold, until the first word is right',
            'Declines all four without apologizing or explaining for longer than ten seconds',
          ],
          [
            'Weeks 5 to 8',
            'Observe cases with an experienced rep. Say nothing',
            'Two role plays a week: the surgeon between cases, and the off-label question',
            'A senior rep signs off five observed cases and one mock case that goes wrong',
          ],
          [
            'Weeks 9 to 12',
            'One target hospital: its request steps, its meeting dates, its own cost per minute',
            'Brief a colleague who plays the sponsor, then play the committee',
            'The “sponsor” answers three hard questions. The math holds at the lower rate',
          ],
        ]}
      />
      <p>
        If you train several new reps at once, run the role plays in the same week for all of them and score them on the same
        sheet. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        has a template. Keep the gate for weeks 3 and 4 even for experienced hires. It is the one that protects patients.
      </p>
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Who plays the surgeon?">
      <Disclosure />
      <p>
        Anatomy, sizing and sterile conduct need a real room, real instruments and an experienced rep beside you. No software
        replaces that. The talking is different. A senior rep can play a hurried surgeon about twice before both of you have a
        territory to cover.
      </p>
      <p>
        This is where <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> fits. You describe the surgeon, the supply chain
        manager or the sponsor, add the answers your regulatory team has approved, and reps practice by voice and are scored on
        your pass marks. In December 2026 it starts with 25 free minutes, and team plans start at $299 a month for 15 seats and
        2,990 minutes. Have your regulatory team read the scenario before reps use it, the same way they would read a slide.
      </p>
    </Section>
  )
}
