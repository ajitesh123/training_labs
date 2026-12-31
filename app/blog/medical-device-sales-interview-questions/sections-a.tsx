import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { AnswerScorer, RolePlayFormats } from './figures-answers'
import { StageMap } from './figures-stages'

// ------------------------------------------------------------------------------
// the stages, the questions by stage, weak and strong answers, the role play
// ------------------------------------------------------------------------------
export function StagesSection() {
  return (
    <Section id="stages" title="How does a medical device sales interview run?">
      <p>
        As a series of filters. The Lobby Network’s{' '}
        <ExtLink href={SRC.lobbyStages}>stage-by-stage guide (August 2026)</ExtLink> counts four to six stages, usually a recruiter
        screen, a hiring manager round, a panel, a field ride with a working rep and a final round. MedSalesBoard’s{' '}
        <ExtLink href={SRC.medsalesboard}>interview prep guide (December 2026)</ExtLink> gives the same order and notes the hiring
        manager is often the regional manager. The length is not an accident.{' '}
        <ExtLink href={SRC.msc}>Medical Sales College</ExtLink>, which sells a training program for career changers, says most
        device sales jobs draw 200 to 300 applicants.
      </p>
      <StageMap />
      <p>
        Each stage checks something different, so the same story can pass one and fail the next. A recruiter needs to hear that
        you chose this field on purpose and that the pay range works. A manager needs numbers. The rep on your field ride
        watches how you behave around customers. The panel wants to see you sell. The Lobby Network adds that coachability is
        the trait hiring managers weight most, which is why “tell me about a deal you lost” matters more than it sounds.
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="Medical device sales interview questions, by stage">
      <p>
        These are the questions that come up most across the guides we read, sorted by where you are likely to hear them, with
        what a strong answer contains. Three of them come from a manager’s side of the table: Jacobs Management’s{' '}
        <ExtLink href={SRC.jacobs}>guide for hiring managers (August 2026)</ExtLink> argues for asking where a candidate is
        credentialed, how they got their last meeting with a clinician, and for a teach-back of a procedure instead of “sell me
        this pen.” Prepare for both kinds of manager.
      </p>
      <DataTable
        columns={['Stage', 'Question', 'Why they ask', 'A strong answer has']}
        rows={[
          ['Screen', '“Why medical device sales, and why now?”', 'You chose this field on purpose', 'Something specific about the work, and proof you have seen it'],
          ['Screen', '“Are you open to this territory and the travel?”', 'Territories are large', 'A plain yes, or a plain limit'],
          ['Screen', '“What are your pay expectations?”', 'Fit with the range', 'A number from posted data, and a question about the plan'],
          ['Manager', '“Walk me through your best result.”', 'Evidence you sell', 'The number, your part in it, how it was measured'],
          ['Manager', '“Tell me about a deal you lost.”', 'Whether you take coaching', 'You own it, the real reason, what you changed'],
          ['Manager', '“Tell me about a time you learned something technical quickly.”', 'The product is clinical', 'A deadline, a method, a result'],
          ['Manager', '“How did you get your last new meeting with a clinician?”', 'Access is the hard part', 'A named route: appointments, coordinators, in-services'],
          ['Panel', '“I’m a surgeon who uses your competitor.”', 'Whether you can sell', 'Questions first, one feature, a next step'],
          ['Panel', '“Talk us through your 30-60-90 day plan.”', 'Whether you can plan a territory', 'Named accounts, how you learn the product, what good looks like by day 90'],
          ['Panel', '“Teach me the procedure as you would teach a new hire.”', 'It is part of the job, done live', 'Steps in order, the instruments, where the rep is useful'],
          ['Final', '“Which health systems are you credentialed at today?”', 'It sets when you can start in accounts', 'Systems named, what is current and what has lapsed'],
          ['Final', '“Are you comfortable in the OR and with on-call hours?”', 'The reality of the job', 'Honest about experience, aware of the rules'],
        ]}
        note="Stages vary by company: a recruiter may ask the pay question, or a panel may ask about credentialing. Prepare every row whatever the order."
      />
      <p>
        If you are moving from another kind of sales, our{' '}
        <Link href="/blog/sales-role-play-interview" className={LINK}>
          sales role play interview
        </Link>{' '}
        guide covers the general format. The rest of this guide is about what makes the device version different: clinicians,
        hospital rules and a buying process you cannot see from the hallway.
      </p>
    </Section>
  )
}

export function AnswersSection() {
  return (
    <Section id="answers" title="What does a weak and a strong answer sound like?">
      <p>
        Most weak answers are not wrong. They are general. “I’m a fast learner” and “I want to help people” could come from any of
        the 200 applicants. A strong answer contains things only you can say: a deadline you met, a number you hit, a case you
        watched. Try it below: each question has three marks a strong answer earns, and the middle answers earn only one.
      </p>
      <AnswerScorer />
      <p>
        You do not need a perfect story for every question. You need about five, each told in under ninety seconds, that can be
        bent to fit several questions. CourseCareers’{' '}
        <ExtLink href={SRC.coursecareers}>guide for candidates without sales experience (November 2026)</ExtLink> suggests five:
        learning something hard, working under pressure, persuading someone, fixing a mistake and handling a tough schedule.
        Write each with a number in it, then say it out loud until the number comes out without notes.
      </p>
      <p>
        Expect follow-ups. A good manager hears a vague answer and asks “how many?”, “what happened next?” or “what would you do
        differently?” The candidates who score well are the ones who answered those questions before they were asked.
      </p>
    </Section>
  )
}

export function RolePlaySection() {
  return (
    <Section id="role-play" title="The role play: what the panel scores">
      <p>
        The role play is the part most candidates fear and the part most worth practicing. The Lobby Network’s{' '}
        <ExtLink href={SRC.lobbyPitch}>guide to device interview pitches (December 2026)</ExtLink> describes three formats: “sell
        me this pen”, a prepared pitch on the company’s own product, and a scene inside the field ride or final round, often a
        surgeon who is happy with a competitor. Ask the recruiter which one to expect, how long you have and who will play the
        customer.
      </p>
      <RolePlayFormats />
      <p>
        Whatever the format, the panel is scoring the same handful of things. Vonvo’s{' '}
        <ExtLink href={SRC.vonvo}>breakdown of the round</ExtLink> lists clinical curiosity, knowing that a surgeon champion is not
        enough, talking about the cost of the whole case rather than the unit price, composure, honesty about what you know, and
        evidence of results. The hero at the top of this page turns those into five marks on a score sheet.
      </p>
      <p>
        The most common mistake is talking for several minutes before asking a question. The second is a clinical claim you
        cannot support. “I’d confirm that and come back to you” costs you nothing in an interview; an invented number can end
        it. For what a rep may and may not do in the operating room, and how a value analysis committee decides, see our guide to{' '}
        <Link href="/blog/medical-device-sales-training" className={LINK}>
          medical device sales training
        </Link>
        .
      </p>
    </Section>
  )
}
