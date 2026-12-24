import Link from 'next/link'
import type { ReactNode } from 'react'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { DRILLS, type DrillId, RUN_SHEET, drillById } from './data'
import { ObjectionRelay } from './figures-drills'

// ------------------------------------------------------------------------------
// why practice, the run sheet, the ten drills
// ------------------------------------------------------------------------------
function H3({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 font-mono text-[17px] font-bold uppercase leading-tight text-ink sm:text-[18px]">{children}</h3>
}

function DrillNote({ id, children }: { id: DrillId; children: ReactNode }) {
  const d = drillById(id)
  return (
    <p>
      <strong>
        {d.n}. {d.name}.
      </strong>{' '}
      {d.setup} {children}
    </p>
  )
}

export function WhyPracticeSection() {
  return (
    <Section id="why-practice" title="Why most training in sales meetings changes nothing on calls">
      <p>
        Meeting time comes out of selling time. Salesforce’s{' '}
        <ExtLink href={SRC.salesforce}>2026 State of Sales report</ExtLink> (a survey of 4,050 sales professionals in August and September
        2025) found the average seller spends 40% of the week selling. A 30-minute training block in the weekly meeting has to earn its
        place against that.
      </p>
      <p>
        It usually does not, because the common format is someone talking: a framework, a win story, a team that nods. Everyone has heard a
        good answer to the price objection; nobody has said one. In a well-known study,{' '}
        <ExtLink href={SRC.roediger}>Roediger and Karpicke (2006)</ExtLink> had students either reread a passage or practice recalling it.
        Rereading won on a test five minutes later and made students more confident. Two days and a week later, the students who had
        practiced recalling remembered substantially more.
      </p>
      <p>
        In a sales meeting, the slide is the rereading. Saying the line from memory to someone playing the buyer is the recall practice.
        Reps also say they want more of it. In the same Salesforce survey, 47% of Gen Z reps said they do not get enough roleplay before
        customer calls, 46% said they rarely get feedback on their sales conversations, and they named lack of manager time as the top
        obstacle. The weekly meeting is the one slot where the reps and the manager are already in the room.
      </p>
    </Section>
  )
}

export function RunSheetSection() {
  return (
    <Section id="run-sheet" title="The 30-minute run sheet">
      <p>
        Every drill below fits the same shape, the one in the figure at the top. Half the time is practice. The rest exists to aim the
        practice at one moment and to carry it into next week’s calls.
      </p>
      <DataTable
        columns={['Minutes', 'What happens', 'Output']}
        rows={[
          [`${RUN_SHEET[0].from} to ${RUN_SHEET[0].to}`, RUN_SHEET[0].what, 'Everyone hears the moment that went wrong'],
          [`${RUN_SHEET[1].from} to ${RUN_SHEET[1].to}`, RUN_SHEET[1].what, 'A target line and one pass mark on the board'],
          [`${RUN_SHEET[2].from} to ${RUN_SHEET[2].to}`, RUN_SHEET[2].what, 'Every rep sells once and scores once'],
          [`${RUN_SHEET[3].from} to ${RUN_SHEET[3].to}`, RUN_SHEET[3].what, 'The room hears the best version out loud'],
          [`${RUN_SHEET[4].from} to ${RUN_SHEET[4].to}`, RUN_SHEET[4].what, 'A named call to try it on this week'],
        ]}
        note="Example run sheet written for this post. With a 45-minute meeting, keep the same shape and give the extra time to a second drill round."
      />
      <p>
        Three rules keep it honest. One moment per meeting: “discovery” is a topic, while “the buyer says they already have a vendor” is a
        moment. Say the pass mark before anyone practices, so the observer scores something observable. And the commitment names a real
        call; next week opens by asking how it went, which is also how you find next week’s clip.
      </p>
    </Section>
  )
}

export function DrillsSection() {
  return (
    <Section id="drills" title="10 sales training drills for meetings, with pass marks">
      <p>
        Each drill trains one moment and ends in a pass mark the observer can check without judgment calls. Times include the rotation in
        threes. If you already have a list of{' '}
        <Link href="/blog/sales-training-topics" className={LINK}>
          sales training topics
        </Link>
        , these are the formats to run them in.
      </p>
      <DataTable
        columns={['Drill', 'Trains', 'Pass mark', 'Time']}
        rows={DRILLS.map((d) => [`${d.n}. ${d.name}`, d.trains, d.pass, `${d.minutes} min`])}
        note="Drills and pass marks are examples written for this post. Swap in your own buyers, products and objections."
      />
      <H3>Openers</H3>
      <DrillNote id="hangup">
        The raised hand makes the cost of a weak opener visible, and the restart lets the rep fix it at once. Three tries in a row, each a
        little better, is the repetition the drill exists for.
      </DrillNote>
      <DrillNote id="voicemail">
        Reading a voicemail aloud against a timer makes the cuts obvious. Cut anything the listener cannot act on, such as the company
        history.
      </DrillNote>
      <H3>Discovery</H3>
      <DrillNote id="twoDown">
        Write the hidden fact from a real deal, such as a contract that renews in March, so the drill rewards the questions that found it
        last quarter.
      </DrillNote>
      <DrillNote id="sayBack">
        It feels slow the first time. That is the point: the summary is where a buyer decides you were listening, and it is the first
        thing to go when a rep is nervous.
      </DrillNote>
      <H3>Objections and price</H3>
      <DrillNote id="relay">
        The vote turns comments into a decision, and the last step, where everyone says the winning reply, turns the decision into
        practice. Here is how one round plays out.
      </DrillNote>
      <ObjectionRelay />
      <DrillNote id="priceStop">
        The observer’s count is the score. Reps who fill the silence usually fill it with a discount or a justification the buyer did not
        ask for. For more replies to practice, see our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>
        .
      </DrillNote>
      <H3>Demos and next steps</H3>
      <DrillNote id="demo90">
        The timer forces a choice of one thing to show. The interruption tests whether the rep knows why that one thing matters to this
        buyer.
      </DrillNote>
      <DrillNote id="nextStep">
        A next step without a decision attached is a follow-up, not a step. The drill makes reps say what the buyer will decide.
      </DrillNote>
      <H3>Drills built on real calls</H3>
      <DrillNote id="rewind">
        This is the drill to fall back on when you are not sure what to run, because the clip chooses the topic for you.
      </DrillNote>
      <DrillNote id="teachBack">
        It spreads a line that already worked with your buyers, which beats any line from a book, and it gives a rep public credit for a
        specific behavior.
      </DrillNote>
      <p>
        If you want ready-made buyer briefs to pair with these formats, our sister site SnapSDR publishes{' '}
        <ExtLink href={SRC.snapsdrScenarios}>12 sales role play scenarios with buyer briefs and a scorecard</ExtLink>.
      </p>
    </Section>
  )
}
