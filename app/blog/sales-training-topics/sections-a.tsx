import Link from 'next/link'
import type { ReactNode } from 'react'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { type Role, SRC, TAG_FILL, TAG_LABEL, TOPICS } from './content'
import { ProofLadder } from './figures-gaps'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// know, do, review, then the 40 topics by role
// ------------------------------------------------------------------------------
export function KnowDoReviewSection() {
  return (
    <Section id="know-do-review" title="Know, do, review: three kinds of sales training topic">
      <p>
        Most lists of sales training topics mix two different things. Some topics are knowledge: a
        rep can learn your pricing tiers or your qualification framework from a page and prove it
        with a quiz. Others are skills: knowing that you should pause after saying the price does
        not mean you will pause when a buyer goes quiet. A third group are habits you can only check
        on real calls and real deals.
      </p>
      <ProofLadder />
      <p>Each kind needs a different format, a different amount of time and a different proof:</p>
      <DataTable
        columns={['Kind', 'Best format', 'Time per topic', 'Proof it worked']}
        rows={[
          ['Know', 'Reading, e-learning, a short live walkthrough', '30 to 60 minutes, once', 'Quiz or teach-back'],
          ['Do', 'Role play in pairs or with an AI buyer, scored', '15 to 20 minutes a week until it holds', 'Rubric score on a recorded role play'],
          ['Review', 'Call or deal review with a manager', 'One recording a week', 'The behavior shows up on live calls'],
        ]}
        note="Time ranges are our suggestions for a team running a weekly session, not benchmarks."
      />
      <p>
        The mistake is teaching a Do topic as if it were a Know topic. A slide on objection handling
        takes ten minutes and changes very little. The{' '}
        <ExtLink href={SRC.salesforce}>2026 State of Sales report</ExtLink> from Salesforce, a survey
        of 4,050 sales professionals in August and September 2025, found that 47 percent of Gen Z reps
        say they do not get enough role play before customer calls, and 46 percent rarely get
        feedback on their sales conversations. In the list below, every topic carries a tag so you
        can see which kind it is.
      </p>
    </Section>
  )
}

function TagChip({ tag }: { tag: keyof typeof TAG_LABEL }) {
  return (
    <span className={`tl-mono ml-2 inline-block border-2 border-ink px-1.5 align-middle text-[10px] font-bold leading-4 ${TAG_FILL[tag]}`}>
      {TAG_LABEL[tag]}
    </span>
  )
}

function TopicList({ role }: { role: Role }) {
  const items = TOPICS.filter((t) => t.role === role)
  return (
    <ol start={items[0].n} className="space-y-3">
      {items.map((t) => (
        <li key={t.n} className="border-l-4 border-ink pl-4">
          <p className="font-semibold text-ink">
            <span className="font-mono">{t.n}.</span> {t.name}
            <TagChip tag={t.tag} />
          </p>
          <p className="text-[16px] leading-relaxed text-ink-2">{t.line}</p>
        </li>
      ))}
    </ol>
  )
}

function RoleSection({ id, title, role, children }: { id: string; title: string; role: Role; children: ReactNode }) {
  return (
    <Section id={id} title={title}>
      {children}
      <TopicList role={role} />
    </Section>
  )
}

export function RoleSections() {
  return (
    <>
      <RoleSection id="all-reps" title="Sales training topics for every new rep" role="base">
        <p>
          These eight belong in every rep’s first month, whatever the role. Four are knowledge and can
          be front-loaded. The other four, from competitor positioning to listening, are where new
          reps sound new, so they need repetitions from week one. Our{' '}
          <Link href="/blog/sales-onboarding-checklist" className={LINK}>
            sales onboarding checklist
          </Link>{' '}
          shows how to sequence them across the first 90 days.
        </p>
      </RoleSection>

      <RoleSection id="sdr" title="Sales training topics for SDRs and BDRs" role="sdr">
        <p>
          SDR work is a few short moments repeated hundreds of times: the first 30 seconds of a call,
          the reply to a brush-off, the ask for a meeting. That makes SDR topics ideal for short,
          frequent drills, which our guide to{' '}
          <Link href="/blog/cold-call-practice" className={LINK}>
            cold call practice
          </Link>{' '}
          covers in detail.
        </p>
      </RoleSection>

      <RoleSection id="account-executives" title="Sales training topics for account executives" role="ae">
        <p>
          Account executive topics follow the deal: plan the call, find the real problem, show only
          what matters, put a number on the value, then hold the price. Discovery deserves the most
          time; SnapSDR, a sister site, keeps a{' '}
          <ExtLink href={SRC.snapsdrDiscovery}>bank of discovery call questions</ExtLink> by stage.
          For the replies themselves, see our{' '}
          <Link href="/blog/objection-handling-techniques" className={LINK}>
            objection handling techniques
          </Link>
          .
        </p>
      </RoleSection>

      <RoleSection id="account-managers" title="Sales training topics for account managers and CSMs" role="am">
        <p>
          Account managers rarely get sales training at all, yet their conversations carry renewal
          and expansion revenue. Most of their topics are Do topics because the hard part is a
          specific conversation: the renewal where usage dropped, the price increase, the customer
          who is angry about an outage.
        </p>
      </RoleSection>

      <RoleSection id="managers" title="Sales training topics for sales managers" role="mgr">
        <p>
          Manager training is where most programs are thinnest, and Factor 8’s survey suggests leaders
          know it (more on that below). The core shift is from doing the selling to building it in
          others, which is why coaching, role plays and call reviews sit at the center. Our{' '}
          <Link href="/blog/sales-coaching-framework" className={LINK}>
            sales coaching framework
          </Link>{' '}
          covers topics 34 to 36 in depth.
        </p>
      </RoleSection>
    </>
  )
}
