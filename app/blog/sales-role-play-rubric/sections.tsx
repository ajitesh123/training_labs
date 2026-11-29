import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { CRITERIA, SRC } from './content'
import { ProgressFigure } from './figures-progress'
import { ScoreItFigure } from './figures-score'
import { AnchorsFigure, WeightsFigure } from './figures-weights'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// what a rubric is, the template, weights, levels
// ------------------------------------------------------------------------------
export function RubricVsChecklistSection() {
  return (
    <Section id="rubric-vs-checklist" title="Rubric, checklist or rating scale?">
      <p>
        Most “rubrics” handed out after sales training are really one of two other things. A checklist
        asks whether something happened: did the rep ask about budget? A rating scale asks how well it
        happened, on a number line with no words attached: rate discovery from 1 to 5. A rubric does
        both. It lists the criteria and describes what each level of performance looks like.
      </p>
      <p>
        That definition comes from assessment research.{' '}
        <ExtLink href={SRC.brookhart}>Susan Brookhart’s 2018 review</ExtLink> of rubrics in higher
        education says the presence of both criteria and performance level descriptions is what
        separates rubrics from checklists and rating scales. She also found that 7 of the 51 rubrics
        she studied used rating-scale language or counted occurrences instead of describing quality, and
        noted that such rubrics are more useful for grading than for learning. A separate review by{' '}
        <ExtLink href={SRC.brookhartChen}>Brookhart and Chen</ExtLink> found that rubrics yield
        information of sufficient quality when certain conditions are met, most notably clear and
        focused criteria.
      </p>
      <p>
        Here is the difference on one criterion. A weak rubric says “Objection handling: 1 Poor, 2 Fair,
        3 Good, 4 Excellent.” A stronger one says “3: asks a clarifying question before answering.” The
        first tells the rep they scored a 2. The second tells them what to do differently on the next
        call.
      </p>
    </Section>
  )
}

export function TemplateSection() {
  return (
    <Section id="template" title="A sales role play rubric template you can copy">
      <p>
        This template covers a general first or discovery call: five criteria, four levels each, every
        level written as something you can hear in a recording. Copy it, then change the words to match
        your sales process and your product.
      </p>
      <DataTable
        columns={['Criterion', '1 Missing', '2 Attempted', '3 Solid', '4 Strong']}
        rows={CRITERIA.map((c) => [c.name, ...c.levels])}
        note="Plus two pass or fail gates, scored separately: the rep states something about the product, price or contract that is not true, or the rep skips a required compliance line or ignores a request to stop."
      />
      <p>
        Three choices are built into it. Five criteria, because more than that is hard to hold in your
        head while listening. Four levels, because there is no middle box to retreat to; Brookhart found
        most rubrics in her review used four or five levels, and four forces a decision above or below
        the line. And gates, because some mistakes should fail a role play no matter how good the
        discovery was. A rep who invents a feature has not had a 70 percent call.
      </p>
      <p>
        For scoring live calls rather than practice, our sister site SnapSDR has a guide to the{' '}
        <ExtLink href={SRC.snapsdr}>sales call scorecard</ExtLink>. The criteria overlap, but practice
        rubrics can be stricter, because the scenario is fixed and every rep faces the same buyer.
      </p>
    </Section>
  )
}

export function WeightsSection() {
  return (
    <Section id="weights" title="How much should each criterion count?">
      <p>
        Equal weights are a reasonable start and a poor finish. What a call is for should decide where
        the points go. The clearest public examples come from collegiate sales competitions, which
        publish their judging forms so students know how they will be scored.
      </p>
      <WeightsFigure />
      <p>
        The <ExtLink href={SRC.icsc}>International Collegiate Sales Competition</ExtLink> puts 45
        percent of its first-meeting score on needs identification and only 10 percent on the
        presentation. The <ExtLink href={SRC.ncscDiscovery}>National Collegiate Sales Competition’s 2026
        need discovery rubric</ExtLink> is similar at 40 percent. Its{' '}
        <ExtLink href={SRC.ncscPresenting}>presenting solutions rubric</ExtLink>, for a second call,
        moves 40 percent to the solution itself and adds 20 percent for reviewing what was learned in
        the first call. Same skills, different call, different weights.
      </p>
      <p>
        Apply the same logic to your team. A cold call rubric should weight the opening and the next
        step heavily, because those are most of the call. A pricing call rubric should weight objection
        handling more than discovery. One more idea worth borrowing: the{' '}
        <ExtLink href={SRC.suu}>Southern Utah University Thunder Sales rubric</ExtLink> gives baseline
        points for doing each thing and separate bonus points for doing it exceptionally well, which keeps
        the basics from being outscored by flair.
      </p>
    </Section>
  )
}

export function LevelsSection() {
  return (
    <Section id="levels" title="Write levels you can hear, not adjectives">
      <p>
        A level description earns its place when two people listening to the same recording would point
        to the same moment as evidence. “Good rapport” fails that test. “Uses the buyer’s name and refers
        back to something they said earlier” passes it. The figure shows why this matters for fairness,
        not just style.
      </p>
      <AnchorsFigure />
      <p>
        With adjectives only, three managers can score the same clip 1, 3 and 4 and each be sure they are
        right: one thinks a quick discount is decisive, another thinks it is giving up. With described
        levels, the clip has an obvious home. The rep gave in at once, which is level 1, and the
        disagreement shrinks to whether offering a discount counts as an answer.
      </p>
      <p>
        Watch for one more habit. Raters drift toward the middle when unsure. A 2022 study of writing
        assessment by <ExtLink href={SRC.li}>Wentao Li</ExtLink> found that both teachers and peer raters
        showed a central tendency effect when using a rubric. A four-level scale and specific
        descriptions both push back on it, because “Attempted” and “Solid” describe different things
        rather than a little worse and a little better.
      </p>
    </Section>
  )
}

