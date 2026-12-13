import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { CounterOfferScale } from './figures-offer'
import { WeekLadder } from './figures-plan'
import { WEEKS } from './plan'

// ------------------------------------------------------------------------------
// offer and counteroffer, the plan, courses, practice tools
// ------------------------------------------------------------------------------
export function OfferSection() {
  return (
    <Section id="offer" title="Conversations 4 and 5: the offer and the counteroffer">
      <p>
        A good offer call is dull. The candidate already knows the number, the start date and the awkward detail about
        Fridays, because the recruiter raised each one earlier and asked, “If that’s the offer, is it a yes?” Teach new
        recruiters to ask that at the end of every conversation from the screen onward. A “hmm” in week two is useful. The
        same “hmm” after the contract is written is a lost month.
      </p>
      <p>
        The other question to ask early is the uncomfortable one: “When you resign, what will your boss say?” It lets the
        candidate rehearse the counteroffer before it arrives. Some will realize they want to stay, and that is worth
        knowing before anyone stops interviewing. When it comes anyway, the reply matters:
      </p>
      <CounterOfferScale />
      <p>
        The third reply only works if the recruiter wrote down the reason on the first call. That is why these five
        conversations are worth training as a set. A weak first call does not show up as a problem until the offer, when there
        is nothing to return to except money.
      </p>
      <p>
        One rule for trainers: the recruiter is allowed to lose this one. If a candidate looks at their own reason and
        stays, that is a pass. Score whether the recruiter got an honest answer, not whether they got a yes. Otherwise you
        will train people to pressure candidates who then do not turn up.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A six-week recruiter training plan">
      <p>
        How long should it take? A recruiting leader writing for SHRM estimates{' '}
        <ExtLink href={SRC.shrm}>about four to six weeks to get a recruiter up and running</ExtLink>, and argues that live
        role play and early phone calls belong in any program. We agree, with one addition: a gate at the end of each week,
        so people move on because they can do the thing, not because it is Monday.
      </p>
      <DataTable
        columns={['Week', 'Conversation', 'Practice', 'Gate']}
        rows={WEEKS.map((w, i) => [String(i + 1), w.call, w.drill, w.gate])}
      />
      <p>
        The order is deliberate. Candidate calls come first because there are many of them, and one poor call costs little.
        The intake meeting comes fourth, because one poor intake costs the whole search.
      </p>
      <WeekLadder />
      <p>
        Agency desks should add a sixth conversation in week three or four: winning the client and agreeing the fee. If
        you hire in groups, borrow the structure in our{' '}
        <Link href="/blog/bpo-training-program" className={LINK}>
          BPO training program
        </Link>
        , which covers batch math, nesting and exit rules based on scored calls.
      </p>
      <p>
        After week six, three numbers tell you whether it worked. Of the first five people this recruiter sends a manager,
        how many get an interview? Of the offers they make, how many are accepted? Of those, how many start? Take the same
        numbers for your current team first, so you have something to compare with. The first number measures intake and
        screening, the second and third measure everything after.
      </p>
    </Section>
  )
}

export function CoursesSection() {
  return (
    <Section id="courses" title="Recruiter training courses and what they cost">
      <p>
        A course is a good way to cover the knowledge around the five conversations, and for someone training alone it
        provides the structure a team would. These are published list prices, read on each provider’s page in December 2026.
      </p>
      <DataTable
        columns={['Course', 'Price', 'What you get', 'Best for']}
        rows={[
          [
            <ExtLink key="c" href={SRC.coursera}>ADP AIRS Entry-Level Recruiter, on Coursera</ExtLink>,
            'Free to start',
            'Seven courses, about three months at 8 hours a week; included with Coursera Plus',
            'Career changers testing the job',
          ],
          [
            <ExtLink key="h" href={SRC.hrci}>HRCI Pro: Talent Acquisition</ExtLink>,
            '$399',
            'Three courses on attracting, hiring and candidate experience, with a digital badge',
            'HR generalists who recruit part of the time',
          ],
          [
            <ExtLink key="a" href={SRC.asa}>ASA Certified Staffing Professional</ExtLink>,
            '$450 members, $900 others',
            'Staffing law handbook, employment law workbook and an exam',
            'US staffing agencies',
          ],
          [
            <ExtLink key="p" href={SRC.airsPrc}>AIRS Professional Recruiter Certification</ExtLink>,
            '$995',
            'On-demand and live versions, 12 months of access, exam, two-year badge',
            'A recognized name on a resume',
          ],
          [
            <ExtLink key="s" href={SRC.sourcecon}>SourceCon Academy</ExtLink>,
            '$995 a year, or $495 a quarter',
            'More than 22 hours of video on finding people',
            'Sourcers',
          ],
          [
            <ExtLink key="i" href={SRC.aihr}>AIHR Sourcing and Recruitment</ExtLink>,
            '$1,125',
            '43 hours with assignments, role plays and a final project',
            'In-house recruiters who want the whole process',
          ],
          [
            <ExtLink key="t" href={SRC.socialTalent}>SocialTalent</ExtLink>,
            '€295 to €1,095 per user',
            'One license, or all nine plus the course library',
            'Teams training together',
          ],
          [
            <ExtLink key="r" href={SRC.airsAcademy}>AIRS Recruiter Academy Premium</ExtLink>,
            '$2,495',
            'More than 20 courses and 50 hours, live sessions, certification exams',
            'One person going deep',
          ],
        ]}
        note="AIRS was advertising a half-price promotion in early December 2026, so check for a code before paying list price. Ask any provider one question: will someone listen to me hold a conversation and tell me what to fix?"
      />
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Who plays the hiring manager?">
      <Disclosure />
      <p>
        Someone has to be the manager who says “just find me a rockstar” and the finalist whose boss matched the offer.
        Colleagues do it well for a week and then run out of patience, and senior recruiters are the people with the least
        spare time. Put them where judgment counts: scoring the week-three screen and sitting in on the week-four intake.
      </p>
      <p>
        The repetition can go to an AI partner. In <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you describe the
        manager or the candidate, including what they will only admit if asked, and the recruiter practices by voice and is
        scored on your gates. In December 2026 it starts with 25 free minutes. Starter is $20 a month for 150 minutes, or
        about fifteen ten-minute calls, and Business is $299 a month with 15 seats. It will not teach Boolean search or your
        applicant tracking system, so pair it with a course or a mentor who does.
      </p>
    </Section>
  )
}
