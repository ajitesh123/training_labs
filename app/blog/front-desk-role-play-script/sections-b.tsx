import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { DESK_WAGE, LINK, SRC } from './content'
import { MustPassRuns } from './figures-scripts'
import { PracticePlanner } from './figures-time'
import { ScenarioBlock } from './scenario-block'

// ------------------------------------------------------------------------------
// privacy and stay scripts, scoring, schedule, practice between shifts
// ------------------------------------------------------------------------------
export function PrivacySection() {
  return (
    <Section id="privacy" title="Privacy and safety scripts: room numbers and keys">
      <p>Practice these three most, because the friendly instinct is the unsafe one.</p>
      <ScenarioBlock id="caller">
        <p className="text-[15px] text-ink-2">
          UKHospitality’s <ExtLink href={SRC.ukh}>guest security principles (August 2026)</ExtLink> treat this as security, not courtesy: a
          room number reveals where a guest sleeps, and staff should as a general rule not confirm whether a named person is staying. The
          same guidance lists writing room numbers instead of announcing them, so the observer marks a miss whenever one is said aloud.
        </p>
      </ScenarioBlock>
      <ScenarioBlock id="visitor-key" />
      <ScenarioBlock id="lockout" />
    </Section>
  )
}

export function StaySection() {
  return (
    <Section id="stay" title="Stay and checkout scripts">
      <p>Once the guest is upstairs, the pass marks reward a specific option and a time, which turns an apology into a fix.</p>
      <ScenarioBlock id="accessible">
        <p className="text-[15px] text-ink-2">
          Under <ExtLink href={SRC.ecfr302}>28 CFR 36.302(e)</ExtLink>, hotels must describe accessible features in enough detail for a
          guest to judge whether a room meets their needs. A guest who booked a roll-in shower relied on that description.
        </p>
      </ScenarioBlock>
      <ScenarioBlock id="cleanliness" />
      <ScenarioBlock id="late-checkout" />
      <p>
        Walking a guest to another hotel on an oversold night is left out on purpose: it needs a manager, a booked room and transport, and
        our guide to{' '}
        <Link href="/blog/hospitality-training-for-hotel-staff" className={LINK}>
          hospitality training for hotel staff
        </Link>{' '}
        covers it step by step.
      </p>
    </Section>
  )
}

export function ScoringSection() {
  return (
    <Section id="scoring" title="Scoring: pass marks and the must-pass line">
      <p>
        Score each mark yes or no, and have the observer quote the line that decided it. A run passes when it meets every must-pass mark
        and at least two of the three marks. Must-pass marks protect a guest’s safety or a legal duty: no room numbers, no unverified keys,
        the two service animal questions and nothing more, the booked accessible feature.
      </p>
      <MustPassRuns />
      <p>
        Keep the scores. An agent who passes every money script and misses the privacy ones needs a different week from one who is the
        reverse.
      </p>
    </Section>
  )
}

export function ScheduleSection() {
  return (
    <Section id="schedule" title="How often to practice the scripts">
      <p>
        The desk cannot empty for a training afternoon, so practice in small doses. One run per agent at the start of a shift, four shifts a
        week, covers all twelve scripts in three weeks.
      </p>
      <PracticePlanner />
      <p>
        At the May 2025 median wage for hotel desk clerks, ${DESK_WAGE} an hour per <ExtLink href={SRC.onet}>BLS data on O*NET</ExtLink>,
        a full round costs about $34 of paid time per agent, including the runs where they play the guest.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="Practice when no colleague is free">
      <Disclosure />
      <p>
        The hard part of front desk role play is finding the second person: night auditors often work alone. Tough Tongue AI, which
        publishes Training Labs, lets a trainer turn a script above into an AI guest who says the opening line, holds the hidden fact and
        scores the run against the pass marks. Per its <ExtLink href={SRC.ttai}>pricing page (December 2026)</ExtLink>, it starts with 25
        free minutes, individual plans start at $20 a month, and the Business plan is $299 a month for 15 seats and 2,990 minutes.
      </p>
      <p>
        A colleague who knows the property is still the best guest; an AI guest covers the shifts when nobody else is free. For customer
        service scenarios beyond the hotel desk, see our sister site’s{' '}
        <ExtLink href={SRC.ttaiScenarios}>customer service role play scenarios</ExtLink>.
      </p>
    </Section>
  )
}
