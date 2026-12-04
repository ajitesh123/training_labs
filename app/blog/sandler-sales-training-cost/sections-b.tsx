import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { UpFrontContractReplay } from './figures-replay'
import { YearOneQuoteBuilder } from './figures-year'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// reinforcement, certification, alternatives, practice, questions
// ------------------------------------------------------------------------------
export function ReinforcementSection() {
  return (
    <Section id="reinforcement" title="Sandler reinforcement: where most of the year’s cost sits">
      <p>
        Sandler is designed to be taught over months. Its founder’s book is titled{' '}
        <em>You Can’t Teach a Kid to Ride a Bike at a Seminar</em>, and the offices sell accordingly. One
        office’s <ExtLink href={SRC.officeFaq}>FAQ</ExtLink> lists its formats as a one to two hour
        keynote, a half or full day workshop, a two-day boot camp, and “ongoing reinforcement” for 3 to
        12 or more months. The entry programs are paced the same way: an Alpharetta, Georgia office runs{' '}
        <ExtLink href={SRC.essentials}>Sandler Essentials</ExtLink> as eight 90-minute live sessions over
        eight weeks, and another office ran it as{' '}
        <ExtLink href={SRC.essentialsBrazil}>ten weekly 90-minute virtual sessions</ExtLink> from January
        to April 2026.
      </p>
      <p>
        The clearest public signal of what reinforcement costs comes from an unusual place: another
        franchise. Focus CFO’s 2025 disclosure document requires its new owners to complete a Sandler boot
        camp and at least 11 months of reinforcement and coaching, priced at{' '}
        <ExtLink href={SRC.focusCfo}>$0 to $550 a month</ExtLink>. Sandler Miami sells a{' '}
        <ExtLink href={SRC.miami}>community with weekly coaching clinics</ExtLink> for $100 a month. Put
        those beside the boot camp seats and build your own year.
      </p>
      <YearOneQuoteBuilder />
      <p>
        With the example inputs, eight reps cost about $68,360 in year one, or $8,545 each, and 71% of it is
        reinforcement. Drop the monthly price to $100 and the year falls to $28,760, with reinforcement at
        31%. The monthly line moves the total far more than the seat price does, so that is the line to
        negotiate, and the one to test: ask for a three-month term before committing to twelve.
      </p>
      <p>
        Reinforcement is also where the return comes from, if it comes at all. Our guide to{' '}
        <Link href="/blog/sales-training-roi" className={LINK}>
          sales training ROI
        </Link>{' '}
        shows how to track ramp, first sale and win rate before and after, so you can tell by month four
        whether the weekly sessions are changing calls.
      </p>
    </Section>
  )
}

export function CertificationSection() {
  return (
    <Section id="certification" title="How much does Sandler certification cost?">
      <p>
        Sandler offers two participant certifications. Bronze is the knowledge level: classroom
        Foundations, Sandler Online courses and exams. Silver is the application level: classroom Sales
        Mastery, more online study, and role-play demonstrations assessed in person by a certified
        instructor.
      </p>
      <p>
        Sandler’s <ExtLink href={SRC.certFaq}>help center article on certification</ExtLink> says that in
        the United States, certification is included in the Corporate Bootcamp Foundations and Sales
        Bundle courses on Sandler Online, and that internationally it can be bought for $225 per person for
        each level. The article is written for franchisees and was last updated in 2023, and it also says
        offices may bundle certification into tuition or price it separately. Ask whether your quote
        includes it.
      </p>
      <p>
        Certification is worth paying for only if your reps will do the Silver work. Bronze shows someone
        completed the classes and passed the exams. Silver is the one that asks them to perform the technique in front of a
        trainer, and that is the skill buyers notice. Our comparison of{' '}
        <Link href="/blog/sales-certification-programs" className={LINK}>
          sales certification programs
        </Link>{' '}
        shows how rare that is.
      </p>
    </Section>
  )
}