// ------------------------------------------------------------------------------
// try it, calibrate, drills, variations by call type
// ------------------------------------------------------------------------------
export function TryItSection() {
  return (
    <Section id="try-it" title="Score a role play yourself">
      <p>
        The fastest way to test a rubric is to use it. Read the excerpt below, score each criterion with
        the template, then compare your scores with ours. If you land more than one level away from us on
        any criterion, read that row of the template again; either we were unclear or you saw something we
        did not.
      </p>
      <ScoreItFigure />
      <p>
        Our scores total 78 out of 100 with these weights, and the weakest criterion is the opening: the
        rep gave a reason for the call but no agenda. Notice that the objection was handled better than in
        the call at the top of this page. The rep asked what would change the buyer’s mind instead of
        reaching for a discount, which moves it from level 1 to level 3.
      </p>
    </Section>
  )
}

export function CalibrateSection() {
  return (
    <Section id="calibrate" title="Calibrate your raters before you trust the scores">
      <p>
        A rubric is only as consistent as the people using it, and consistency takes practice of its own.
        Research on rubric use backs this up: <ExtLink href={SRC.oakleaf}>Megan Oakleaf’s 2009 study</ExtLink>{' '}
        found that rubric training sessions improved agreement between raters, and a{' '}
        <ExtLink href={SRC.ericCalibration}>2023 study of examination scoring</ExtLink> found that
        agreement suffered when raters had no formal or consistent training and calibration. Here is a
        calibration session that takes about an hour:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Pick three recordings: one clearly strong, one clearly weak, one in the middle.</li>
        <li>Every manager scores all three alone, without talking, using only the rubric.</li>
        <li>Put the scores side by side, criterion by criterion.</li>
        <li>Wherever two raters are more than one level apart, discuss the moment in the recording each one used as evidence.</li>
        <li>Rewrite that level description until everyone agrees what it means. Then score a fourth recording to check.</li>
        <li>Keep the three recordings as anchors, labeled with their agreed scores, for new managers.</li>
      </ol>
      <p>
        Exact agreement on every row is not the goal. Within one level is a practical target for coaching,
        and the{' '}
        <ExtLink href={SRC.heqco}>Higher Education Quality Council of Ontario’s rubric guide</ExtLink>{' '}
        notes that rubrics used for individual feedback can tolerate lower reliability than ones used to
        compare whole groups. If you plan to use scores to certify reps or rank teams, measure agreement
        properly first. The same guide recommends complementing a rubric with anchor samples, which is what
        the saved recordings are.
      </p>
    </Section>
  )
}

export function DrillsSection() {
  return (
    <Section id="drills" title="Turn rubric scores into the next drill">
      <Disclosure />
      <p>
        The point of scoring a role play is to choose what to practice next. That only works if you look
        at the criteria, not just the total.
      </p>
      <ProgressFigure />
      <p>
        A manager watching the total would call this rep a success: 8 to 16 in two months. The criteria
        tell a different story. Discovery and the next step improved fast, and objection handling did not
        move. The next four role plays should all be pricing objections, scored on that one row. Our guide
        to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>{' '}
        has drills for exactly that.
      </p>
      <p>
        AI scoring makes this practical at volume. A manager cannot score twenty role plays a week per
        rep, but an AI buyer can play the scenario and score each attempt against your rubric. In Tough
        Tongue AI you write the rubric once, and every practice session is scored against it, criterion by
        criterion, with the transcript next to the score. Write the levels as things visible in a
        transcript, such as “asks a clarifying question before answering,” and calibrate the AI the way
        you would a new manager: score a few sessions yourself and compare. If you are weighing whether to
        build this on a general chatbot instead, see{' '}
        <Link href="/blog/chatgpt-sales-training" className={LINK}>
          what ChatGPT can and cannot do for sales training
        </Link>
        .
      </p>
    </Section>
  )
}

export function ScenarioSection() {
  return (
    <Section id="by-scenario" title="Rubric variations by call type">
      <p>
        Keep the five-criteria shape and change what the criteria describe. These are starting points
        for the role plays most teams run:
      </p>
      <DataTable
        columns={['Call type', 'Weight most heavily', 'A level 4 sounds like', 'Gate']}
        rows={[
          ['Cold call', 'Opening; next step', 'Earns a second minute with a reason about the buyer’s world, books a meeting', 'Ignores “not interested, please stop”'],
          ['Discovery call', 'Discovery; listening', 'Buyer names the cost of the problem and who else decides', 'Pitches before asking about the problem'],
          ['Pricing objection', 'Objection handling', 'Asks what the price is compared to, then trades scope rather than cutting the rate', 'Offers an unapproved discount'],
          ['Product demo', 'Relevance to stated needs', 'Shows only what connects to what the buyer said, checks in after each part', 'Demos a feature that does not exist'],
          ['Renewal or upsell', 'Listening; next step', 'Recaps results the customer cares about before asking for more', 'Misstates contract terms'],
        ]}
      />
      <p>
        If you are building practice for new hires, use the same rubric for every certification gate in
        onboarding, so a score in week two means the same thing as a score in week ten. Our{' '}
        <Link href="/blog/sales-onboarding-checklist" className={LINK}>
          sales onboarding checklist
        </Link>{' '}
        shows where those gates sit in the first 90 days.
      </p>
    </Section>
  )
}
