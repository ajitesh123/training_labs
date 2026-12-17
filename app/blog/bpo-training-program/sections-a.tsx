import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { MockCallFigure } from './figures-calls'
import { PhaseLengthFigure, StandardHoursFigure } from './figures-plan'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// phases, curriculum, mock calls
// ------------------------------------------------------------------------------
export function PhasesSection() {
  return (
    <Section id="phases" title="The phases of BPO training, and how long each takes">
      <p>
        Every BPO names the stages a little differently, but the sequence is the same: get people
        through the door, teach the skills every process needs, teach this client’s process, test it,
        then let them take real calls with a safety net.{' '}
        <ExtLink href={SRC.piton}>PITON-Global</ExtLink>, which places outsourced programs in the
        Philippines, lays out typical lengths for each stage (December 2025):
      </p>
      <DataTable
        columns={['Phase', 'Typical length', 'What happens', 'Ends with']}
        rows={[
          ['Orientation', '1 to 2 days', 'Company policies, contracts, system access', 'Logins that work'],
          ['Foundation skills', '1 to 2 weeks', 'Communication, listening, empathy, voice and accent, call handling', 'Soft-skill assessment'],
          ['Product and systems', '1 to 4 weeks', 'The client’s products and policies; CRM, ticketing, knowledge base', 'Client certification test'],
          ['Nesting', '2 to 4 weeks', 'Live calls with a trainer or SME close by, softer targets', 'Quality threshold met'],
          ['Production', 'Ongoing', 'Full queue, full targets, refreshers when the process changes', 'Recertification'],
        ]}
        note="Lengths from PITON-Global (December 2025). ZeniaHR describes 2 to 4 weeks of classroom training and 1 to 3 weeks of nesting for most processes."
      />
      <p>
        The biggest variable is the account. A simple retail order line might need one week of
        product training. Technical support for a software client can need a month or more. Other
        sources line up with this:{' '}
        <ExtLink href={SRC.zenia}>ZeniaHR</ExtLink>, which builds HR software for Indian staffing
        firms, says simple processes may train for one to two weeks while technical support,
        banking or healthcare processes take four weeks or more, and{' '}
        <ExtLink href={SRC.seismic}>Seismic</ExtLink> puts most call center onboarding at three to
        six weeks.
      </p>
      <PhaseLengthFigure />
      <p>
        Two things follow for anyone designing a program. First, the classroom is only about half
        the path, so a plan that ends at the certification test is half a plan. Second, the
        complex accounts are where a fixed calendar fails: when product training runs long, the
        temptation is to shorten nesting to hit the client’s go-live date, which is exactly where new
        agents need the most support.
      </p>
    </Section>
  )
}

export function CurriculumSection() {
  return (
    <Section id="curriculum" title="What a BPO new-hire curriculum covers">
      <p>
        A voice process curriculum has four layers. The client changes the top two; the bottom two
        are the same for almost every account, which is why many BPOs run them as a shared academy
        before agents are assigned.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Communication and call craft:</strong> listening, questioning, empathy statements,
          telephone etiquette, voice and accent, call opening and closing, hold and transfer etiquette.
        </li>
        <li>
          <strong>Compliance and data:</strong> identity verification, data protection, clean-desk
          rules, and the client’s sector rules (payments, health records, collections).{' '}
          <ExtLink href={SRC.pitonPrograms}>PITON-Global</ExtLink> says reputable providers test these
          in the first 48 hours and withhold system access until agents pass.
        </li>
        <li>
          <strong>Systems:</strong> the CRM, dialer, ticketing tool and knowledge base, practiced in
          a sandbox that mirrors production.
        </li>
        <li>
          <strong>The client’s process:</strong> products, policies, call types, scripts or talk
          tracks, escalation paths, call categorization and documentation.
        </li>
      </ul>
      <p>
        India publishes national standards for these roles, and they are a useful check on how
        much of a program should be practice. The{' '}
        <ExtLink href={SRC.nqrVoice}>Customer Care Executive, Domestic Voice</ExtLink> qualification
        from the IT-ITeS Sector Skills Council (SSC/Q2210) runs 450 hours, and 272 of them are
        practical. The{' '}
        <ExtLink href={SRC.dgt}>apprenticeship curriculum for a BPO Executive (Voice)</ExtLink> from
        the Directorate General of Training stretches to 12 months of on-the-job training, with
        modules on telephone etiquette, accent neutralization, call opening and closing procedure,
        and call categorization.
      </p>
      <StandardHoursFigure />
      <p>
        The newest of the three, the{' '}
        <ExtLink href={SRC.nqrIt}>IT Customer Care Executive</ExtLink> qualification approved in
        February 2025, is shorter at 270 hours and expects agents to use Gen AI tools inside BPM
        platforms for voice and non-voice work. Whatever standard you follow, the ratio is the
        lesson: in the national standards, practical hours outweigh theory. Most company classrooms
        run the other way, with days of slides and a handful of mock calls at the end.
      </p>
    </Section>
  )
}

export function MockCallsSection() {
  return (
    <Section id="mock-calls" title="Mock calls: the part most BPO programs under-build">
      <p>
        A mock call is a rehearsal of a real call type: a trainer or colleague plays the customer,
        the trainee handles it on the real systems, and someone scores it on the same QA form the
        client uses. It is the only part of the classroom that looks like the job.
      </p>
      <p>
        The weak version is common. The trainer reads a sample call aloud, trainees take turns on
        one or two mock calls in the last days before certification, and feedback is general:
        “more empathy,” “slow down.” Trainees then meet their first angry customer in nesting,
        with real customers and the client’s quality scores at stake.
      </p>
      <p>
        The stronger version starts as soon as systems training starts. Each day, every trainee
        takes scored mock calls on the call types that make up most of the queue, and the score
        uses the client’s QA form line by line, so feedback names the item that was missed.
      </p>
      <MockCallFigure />
      <p>
        Notice what the week-one call gets wrong. Every line is something a trainee would know
        from the slides. The failure is doing it in order, under pressure, while typing into the
        CRM. That is a skill only repetitions build. A practical rule: before the certification
        test, each trainee should pass the full QA form on every major call type, and ten to fifteen
        scored calls per type is a reasonable starting target. Set your own number from your QA
        data, but set one. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric guide
        </Link>{' '}
        covers how to write anchors trainers will score the same way. If you run a smaller in-house team, our{' '}
        <Link href="/blog/call-center-training-program" className={LINK}>
          call center training program
        </Link>{' '}
        teaches one call type at a time and puts new hires on it in week two.
      </p>
      <p>
        Volume is the hard part, because a trainer playing the customer can run only one call at a
        time. In a batch of 25, ten calls each per call type is hundreds of trainer-hours.{' '}
        <ExtLink href={SRC.ascentify}>Ascentify</ExtLink>, a training vendor, describes a BPO that
        rebuilt its retraining around call simulations of eight common scenarios plus blended
        learning, and reports cutting training from six weeks to three and trainer involvement from
        40 to 18 hours a week (a vendor case study from May 2024, not an independent result).
      </p>
    </Section>
  )
}
