import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { AnswerSheet } from './figures-answers'
import { BriefThreeWays } from './figures-brief'
import { AfterDelete } from './figures-delete'
import { STOPS } from './questions'

// ------------------------------------------------------------------------------
// whose data, the invented customer, the checklist, delete
// ------------------------------------------------------------------------------
export function WhoseDataSection() {
  return (
    <Section id="whose-data" title="Whose data is in a practice call?">
      <p>
        When a company reviews an AI tool, the first worry is customers. Will their names leak? Will their calls end up in somebody’s
        model? For most AI tools that is the right worry.
      </p>
      <p>
        Roleplay is different, because the customer does not exist. Nobody needs to protect Mrs. Alvarez. The person with something to lose
        is the rep: their voice, their worst sentence of the week, and a number next to their name that a manager may read in March when
        raises are decided.
      </p>
      <p>
        General checklists miss this. <ExtLink href={SRC.techtarget}>TechTarget’s</ExtLink>, one of the first results when you search, covers
        encryption, anonymization and governance. All sensible. It never asks who in your own building gets to open the recording.
      </p>
      <p>So there are two jobs here. Keep real customers out of the practice room, then look after the one real person in it.</p>
    </Section>
  )
}

export function InventedSection() {
  return (
    <Section id="invented" title="Job one: invent the customer">
      <p>
        This is the cheapest privacy control you will ever buy. If no real person goes into the scenario, a leak of that scenario hurts
        nobody, and in healthcare a whole contract can become simpler.
      </p>
      <p>
        US health privacy law covers information about real patients. A vendor that stores it for a clinic{' '}
        <ExtLink href={SRC.hhsCloud}>needs a business associate agreement</ExtLink>, even if the files are encrypted and it cannot read
        them. A patient you made up has no information to protect. The mistake is to start from a real chart and tidy it.
      </p>
      <BriefThreeWays />
      <p>
        The official list of <ExtLink href={SRC.hhsDeid}>18 identifiers</ExtLink> is stricter than people expect. Any date more exact than a
        year has to go if it belongs to the patient, and initials are not good enough. Even then you have to be sure that nobody could work
        out who it was.
      </p>
      <p>
        The same habit helps in a bank, a school or a shop. Write the situation, the mood and the objection from real life. Make up the
        person. Then give reps one rule for the call itself: never say a real customer’s name, even in practice.
      </p>
    </Section>
  )
}

export function ChecklistSection() {
  const rows = STOPS.flatMap((stop, s) =>
    stop.questions.map((q, i) => [
      <span key="q">
        <span className="mr-1.5 font-mono">{s * stop.questions.length + i + 1}.</span>
        {q.ask}
        {q.must && <strong className="ml-1.5 text-stamp-red">Must have.</strong>}
      </span>,
      stop.name,
      q.good,
    ])
  )
  return (
    <Section id="checklist" title="The AI privacy checklist: twelve questions for the vendor">
      <p>
        Follow one recording from the rep’s mouth to the manager’s screen and ask three questions at each stop. The right-hand column is what
        a good answer sounds like. If what you hear is longer and vaguer, ask again.
      </p>
      <DataTable
        columns={['Ask this', 'Stop', 'A good answer']}
        rows={rows}
        note="Practical questions, not legal advice. Your lawyer may want more, and in a regulated industry will."
      />
      <p>
        You will notice that “Are you secure?” is not on the list. Everyone says yes. Ask for the SOC 2 report as well, by all means. It tells
        you whether the security controls are real. It does not answer 5, 7 or 10, and those are the three we would not sign without.
      </p>
      <p>
        Most vendors are honest and busy, so the usual problem is not a bad answer. It is a friendly one that nobody wrote down. Keep score of
        the difference.
      </p>
      <AnswerSheet />
      <p>
        Run this in the same week as the trial, and not after it. Once forty people like a tool, nobody wants to hear about retention. Our{' '}
        <Link href="/blog/pilot-success-criteria" className={LINK}>
          30-day pilot plan
        </Link>{' '}
        treats it as a gate: fail it and the trial stops, whatever the other numbers say.
      </p>
    </Section>
  )
}

export function DeleteSection() {
  return (
    <Section id="delete" title="What happens after you press delete?">
      <p>
        An AI roleplay tool is usually several companies working together. One turns speech into text, one decides what the customer says
        next, one gives the customer a voice, and the app you bought holds it together. Pressing delete in the app is a message to the last
        one.
      </p>
      <AfterDelete />
      <p>
        The other companies have their own rules, and they publish them. These are four that voice tools commonly build on. Your vendor may use
        all of them or none.
      </p>
      <DataTable
        columns={['Supplier and job', 'What happens by default', 'What to ask your vendor for']}
        rows={[
          [
            <ExtLink key="o" href={SRC.openai}>OpenAI API, the model</ExtLink>,
            'Not used for training. Logs that can include the conversation are kept for up to 30 days.',
            'Zero data retention. OpenAI has to approve it.',
          ],
          [
            <ExtLink key="a" href={SRC.anthropic}>Anthropic API, the model</ExtLink>,
            'Deleted within 30 days, with exceptions for misuse and the law.',
            'A zero data retention agreement.',
          ],
          [
            <ExtLink key="d" href={SRC.deepgram}>Deepgram, speech to text</ExtLink>,
            'Part of a program to improve its models, unless each request opts out.',
            'Proof that every request opts out. Then it is kept only while it is processed.',
          ],
          [
            <ExtLink key="e" href={SRC.eleven}>ElevenLabs, the voice</ExtLink>,
            'Kept under its privacy policy, partly to improve its services.',
            'Zero retention mode, which is for selected enterprise customers.',
          ],
        ]}
        note="Read on each company’s own site in December 2026. Defaults change, so check the date on the page you are shown."
      />
      <p>
        None of this is sinister. They are ordinary defaults, and all four can be changed. But your vendor has to change them, so question 5
        is really “show me the setting”.
      </p>
      <p>
        Do not expect the number of days on a public page. <ExtLink href={SRC.hyperbound}>Hyperbound’s policy</ExtLink> and{' '}
        <ExtLink href={SRC.mursion}>Mursion’s</ExtLink> both say personal information is kept for as long as necessary, which is how nearly
        every privacy policy is written. The number belongs in your contract.
      </p>
    </Section>
  )
}
