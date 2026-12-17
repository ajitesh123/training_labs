import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ScoreStairs } from './figures-score'
import { WatchedBars } from './figures-watched'

// ------------------------------------------------------------------------------
// the score, the laws, the note, our own answers
// ------------------------------------------------------------------------------
export function ScoreSection() {
  return (
    <Section id="score" title="Job two: decide who sees the score">
      <p>
        No vendor can answer this one for you. Once every call has a number, somebody will ask for the spreadsheet. Decide before they do.
      </p>
      <ScoreStairs />
      <p>
        There is a practical reason to stay low on the stairs. Researchers pooled 94 samples of people who were{' '}
        <ExtLink href={SRC.ravid}>monitored electronically at work</ExtLink>. They found no evidence that it made anyone better at the job. It
        came with more stress, and with a stronger feeling that privacy had been invaded.
      </p>
      <WatchedBars />
      <p>
        The same review found that people took it better when they were told plainly what was collected and why. That costs you one honest
        message, and there is a draft further down.
      </p>
      <p>
        Be most careful with tone of voice. In the European Union, AI that guesses employees’ emotions from their voice or face has been{' '}
        <ExtLink href={SRC.euGuide}>banned at work since February 2025</ExtLink>, apart from medical and safety uses. The Commission’s
        guidelines make room for training, and they mention role-play by name, but only if the result cannot touch someone’s assessment, and at
        work only if HR never sees it. The guidelines are not binding, so treat “confidence score” as a question for your lawyer. Scoring the
        words is a different thing. “Did she ask about the budget?” needs no guess about feelings.
      </p>
    </Section>
  )
}

export function LawsSection() {
  return (
    <Section id="laws" title="HIPAA, GDPR, DPDP: which ones apply to practice calls?">
      <p>
        Vendors like to list laws. It is more useful to know what switches each one on. This is a plain summary to take to your lawyer, and it
        does not replace one.
      </p>
      <DataTable
        columns={['Law', 'What switches it on', 'What to get']}
        rows={[
          ['HIPAA, United States', 'A real patient’s details in a scenario or a call, at a clinic, hospital or health plan.', 'Invented patients. A signed BAA if you cannot be sure.'],
          [
            'GDPR, Europe and the UK',
            <span key="g">
              Recording any employee. <ExtLink href={SRC.edpb}>Their consent rarely counts</ExtLink>, because saying no to an employer is hard.
            </span>,
            'A DPA, the supplier list, a legal basis other than consent, and a clear notice.',
          ],
          [
            'EU AI Act',
            <span key="e">
              Using scores to <ExtLink href={SRC.euAnnex}>judge performance</ExtLink>, or guessing emotion from a voice.
            </span>,
            <span key="e2">
              Keep practice out of reviews. High-risk duties <ExtLink href={SRC.euDates}>start December 2, 2027</ExtLink>.
            </span>,
          ],
          [
            'DPDP Act, India',
            <span key="i">
              Recording any employee, from May 2027. <ExtLink href={SRC.dpdp}>Employment purposes</ExtLink> do not need consent.
            </span>,
            'Security terms, deletion dates and a named contact, in the contract now.',
          ],
          [
            'BIPA, Illinois',
            <span key="b">
              Making a voiceprint, which means recognizing who is speaking. <ExtLink href={SRC.bipa}>A plain recording may not count</ExtLink>,
              and courts are still arguing about the line.
            </span>,
            'A no to question 6. Otherwise, written notice and a signed release first.',
          ],
        ]}
        note="As of December 17, 2026. Many states and countries also have rules on recording calls. Tell people before you record, everywhere."
      />
      <p>
        Two free choices keep you out of the hardest rows: invented customers, and scores that stay out of reviews. The rest is paperwork, and
        it still needs doing: a signed agreement, a notice to your team and a deletion date.
      </p>
    </Section>
  )
}

const NOTE = [
  ['What it is', 'From Monday you can practice customer calls with an AI. The customers are made up. Please keep it that way and never use a real customer’s name.'],
  ['What is recorded', 'Your voice, a transcript and a score for each skill. Not your camera.'],
  ['Who can open it', 'You and Priya, who is your coach. Nobody else, including me.'],
  ['What I see', 'How many people practiced, and which skills the whole team finds hard.'],
  ['What it is not for', 'Pay, promotion or your review. If that ever changes I will tell you first, and old calls will not count.'],
  ['When it goes', 'Audio after 30 days. You can delete any call yourself, today, without asking.'],
]

export function NoteSection() {
  return (
    <Section id="note" title="A note to send your team">
      <p>Send it before the first login, from a person and not from “the L&D team”. Change the details until every line is true.</p>
      <div className="border-2 border-ink bg-sheet p-5 shadow-[6px_6px_0_var(--color-ink)] sm:p-6">
        <dl className="space-y-3.5">
          {NOTE.map(([label, text]) => (
            <div key={label} className="sm:grid sm:grid-cols-[150px_1fr] sm:gap-4">
              <dt className="tl-mono pt-1 text-[11.5px] font-semibold text-ink-2">{label}</dt>
              <dd className="text-[16.5px] leading-snug text-ink">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p>
        The fifth line matters most. If you cannot write it honestly, then you are running a test and not practice. That is allowed, but call it
        a test. People forgive a test. They do not forgive finding out later.
      </p>
      <p>
        If you do need a pass mark, for a certificate or before someone goes live, use a separate call that everyone knows counts. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric
        </Link>{' '}
        shows how to keep that score fair.
      </p>
    </Section>
  )
}

export function OurAnswersSection() {
  return (
    <Section id="our-answers" title="Put the same questions to us">
      <Disclosure />
      <p>
        We make one of these tools, so use the sheet on us too. <ExtLink href={SRC.ttaiPolicy}>Tough Tongue AI’s policy</ExtLink> says you can
        delete a session and everything attached to it yourself, and that data goes within 30 days of an account being deleted. On the{' '}
        <ExtLink href={SRC.ttai}>pricing page</ExtLink>, SOC 2, HIPAA and zero data retention sit in the Enterprise plan. Everything else on the
        list, ask, and get it in the contract like you would from anybody.
      </p>
      <p>
        If you are tempted to skip vendors and practice in a general chatbot, the same twelve questions apply, and there is often nobody to
        answer them. We compared the two in{' '}
        <Link href="/blog/chatgpt-sales-training" className={LINK}>
          our guide to ChatGPT for sales training
        </Link>
        .
      </p>
    </Section>
  )
}
