import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { QuestionDeck } from './figures-questions'
import { RubricScorer } from './figures-rubric'
import { CRITERIA } from './rubric'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// questions, rubric, feedback, interviewers, semester plan
// ------------------------------------------------------------------------------
export function QuestionsSection() {
  return (
    <Section id="questions" title="Mock interview questions for college students, by year">
      <p>
        A first-year student practicing for an internship and a senior heading into a final round need
        different questions. Pick the set that matches the student’s next real interview, and give the
        interviewer the job description in advance; Illinois and Penn State both ask students to bring one.
      </p>
      <QuestionDeck />
      <p>
        Every set opens with an easy question and closes with one that tests research or judgment, and each
        includes at least one behavioral question scored for STAR (situation, task, action, result). For
        specialized rounds, match the format: the{' '}
        <ExtLink href={SRC.iheMock}>University of Chicago</ExtLink> lets students choose a behavioral, consulting
        case or investment banking practice interview, while Penn State’s program does not offer case
        interviews at all. Students heading into sales jobs should expect a live role play; our guide to the{' '}
        <Link href="/blog/sales-role-play-interview" className={LINK}>
          sales role play interview
        </Link>{' '}
        covers that format. Career centers that also host local high schools can use our{' '}
        <Link href="/blog/mock-interviews-for-high-school-students" className={LINK}>
          mock interviews for high school students
        </Link>{' '}
        guide, which covers answers for students with no work history.
      </p>
    </Section>
  )
}

export function RubricSection() {
  return (
    <Section id="rubric" title="A mock interview rubric for college students">
      <p>
        Volunteer interviewers are generous by default, and generous feedback is useless. A rubric with
        written anchors for each score is what turns “you did great” into “your result was missing in two of
        three stories.” Keep it to four criteria so an interviewer can score while listening.
      </p>
      <RubricScorer />
      <DataTable
        columns={['Criterion', '1: not yet', '4: strong']}
        rows={CRITERIA.map((c) => [c.name, c.anchors[0], c.anchors[3]])}
        note="Example rubric written for this post. Scores 2 and 3 are shown in the figure above."
      />
      <p>
        Two rules make the rubric work. First, every interviewer scores from the anchors, not from gut feel, so
        a student seen by an alumna on Monday and a counselor on Thursday gets comparable marks. Second, the
        rubric ends in a readiness mark. NACE’s members describe employers marking students “Ready,” “Almost
        Ready” or “Not Ready” after each mock; that one word tells the student and the office who needs another
        round. For more on writing anchors that two scorers agree on, see our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric guide
        </Link>
        ; the method carries over from sales to interviews.
      </p>
    </Section>
  )
}

export function FeedbackSection() {
  return (
    <Section id="feedback" title="Feedback that changes the second answer">
      <p>
        The feedback is the part students remember, and the part most volunteers get wrong. Compare two
        versions after the same weak answer to “Tell me about a time you missed a deadline”:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Weak:</strong> “Good energy! Maybe be a bit more confident, and work on your STAR answers.”
          Nothing here tells the student what to say differently.
        </li>
        <li>
          <strong>Strong:</strong> “You spent most of the answer on why the deadline slipped. Say what you did
          about it in your second sentence, and finish with what you changed afterward. Try it again now.”
        </li>
      </ul>
      <p>
        The strong version names one moment, gives one change, and asks for the retry immediately. Add a quick
        example of a good answer and you have behavioral skills training (instruction, modeling, rehearsal and
        feedback), the method studied by{' '}
        <ExtLink href={SRC.stocco}>Stocco and colleagues (2017)</ExtLink>: all five college students in their
        study learned the targeted interview skills. It was not quick, though. Training and simulated
        interviews averaged close to 11 hours per student, and the authors note their procedure may be more
        time-intensive than what career centers usually do. Most offices cannot give that time, which is why
        the practice rounds between staff mocks matter so much.
      </p>
      <p>
        Recording helps the student see what feedback alone does not convey. In a{' '}
        <ExtLink href={SRC.nursing}>2023 study of 19 health professions students</ExtLink>, recorded virtual mock
        interviews raised confidence and preparedness and lowered anxiety, and when students watched their
        recordings, they named eye contact and filler words themselves. A problem a student spots on their own
        tape is hard to argue with. Our guide to{' '}
        <Link href="/blog/sales-coaching-techniques" className={LINK}>
          coaching techniques for call reviews
        </Link>{' '}
        uses the same idea with sales teams.
      </p>
    </Section>
  )
}

