import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { CallRouter, VoicemailBuilder } from './figures-calls'

// ------------------------------------------------------------------------------
// courses, the emergency question, results calls, privacy on the phone
// ------------------------------------------------------------------------------
export function CoursesSection() {
  return (
    <Section id="courses" title="What do medical receptionist courses cover, and what do they cost?">
      <p>
        Most receptionists are trained at the desk, not in a classroom. The{' '}
        <ExtLink href={SRC.bls}>Bureau of Labor Statistics</ExtLink> says most get short-term on-the-job training lasting a few
        days up to a month, covering greeting visitors, the telephone and the computer. Healthcare and social assistance
        employs 42% of the country’s 947,500 receptionists, and pays them a median of $19.00 an hour (May 2025).
      </p>
      <Figure
        title="Listed price of three US medical receptionist courses"
        caption="List prices read on 1 January 2027. Guilford’s price excludes books; Wake Tech’s is in-state tuition and fees; SUNY Jefferson’s includes textbooks and the CMAA exam voucher."
        source="Guilford Technical Community College; Wake Technical Community College; SUNY Jefferson (delivered by Ed2Go)."
      >
        <AnimatedBars
          format="usd"
          items={[
            { label: 'Guilford Tech, 205 hours online', value: 188, note: '+ books' },
            { label: 'Wake Tech certificate, 18 credits', value: 1368 },
            { label: 'SUNY Jefferson CMAA, 220 hours', value: 2599, highlight: true },
          ]}
        />
      </Figure>
      <DataTable
        columns={['Course', 'Price', 'Length', 'Mostly teaches']}
        rows={[
          [<ExtLink key="g" href={SRC.gtcc}>Guilford Tech, Medical Administrative Assistant</ExtLink>, '$188 plus books', '205 hours', 'Terminology, insurance and billing, EHR scheduling, customer service'],
          [<ExtLink key="w" href={SRC.wake}>Wake Tech, Medical Office Professional Certificate</ExtLink>, 'About $1,368 in-state', '18 credits', 'Medical and computer skills for office work'],
          [<ExtLink key="s" href={SRC.suny}>SUNY Jefferson, CMAA plus Medical Terminology</ExtLink>, '$2,599', '220 hours, 9 months', 'Front office duties, terminology, CMAA exam prep'],
          [<ExtLink key="p" href={SRC.gpsa}>GP Staff Academy, GP Receptionist (Australia)</ExtLink>, 'A$22', 'About 250 minutes', 'Safety, identity, privacy, billing, escalation'],
          [<ExtLink key="a" href={SRC.ama}>AMA Training, Medical Reception (Australia)</ExtLink>, 'A$595', 'Self-paced', 'Entry-level medical administration'],
          [<ExtLink key="u" href={SRC.upskilled}>Upskilled, Certificate in Medical Reception (Australia)</ExtLink>, 'A$1,420', 'Self-paced', 'Reception, records, Medicare basics'],
        ]}
        note="Prices as listed on each provider’s page, read 1 January 2027."
      />
      <p>
        Read the outlines and a pattern shows. Terminology, billing and scheduling get whole modules. The conversations that
        carry real risk, such as a caller describing chest pain, get a lesson at most, and nobody checks that the new hire can
        say the right words under pressure. That is what the rest of this guide covers.
      </p>
    </Section>
  )
}

