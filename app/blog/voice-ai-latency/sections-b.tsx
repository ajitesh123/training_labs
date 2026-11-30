import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { RealismTestFigure } from './figures-test'
import { EndpointFigure, InterruptionFigure } from './figures-turns'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// pauses, interruptions, why practice is stricter, the test
// ------------------------------------------------------------------------------
export function PausesSection() {
  return (
    <Section id="pauses" title="Why AI roleplay cuts you off when you pause to think">
      <p>
        Before the AI can reply, it has to decide that you have finished. The simplest rule is a
        silence timer: if you stop talking for a set time, your turn is over. That timer is a direct
        trade between two failures. Set it short and every pause to think becomes an interruption.
        Set it long and every reply starts late, because the timer runs before any of the other
        delays begin.
      </p>
      <EndpointFigure />
      <p>
        <ExtLink href={SRC.rse}>RSE Labs</ExtLink>, which builds roleplay simulators, calls this the
        hardest problem in the product (April 2026). A 500-millisecond wait cuts off trainees who
        pause to think, breathe or reach for a figure; a 1.5-second wait feels laggy even when the
        trainee has clearly finished. Their fix combines signals: the silence, whether the sentence
        sounds complete (a sentence ending in “and…” is not done), and a retake button for when the
        system still gets it wrong.
      </p>
      <p>The out-of-the-box waits vary widely, which is one reason two tools on similar models can feel so different:</p>
      <DataTable
        columns={['System', 'Default or range for the end-of-turn wait', 'Source']}
        rows={[
          ['Vapi', '0.4 s, stretching to 1.5 s when a sentence ends without punctuation', 'Openbenchmarks via Telnyx, Nov 2026'],
          ['Retell', '1.0 s', 'Openbenchmarks via Telnyx, Nov 2026'],
          ['Twilio ConversationRelay', 'Configurable from 0.6 s to 5 s', 'Twilio, Sep 2026'],
          ['Microsoft Foundry voice agents', 'Speaks a filler after 2 s by default; Microsoft advises lowering it', 'Microsoft Learn, Nov 2026'],
        ]}
        note="The Microsoft setting controls when a waiting agent says something like “one moment,” not when it decides you have finished; it is listed because it caps the longest silence a caller hears."
      />
      <p>
        Newer systems decide the end of a turn from what you said as well as the silence.{' '}
        <ExtLink href={SRC.twilio}>Twilio</ExtLink> reports that Deepgram’s Flux model, which fuses
        transcription and turn detection, trims 200 to 600 milliseconds of response time and cuts
        false interruptions by roughly 30 percent compared with Deepgram’s Nova-3 (Deepgram’s own
        figures). For a buyer, the practical question is the one the slider asks: does the tool wait
        through a one-second pause, and how long is the silence after you have plainly finished?
      </p>
    </Section>
  )
}

export function InterruptionsSection() {
  return (
    <Section id="interruptions" title="Interruptions, “mm-hm,” and talking over each other">
      <p>
        The second half of feeling real is what happens when you speak while the AI is talking.
        Builders call this barge-in, a term from phone menus that let callers talk over the
        prompts. There are two kinds of sound to tell apart. A real interruption means “stop, I have
        something to say.” A backchannel, like “mm-hm” or “right,” means “keep going, I am
        listening.”
      </p>
      <InterruptionFigure />
      <p>
        <ExtLink href={SRC.evalgentBarge}>Evalgent</ExtLink> breaks interruption handling into four
        numbers worth asking about: how often the AI yields to a real interruption, how often it
        stops for a backchannel or noise, how long it takes to go quiet, and whether it remembers
        the conversation after it stops. A fast stop with frequent false stops is not good turn-taking,
        it is a nervous partner. <ExtLink href={SRC.microsoft}>Microsoft’s guidance</ExtLink> adds a
        design tip that also helps practice: put the answer first and the qualifications after, and
        treat a rising rate of interruptions as a sign the AI’s replies are too long.
      </p>
      <p>
        Latency and interruptions feed each other. As <ExtLink href={SRC.twilio}>Twilio</ExtLink>{' '}
        puts it, when an agent takes too long to respond, callers fill the silence, and the agent
        is interrupted before it has said a word.
      </p>
    </Section>
  )
}

export function WhyTrainingSection() {
  return (
    <Section id="why-training" title="Why practice demands more realism than a support bot">
      <p>
        A customer calling a support line wants an answer and will forgive a slow one. A rep
        practicing a pricing objection is rehearsing timing itself: when to pause, when to cut in,
        how to hold a silence after naming the price. If the practice partner gets timing wrong,
        the rep rehearses the wrong timing.
      </p>
      <p>
        RSE Labs saw this directly: when the simulator cut trainees off during pauses, they adapted
        by talking without natural pauses, which made the practice less useful, because real buyers
        do not require continuous speech. The same goes for interruptions. If the AI never yields,
        reps learn to wait out a monologue, which is the opposite of what{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling
        </Link>{' '}
        needs. No published study yet ties response delay to training outcomes, so treat this as a
        practical risk rather than a measured effect.
      </p>
      <p>
        Realism also has a content half. The partner has to stay in character when the trainee asks
        an awkward question, instead of sliding into a helpful assistant, and push back the way a
        real buyer would. The EMNLP study found both architectures drifted from their persona in
        conversations past 15 turns, the cascaded one less. A scored rubric catches this: if
        trainees pass a scenario too easily, the AI is probably giving in. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric guide
        </Link>{' '}
        shows how to write criteria that separate a real win from a soft partner.
      </p>
    </Section>
  )
}

export function TestSection() {
  return (
    <Section id="test" title="A 10-minute realism test for any AI roleplay tool">
      <Disclosure />
      <p>
        You do not need instruments to judge any of this. Most tools have a free trial; run the
        same eight checks in each one, on the scenario you care about, and record the session. Do it
        on a phone or headset in a normal room, not studio quiet, because noise changes how turn
        detection behaves.
      </p>
      <RealismTestFigure />
      <p>
        Listen back to the recording before you decide. While you are talking, gaps feel shorter
        than they are, and the recording is the closest you can get to the caller-side measurement
        the benchmarks use. Score two or three tools the same day so the comparison is fair.
      </p>
      <p>
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, which publishes Training Labs, gives 25
        free minutes, enough to run the test twice on one scenario. Hold it to the same checks as
        anyone else. If price is part of the decision, our{' '}
        <Link href="/blog/ai-roleplay-pricing" className={LINK}>
          AI roleplay pricing guide
        </Link>{' '}
        compares per-minute and per-seat plans.
      </p>
    </Section>
  )
}
