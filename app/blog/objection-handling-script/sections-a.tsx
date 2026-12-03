import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { ReplyAnatomy } from './figures-anatomy'
import { ScriptPlayer } from './figures-scripts'
import { firstReply, SCRIPTS } from './scripts'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// what a script is for, its shape, the six scripts
// ------------------------------------------------------------------------------
export function WhatScriptIsSection() {
  return (
    <Section id="what-a-script-is" title="What an objection handling script is for">
      <p>
        A script is not a speech you read to a buyer. It is the first line you say after the buyer pushes
        back, decided in advance so you are not inventing it with your heart rate up. Everything after that
        first line is a conversation.
      </p>
      <p>
        The pages that rank for this search agree that you need one, and then stop early.{' '}
        <ExtLink href={SRC.cognism}>Cognism’s playbook</ExtLink> (updated April 2026) tells reps not to “go
        off-script and wing it” and gives one full script, for a pricing objection.{' '}
        <ExtLink href={SRC.crazyEgg}>Crazy Egg’s guide</ExtLink> (January 2025) gives an eight-step framework
        and one-line examples by objection type. The{' '}
        <ExtLink href={SRC.pma}>Product Marketing Alliance template</ExtLink> (June 2024) covers price,
        decision-making authority and loyalty to a competitor. Only Cognism’s pricing script follows the call
        past the first reply, and none of them says what to do when the buyer says no a second time. That
        second turn is where most calls are won or wasted, so every script below includes both endings.
      </p>
      <p>
        Which objections get a script? Start with the ones you hear before the buyer has heard anything
        useful.{' '}
        <ExtLink href={SRC.gong}>Gong’s study of more than 300 million cold calls</ExtLink> (July 2024,
        updated November 2026) sorts them into three groups: dismissive brush-offs such as “not interested”
        and “send me some information,” which made up about half; situational ones such as “no budget”; and
        existing-solution ones such as “we use a competitor.” Four of our six scripts are brush-offs for that
        reason. If you want the full breakdown and the techniques behind each reply, our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>{' '}
        covers it. This post is the word-for-word companion.
      </p>
    </Section>
  )
}

export function ShapeSection() {
  return (
    <Section id="shape" title="The three-line shape of a good script">
      <p>
        Every script in this post has the same three moves, in the same order. First, agree with something
        true: the call was unexpected, the budget is tight, they already have a tool. Agreeing costs nothing
        and takes away the fight the buyer was braced for. Second, give one reason you called, phrased as a
        problem people in their role have, not as a feature you sell. Third, ask a question they can answer
        in a few words.
      </p>
      <ReplyAnatomy />
      <p>
        The weak version above is the kind of reply reps often give on a first try. It answers the no with
        “but,” which tells the buyer they were not heard. It spends its words on the product. And it asks for a meeting before the
        buyer has said anything that suggests they want one. The strong version is shorter and does the
        opposite on all three counts.
      </p>
      <p>
        Notice what the strong version does not do: it does not try to change the buyer’s mind. It gives them
        one specific reason to keep talking and an easy way to say “yes, that’s us” or “no, it isn’t.” Both
        answers are useful. A clear no in 30 seconds is a better outcome than a reluctant meeting that never
        happens.
      </p>
    </Section>
  )
}

export function SixScriptsSection() {
  return (
    <Section id="six-scripts" title="Six objection handling scripts, word for word">
      <p>
        Each script below uses one running example, a rep selling shift-scheduling software to operations
        managers at restaurant groups, so you can see how the same three moves change shape across
        objections. Pick an objection, then pick how the buyer answers your reply.
      </p>
      <ScriptPlayer />
      <p>
        A few notes on the choices. For <strong>“send me an email,”</strong> the script says yes at once,
        because arguing with a request for information is a fight you lose; the question just makes the email
        worth opening. For <strong>“call me in six months,”</strong> the question tests whether there is a
        real date or a polite never. For <strong>“that’s not my area,”</strong> the rep asks for a name, not
        a meeting, because the person on the phone has nothing to gain from a meeting. For{' '}
        <strong>“we already use another app,”</strong> the score-out-of-ten question comes from{' '}
        <ExtLink href={SRC.cognism}>Cognism’s playbook</ExtLink>: it gets the buyer to name the gap
        themselves instead of hearing you criticize a tool they chose.
      </p>
      <p>Here are all six first replies in one place, with what each objection usually means:</p>
      <DataTable
        columns={['Buyer says', 'Usually means', 'First reply (example)']}
        rows={SCRIPTS.map((s) => [`“${s.objection}”`, s.meaning, firstReply(s)])}
        note="Example scripts written for this post. Replace the restaurant details with your buyer’s role and the problem they describe on your own calls."
      />
      <p>
        For <strong>“no budget,”</strong> the script moves the conversation from the price of your product
        to the cost of the problem, which the buyer often has not counted. If price comes up later in a deal,
        after a demo, that is a different conversation, and our sister site SnapSDR has a{' '}
        <ExtLink href={SRC.snapPrice}>guide to price objections</ExtLink> for that stage.
      </p>
    </Section>
  )
}
