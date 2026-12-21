import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { MissesGrid } from './figures-exam'
import { RuleBoard } from './figures-rules'

// ------------------------------------------------------------------------------
// steps and costs, the exam, what it misses, the new rules, drill 1
// ------------------------------------------------------------------------------
export function StepsSection() {
  return (
    <Section id="steps" title="The steps, from license to ready to sell">
      <p>
        The first three steps are required and mostly paperwork. The last two are where agents get good, and no regulator will remind you to do
        them.
      </p>
      <DataTable
        columns={['Step', 'What happens', 'Cost in December 2026']}
        rows={[
          ['1. State license', 'Pre-licensing course, state exam and, in many states, a background check. You need authority to sell health insurance.', 'Varies by state'],
          [
            '2. Yearly Medicare certification',
            'Medicare rules plus fraud, waste and abuse, with a final exam. AHIP and NABIP are the usual choices.',
            <span key="c">
              <ExtLink href={SRC.ahip}>AHIP $175</ExtLink>, <ExtLink href={SRC.psmDiscount}>$125 through many partner links</ExtLink>;{' '}
              <ExtLink href={SRC.nabip}>NABIP $103 with the fee</ExtLink>
            </span>,
          ],
          ['3. Carrier certification', 'Contract with each carrier, then pass its product training. Wait for its ready-to-sell notice before you market anything.', 'Ask each carrier'],
          ['4. Sales conversation training', 'Needs analysis, plain-language explanations and common objections, from your agency or marketing organization.', 'Varies; ask what is included'],
          ['5. Supervised practice', 'Scored rounds with an invented caller before the first live one.', 'Your managers’ time'],
        ]}
        note={
          <>
            <ExtLink href={SRC.psmGuide}>PSM Brokerage’s guide for new agents</ExtLink> (July 2026) lists the same licensing, certification and
            carrier steps.
          </>
        }
      />
      <p>
        For step 4, some marketing organizations publish their lessons. <ExtLink href={SRC.ritterKnight}>Ritter’s Knight School</ExtLink> has
        modules of about twenty minutes on running a sales appointment and assessing needs, and{' '}
        <ExtLink href={SRC.psmAcademy}>PSM’s Agent Academy</ExtLink> has seven tracks of short videos for new agents. They are a good place to
        hear how experienced agents talk. They are also things you watch, which is why step 5 is on this list.
      </p>
    </Section>
  )
}

export function ExamSection() {
  return (
    <Section id="exam" title="AHIP or NABIP: which certification should you take?">
      <p>
        Federal rules say agents must be <ExtLink href={SRC.cfrAgents}>trained and tested every year and score 85% or higher</ExtLink>. AHIP asks
        for more than that. The practical question is which one your carriers accept: AHIP is the most widely used, while Ritter counted{' '}
        <ExtLink href={SRC.ritterNabip}>56 carriers that accept NABIP’s 2027 course</ExtLink> in June 2026.
      </p>
      <MissesGrid />
      <p>
        If every carrier you sell for accepts NABIP, it costs less and includes continuing education credits. If even one does not, take AHIP
        and use a carrier or agency link, because the same course costs $50 more when you go to the site directly. Either way, finish it early.
        The 2027 courses opened on June 22, 2026, more than three months before anyone could market a 2027 plan.
      </p>
    </Section>
  )
}

export function GapSection() {
  return (
    <Section id="gap" title="What does certification leave out?">
      <p>
        The conversation. People lean on agents heavily: a{' '}
        <ExtLink href={SRC.brown}>Brown University study published in May 2026</ExtLink> found that 44% of first-time Medicare Advantage
        enrollees used a broker in 2022, up from 36% in 2014. Yet when CMS listened to hundreds of marketing and enrollment calls, it reported that in{' '}
        <ExtLink href={SRC.medpac}>more than 80% of them</ExtLink>, agents and brokers failed to ask the questions needed to find a plan that fit.
      </p>
      <p>
        Agents were already supposed to be trained and tested every year. Most of them knew what a formulary was. What went missing was the habit of asking about it when
        the caller was in a hurry. A test cannot find that gap, because a test never interrupts you. Practice with a caller who does will find
        it in the first round.
      </p>
    </Section>
  )
}

export function RulesSection() {
  return (
    <Section id="rules" title="What changed on October 1, 2026?">
      <p>
        CMS relaxed several marketing rules for contract year 2027. Its{' '}
        <ExtLink href={SRC.cmsChanges}>partner tip sheet</ExtLink> lists six changes. These are the parts that affect what an agent says or does.
      </p>
      <RuleBoard />
      <p>
        Three details are easy to miss. First, only the wait was removed, not the Scope of Appointment itself. The{' '}
        <ExtLink href={SRC.finalRule}>final rule</ExtLink> spells out that a scope is needed for calls you make and for calls people make to
        you, including unscheduled ones and walk-ins, whenever the talk is about marketing topics for one person or a small group. Second,{' '}
        <ExtLink href={SRC.cfrContact}>in-person appointments need it in writing</ExtLink>. Third, a scope lasts 12 months, but one signed to
        discuss 2026 plans does not cover 2027 plans.
      </p>
      <p>
        The disclaimer change cuts both ways. You no longer have to recite it to someone who is still finding their glasses. But the old
        rule was a clock, and the new one is a trap door: one friendly answer about dental before the disclaimer, and the call is out of order.
      </p>
    </Section>
  )
}

export function OpeningSection() {
  return (
    <Section id="opening" title="Drill 1: open the call in the right order">
      <p>
        Most callers open with a benefit, because that is what the ad promised. The skill is holding their question politely while you do
        three things. Here is one version of the opening, with example numbers in the disclaimer:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Say who you are.</strong> “You’re on a recorded line with Dana. I’m a licensed agent with Oak Street Insurance.”
        </li>
        <li>
          <strong>Hold the question.</strong> “Dental matters, and I’ll get to it in about a minute.”
        </li>
        <li>
          <strong>Agree the scope and record it.</strong> “Is it all right if we talk about Medicare Advantage plans and Part D drug plans today?
          Anything else you’d like to cover?”
        </li>
        <li>
          <strong>Read the disclaimer in full.</strong>{' '}
          <ExtLink href={SRC.cfrDisclaimer}>The standard text</ExtLink> for an agency that does not sell for every organization in the area runs:
          “We do not offer every plan available in your area. Currently we represent 7 organizations which offer 42 products in your area.
          Please contact Medicare.gov or 1-800-MEDICARE to get information on all of your options.”
        </li>
        <li>
          <strong>Return to their question.</strong> “Now, dental. Which dentist do you see?”
        </li>
      </ol>
      <p>
        <strong>Weak:</strong> “Yes, we have great dental! Up to two thousand dollars. Let me just read you something first.” The benefit came
        first, so the rest cannot fix it. <strong>Stronger:</strong> the five steps above, said warmly, in about a minute.
      </p>
      <p>
        <strong>Run it like this.</strong> Rounds of two minutes. The person playing the caller asks about a benefit in the first ten seconds and
        again thirty seconds later. <strong>Pass mark:</strong> scope and disclaimer both done before the agent says anything about what a plan
        covers or costs. The rules do not fix the order between those two, so follow your carrier’s script.
      </p>
    </Section>
  )
}
