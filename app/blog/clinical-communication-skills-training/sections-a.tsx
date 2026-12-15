import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { WaitingRoom } from './figures-identify'
import { NeedleWords } from './figures-needle'
import { FastingGrid } from './figures-prepare'
import { MriTrial } from './figures-trial'

// ------------------------------------------------------------------------------
// evidence, and the first three moments: prepare, identify, needle
// ------------------------------------------------------------------------------
export function EvidenceSection() {
  return (
    <Section id="evidence" title="Does it work for frontline staff?">
      <p>
        Most research on clinical communication is about doctors. One trial is about the people who run the machine. In 2015 a US
        hospital system took six outpatient MRI sites, picked three at random and{' '}
        <ExtLink href={SRC.mriTrial}>trained their technologists</ExtLink> in building quick rapport, calming anxious patients and
        choosing words that do not frighten people.
      </p>
      <MriTrial />
      <p>
        Read it with care. The numbers come from one hospital system, and one author founded the company whose method was taught.
        It is still rare to see communication training move a number that a finance director watches.
      </p>
      <p>
        The second lesson is about time. When a Portuguese hospital trained its MRI staff, patients got better explanations, but six
        months later <ExtLink href={SRC.mriAnxiety}>staff were explaining the scan less often again</ExtLink>. The authors point to
        time pressure once normal routines came back. Put the follow-up in the calendar before the first session.
      </p>
    </Section>
  )
}

export function PrepareSection() {
  return (
    <Section id="prepare" title="Moment 1: preparing the patient">
      <p>
        The first conversation often happens days before the test, at a front desk or on the phone, in about ten seconds. At a
        hospital lab in Bosnia, researchers{' '}
        <ExtLink href={SRC.zenica}>asked 200 people in the waiting room</ExtLink> what they had been told and what they had
        eaten.
      </p>
      <FastingGrid />
      <p>
        The word “fasting” is the problem. Staff mean a set number of hours and water only. Many patients mean no breakfast. A{' '}
        <ExtLink href={SRC.croatia}>Croatian survey of 150 patients</ExtLink> found the same gap. People who had been told
        to fast, without being told what that meant, were not clearly better prepared than people told nothing.
      </p>
      <p>
        So drop the word and give the clock. <strong>Weak:</strong> “You’ll need to fast.” <strong>Stronger:</strong> “Finish
        eating by 8 tonight. After that, only water. No coffee or tea in the morning, and no cigarettes. What will you have before
        you come in?” The last question is the check. If the answer is “just a small coffee”, you found out today. Ask about
        medicines too, and follow your lab’s sheet for the hours.
      </p>
      <p>
        <strong>Drill.</strong> Give the instruction in under 30 seconds to a partner who has been told to misunderstand one part
        of it. Pass: the partner says the plan back correctly before they leave.
      </p>
    </Section>
  )
}

export function IdentifySection() {
  return (
    <Section id="identify" title="Moment 2: who is this?">
      <p>
        Everyone in a clinic knows the rule. The Joint Commission’s 2026 goals ask hospitals for{' '}
        <ExtLink href={SRC.npg}>at least two patient identifiers</ExtLink>, and for tubes to be labeled in front of the patient. Yet
        when 36 centers in 11 countries looked into 260 samples that held the wrong person’s blood,{' '}
        <ExtLink href={SRC.wbit}>the patient’s identity had not been confirmed in 53% of them</ExtLink>. A gap in training or
        knowledge was listed in 3%. People skipped a step they already knew.
      </p>
      <p>The step that gets lost is the wording. A question that can be answered with “yes” is not a check.</p>
      <WaitingRoom />
      <p>
        Some hospitals print the right and wrong wording side by side.{' '}
        <ExtLink href={SRC.cardiff}>Cardiff and Vale’s procedure</ExtLink> asks staff to say “Please could you confirm your full name
        for me?” and rules out “Are you Mr Jones?” If it feels rude to ask someone you see every week, give the reason first: “I ask
        everybody, every time, so your results can’t get mixed up.”
      </p>
      <p>
        <strong>Drill.</strong> Ten patients in five minutes, two of them with a name close to the one on the form. Pass: ten open
        questions, and both mismatches caught.
      </p>
    </Section>
  )
}

export function NeedleSection() {
  return (
    <Section id="needle" title="Moment 3: the words before the needle">
      <p>
        “Sharp scratch” is meant kindly. It is also a warning, and people brace for warnings. An Australian team compared it with a
        sentence that says what is happening and leaves out the pain.
      </p>
      <NeedleWords />
      <p>
        The evidence is small and mixed. A{' '}
        <ExtLink href={SRC.needleReview}>2015 review of three trials</ExtLink> found no clear effect on pain when all three were
        pooled, and a clear one when an outlier was removed. An earlier study of{' '}
        <ExtLink href={SRC.lang}>videotaped radiology procedures</ExtLink> found more pain and more anxiety after warnings. We
        found no study in which the warning helped, and the alternative is free.
      </p>
      <p>
        This is not a license to fib. “You won’t feel a thing” is worse than either sentence, because a moment later the patient learns
        that you say things that are not true. If someone asks whether it hurts, tell them: “It’s different for everyone.
        What has helped you before?” The{' '}
        <ExtLink href={SRC.who}>WHO guideline on drawing blood</ExtLink> also has staff ask whether the person has ever fainted, which
        is worth knowing while they can still lie down.
      </p>
      <p>
        <strong>Drill.</strong> Say your needle line five times to five moods: chatty, silent, teenager, fainted last time, asks if
        it hurts. Pass: no pain words you were not asked for, and no promises. For someone who is already angry, use the steps in{' '}
        <Link href="/blog/de-escalation-training-healthcare-workers" className={LINK}>
          de-escalation training for healthcare workers
        </Link>
        .
      </p>
    </Section>
  )
}
