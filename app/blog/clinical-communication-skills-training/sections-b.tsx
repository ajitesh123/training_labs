import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ResultsReply } from './figures-results'

// ------------------------------------------------------------------------------
// results question, urgent call, courses, plan, practice tools
// ------------------------------------------------------------------------------
export function ResultsSection() {
  return (
    <Section id="results" title="Moment 4: “What did you see?”">
      <p>
        Patients ask. In a study of 1,171 outpatients, <ExtLink href={SRC.askResults}>45% asked about their results</ExtLink> before
        leaving the room, and after an ultrasound or an MRI it was 55%. Many will also read the report alone. In a 2024 US survey,{' '}
        <ExtLink href={SRC.jmir}>58% of people who had a test</ExtLink> saw the result in their portal before they heard from their clinician,
        and a third of them did not understand it well.
      </p>
      <p>
        That makes the last minute in the room more useful than it looks. You may be the last person they speak to before the
        report arrives.
      </p>
      <ResultsReply />
      <p>
        How much you may say depends on where you work. US standards tell sonographers to{' '}
        <ExtLink href={SRC.sdms}>refer diagnostic questions to the physician</ExtLink>. UK guidelines tell them to{' '}
        <ExtLink href={SRC.bmus}>discuss the findings with the patient</ExtLink>, within local rules. Get your own department’s line in
        writing. “I’m not sure what I’m allowed to say” is how people end up saying something odd.
      </p>
      <p>
        <strong>Drill.</strong> The patient asks three times, the third time upset. Pass: the same honest answer each time, a day and
        a place for the result, and one question about the worry. If the scan has clearly found something serious, that is a
        different conversation, and we cover it in{' '}
        <Link href="/blog/difficult-conversations-with-patients" className={LINK}>
          difficult conversations with patients
        </Link>
        .
      </p>
    </Section>
  )
}

export function UrgentSection() {
  return (
    <Section id="urgent" title="Moment 5: the urgent call">
      <p>
        The fifth conversation has no patient in it. A result is dangerous and somebody has to phone it through. When three
        health care organizations asked whoever took the call to repeat the message,{' '}
        <ExtLink href={SRC.readback}>they caught 29 errors in 822 calls</ExtLink>. That is one call in 28, from people who thought
        they had heard correctly. Repeating it took 12.8 seconds on average.
      </p>
      <p>
        The habit fails in one place: the caller reads the number back instead of asking for it. <strong>Weak:</strong> “It’s 6.8,
        okay?” <strong>Stronger:</strong> “Potassium, six point eight, for Lopez, born 14 March 1961. Could you read that back to
        me?” Then wait, even if they sound busy.
      </p>
      <p>
        <strong>Drill.</strong> Phone five results to a partner who repeats one of them wrongly. Pass: five read-backs asked for, and
        the wrong one corrected. Nurses on the other end of that call have their own script, SBAR, which is in our guide to{' '}
        <Link href="/blog/nurse-communication-skills-training" className={LINK}>
          nurse communication skills training
        </Link>
        .
      </p>
    </Section>
  )
}

export function CoursesSection() {
  return (
    <Section id="courses" title="What do clinical communication courses cost?">
      <p>
        Courses for doctors run to hundreds of dollars. Those written for the rest of the clinic are short, online and mostly cheap.
        These are the ones whose price we could read on a public page.
      </p>
      <DataTable
        columns={['Course', 'Written for', 'Price, December 2026', 'Length']}
        rows={[
          [<ExtLink key="r" href={SRC.rci}>RCI, Customer Service and De-escalation in Patient Care</ExtLink>, 'Phlebotomists and lab staff', '$12.88', '1 hour'],
          [<ExtLink key="a" href={SRC.amt}>AMT, Essential Soft Skills for Phlebotomists</ExtLink>, 'Phlebotomists', '$20', '1 credit'],
          [<ExtLink key="c" href={SRC.contraCosta}>Contra Costa Medical Career College, Communication in Phlebotomy</ExtLink>, 'Phlebotomists (California approved)', '$29.99', '2 credits'],
          [<ExtLink key="u" href={SRC.rutgers}>Rutgers, How to Communicate More Effectively with Patients</ExtLink>, 'Any clinic staff. Plain language', '$45', '1 hour'],
          [<ExtLink key="w" href={SRC.weitzman}>Weitzman Institute, Professionalism and Effective Communication</ExtLink>, 'Medical assistants', '$225', '9 hours'],
          [<ExtLink key="t" href={SRC.trainingLeader}>Training Leader, Patient Communication Skills for Medical Assistants</ExtLink>, 'Medical assistants', '$277, or $918 for a company', '60-minute recording'],
        ]}
      />
      <p>
        All six are things to read or watch. They are a fair way to give everyone the same vocabulary. None of their pages describes
        someone listening to you say the words and telling you how it went, and that is the part the trials had. For programs aimed at
        physicians, see{' '}
        <Link href="/blog/patient-communication-training" className={LINK}>
          patient communication training
        </Link>
        .
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A five-week plan that fits a busy clinic">
      <p>
        You will not get two days off the floor. Ten minutes at the start of a shift, once a week, is realistic. Two people say the
        lines, a third ticks the sheet, then they swap. Before week one, stand near the desk and record four yes or no items for ten
        real visits: clear preparation, open identity question, no unasked pain words, and a day given for the result.
      </p>
      <DataTable
        columns={['Week', 'Moment', 'Say it', 'Pass mark']}
        rows={[
          ['1', 'Prepare', '“Finish eating by 8 tonight. After that, only water. What will you have before you come in?”', 'Partner repeats the plan correctly'],
          ['2', 'Identify', '“Tell me your full name and your date of birth, please.”', 'Ten open questions. Both mismatches caught'],
          ['3', 'Needle', '“I’m putting the band on now. Many people notice the arm feels heavy. Ready?”', 'No unasked pain words. No promises'],
          ['4', 'Results', '“A radiologist reads them. It should be in your portal by Thursday. What are you worried it might be?”', 'Honest, a day and a place, one question'],
          ['5', 'Urgent call', '“Could you read that back to me?”', 'Five read-backs. The wrong one corrected'],
          ['Months 3 and 6', 'All five', 'Ten real visits, the same four items', 'No lower than week five'],
        ]}
        note="Swap in your own hours, report times and policy before you print it."
      />
      <p>
        Two things decide whether this survives. The first is the manager. When UK sonographers were offered{' '}
        <ExtLink href={SRC.sonoCoaching}>three 30-minute coaching sessions</ExtLink> on recordings of their own scans, 15 signed up and
        10 finished, and those interviewed said a manager who backed it made the difference. The second is kindness. Staff
        are often doing this for the first time: in an Irish survey,{' '}
        <ExtLink href={SRC.irish}>84% of radiographers</ExtLink> had received no extra training in patient communication since
        qualifying.
      </p>
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Who plays the patient?">
      <Disclosure />
      <p>
        Colleagues are the best partners when you have them, and they know your patients. They are hard to free up on a Tuesday, and
        they tend to be easy on each other.
      </p>
      <p>
        An AI patient fills the gap. In <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you can write a patient who mishears the
        fasting rule, answers to the wrong name, or asks for results three times, and put the pass marks above into the rubric. Staff
        talk out loud and get a score before the next shift. In December 2026 it starts with 25 free minutes, and Business is $299 a
        month for 15 seats. Use invented patients, never real records, and note that HIPAA is listed only under the Enterprise plan. It
        cannot watch your hands, so keep the needle work with a trainer.
      </p>
    </Section>
  )
}
