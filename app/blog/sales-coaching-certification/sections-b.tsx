import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { InHouseCost } from './figures-cost'
import { AccPath } from './figures-icf'
import { CoachingScorecard } from './figures-score'

// ------------------------------------------------------------------------------
// the watched session, ICF, in-house certification, which one to choose
// ------------------------------------------------------------------------------
export function WatchedSection() {
  return (
    <Section id="watched" title="What a watched coaching session should check">
      <p>
        If a program certifies by watching you coach, ask to see the sheet the assessor fills in. A good one checks behaviors you could hear on
        a recording, not impressions like “builds rapport”. Here is a short version you can use to judge a program, or to run your own.
      </p>
      <CoachingScorecard />
      <p>
        Both managers in the example spotted the same problem at 14:20. The first one listed it fourth, after three other faults, and ended with
        advice nobody can act on. The second asked first, chose that one moment, let the rep find the better question, and booked practice and
        a check. The rep in the second version leaves with one thing to do by Thursday. The rep in the first leaves with five things to feel bad
        about.
      </p>
      <p>
        That difference is what a watched assessment catches and a quiz cannot. A manager can answer “should you ask the rep for their view
        first?” correctly and still open every debrief with a list. For a deeper look at the moves inside a call review, see our guide to{' '}
        <Link href="/blog/sales-coaching-techniques" className={LINK}>
          sales coaching techniques
        </Link>
        .
      </p>
    </Section>
  )
}

export function IcfSection() {
  return (
    <Section id="icf" title="Do you need an ICF credential to be a sales coach?">
      <p>
        Not to coach your own team. If you plan to coach clients for a living, the International Coaching Federation’s credentials are the
        recognized standard, and the entry level is the Associate Certified Coach (ACC). It is a credential for coaching in general: it tests
        how you coach, not whether you know sales.
      </p>
      <AccPath />
      <p>
        The hours are the real barrier. ICF asks for <ExtLink href={SRC.icfExperience}>100 hours of client coaching</ExtLink>, at least 75 of
        them paid, with at least eight clients. Coaching that is part of your job inside a company counts as paid, but each hour has to be
        coaching in ICF’s sense, so read its definitions before you log your one-to-ones. The{' '}
        <ExtLink href={SRC.icfExam}>exam</ExtLink> is 60 multiple-choice questions in 90 minutes, and the application fee runs from{' '}
        <ExtLink href={SRC.icfApply}>$175 to $625</ExtLink> depending on how you trained and whether you are a member.
      </p>
      <p>
        The part worth copying, even if you never apply, is the{' '}
        <ExtLink href={SRC.icfGuide}>performance evaluation</ExtLink>: a recorded coaching session, assessed against a written standard. ICF
        has announced that, for applications from 2027, mentor observation will change how this works; the{' '}
        <ExtLink href={SRC.icf2027}>CredentialPrep summary</ExtLink> links each change to ICF’s pages. If you coach sales teams for a living,
        a sensible pairing is an ICF credential for the coaching and a sales program for the content.
      </p>
    </Section>
  )
}

export function InHouseSection() {
  return (
    <Section id="in-house" title="Certify your own sales managers">
      <p>
        If you lead a sales team, you probably do not need an outside certificate at all. You need to know which of your managers can coach,
        and you can find that out directly: write a short rubric like the one above, then have a senior leader watch each manager coach a real
        rep two or three times, with a short debrief after each.
      </p>
      <InHouseCost />
      <p>
        With the example inputs, that is 18 hours of the observer’s time, about $1,283 at the{' '}
        <ExtLink href={SRC.bls}>BLS median wage for sales managers</ExtLink> ($71.28 an hour, May 2025). The money is small. The calendar is
        not: 18 hours is nearly half of a senior leader’s working week, which is why in-house certification often slips. Spread it over a quarter, one session
        a week, and it fits.
      </p>
      <p>
        A weak version certifies everyone who attends the kickoff. A stronger version certifies a manager only when all five lines on the sheet
        say yes in a real session, and sends the rest back to practice one line at a time. Pair it with a weekly rhythm like our{' '}
        <Link href="/blog/sales-coaching-framework" className={LINK}>
          sales coaching framework
        </Link>{' '}
        so the coaching has somewhere to happen after the certificate.
      </p>
      <Disclosure />
      <p>
        Managers also need somewhere to practice the conversation before they have it with a real rep who is upset about a lost deal.{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> can play that rep, defensive or quiet or sure the buyer was wrong, and score the
        manager against your rubric. The Business plan is $299 a month for 15 seats and 2,990 pooled minutes (December 2026). Keep a person
        on the final check: software can tell you whether the manager asked the rep first, and a senior leader should decide whether they are
        ready to coach the team.
      </p>
    </Section>
  )
}

export function WhichSection() {
  return (
    <Section id="which-one" title="Which sales coaching certification should you choose?">
      <DataTable
        columns={['If you are', 'Start with', 'Why']}
        rows={[
          ['A new sales manager who wants a model', 'A self-paced course such as RAIN Sales Coaching ($199 a month)', 'Cheap and structured. The certificate means you finished it.'],
          ['A manager who wants proof you coach well', 'Institute of Sales Coaching, Level 1 (£2,250)', 'A tutor watches you coach, and you log real sessions for months.'],
          ['An enablement lead with 10 or more managers', 'Your own watched sessions, plus a vendor program if you want one shared model', 'You see every manager coach a real rep. Vendor programs quote on request.'],
          ['Building a coaching business', 'ICF’s ACC, plus a sales program for the content', 'Clients recognize ICF; it needs 100 client hours.'],
          ['A consultant selling a sales system to clients', 'Strategy Sprints ($7,500 to $9,000)', 'It certifies a built system, not your coaching.'],
        ]}
        note="Prices read December 18, 2026, for one person."
      />
      <p>
        Whichever you choose, ask the provider one question before you pay: “At what point does someone watch me coach, and what do they
        score?” If the answer is never, you are buying a course, which may still be what you need. Just do not mistake it for proof.
      </p>
    </Section>
  )
}
