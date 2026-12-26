import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { CusCaseDeck } from './figures-deck'
import { MitigationLadder } from './figures-ladder'

// ------------------------------------------------------------------------------
// why nurses hint, what each word signals, and eight worked situations
// ------------------------------------------------------------------------------
export function WhySilentSection() {
  return (
    <Section id="why-silent" title="Why do nurses hint instead of speaking up?">
      <p>
        Because a hint feels safe and the stakes of a direct challenge feel personal. Nobody chooses silence because they think the patient
        does not matter. They choose it because the prescriber is busy, senior, known to snap, or usually right, and because a question lets
        them raise the point without owning it. The trouble is that a hint is easy to answer without looking.
      </p>
      <p>
        The Institute for Safe Medication Practices has asked practitioners about this three times. In its{' '}
        <ExtLink href={SRC.ismp2021}>2021 survey of 1,047 people (published February 2022)</ExtLink>, 47% said they had felt pressured to
        accept an order, dispense a product or give a drug despite concerns about its safety, and 35% had at least once assumed a medication
        order was correct rather than talk to a particular prescriber. The <ExtLink href={SRC.ismp2013}>2003 and 2013 surveys</ExtLink> put
        that second number at 39% and 33%. Eighteen years of safety programs barely moved it.
      </p>
      <Figure
        title="Had a concern about a medication order, but assumed it was correct rather than talk to the prescriber"
        caption="Share of respondents to ISMP’s readership surveys, mostly nurses and pharmacists, who did this at least once in the year. The 2021 bar for “felt pressured” is a separate question from the same survey."
        source={
          <>
            ISMP Medication Safety Alert, February 24, 2022 (2021 survey); ISMP, Unresolved Disrespectful Behavior in Health Care, Part 1
            (2003 and 2013 surveys).
          </>
        }
      >
        <AnimatedBars
          format="pct"
          max={60}
          items={[
            { label: '2003 survey: assumed the order was correct', value: 39 },
            { label: '2013 survey: assumed the order was correct', value: 33 },
            { label: '2021 survey: assumed the order was correct', value: 35 },
            { label: '2021 survey: felt pressured to go ahead despite concerns', value: 47, highlight: true },
          ]}
        />
      </Figure>
      <p>
        Other surveys say the same thing in different words. In <ExtLink href={SRC.silent}>The Silent Treatment (AACN, AORN and VitalSmarts, 2011)</ExtLink>,
        58% of nurses said they had been in situations where it was unsafe to speak up or they could not get others to listen. Among{' '}
        <ExtLink href={SRC.schwappach}>1,013 oncology nurses and doctors in Switzerland (2015)</ExtLink>, 37% said they had stayed silent at
        least once when they had information that might have prevented an incident.
      </p>
      <p>
        CUS exists for that moment. It does not ask a nurse to be braver. It gives them three phrases the whole team has agreed to treat as
        alarms, so the words carry the weight instead of the tone of voice.
      </p>
    </Section>
  )
}

export function EachWordSection() {
  return (
    <Section id="each-word" title="What each word in CUS signals">
      <p>
        The <ExtLink href={SRC.cus}>AHRQ CUS tool</ExtLink> is three steps: state your concern, then why you are uncomfortable, and if the
        conflict is not resolved, state that there is a safety issue and how it relates to safety. If the safety issue is not acknowledged, a
        supervisor should be notified. The words rise in strength, and each one should bring a new fact with it.
      </p>
      <DataTable
        columns={['Word', 'What it signals', 'Add this', 'Example line']}
        rows={[
          ['Concerned', 'I see something that does not fit.', 'The fact you noticed', '“I’m concerned. The order says 250, and his home dose is 25.”'],
          ['Uncomfortable', 'I am not willing to go ahead yet.', 'Why it matters for this patient', '“I’m uncomfortable giving it. His pressure is 100 over 60.”'],
          ['Safety issue', 'Stop. This needs resolving now.', 'The action you are taking', '“This is a safety issue. I’m holding the dose until we confirm it.”'],
        ]}
        note="Example lines written for this post. The words are fixed; the facts change with every case."
      />
      <p>
        The rising order matters because hierarchy pushes people down, not up. Aviation research found this first. In a{' '}
        <ExtLink href={SRC.fischer}>1999 study of 157 US airline pilots</ExtLink>, first officers most often used hints to get a captain to act,
        even in high-risk incidents, while captains used commands. Asked which requests worked best, both groups rated an obligation statement
        such as “I think we need to” as more effective than a command. Try the ladder with a nursing example:
      </p>
      <MitigationLadder />
      <p>
        A hint and a CUS line can contain the same fact. The difference is what the listener must do with it. “His pressure’s been running low”
        can be answered with “okay.” “I’m uncomfortable giving ten times his home dose” cannot, because it says you will not proceed, and “this
        is a safety issue” tells everyone within earshot that the line has stopped.
      </p>
    </Section>
  )
}

export function ExamplesSection() {
  return (
    <Section id="examples" title="CUS nursing examples for eight situations">
      <p>
        Most CUS teaching shows one example, usually a medication order. Real use is wider: procedures, discharges, consent, a peer who skips a
        check, and the nursing assistant who notices first. Each case below has the three lines, the pushback to expect, what gets held and who
        comes next if the safety issue is not acknowledged.
      </p>
      <CusCaseDeck />
      <p>Three patterns repeat across all eight:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>The first line names a fact, not a feeling.</strong> “I’m concerned” is only the label. What makes the listener look is the
          number, the observation or the change since this morning.
        </li>
        <li>
          <strong>The second line answers the pushback.</strong> If the reply is “pharmacy will catch it,” the U line explains why you will not
          wait for pharmacy. A repeated “are you sure?” is nagging; a second fact is a case.
        </li>
        <li>
          <strong>The S line names what you are holding.</strong> The dose, the discharge, the signature. Saying it out loud turns a
          disagreement into a decision the other person has to make with you.
        </li>
      </ul>
      <p>
        The same words work sideways and upward, not only from nurse to physician. AHRQ’s CUS page suggests it for asking for a medical
        interpreter. On many teams the hardest version is the peer case: a senior nurse who has done something a thousand times does not want
        a second check, and there is no physician hierarchy to blame for the silence.
      </p>
    </Section>
  )
}
