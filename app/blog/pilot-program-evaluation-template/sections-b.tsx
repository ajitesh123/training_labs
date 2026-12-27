import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { SuccessCasePicker } from './figures-cases'
import { ComparisonTeamLift } from './figures-compare'
import { QuestionRewrite } from './figures-survey'

// ------------------------------------------------------------------------------
// comparison team, survey questions, success cases, the report itself
// ------------------------------------------------------------------------------
export function ComparisonSection() {
  return (
    <Section id="comparison-team" title="Was it the tool? Use a comparison team">
      <p>
        The most common evidence in a training pilot report is a before and after: the team scored 58 on day 0 and 72 on day 30. It
        looks like proof. It is not, for three ordinary reasons. People have seen the scenario before, so the second attempt is easier.
        New hires get better with every week on the job, tool or no tool. And pilot teams are often volunteers who were keen to begin
        with.
      </p>
      <p>
        The fix is a comparison team: a similar group, same role and roughly the same tenure, that keeps its usual routine and is scored
        on the same scenario on the same two days. Subtract its change from the pilot team’s change. The Treasury guide lists this among its
        key questions for evidence of promise: how do the pilot’s results compare with usual practice?
      </p>
      <ComparisonTeamLift />
      <p>
        In the example, the before and after says +14. The comparison team also rose by 8, so the change you can credit to the pilot is
        +6. That is still worth having, but it is a different sentence in a budget meeting.
      </p>
      <p>
        Three rules keep the comparison fair. Use the same rubric for both teams; our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        has templates. Score blind, so the person grading a recording does not know which team the rep is on. And report the spread, not
        only the average: “9 of 12 pilot reps improved by more than 5 points, against 5 of 12 in the comparison team” is easier to trust
        than one number. With teams this small, call the result a promising sign. NCCIH’s guidance is blunt that pilots should not be
        used to claim an effect.
      </p>
    </Section>
  )
}

export function SurveySection() {
  return (
    <Section id="survey-questions" title="Survey and interview questions that produce evidence">
      <p>
        Most pilot surveys ask how satisfied people were. Satisfaction is easy to collect and nearly useless for a decision, because a
        friendly tool nobody uses scores well. Kirkpatrick Partners say the most important thing to measure at level 1 is relevance, and
        at level 2 they add confidence and commitment as early predictors of what people will do back at work.
      </p>
      <p>
        The test for a good question is whether two people answering honestly could both say “fine.” If they could, rewrite it until the
        answer names a time, a call or a number.
      </p>
      <QuestionRewrite />
      <p>
        Keep the learner survey to five or six questions, and send it on day 30 rather than in the last hour of the last session. Ask
        managers the recording question in a 10-minute conversation rather than a form, because the useful part is what they point to.
        Ask admins for hours by week, which is the line most pilot budgets leave out.
      </p>
    </Section>
  )
}

export function SuccessCasesSection() {
  return (
    <Section id="success-cases" title="Interview the heaviest and lightest users">
      <p>
        Averages hide the most useful finding in a pilot: why some people used it and others did not. Robert Brinkerhoff’s Success Case
        Method studies the extremes on purpose. As <ExtLink href={SRC.sCM}>BetterEvaluation</ExtLink> summarizes it, the method asks:
        when the program works, how well does it work, and what is and is not working? Its five steps are to focus the study, define what
        success should look like, survey to find the best and worst cases, interview them, and report.
      </p>
      <p>
        In a training pilot, the usage log does the survey’s job. Pick three people from each end and talk to each for about 15 minutes.
        Decide in advance whether “success” means practice or improvement, because the two lists are not the same.
      </p>
      <SuccessCasePicker />
      <p>
        Listen for two kinds of story. From the top: what they practiced, right before which real call, and what they did differently on
        it. Those are the quotes that belong in the report, with permission. From the bottom: what got in the way. Often it is a fixable
        implementation problem, such as no time on the calendar, a scenario that did not match their calls, or not knowing where to start.
        That is a finding about the rollout plan, not a verdict on the tool, and the report should say which it is.
      </p>
    </Section>
  )
}

const REPORT_PARTS: { title: string; prompt: string }[] = [
  { title: 'Decision requested', prompt: 'One sentence, with the date the decision is needed.' },
  { title: 'What was piloted', prompt: 'Tool or program, team, size, dates, how it was delivered, and what changed from the plan.' },
  { title: 'Questions and answers', prompt: 'Six to eight questions, each with the measure, the result, the threshold, and met, not met or unclear.' },
  { title: 'Evidence of promise', prompt: 'Pilot change against comparison change, with team sizes and the spread, not only averages.' },
  { title: 'Feasibility and experience', prompt: 'Usage by week, success case quotes, and the barriers the lightest users named.' },
  { title: 'Cost now and at scale', prompt: 'Licenses or minutes, admin hours and manager hours, for the pilot and for full size.' },
  { title: 'What was not measured', prompt: 'Behavior on real calls and business results, and when they will be measured.' },
  { title: 'Recommendation', prompt: 'Scale up, adapt, test further or stop, with conditions and the next check date.' },
]

export function ReportSection() {
  return (
    <Section id="report-template" title="The pilot evaluation report template">
      <p>
        Templates that rank for this search are mostly forms. Frederick County Public Schools’{' '}
        <ExtLink href={SRC.fcps}>pilot program evaluation format</ExtLink> (March 2023) ends with three boxes: make it a regular course
        offering, discontinue it, or continue it for an additional year. Smartsheet’s{' '}
        <ExtLink href={SRC.smartsheet}>pilot project evaluation template</ExtLink> is a spreadsheet of names, dates and risks. The
        government guides, including New South Wales’{' '}
        <ExtLink href={SRC.nsw}>evaluation report template</ExtLink>, are thorough but run to many pages. For a training pilot, one page in
        this order is enough:
      </p>
      <div className="my-6 border-2 border-ink bg-sheet shadow-[5px_5px_0_var(--color-ink)]">
        <p className="tl-mono border-b-2 border-ink bg-sky-soft px-4 py-2 text-[11px] font-bold text-ink">
          Pilot evaluation report: copy this outline
        </p>
        <ol className="divide-y divide-ink/15">
          {REPORT_PARTS.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[2rem_1fr] gap-2 px-4 py-2.5">
              <span className="tl-mono pt-0.5 text-[11px] font-bold text-ink-2">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[14px] leading-snug text-ink">
                <strong>{p.title}.</strong> <span className="text-ink-2">{p.prompt}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <p>The recommendation should use one of the four decisions the Treasury guide names:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Scale up</strong> when the pilot was practical, acceptable and showed promise, perhaps with minor changes.
        </li>
        <li>
          <strong>Adapt</strong> when it showed potential but revealed flaws in the model or the rollout to fix first, which may mean a
          second, refined pilot.
        </li>
        <li>
          <strong>Test further</strong> when it was practical and promising but the spend is large enough to need a stronger test of
          cause first.
        </li>
        <li>
          <strong>Stop</strong> when it failed on practicality or acceptability, showed no sign of promise, or hit a barrier to scaling
          you cannot remove.
        </li>
      </ul>
      <p>
        Notice what is missing from that list: “continue for another year and see.” The school form offers it, and it is where pilots
        go to stall. If the honest answer is that you need more evidence, choose test further and write down what evidence, from whom,
        and by when. For the money side of that decision, our{' '}
        <Link href="/blog/sales-training-roi" className={LINK}>
          sales training ROI guide
        </Link>{' '}
        shows how to measure ramp and win rate once the rollout starts.
      </p>
    </Section>
  )
}