export function InterviewersSection() {
  return (
    <Section id="interviewers" title="Who should play the interviewer">
      <p>
        Staff time is the scarcest input, so spend it on the round that decides readiness, and fill the rest
        with cheaper interviewers. Each option has a job it does well:
      </p>
      <DataTable
        columns={['Interviewer', 'Best for', 'Watch out for']}
        rows={[
          ['Career staff or trained coaches', 'The readiness round; judgment on fit', 'Capacity: Illinois caps it at one per student per semester'],
          ['Trained peers', 'Early practice rounds, many of them', 'Kindness over accuracy without a rubric'],
          ['Alumni and employer volunteers', 'Realistic industry questions; new employer contacts', 'Cancellations; NACE members keep staff and faculty as backups'],
          ['Recorded video practice', 'Self-review at any hour', 'No follow-up questions; it cannot push back'],
          ['AI voice interviewers', 'Repetition with follow-up questions at any hour', 'Fit and nuance still need a human reviewer'],
        ]}
        note="Penn State uses trained peers and staff; Illinois points students to Big Interview between mocks; NACE’s members suggest alumni from companies that have not recruited on campus."
      />
      <p>
        AI is no longer unusual in this role. A{' '}
        <ExtLink href={SRC.naceAi}>NACE quick poll published in November 2025</ExtLink> found 76% of career
        centers use AI as an assistive tool with students, up from about 20% in spring 2023, with interview
        preparation among the leading uses. Among offices not using it, 64% named a lack of staff expertise and
        48% a lack of staff capacity.
      </p>
      <Disclosure />
      <p>
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> is one option: a voice interviewer that asks
        follow-up questions, built from the job description and scored on the rubric your office uses. Students
        get 50% off the Starter and Pro plans for a year ($10 and $49.50 a month), and institutions can ask for
        credit packages (pricing page, December 2026). For a comparison of seven AI mock interview platforms and
        their prices, see our sister site’s{' '}
        <ExtLink href={SRC.ttPlatforms}>roundup of AI mock interview platforms</ExtLink>. Whatever you choose,
        the AI round should feed the human one: students arrive at the staff mock having already fixed the
        obvious problems.
      </p>
    </Section>
  )
}

export function SemesterPlanSection() {
  return (
    <Section id="semester-plan" title="A semester plan for a career center or placement cell">
      <p>
        Here is how the pieces fit for one cohort, whether you call it a career center or, as many Indian
        colleges do, a training and placement cell. Ask faculty to book early: Penn State wants three to four
        weeks of notice for class assignments.
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Weeks 1 and 2, workshop.</strong> One group session on STAR and “Tell me about yourself.”
          Each student writes three stories from classes, jobs or projects.
        </li>
        <li>
          <strong>Weeks 3 and 4, practice rounds.</strong> Two rounds per student with trained peers or an AI
          interviewer, scored on the four-part rubric. No staff time yet.
        </li>
        <li>
          <strong>Weeks 5 and 6, staff or alumni mock.</strong> 45 minutes in the pause-and-retry format, with
          a readiness mark at the end.
        </li>
        <li>
          <strong>Weeks 7 and 8, the fix.</strong> “Almost ready” students run two more practice rounds on their
          weakest criterion; “not ready” students also rebook the workshop.
        </li>
        <li>
          <strong>Weeks 9 and 10, employer day.</strong> “Ready” students sit a panel of alumni or recruiters.
          Everyone else gets a second staff mock. Send panelists the{' '}
          <Link href="/blog/recruiter-training-program#questions" className={LINK}>
            questions a recruiter should not ask
          </Link>{' '}
          beforehand.
        </li>
      </ol>
      <p>
        Track three numbers: the share of students who completed at least two scored rounds, the share marked
        ready, and the average rubric gain between first and second attempts. Those tell you more than a count
        of appointments booked.
      </p>
    </Section>
  )
}
