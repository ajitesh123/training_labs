import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { ArchitectureFigure, ClaimVsMeasuredFigure } from './figures-measure'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// the human baseline, measured numbers, architecture
// ------------------------------------------------------------------------------
export function HumanBaselineSection() {
  return (
    <Section id="human-baseline" title="How fast do people reply in conversation?">
      <p>
        Very fast. In a study of conversations in ten languages, from Japanese and English to
        Danish and Tzeltal,{' '}
        <ExtLink href={SRC.stivers}>Stivers and colleagues (PNAS, 2009)</ExtLink> found that the most
        common gap between a question and its answer was 0 to 200 milliseconds in every language, and
        the median across languages was 100 milliseconds. Every language averaged under half a second.
        People are not waiting for the other person to stop; they are planning the reply while the
        question is still being asked.
      </p>
      <p>
        That sets a hard baseline, but listeners do not punish every millisecond equally.{' '}
        <ExtLink href={SRC.evalgentCost}>Evalgent’s October 2026 review</ExtLink> of the research
        summarizes where judgments shift: in a 2013 listening study, ratings of a reply dropped from
        about 600 milliseconds and flattened past 900; in a 2008 study, people talking to a robot
        rated a one-second response best, with ratings leveling off by two seconds. On real
        phone calls, at about two seconds of silence, callers assume the line dropped and start
        talking again (<ExtLink href={SRC.telnyx}>Telnyx, November 2026</ExtLink>).
      </p>
      <p>
        So there is a band, not a line. Under a second sounds like a person thinking. One to two
        seconds sounds like a slow person. Past two seconds, the conversation breaks: the trainee
        repeats themselves, the reply lands on top of them, and the scenario derails.
      </p>
    </Section>
  )
}

export function MeasuredSection() {
  return (
    <Section id="measured" title="How fast is voice AI in 2026? Claimed vs measured">
      <p>
        Vendor numbers are hard to compare because they measure different gaps. The definition that
        matters for practice is the one{' '}
        <ExtLink href={SRC.dasha}>Dasha</ExtLink> uses: the time from the end of your speech to the
        first sound of the reply at your ear. That includes the wait to decide you have finished,
        speech recognition, the language model, speech synthesis, the network and the playback
        buffer. Many published figures cover only one of those.
      </p>
      <ClaimVsMeasuredFigure />
      <p>
        When an independent tester, Openbenchmarks, dialed five voice agent platforms and timed the
        gap from the caller’s end, the medians ran from 1,296 to 1,740 milliseconds, and none came in
        under one second. It also found that the latency platforms reported for the same calls ran
        roughly 490 milliseconds below what the recordings showed, because they marked when a reply
        was produced, not when the caller heard it.
      </p>
      <p>
        AI roleplay tools are usually built on top of platforms and models like these, so expect the
        same range from them. The lesson for a buyer is simple: ask how a latency number was measured,
        and measure it yourself on a recording. If you have tried practice in ChatGPT’s Live voice, our{' '}
        <Link href="/blog/chatgpt-sales-training" className={LINK}>
          guide to ChatGPT sales training
        </Link>{' '}
        covers what it does well for a single rep and what teams add on top.
      </p>
    </Section>
  )
}

export function ArchitectureSection() {
  return (
    <Section id="architecture" title="Speech-to-speech vs cascaded: where the time goes">
      <p>
        There are two ways to build a voice partner. A <strong>cascaded</strong> pipeline chains
        three systems: speech recognition turns your words into text, a language model writes the
        reply, and speech synthesis reads it out. A <strong>speech-to-speech</strong> model takes
        audio in and produces audio out in one model, so nothing waits for a handoff.
      </p>
      <p>
        The best public comparison for practice tools comes from a manager-coaching system described
        at <ExtLink href={SRC.coach}>EMNLP 2026</ExtLink>. The team built the same difficult-conversation
        coach both ways and measured it. The speech-to-speech version replied in 1.4 seconds at the
        median against 4.2 seconds for the cascaded one, handled interruptions natively, and cost
        about an eighth as much per session.
      </p>
      <ArchitectureFigure />
      <p>
        Then they shipped the slower one. Judges scored the cascaded version substantially better at
        staying in character, and the speech-to-speech model occasionally broke character when a
        persona had several behavioral rules at once. More than 40,000 managers used the cascaded
        coach over six months. The authors also report that without streaming at every stage, the
        cascaded delay passed eight seconds, which made it unusable.
      </p>
      <p>
        That is the real trade-off for training buyers. A fast partner that drifts out of character
        teaches the wrong lesson, and a faithful partner that answers in four seconds feels like a
        walkie-talkie. Ask a vendor which architecture each scenario runs on, and test both failure
        modes rather than trusting either label.
      </p>
    </Section>
  )
}
