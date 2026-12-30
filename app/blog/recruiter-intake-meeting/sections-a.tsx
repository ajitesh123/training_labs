import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { VagueToFact } from './figures-talk'

// ------------------------------------------------------------------------------
// why intake decides the search, the agenda, the questions
// ------------------------------------------------------------------------------
export function WhyItMattersSection() {
  return (
    <Section id="why-it-matters" title="Why does the intake meeting decide the search?">
      <p>
        Most of the trouble in a search shows up later and starts here. The recruiter sends profiles that match the job ad
        and the manager rejects them for reasons that were never written down. Feedback takes a week. The best finalist asks
        for $5,000 above the range, and nobody knows who can approve it. Each of those is a question nobody asked in the
        first meeting.
      </p>
      <p>
        Both sides tend to think the relationship is fine. In Metaview’s{' '}
        <ExtLink href={SRC.metaview}>2026 AI and Hiring Alignment Report</ExtLink>, 90% of recruiting leaders and hiring
        managers rated their working relationship good or excellent, and 58% admitted they had thought about working around
        the other side. Metaview sells interview software, so read the exact numbers lightly. The gap between the two is the
        point: politeness in the meeting, workarounds after it.
      </p>
      <Figure
        title="Minutes per vacancy: setting the search up, then chasing it"
        caption="Estimates from UK HR leaders, shown in minutes per vacancy. The first bar is the intake meeting; the other two are the work of getting feedback and decisions out of the people who were in it."
        source="Totaljobs survey of 748 UK HR leaders, June to July 2025, published August 2025: 2.8, 3.1 and 3.1 hours per vacancy."
      >
        <AnimatedBars
          format="int"
          items={[
            { label: 'Intake meeting with stakeholders', value: 168, highlight: true },
            { label: 'Aligning internal feedback', value: 186 },
            { label: 'Follow-up and decisions with hiring managers', value: 186 },
          ]}
        />
      </Figure>
      <p>
        In a survey of 748 UK HR leaders that <ExtLink href={SRC.totaljobs}>Totaljobs published in August 2025</ExtLink>,
        aligning feedback and following up on decisions with hiring managers took more than twice as long as the intake
        meeting itself. Some of that chasing is unavoidable. Much of it is the intake meeting, postponed. And the meeting that fixes it is being cut: in the{' '}
        <ExtLink href={SRC.lhra}>LHRA 2026 Talent Acquisition Trends Study</ExtLink> (November 2026), 31% of employers said
        they had reduced or stopped hiring manager calibration conversations in the past year.
      </p>
    </Section>
  )
}

export function AgendaSection() {
  return (
    <Section id="agenda" title="How long should an intake meeting be? A 45-minute agenda">
      <p>
        Published guides agree on the range, not the number. TapTalent’s{' '}
        <ExtLink href={SRC.taptalent}>intake form (November 2026)</ExtLink> plans a 30 to 45 minute kickoff within two
        business days of the requisition being approved. Treegarden’s{' '}
        <ExtLink href={SRC.treegarden}>agenda (October 2026)</ExtLink> runs 40 minutes, and Dover’s{' '}
        <ExtLink href={SRC.dover}>kickoff guide (November 2026)</ExtLink> allows 30 to 60. We use 45. Under 30, the pay
        range and the feedback deal get skipped. Over an hour, the meeting has turned into writing the job ad together.
      </p>
      <DataTable
        columns={['Minutes', 'Part', 'You leave with']}
        rows={[
          ['0 to 5', 'Why now', 'One event that shows what the empty seat costs'],
          ['5 to 15', 'First 90 days', 'Two or three outcomes, each with a number'],
          ['15 to 25', 'Must-haves', 'No more than three, each with its screen question'],
          ['25 to 30', 'Pay and level', 'The approved range, and the name of whoever signs above it'],
          ['30 to 37', 'Interview loop', 'Interviewers by name, how long each, one decision maker'],
          ['37 to 42', 'Feedback deal', 'A turnaround per round and the first calibration date'],
          ['42 to 45', 'Read back', 'The form, read aloud and corrected before anyone leaves'],
        ]}
        note="The hero at the top of this page runs the same agenda and fills in the form as each part ends."
      />
      <p>
        Prepare for ten minutes before you go in. Read the last ad for the role and the notes from the last search, if there
        was one. Pull three real profiles you could send tomorrow. As{' '}
        <ExtLink href={SRC.shrmTips}>SHRM’s advice for recruiters</ExtLink> puts it, show up with market research on the
        role; a recruiter who can say “people with all seven of these earn more than your range” is advising, not taking an
        order.
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="Intake meeting questions to ask the hiring manager, and the follow-up for vague answers">
      <p>
        The first question in each part is easy, and every template has it.{' '}
        <ExtLink href={SRC.workable}>Workable’s list</ExtLink> was already asking for the top three contributions in the
        first 90 or 120 days back in 2018. What decides the meeting is the second question, the one you ask when the first
        answer comes back as an adjective. The rule is short: when you hear an adjective, ask for an event, a number, a name
        or a date. Pick a part of the meeting to watch it work.
      </p>
      <VagueToFact />
      <p>
        Notice that none of the follow-ups argue with the manager. “Someone who can handle pressure” is not wrong; it is
        just impossible to screen for. The question about the best person they have had turns it into three things a
        recruiter can check on a phone call. Here are the rest of the questions we would bring, with the answer that should
        make you ask again.
      </p>
      <DataTable
        columns={['Part', 'Ask', 'If you hear', 'Follow up with']}
        rows={[
          ['Why now', 'Is this a new role or a backfill?', '“A backfill.”', 'Why did the last person leave, and what would you change about the job?'],
          ['90 days', 'What should they have done by day 90?', '“Settled in.”', 'What number would tell you it worked, and what is it today?'],
          ['Must-haves', 'What does this person need on day one?', '“Strong communication.”', 'Tell me about a time someone in this job struggled because of it.'],
          ['Must-haves', 'Would you reject an otherwise strong candidate without this?', '“Ideally they’d have it.”', 'If they were perfect on everything else, yes or no?'],
          ['Pay', 'What is the approved range?', '“We’re flexible.”', 'If the best person asks for 10% above the top, who can say yes?'],
          ['Level', 'What title and level is this?', '“Senior-ish.”', 'Whose level on the current team would this person match?'],
          ['Loop', 'Who interviews?', '“The team.”', 'Which people, for how long each, and who can say no on their own?'],
          ['Sourcing', 'Where did your best people come from?', '“All over.”', 'Name two companies you would love to hire from, and one you would avoid.'],
          ['Pitch', 'Why would a strong candidate say no to us?', '“They wouldn’t.”', 'What did the last two people who turned us down say?'],
        ]}
        note="Questions written for this guide. Put them in your own words; keep the follow-ups."
      />
      <p>
        The pitch question is the one most intake meetings skip, and it matters most on the phone screen. If the honest
        reason to say no is the night shift, the recruiter should say so in the first minute of every call, not discover it
        in the final interview.
      </p>
    </Section>
  )
}