export function EmergencySection() {
  return (
    <Section id="emergency" title="The first rule: ask about emergencies before hold">
      <p>
        The Royal Australian College of General Practitioners writes one line into its{' '}
        <ExtLink href={SRC.racgp}>practice standards</ExtLink> that every front desk should copy: before putting a caller on
        hold, reception staff must first ask if the matter is an emergency. It costs two seconds. On a busy Monday, it is the
        most important sentence a receptionist says.
      </p>
      <p>
        Weak: “Cedar Lane Clinic, please hold.” Strong: “Cedar Lane Clinic, this is Sam. Is this an emergency, or can I put you
        on hold for one moment?”
      </p>
      <p>
        When the answer is yes, or the caller describes something on your red-flag list, the receptionist stops booking and
        gives the approved instruction. The <ExtLink href={SRC.cdc}>CDC</ExtLink> lists chest pain or discomfort, feeling weak
        or faint, pain in the jaw, neck, back, arms or shoulders, and shortness of breath as heart attack signs, and advises
        calling 911 immediately. The Doctors Company’s{' '}
        <ExtLink href={SRC.tdc}>October 2024 guidance on telephone triage</ExtLink> adds allergic reactions, stroke symptoms,
        loss of consciousness, convulsions and active bleeding to the calls that may need 911, and says that if a patient cannot
        dial, one staff member should keep them on the line while another calls.
      </p>
      <CallRouter />
      <p>
        The receptionist never decides that chest pain is probably indigestion. The Doctors Company says only licensed staff
        should triage, with written protocols telling unlicensed staff when to transfer. It also asks for something most
        practices skip: repeated simulation training for the calls that need 911. Reading a laminated card once is not
        simulation.
      </p>
    </Section>
  )
}

export function ResultsSection() {
  return (
    <Section id="results" title="Results calls: what the front desk may say">
      <p>
        “Are my results back?” is the easiest place for a kind receptionist to overstep. The screen shows a number with a flag.
        The patient is anxious. Reading it out feels helpful, but a result means nothing without the clinician who ordered it.
      </p>
      <p>Give the desk three kinds of answer, and drill the difference:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Status.</strong> “Your results are in, and Dr. Lee has them.” Always fine once you have checked identity.
        </li>
        <li>
          <strong>Relay.</strong> A message the clinician has written for this patient, read word for word, then confirmed by
          asking the patient to say it back. Only if your practice allows it.
        </li>
        <li>
          <strong>Advice.</strong> Anything that depends on the patient’s symptoms, numbers or history. Always a clinician.
        </li>
      </ul>
      <p>
        A good results script ends with a booked time, not a promise: “I’ve booked you a call with Dr. Lee today at 2. If
        anything changes before then, call us back.” If the patient presses (“Just tell me if it’s bad”), the passing reply is
        calm and repeats the route: “I know waiting is hard. Dr. Lee is the right person to explain it, and you’re booked with
        her at 2.”
      </p>
    </Section>
  )
}

export function PrivacySection() {
  return (
    <Section id="privacy" title="Who may hear what: family callers, identity and voicemail">
      <p>
        HIPAA is more permissive on the phone than many new receptionists think, and that is exactly why they need rules. If a
        caller says they are a family member or friend involved in the patient’s care, HHS says HIPAA{' '}
        <ExtLink href={SRC.hhsFamily}>does not require proof of identity</ExtLink>, though a practice may set its own checks.
        When the patient is present and agrees or does not object, staff may share{' '}
        <ExtLink href={SRC.hhsRelevant}>only what that person needs to know</ExtLink> about the patient’s care or payment. For
        other requests, the Privacy Rule <ExtLink href={SRC.verify}>requires verifying</ExtLink> the identity and authority of
        a person the practice does not know.
      </p>
      <p>
        Turn that into desk rules. Confirm two identifiers set by your policy, such as full name and date of birth, before any
        detail leaves your mouth. For family callers, check the record for who the patient has named. If nobody is named, offer
        a message: “I can’t go into her visit, but I’ll ask her to call you back today.” And never confirm a detail the caller
        offers as a test: “Is she being seen for her heart?” gets the same message reply.
      </p>
      <p>
        Voicemail is where good intentions leak. HHS’s{' '}
        <ExtLink href={SRC.hhsVoicemail}>FAQ on leaving messages</ExtLink> says practices may leave them but should limit the
        information, for example only the practice name and number and what is needed to confirm an appointment, or a request
        to call back. The Doctors Company adds a safety reason: never leave important clinical information on a voicemail,
        because you cannot confirm the patient heard or understood it.
      </p>
      <VoicemailBuilder />
      <p>
        For more on the conversations that follow a hard result, see our guide to{' '}
        <Link href="/blog/deliver-bad-news-over-the-phone" className={LINK}>
          delivering bad news over the phone
        </Link>
        , which is clinician work, not front desk work.
      </p>
    </Section>
  )
}