export function AlternativesSection() {
  return (
    <Section id="alternatives" title="Cheaper ways to learn and practice Sandler">
      <Disclosure />
      <p>
        If $2,000 to $3,000 a seat is out of reach, or you want to test the method first, these are the
        cheaper routes we found, with what each one gives up.
      </p>
      <DataTable
        columns={['Option', 'Published price (Dec 2026)', 'What you give up']}
        rows={[
          ['Sandler office articles and podcasts', 'Free', 'No feedback, no structure, no certification'],
          [<ExtLink key="m" href={SRC.miami}>Sandler Miami community</ExtLink>, '$100 a month; $50 up-front contract builder', 'Group clinics rather than a team program'],
          [<ExtLink key="ai" href={SRC.aiCoach}>Sandler AI Roleplay Coach (with Yoodli)</ExtLink>, 'Not published; demo request', 'Pricing unknown until you ask'],
          [<ExtLink key="md" href={SRC.meddic}>MEDDIC Academy</ExtLink>, '$297 full course; $597 advanced; $1,173 for managers', 'A different method: deal qualification, not Sandler’s call structure'],
          [<ExtLink key="tt" href={SRC.ttai}>Tough Tongue AI</ExtLink>, '25 free minutes; $20 a month for 150 minutes; $299 a month for 15 seats', 'No Sandler curriculum; you write the buyer and the checklist'],
          ['A peer or manager as the buyer', 'Free', 'Depends on how hard the other person pushes back'],
        ]}
      />
      <p>
        The honest trade-off: none of these replaces a good Sandler trainer for learning the system. They
        are good for the part that comes after, the hundreds of repetitions it takes before an up-front
        contract comes out naturally. Tough Tongue AI is one way to get those repetitions: you describe a
        buyer, set the five elements as the scoring checklist, and practice out loud. For how per-seat and
        per-minute pricing compare across these tools, see{' '}
        <Link href="/blog/ai-roleplay-pricing" className={LINK}>
          AI roleplay pricing
        </Link>
        .
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="What Sandler training actually asks reps to practice">
      <p>
        The two techniques reps practice most are the up-front contract and the pain funnel. An up-front
        contract is an agreement at the start of a meeting about what will happen in it. A{' '}
        <ExtLink href={SRC.ufc}>Sandler office article</ExtLink> lists five elements: the purpose, the
        other person’s agenda, your agenda, time and logistics, and the outcome, where “no” is an
        acceptable outcome. Here is the difference in the first minute of a call.
      </p>
      <UpFrontContractReplay />
      <p>
        The weak opening is friendly and ends with “send me something,” the think-it-over that Sandler’s own
        boot camp listings promise to cure. The stronger opening costs a few extra sentences and ends with
        the buyer naming the condition that would make it a no. That is useful information, and it came out because the
        rep made “no” safe to say.
      </p>
      <p>
        The pain funnel is the questioning sequence that follows. One{' '}
        <ExtLink href={SRC.painFunnel}>Sandler office describes it</ExtLink> as moving from the surface
        problem, to its reasons, to its business impact, to its personal impact, and tells reps to
        role-play it weekly. Both techniques sound simple on paper and feel awkward out loud for the
        first dozen tries, which is why the reinforcement months exist. For drills on what to say when the
        buyer still objects, see our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>
        .
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="Seven questions to ask a Sandler office before you sign">
      <ol className="list-decimal space-y-2 pl-6">
        <li>What is the price per seat, and what is the rate for a group? (One office takes 25% off at four seats.)</li>
        <li>What does the seat include beyond the classroom days: follow-on sessions, a Sandler Online license, assessments?</li>
        <li>What does reinforcement cost per rep per month, what is the minimum term, and can we stop after three months?</li>
        <li>Who will teach every session, and can we sit in on a reinforcement session before we buy?</li>
        <li>Is certification included, or priced separately per level?</li>
        <li>What happens when someone misses a session: a refund, a class credit, or a recording?</li>
        <li>Will the role plays use our product, our buyers and the objections we actually hear?</li>
      </ol>
      <p>
        The sixth question matters more than it looks. Overland Park’s listing says “no refunds” and
        issues class credits, while the Alpharetta Essentials page offers recordings for 30 days. Both are
        reasonable policies, but you want to know which one you are buying before a rep is out sick.
      </p>
    </Section>
  )
}
