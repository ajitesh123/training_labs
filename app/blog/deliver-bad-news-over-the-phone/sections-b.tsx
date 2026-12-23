import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { PortalWorry } from './figures-portal'
import { PracticeScorecard } from './figures-practice'

// ------------------------------------------------------------------------------
// family calls, portal-first calls, ending the call, practice
// ------------------------------------------------------------------------------
export function FamilyCallsSection() {
  return (
    <Section id="family-calls" title="How to break bad news to a patient’s family by phone">
      <p>
        Calls to family come in two kinds. In the first, the patient is alive and has asked you to involve someone: a daughter who manages
        appointments, a husband who will drive to treatment. HHS’s{' '}
        <ExtLink href={SRC.hhsFamily}>guidance for patients</ExtLink> is the clearest summary: if the patient does not object, a provider may
        discuss their information with family or friends involved in their care, but only what that person needs to know. Check the chart for
        who the patient named, and when in doubt, ask the patient first.
      </p>
      <p>
        The second kind is the hardest call in medicine: telling a relative that the patient has died or is dying, often in the middle of the
        night, to someone who does not know anything is wrong. Three habits from the{' '}
        <ExtLink href={SRC.acep}>GRIEV_ING death notification training</ExtLink>, developed by Hobgood and colleagues for emergency physicians,
        carry straight over to the phone:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Identify before you inform.</strong> Say who you are, name the patient, and ask what the person already knows. “This is Dr. Shah,
          calling from the hospital about your father, Joseph. Has anyone spoken to you today?”
        </li>
        <li>
          <strong>Use the word “died.”</strong> “Passed away,” “we lost him” and “he didn’t make it” leave room for doubt, and on a phone the
          listener cannot read the rest from your face. “I’m very sorry. Joseph died a few minutes ago.”
        </li>
        <li>
          <strong>Then give space.</strong> Stop talking and wait. When they speak, answer what they ask, not what is next on your list.
        </li>
      </ul>
      <p>
        Two checks are specific to the phone. Ask whether they are driving and whether anyone is with them before you say anything that matters;
        if they are on the road, ask them to pull over or call back when they have stopped. And plan the end of the call: who they can call,
        where to come, and a direct number that reaches a person, not the switchboard.
      </p>
    </Section>
  )
}

export function PortalFirstSection() {
  return (
    <Section id="portal-first" title="When the patient has already seen the result">
      <p>
        In the United States, many results now reach the patient portal before a clinician has read them, because the 21st Century Cures
        Act Final Rule requires that they be available electronically right away. So the bad-news call is often not the first time the patient sees the
        news. It is the first time someone explains it.
      </p>
      <p>
        <ExtLink href={SRC.steitz}>Steitz and colleagues</ExtLink> surveyed 8,139 patients at four US academic medical centers about this, in
        JAMA Network Open in March 2023. Almost all (95.7%) preferred to get results immediately, even before their clinician had reviewed them.
        But reading a result first was not neutral for everyone:
      </p>
      <PortalWorry />
      <p>
        That changes the opening. After the identity and setting checks, ask before you tell: “Have you had a chance to look at your results
        in the portal?” If they have, ask what they made of it. Some will have searched every term on the report and assumed the worst; others
        will have missed the one line that matters. Either way, you start from what they think, not from what you planned to say. The weak
        version of this call delivers the warning shot to someone who has been reading about their cancer for two days.
      </p>
    </Section>
  )
}

export function AfterCallSection() {
  return (
    <Section id="after-the-call" title="Ending the call, and what happens after">
      <p>
        The AAFP guidance closes with three duties that are easy to skip when the call has been hard: give specific next steps and help
        coordinate them, offer a follow-up visit, on the same day if needed, for the questions that come after the call, and ask the patient
        whom they would like to tell. Then document what was said and how the patient responded.
      </p>
      <p>A short close covers all of it:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>“Can you tell me in your own words what we’ve talked about?” Correct gently; the first sentence is often all that landed.</li>
        <li>“Here is what happens next: the oncology clinic will call you by Thursday. If they haven’t, call me on this number.”</li>
        <li>“Would you like me to talk to anyone for you, or would it help to come in tomorrow and go through it again?”</li>
      </ul>
      <p>
        Questions arrive an hour after the call, so the number you give has to reach someone who knows the case. A switchboard that cannot find
        the chart turns a careful call into a frightening evening.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice breaking bad news by phone">
      <Disclosure />
      <p>
        Communication training for bad news works, at least on the skills it measures. A meta-analysis of 17 studies by{' '}
        <ExtLink href={SRC.johnson}>Johnson and Panagioti (2018)</ExtLink> found large improvements in observer-rated skills and moderate
        gains in physicians’ confidence, though only one study measured effects on patients. The phone has its own evidence now. In a 2026
        study of 74 nurses and doctors in Cork, <ExtLink href={SRC.odonovan}>O’Donovan and colleagues</ExtLink> trained staff on ISBAR Plus, a
        telephone version of the familiar ISBAR handover tool. In simulated calls, the share earning full marks for content and clarity rose
        from 1% to 49%.
      </p>
      <p>
        The format matters. Practice on an actual phone or speakerphone, facing away from your partner, so there is no face to read. Run the
        same call three times with one change each time, and score must-pass items, such as identity and the setting check, separately from
        skills such as staying silent.
      </p>
      <PracticeScorecard />
      <p>
        A colleague can play the patient, and so can an AI patient. With a tool like{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, a team can build the caller from its own cases (the patient who is driving, the son
        who already read the portal, the voicemail) and score each round on the checklist above. It does not replace a debrief with a senior
        colleague; it makes sure the first real call is not also the first rehearsal. For more drills, see our guide to{' '}
        <Link href="/blog/nurse-communication-skills-training" className={LINK}>
          nurse communication skills training
        </Link>
        .
      </p>
    </Section>
  )
}
