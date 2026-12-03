import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { CapacityCalculator } from './figures-capacity'
import { SessionTimeline } from './figures-session'

// ------------------------------------------------------------------------------
// the gap, the capacity math, the 45-minute format
// ------------------------------------------------------------------------------
export function GapSection() {
  return (
    <Section id="the-gap" title="Why most college students never do a mock interview">
      <p>
        Students say they want interview practice, employers say the interview decides entry-level hires, and
        yet few students actually sit a mock interview. Three numbers show the gap.
      </p>
      <Figure
        title="Career center services students used, 2024 (percent of respondents)"
        caption="Undergraduates at four-year schools who answered NACE’s question on which career center services they used (5,170 respondents). Half of all undergraduates surveyed (50.5%) had not visited the career center at all that year."
        source="NACE, The 2024 Student Survey Report: Four-Year Schools (September 2024), figures 34 and 36."
      >
        <AnimatedBars
          format="pct"
          max={60}
          items={[
            { label: 'Resume assistance', value: 56.2 },
            { label: 'Internship and co-op search', value: 26.5 },
            { label: 'Job search', value: 20.2 },
            { label: 'Career counseling or coaching', value: 20.1 },
            { label: 'Mock interview prep', value: 17.3, highlight: true, note: '17.3%' },
            { label: 'Networking prep', value: 15.5 },
          ]}
        />
      </Figure>
      <p>
        In <ExtLink href={SRC.naceStudent}>NACE’s 2024 Student Survey</ExtLink>, 17.3% of undergraduates who
        answered had used mock interview prep, against 56.2% for resume help. An{' '}
        <ExtLink href={SRC.iheStudentVoice}>Inside Higher Ed Student Voice survey</ExtLink> (November 2023)
        shows the same pattern from the other side: 59% of students said career centers should offer interview
        prep or mock interviews, but only 12% of students who had used their center said they had benefited
        from it. Meanwhile, a Handshake and SHRM report cited by{' '}
        <ExtLink href={SRC.iheMock}>Inside Higher Ed (May 2024)</ExtLink> found 79% of HR professionals call
        interview performance very important in entry-level hiring decisions.
      </p>
      <p>
        So the problem is not that students do not see the value. A resume can be reviewed by email, on the
        counselor’s schedule. A mock interview needs most of an hour, a trained person in the room at the same
        time, and a student brave enough to book it. That makes it the first service to run out.
      </p>
    </Section>
  )
}

export function CapacitySection() {
  return (
    <Section id="capacity" title="The capacity math: one staff member, 1,889 students">
      <p>
        Career centers are small. NACE’s{' '}
        <ExtLink href={SRC.naceBench}>2024-25 Career Services Benchmarks</ExtLink> (February 2025) put the
        median office at 7.0 full-time staff, and the{' '}
        <ExtLink href={SRC.pell}>Pell Institute’s summary of that report</ExtLink> (February 2026) gives an
        average of about 1,889 students per career staff member. Run the numbers on one person’s caseload with
        a 45-minute mock for every student:
      </p>
      <CapacityCalculator />
      <p>
        At those settings, one staff member who gives ten hours a week to mock interviews for 30 weeks can run
        about 400 of them, enough for roughly a fifth of their students to get one. Two mocks per student, the
        minimum we recommend below, halves that share.
      </p>
      <p>
        Campus policies show the strain. The{' '}
        <ExtLink href={SRC.illinois}>University of Illinois Career Center</ExtLink> limits students to one mock
        interview per semester and pauses the service over breaks. <ExtLink href={SRC.psu}>Penn State</ExtLink>{' '}
        asks for three to five business days to schedule one and requires faculty to get course assignments
        approved in advance, with three to four weeks of lead time, because of “high demand and limited
        staffing.” None of this is a failure of those offices. It is arithmetic, and it means the plan has to
        decide which round of practice needs a staff member and which rounds do not.
      </p>
    </Section>
  )
}

export function FormatSection() {
  return (
    <Section id="format" title="How to run a mock interview in 45 minutes">
      <p>
        NACE’s members, in a{' '}
        <ExtLink href={SRC.naceMock}>roundup of mock interview practices</ExtLink>, suggest 45 minutes: 20 to
        25 minutes of interview, then feedback. Campuses vary around that; Illinois runs 60 minutes and Penn
        State 30 to 60. The bigger choice is where the feedback goes.
      </p>
      <SessionTimeline />
      <p>
        The standard format saves all feedback for the end, so the first time a student can use it is in a real
        interview, weeks later. Inside Higher Ed’s{' '}
        <ExtLink href={SRC.iheMock}>list of mock interview ideas</ExtLink> suggests dividing the session in half:
        ask half the questions, pause for feedback, then resume so the student can change something while the
        interviewer is still watching. Research backs the instinct.{' '}
        <ExtLink href={SRC.barker}>Barker and colleagues (2019)</ExtLink> trained college students’ interview
        skills two ways and found that immediate feedback led to faster learning, better retention and more
        transfer to new interviews, with fewer training minutes, than feedback after the session.
      </p>
      <p>A run sheet for the pause-and-retry format:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Brief (3 minutes).</strong> Confirm the role, the format (in person, phone or video, matching
          the real interview), and the four things you will score.
        </li>
        <li>
          <strong>Part one (10 minutes).</strong> “Tell me about yourself,” one resume question and one
          behavioral question. No coaching yet.
        </li>
        <li>
          <strong>Feedback (7 minutes).</strong> One strength, one fix, with the exact sentence where the fix
          applies.
        </li>
        <li>
          <strong>Part two and retry (12 minutes).</strong> Two new questions, then the weakest answer from part
          one again.
        </li>
        <li>
          <strong>Feedback and plan (13 minutes).</strong> Score the rubric together, give the readiness mark,
          and agree on what the student practices before the next round.
        </li>
      </ol>
      <p>
        Record it if the student agrees. Inside Higher Ed recommends recording so students can watch themselves,
        and the student keeps the scored rubric as take-home feedback.
      </p>
    </Section>
  )
}
