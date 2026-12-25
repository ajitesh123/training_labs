import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ScoreThisCall } from './figures-score'

// ------------------------------------------------------------------------------
// the physician's card, scoring, variations and solo practice
// ------------------------------------------------------------------------------
export function PhysicianCardSection() {
  return (
    <Section id="physician-card" title="How to write the physician’s card">
      <p>
        The physician’s card is what turns a recital into a role play, and it takes five minutes to write. It needs three lines and a rule.
        The pushback is the line that does the teaching, so pick the kind your nurses actually hear:
      </p>
      <DataTable
        columns={['Pushback type', 'Sounds like', 'What it tests']}
        rows={[
          ['Busy', '“I’m in the middle of something. Make it quick.”', 'Whether the problem is in the first sentence'],
          ['Explaining it away', '“He’s 81. Probably sundowning.”', 'Whether the nurse says their assessment anyway'],
          ['Wait and see', '“Can it wait until the morning team?”', 'A request with a time, and the nerve to repeat it'],
          ['Stranger', '“Sorry, who is this? Which patient?”', 'Identifying self, unit, patient and room first'],
          ['Fast order', '“Start amoxicillin. Got to go.”', 'The read-back, and checking the order against the chart'],
        ]}
        note="Lines written for this post. Use one pushback per call; stacking three turns practice into a fight."
      />
      <p>
        The rule matters more than the lines: the physician never asks for the hidden fact. If the nurse leaves it out, the physician gives
        the order written for that case and hangs up. That mirrors the 2013 trial above, and it makes the debrief concrete. Instead of “be
        more thorough,” the observer can say, “You didn’t mention the blood thinner, so you got neuro checks instead of a scan.”
      </p>
      <p>
        Faculty or charge nurses make the best physicians at first, because they know how real ones sound. After two sessions, students can
        play the role from the card. Playing the physician is useful practice too: it shows how little a vague report gives you to act on.
      </p>
    </Section>
  )
}

export function ScoringSection() {
  return (
    <Section id="scoring" title="How to score an SBAR call: five pass marks">
      <p>
        <ExtLink href={SRC.ahrqSbar}>AHRQ’s TeamSTEPPS definition</ExtLink> ends SBAR with a recommendation or request that says what is
        needed and when, followed by a repeat-back. That gives the observer five marks they can hear, each a yes or a no:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>The first sentence names the caller, the unit, the patient and the problem.</li>
        <li>The background includes a baseline, an earlier value to compare against.</li>
        <li>The nurse says what they think is happening, even if unsure: “I’m worried this is sepsis.”</li>
        <li>The request names an action and a time: “I’d like you to see him in the next 30 minutes.”</li>
        <li>
          The nurse reads back any order, and the physician confirms. AHRQ calls this a{' '}
          <ExtLink href={SRC.checkBack}>check-back</ExtLink>.
        </li>
      </ol>
      <ScoreThisCall />
      <p>
        The first mark deserves extra attention. In a{' '}
        <ExtLink href={SRC.cunningham}>2012 randomized trial with 66 hospital interns</ExtLink>, SBAR teaching did not raise the number of
        critical facts in simulated referrals, but it did raise raters’ scores for the impact of the call, and impact scores rose as the time
        to the caller’s first pitch fell. Speed to the point is what the listener judges you on. Have the timer in a group of four record
        the seconds before the problem is named; we use 10 seconds as a house target, not a published standard.
      </p>
    </Section>
  )
}

export function VariationsSection() {
  return (
    <Section id="variations" title="Variations, and practice on your own">
      <p>Once the basic call is solid, change one thing at a time:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Other senders.</strong> The <ExtLink href={SRC.uhn}>Toronto Rehab SBAR toolkit</ExtLink> has housekeeping staff and
          therapists use SBAR with nurses, such as a therapist who thinks a patient no longer needs a mechanical lift. Those calls test
          whether juniors speak up across roles.
        </li>
        <li>
          <strong>Handoff instead of a call.</strong> Nurse to nurse at shift change, with the receiver reading back the to-do list. Our{' '}
          <Link href="/blog/nurse-communication-skills-training" className={LINK}>
            nurse communication skills guide
          </Link>{' '}
          covers I-PASS for that.
        </li>
        <li>
          <strong>No answer.</strong> The physician does not pick up. The IHI toolkit says to wait no longer than five minutes between
          attempts and use every route before assuming no response. Practice what the nurse does next.
        </li>
      </ul>
      <p>
        Retention is the other reason to keep practicing. In a{' '}
        <ExtLink href={SRC.retention}>follow-up of a 45-minute ISBAR session (2012)</ExtLink>, referral clarity at six months was still
        above where students started but below the score right after training, and 59.4% still remembered the acronym. Skills fade between
        sessions, so short, frequent calls beat one long workshop.
      </p>
      <Disclosure />
      <p>
        Between group sessions, nurses can practice alone against an AI physician. Tough Tongue AI, made by the team that publishes Training Labs,
        lets an educator turn a scenario card into a voice role play where the physician follows the card, pushes back and scores the call against
        the five marks. Plans start with <ExtLink href={SRC.ttai}>25 free minutes, then $20 a month for 150 minutes</ExtLink> (December
        2026). A colleague playing the physician is still the better choice for the first round, because the debrief is where most of the
        learning happens.
      </p>
    </Section>
  )
}
