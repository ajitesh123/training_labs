import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { DifficultyRiskFigure, FirstMovePicker } from './figures-moves'
import { AngryPatientReplay } from './figures-replay'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// why they go wrong, the six conversations, serious news, anger
// ------------------------------------------------------------------------------
export function WhyHardSection() {
  return (
    <Section id="why-hard" title="Why difficult conversations with patients go wrong">
      <p>
        They are common. A{' '}
        <ExtLink href={SRC.annals}>systematic review in Annals of Internal Medicine (January 2026)</ExtLink>{' '}
        pooled studies of adult patients in nonpsychiatric settings and found clinicians rated 17
        percent of clinic encounters as difficult, about one visit in six. Patients in those visits
        were 1.9 times as likely to leave with unmet expectations and less likely to be satisfied.
      </p>
      <DifficultyRiskFigure />
      <p>
        Two findings in that review matter for training. First, clinicians who found more visits
        difficult had on average 3.5 fewer years of experience, which suggests the difficulty is
        partly a skill gap that closes with practice. Second, the patients involved were more likely
        to have depression, anxiety, chronic pain or a personality disorder: conditions where, as{' '}
        <ExtLink href={SRC.medpage}>MedPage Today’s summary</ExtLink> notes, generalist clinicians
        often have little training.
      </p>
      <p>
        The <ExtLink href={SRC.aafp}>American Family Physician review (November 2023)</ExtLink> adds
        a warning about labels. Calling someone a “difficult patient,” or writing “noncompliant” in
        the record, can lead to worse care. Its advice is to focus on the encounter rather than the
        person, and to notice the clinician side too: time pressure, sleep deprivation and simply
        not having been taught what to say. The last one is the easiest to fix.
      </p>
    </Section>
  )
}

export function SixConversationsSection() {
  return (
    <Section id="six-conversations" title="Six difficult conversations, and the first move for each">
      <p>
        Most guides give one framework for every hard talk. In practice the first thirty seconds
        differ by situation, and the first sentence decides how the next ten minutes go. These are
        the six that come up most, with the move to lead with and a tested tool to borrow.
      </p>
      <DataTable
        columns={['Conversation', 'Lead with', 'Tool to borrow', 'Source']}
        rows={[
          ['Serious news', 'A warning shot, then the headline in plain words', 'SPIKES; “I wish, I worry”', 'Baile et al.; Ariadne Labs'],
          ['Anger or a complaint', 'Name what happened and the feeling', 'Listen, validate, explore, close', 'American Family Physician, 2023'],
          ['Refusing a recommendation', 'Find the real point of disagreement', 'Acknowledge, clarify, recommend', 'PracticeLink, Oct 2026'],
          ['A request you will not grant', 'Show you heard before you say no', 'Heard, validated, feel better, return', 'AHRQ antibiotic guide'],
          ['An error or unexpected harm', 'What happened and an apology, early', 'CANDOR disclosure checklist', 'AHRQ CANDOR toolkit'],
          ['Goals of care', 'Ask what matters before treatment options', 'REMAP; Serious Illness Guide', 'VitalTalk; Ariadne Labs'],
        ]}
        note="Pick the row before you walk in. If a talk turns into a different row halfway (news becomes anger), switch moves."
      />
      <p>Here is the difference in practice. Pick a conversation to see a weak opening next to a stronger one.</p>
      <FirstMovePicker />
      <p>
        The weak lines are not rude. Each one is something a tired, decent clinician says on a busy
        day. They fail for a common reason: they answer the clinician’s problem (time, liability,
        the plan) before the patient’s. The stronger lines all do one thing first, which is to show
        the patient their situation has been understood.
      </p>
    </Section>
  )
}

export function SeriousNewsSection() {
  return (
    <Section id="serious-news" title="Delivering serious news without losing the patient">
      <p>
        The most cited structure is SPIKES, and our guide to{' '}
        <Link href="/blog/patient-communication-training" className={LINK}>
          patient communication training
        </Link>{' '}
        walks through its six steps. Three habits make the biggest difference inside it.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Fire a warning shot.</strong> A short line such as “I’m afraid I have some serious
          news” gives the patient a second to brace. The{' '}
          <ExtLink href={SRC.michigan}>University of Michigan anesthesia guide</ExtLink> recommends
          the word “serious” because it conveys gravity, and warns against euphemisms that hide how
          unwell someone is.
        </li>
        <li>
          <strong>Then stop talking.</strong> Most people stop hearing facts once the headline lands.
          The <ExtLink href={SRC.csp}>Chartered Society of Physiotherapy</ExtLink> advises allowing
          silence and brief sympathy before giving more information.
        </li>
        <li>
          <strong>Use “I wish” and “I worry” to be honest and kind at once.</strong> Ariadne Labs’{' '}
          <ExtLink href={SRC.sicgRef}>clinician reference guide</ExtLink> pairs a wish that aligns
          with the patient’s hope with a worry that tells the truth: “I wish the treatment had shrunk
          the tumor. I worry it is no longer working.” Its third part, “I wonder,” turns that into a
          gentle next step.
        </li>
      </ul>
      <p>
        A weak version front-loads detail: “the scan shows a 3 cm lesion in segment 6 with features
        concerning for…” A stronger version says the headline, then waits for the patient to ask for
        the detail they want. When the news has to go by phone, our guide on{' '}
        <Link href="/blog/deliver-bad-news-over-the-phone" className={LINK}>
          how to deliver bad news over the phone
        </Link>{' '}
        adds the identity, setting and voicemail checks a phone call needs.
      </p>
    </Section>
  )
}

export function AngryPatientSection() {
  return (
    <Section id="angry-patient" title="What to say when a patient is angry">
      <p>
        The American Family Physician review makes a point worth remembering mid-argument: anger is
        usually secondary to another emotion, such as feeling disrespected or abandoned. Its Table 5
        sets out four moves: listen without interrupting, validate the emotion (understanding it, not
        necessarily sharing it), explore alternative solutions, and close with an agreed plan. If you
        name the emotion wrongly, the patient will correct you, which still moves the conversation
        forward.
      </p>
      <AngryPatientReplay />
      <p>
        <ExtLink href={SRC.practicelink}>PracticeLink (October 2026)</ExtLink> adds a distinction
        that keeps empathy honest: you can recognize a feeling without agreeing with an inaccurate
        claim. Saying the wait was frustrating does not concede that anyone was careless. For anger
        that turns into threats, it recommends a boundary that is specific, calm and paired with a
        next step, along the lines of: “I want to keep working on your treatment with you, and we can
        do that when there are no threats. Until then, I’ll ask the charge nurse to join us.” When a
        situation moves past words, the steps change; our guide to{' '}
        <Link href="/blog/de-escalation-training-healthcare-workers" className={LINK}>
          de-escalation training for healthcare workers
        </Link>{' '}
        covers when to keep talking and when to call for help.
      </p>
    </Section>
  )
}
