import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { CALLS, LINK, SRC } from './content'
import { VagueBrief } from './figures-intake'
import { AskOrDrop } from './figures-questions'
import { TwoNotes } from './figures-screen'

const WRONG = [
  'Takes the order, searches off the job ad, learns the real requirement from the rejections',
  'Pitches the job for two minutes to someone who was never asked a question',
  'Chats well, writes “great energy”, and cannot say whether they can do the job',
  'Announces a number the candidate hears for the first time',
  'Offers more money, or argues',
] as const

// ------------------------------------------------------------------------------
// the five conversations, intake, first call, screen, questions
// ------------------------------------------------------------------------------
export function FiveConversationsSection() {
  return (
    <Section id="five-conversations" title="What should a recruiter training program teach?">
      <p>
        Most programs are organized by topic: sourcing, employer branding, analytics, the applicant tracking system. Those
        matter, and they are the easy part to teach, because a video can do it. The expensive mistakes happen while talking
        to someone. So we suggest building the program around the five conversations that every hire goes through, and
        hanging the topics off them.
      </p>
      <DataTable
        columns={['Conversation', 'With', 'What an untrained recruiter does', 'What they should leave with']}
        rows={CALLS.map((c, i) => [c.name, c.who, WRONG[i], c.leave])}
      />
      <p>
        The last two rows have become harder. Gartner found that{' '}
        <ExtLink href={SRC.gartner}>48% of candidates accepted their most recent job offer in late 2025</ExtLink>, down from
        54% a year earlier and 85% two years earlier. In the UK, CV-Library surveyed 1,043 candidates in August 2026, and{' '}
        <ExtLink href={SRC.cvLibrary}>52% said they would accept an offer and keep looking</ExtLink>, up from 24% in 2025.
        A recruiter who can find people but cannot hold them to a start date loses more of that work than they would have two years ago.
      </p>
    </Section>
  )
}

export function IntakeSection() {
  return (
    <Section id="intake" title="Conversation 1: the intake meeting">
      <p>
        The intake meeting is where a hiring manager tells the recruiter what they want. It is also where most of the later
        wasted work comes from, because managers speak in shorthand. “A rockstar with five years and the right culture fit”
        describes nobody in particular, so the recruiter ends up calling everybody.
      </p>
      <VagueBrief />
      <p>
        Most of those questions ask for a person or an event instead of an adjective. “Who
        was the best person in this job, and what did they do?” gets a story, and the story contains the requirement. Notice
        that two answers made the search easier. The manager did not need five years, or the software. Our{' '}
        <Link href="/blog/recruiter-intake-meeting" className={LINK}>
          recruiter intake meeting
        </Link>{' '}
        guide has the full agenda, a one-page form and the follow-up for each vague answer.
      </p>
      <p>
        Give this conversation more time than courses do. AIHR publishes its curriculum in detail, and{' '}
        <ExtLink href={SRC.aihr}>job intake gets 3 of the program’s 43 hours</ExtLink>, against 9 for recruitment analytics.
        For a new recruiter we would reverse that. It is also the hardest meeting to run as a beginner, because it means
        slowing down someone senior, so our plan leaves it until week four and puts an experienced recruiter in the room.
      </p>
    </Section>
  )
}

export function FirstCallSection() {
  return (
    <Section id="first-call" title="Conversation 2: the first call to a candidate">
      <p>The people you most want are usually at work and not looking. Here is how many first calls to them start:</p>
      <p className="border-l-4 border-stamp-red pl-4 text-ink-2">
        “Hi, I came across your profile and I have an exciting opportunity with a fast-growing company. Is now a good time?”
      </p>
      <p>It could be read to anyone on the list. A stronger opening:</p>
      <p className="border-l-4 border-stamp-green pl-4 font-medium">
        “Hi Dana, it’s Sam from Northgate. I’m hiring a customer success manager, and your profile says you run renewals on
        your own, which is the part most people haven’t done. It pays $78,000 to $92,000. Worth ten minutes this week?”
      </p>
      <p>
        It gives a name, a reason for calling this person, and the pay. Then the recruiter has one job, which is to find the
        reason this person would move. “What would have to be true for you to leave?” works. So does “What have you asked for
        there and not got?” Write the answer down word for word. You will need it a few weeks later, when their boss finds
        some extra budget.
      </p>
      <p>
        For practice, the role-play partner should be polite, busy and slightly bored, and should only share their reason if
        they are asked about it. The openings borrow a lot from sales, so the drills in our{' '}
        <Link href="/blog/cold-call-practice" className={LINK}>
          cold call practice guide
        </Link>{' '}
        carry over.
      </p>
    </Section>
  )
}

export function ScreenSection() {
  return (
    <Section id="screen" title="Conversation 3: the phone screen">
      <p>
        A screen should answer one question: is there evidence for each must-have? New recruiters tend to have a pleasant
        chat instead, then write down how it felt. The hiring manager cannot do anything with a feeling, so they ask for
        more resumes.
      </p>
      <TwoNotes />
      <p>
        The research points the same way. In a 2022 review of selection methods,{' '}
        <ExtLink href={SRC.sackett}>structured interviews came out as the best predictor of job performance</ExtLink>, with
        an average validity of .42 against .19 for unstructured ones. That is a correlation, not a success rate, and it varies
        a lot between studies. Still, structure is free. Ask every candidate the same questions, in the same order, and score
        each answer against a standard you wrote before the call.
      </p>
      <p>
        To train it, have two people score the same recorded screen without talking first. If one gives a 4 and the other a 2,
        the standard is vague, not the recruiter. Ask before you record a candidate, since consent rules differ by place. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric
        </Link>{' '}
        shows how to write levels that two people hear the same way. For the questions themselves, in order and with score
        levels, see our guide to{' '}
        <Link href="/blog/recruiter-phone-screen-questions" className={LINK}>
          recruiter phone screen questions
        </Link>
        .
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="What questions can a recruiter not ask?">
      <p>
        This belongs in week one, before the first live call, because the risky questions sound friendly. “Do you have
        kids?” is small talk at a barbecue. On a recruiting call, the{' '}
        <ExtLink href={SRC.eeocFamily}>EEOC says it may be regarded as evidence of intent to discriminate</ExtLink>. Some
        questions are banned outright and others are only evidence, but a new recruiter should leave both alone. Try the
        quiz before you give it to your team.
      </p>
      <AskOrDrop />
      <p>
        Pay is the rule that catches experienced recruiters, since asking was normal until recently.{' '}
        <ExtLink href={SRC.california}>California</ExtLink> bars an employer, or anyone acting for it, from seeking salary
        history, and requires pay ranges in job ads from employers with 15 or more people.{' '}
        <ExtLink href={SRC.newYork}>New York’s law</ExtLink> names recruiters and employment agents in its definition of an
        employer. In Europe, the <ExtLink href={SRC.euPay}>Pay Transparency Directive</ExtLink>, which member states had to
        write into law by June 7, 2026, also stops employers asking applicants about past pay. The replacement is simple:
        say the range, then ask what they would need.
      </p>
      <p>
        The EEOC’s guidance on <ExtLink href={SRC.eeocCitizen}>citizenship</ExtLink>,{' '}
        <ExtLink href={SRC.eeocHealth}>disability</ExtLink> and <ExtLink href={SRC.eeocReligion}>religion</ExtLink> follows
        one pattern that is easy to remember. Ask whether the person can do a specific part of the job. Do not ask about the
        part of their life you think might get in the way. State lists go further: Ohio’s includes{' '}
        <ExtLink href={SRC.ohio}>the year someone graduated high school</ExtLink>.
      </p>
    </Section>
  )
}
