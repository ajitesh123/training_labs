import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { BeforeAfterTraining } from './figures-evidence'
import { SbarCallBuilder } from './figures-sbar'

// ------------------------------------------------------------------------------
// evidence, the physician call, the handoff
// ------------------------------------------------------------------------------
export function EvidenceSection() {
  return (
    <Section id="evidence" title="Does communication training for nurses work?">
      <p>
        Yes, with a condition. Training changes what nurses say when it includes practice and someone checks that
        the new habit reaches the unit. When it stops at a form or a lecture, very little moves.
      </p>
      <BeforeAfterTraining />
      <p>
        The handoff numbers come from a{' '}
        <ExtLink href={SRC.ipassStudy}>study of I-PASS training for nurses</ExtLink> in a pediatric intensive care
        unit. After training, every observed handoff included a to-do list, up from 35%, and interruptions fell
        from 67% of handoffs to 40%. Handoffs did not get longer in any meaningful way: the median went from 18.8
        minutes to 19.9. It is one unit measured before and after, so treat it as a good sign rather than proof.
      </p>
      <p>
        The speaking-up result comes from a{' '}
        <ExtLink href={SRC.speakUp}>2023 meta-analysis of assertive communication training</ExtLink>. Nurses spoke
        up about an error 38% of the time before training and 78% after.
      </p>
      <p>
        Now the warning. In a{' '}
        <ExtLink href={SRC.phoneTrial}>randomized trial of simulated after-hours calls</ExtLink>, 20 nurses phoned
        physicians about six cases, with an SBAR form for half of them. The form did not make the calls more
        complete, and physicians rarely asked for what was missing. A{' '}
        <ExtLink href={SRC.fidelity}>2021 review of 28 SBAR studies</ExtLink> found the same gap at scale: large
        improvements mostly showed up in classrooms, and small to moderate ones at the bedside.
      </p>
      <p>
        What closes the gap is rehearsal. When 78 nurses were taught SBAR by{' '}
        <ExtLink href={SRC.rolePlay}>either role play or lecture</ExtLink>, the role-play group scored higher on
        all four parts.
      </p>
    </Section>
  )
}

export function SbarSection() {
  return (
    <Section id="sbar" title="Calling a physician: SBAR, with the request at the end">
      <p>
        <ExtLink href={SRC.sbar}>AHRQ’s TeamSTEPPS program</ExtLink> defines SBAR as situation, background,
        assessment, and recommendation or request. Nurses tend to be strong on the first two. The last two are
        harder, because they ask you to say what you think and what you want, out loud, to someone senior.
      </p>
      <p>
        Try it. Dana has a patient whose blood pressure is falling, six things she could say, and a physician who
        will answer whatever she leaves out.
      </p>
      <SbarCallBuilder />
      <p>
        Two things usually surprise people. The complete call takes well under a minute. And a call that is missing only the
        request sounds fine to the person making it, yet ends with “keep an eye on him.” That is the weak version
        of this skill: a clear report with no ask. The stronger version names an action and a time, then repeats
        the order back before hanging up.
      </p>
      <p>
        When you run this as a drill, give the nurse the chart and let them decide what to leave out. Choosing is
        the skill. Reading a filled-in form aloud is not. For ten ready-made calls with the physician’s side written
        out, use our{' '}
        <Link href="/blog/sbar-role-play-scenarios" className="text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal">
          SBAR role play scenarios
        </Link>
        .
      </p>
    </Section>
  )
}

export function HandoffSection() {
  return (
    <Section id="handoff" title="Handing off: I-PASS, and the part people skip">
      <p>
        A handoff moves responsibility, not only information, so it needs more structure than a phone call. A{' '}
        <ExtLink href={SRC.handoffReview}>2025 review in BMJ Quality & Safety</ExtLink> looked for evidence on 12
        handoff tools and found that only two had been tested in more than one study: SBAR, with low certainty
        that it improves safety, and I-PASS, with moderate certainty. One caveat matters here. Most of the I-PASS
        outcome evidence comes from physician handoffs.
      </p>
      <DataTable
        columns={['Step', 'What it covers', 'How it sounds']}
        rows={[
          ['Illness severity', 'How sick the patient is, in one word or phrase', '“Room 12 is the one to watch tonight.”'],
          ['Patient summary', 'Why they are here and what happened today', '“Day one after a hip replacement. His pressure dropped at two and he got fluids.”'],
          ['Action list', 'Tasks, times and who owns them', '“Blood count due at nine. You’re drawing it.”'],
          ['Situation awareness', 'What might happen, and the plan if it does', '“If he goes under 100 again, call Dr. Shah directly.”'],
          ['Synthesis by receiver', 'The next nurse says it back and asks questions', '“So: count at nine, call under 100. Has the family been updated?”'],
        ]}
        note={
          <>
            Steps from <ExtLink href={SRC.ipass}>AHRQ’s I-PASS page</ExtLink>. Sample lines written for this post.
          </>
        }
      />
      <p>
        The last row is the one people skip when the unit is busy, and it is the only step that shows whether the
        other four landed. If you train one habit this quarter, train the outgoing nurse to wait for it. “Any
        questions?” gets a no. “Tell me what you’re doing at nine” gets the plan back, or shows that it was lost.
      </p>
    </Section>
  )
}
