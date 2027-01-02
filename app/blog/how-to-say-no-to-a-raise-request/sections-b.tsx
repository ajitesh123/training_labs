import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { RightsChecker } from './figures-rights'
import { PushbackDrill } from './figures-talk'

// ------------------------------------------------------------------------------
// what comes with the no, what they may ask, pushback, practice
// ------------------------------------------------------------------------------
export function ComesWithSection() {
  return (
    <Section id="comes-with" title="What must come with the no">
      <p>
        The answer takes one sentence. Everything after it decides whether the person leaves the room with a plan or with a reason
        to start looking. Four things have to come with the no:
      </p>
      <ol className="list-decimal space-y-3 pl-6">
        <li>
          <strong>The real reason, with their numbers.</strong> One reason, not a list. “The range tops out at $78,000 and you’re
          at $76,000” can be checked. “It’s not the right time” cannot, so it sounds like a cover.
        </li>
        <li>
          <strong>A path they control.</strong> A result they can deliver, or the bigger role the money lives in. “Keep doing what
          you’re doing” is not a path, because doing the same thing leads to the same answer.
        </li>
        <li>
          <strong>A date.</strong> A day in the calendar for the review, agreed before they leave. “At some point” is how a no
          turns into a maybe in their memory.
        </li>
        <li>
          <strong>The same words in writing, the same day.</strong> Three or four lines, nothing they did not hear in the room.
        </li>
      </ol>
      <div className="border-2 border-ink bg-sheet p-4 text-[15px] leading-relaxed text-ink shadow-[5px_5px_0_var(--color-ink)]">
        <p className="tl-mono mb-2 text-[11px] font-semibold text-ink-2">Example follow-up note</p>
        <p>
          Lena, thanks for today. To confirm: I can’t move your pay to $84,000 this year, because the account manager range tops
          out at $78,000 and you’re at $76,000. The senior account manager role pays up to $92,000 and needs two renewals you lead
          end to end. We’ll review your progress on 15 April. I’m glad you raised it.
        </p>
      </div>
      <p>
        You can add something that is not money, such as a training budget, a title review or a change to hours, but ask first
        what matters to them. Offered as consolation, a course they did not want reads as a pat on the head. And keep the review
        date. It is the part managers most often drop, and when it slips by without a meeting the person rereads the whole
        conversation as a brush-off.
      </p>
    </Section>
  )
}

export function RightsSection() {
  return (
    <Section id="rights" title="What they may ask for, and what you must not do">
      <p>
        Pay conversations now happen under more rules than most managers realize, and a raise request is often the moment an
        employee uses them. Three to know:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>US, most private-sector employers.</strong> Under the National Labor Relations Act, employees may discuss their
          pay with each other and present joint pay requests. The <ExtLink href={SRC.nlrb}>NLRB</ExtLink> says policies that
          prohibit or chill those talks are unlawful, and so is punishing, questioning or watching someone for having them.
        </li>
        <li>
          <strong>California.</strong> <ExtLink href={SRC.caLabor}>Labor Code section 432.3</ExtLink> says an employer, on
          request, shall provide an employee the pay scale for the position they currently hold, whatever the company’s size.
        </li>
        <li>
          <strong>European Union.</strong> <ExtLink href={SRC.euDirective}>Directive 2023/970</ExtLink>, which member states had
          to write into national law by 7 June 2026, gives workers the right to request their own pay level and the average pay,
          by sex, for people doing the same work or work of equal value. Employers must reply in writing within two months and
          remind all workers of the right every year, as the{' '}
          <ExtLink href={SRC.euExplained}>European Commission’s summary (June 2026)</ExtLink> sets out.
        </li>
      </ul>
      <RightsChecker />
      <p>
        In practice this means two things. Never ask who told them what a coworker earns, and never suggest they should not have
        asked. And walk in ready to show the range for their job, because in a growing number of places they can require it
        anyway. This is a summary, not legal advice, so check the rules where your people work with HR or an employment lawyer.
      </p>
    </Section>
  )
}

export function PushbackSection() {
  return (
    <Section id="pushback" title="Replies to pushback after the no">
      <p>
        Most people accept a clear no with a path. Some push, and five lines come up again and again: another offer, a coworker’s
        raise, the extra work they have been carrying, “so it’s a maybe?” and “then I’ll start looking.” The weak replies either
        cave, argue or go vague. The ones that pass hold the answer and move the talk to what happens next.
      </p>
      <PushbackDrill />
      <p>
        The offer deserves one more thought after the meeting. Ask yourself privately whether you would pay this person more if
        they were not leaving. If yes, the raise was due anyway, so make the case and give it for that reason. If no, matching the
        offer usually buys a few months and teaches the rest of the team that a job search is how pay gets set.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice saying no before the meeting">
      <p>
        Managers rarely rehearse this. When VirtualSpeech looked at{' '}
        <ExtLink href={SRC.vsBuilt}>199 custom manager role plays written by 78 organizations</ExtLink> (October 2026),
        conversations about promotions, pay and layoffs made up 6% of the scenarios built but only 1% of practice sessions, and
        fewer than half of those scenarios had ever been used.
      </p>
      <p>
        A ten-minute rehearsal with a colleague is enough. Give them Lena’s brief and one hidden pushback line from the drill above,
        and score yourself on five pass marks:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>The answer came in the first minute.</li>
        <li>The reason carried a number they can check.</li>
        <li>The path was a result they control or a named role.</li>
        <li>A review date was said aloud and agreed.</li>
        <li>No promise you cannot keep, and no counteroffer in the room.</li>
      </ol>
      <p>
        At the end, have your colleague say back what they heard. If it is “a maybe in April,” the no was not clear. The same
        debrief works for other hard news, such as the calls in our guide to{' '}
        <Link href="/blog/deliver-bad-news-over-the-phone" className={LINK}>
          delivering bad news over the phone
        </Link>
        .
      </p>
      <Disclosure />
      <p>
        If nobody is free to play Lena, an AI role play can. In{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you can write the brief, the range and the hidden pushback line into a
        scenario, then practice against an employee who argues back, with the five pass marks as the rubric. There are 25 free
        minutes, and the Starter plan is $20 a month for 150 minutes (pricing page, January 2027).
      </p>
    </Section>
  )
}
