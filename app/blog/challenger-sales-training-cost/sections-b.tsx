import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { TeamTimeCalculator } from './figures-quote'
import { ChallengerTurns } from './figures-turns'

// ------------------------------------------------------------------------------
// team time, what the money buys, cheaper ways in, questions
// ------------------------------------------------------------------------------
export function TeamTimeSection() {
  return (
    <Section id="team-time" title="The cost a Challenger quote leaves out: your team’s time">
      <p>
        Whatever Challenger quotes, a second bill arrives in hours. A two-day workshop takes 16 hours from every rep. At
        the <ExtLink href={SRC.blsTable}>BLS May 2025 median of $33.65 an hour</ExtLink> for sales representatives of
        services, that is about $538 per rep in wages before benefits or commission. Challenger is also built to be
        reinforced: monthly practice for reps, coaching from managers, whom BLS puts at a{' '}
        <ExtLink href={SRC.blsManagers}>median of $71.28 an hour</ExtLink>.
      </p>
      <TeamTimeCalculator />
      <p>
        With the example inputs, twenty reps cost about $49,083 in the first six months, and 39 percent of that is time.
        Change the fee to your real quote and the share moves, but the hours do not. That is the useful part of the
        exercise: the hours are the cost you can plan, and they are also where the value comes from. A rollout that cuts
        reinforcement to save time keeps the fee and loses most of the return.
      </p>
    </Section>
  )
}

export function WhatYouBuySection() {
  return (
    <Section id="what-you-buy" title="What the money buys: teach, tailor and take control, practiced">
      <p>
        Challenger’s own description of its training is about changing the conversation, not adding product knowledge.
        Its <ExtLink href={SRC.chTraining}>training page</ExtLink> says sellers learn to teach the customer something
        new, tailor the message to each stakeholder and take control of the sale with constructive tension. It also gives
        the reason buyers care: by Challenger’s count, 38% of complex B2B purchases end in no decision.
      </p>
      <p>
        Reading about those moves is easy. Making them under pressure is not, and that is what the paid programs sell.
        The figure below runs one discovery call twice. Switch between the replies most reps give by habit and the ones
        the method asks for.
      </p>
      <ChallengerTurns />
      <p>
        The hardest of the three is the last one. Holding a price while a buyer asks for 20 percent off feels rude the
        first dozen times, and reps fall back to “let me see what I can do” until they have said the stronger line enough
        to mean it. That is a repetition problem, and it is why a two-day workshop without weekly practice afterwards
        rarely changes calls. Our{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>{' '}
        guide has drills for the pricing moment specifically.
      </p>
      <p>
        The other half of teaching is the insight itself. A rep cannot teach a buyer something new without a sharp,
        researched point about the buyer’s business, and Challenger’s marketing courses exist to build them. If your
        marketing team cannot produce one commercial insight per segment, budget for that work before you budget for
        seller training.
      </p>
    </Section>
  )
}

export function CheaperSection() {
  return (
    <Section id="cheaper" title="Cheaper ways to learn the Challenger approach">
      <Disclosure />
      <p>
        If a full engagement is out of reach, or you want to test the method before buying it, there is a sensible
        cheaper path. It will not give you certification or a Challenger facilitator, and it will give you most of the
        ideas and a lot of practice:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Read the book as a team.</strong> At $34 a copy, a chapter a week with a 30-minute discussion is the
          cheapest way to learn the vocabulary. TrainingCost.com notes it lays out the same teach, tailor, take control
          model the paid Foundations courses are built on.
        </li>
        <li>
          <strong>Write one commercial insight per segment.</strong> One page: what buyers in that segment believe, what
          your data shows instead, and what it costs them. Test it on five friendly customers.
        </li>
        <li>
          <strong>Practice the three moves every week.</strong> Fifteen minutes, one move at a time, with a manager, a
          peer or an AI buyer. An AI roleplay tool such as{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> can play a skeptical ops director or a finance lead asking for
          a discount from your own brief, and score whether the rep taught, tailored and held the line.
        </li>
        <li>
          <strong>Buy the smallest Challenger shape that fills a real gap.</strong> If the self-taught path stalls, a
          quote for online Foundations courses for the whole team, without tailoring, sits at the bottom of the range.
        </li>
      </ol>
      <p>
        Check fit before any of this. Cold Open’s July 2026 review makes the point plainly: Challenger came out of{' '}
        <ExtLink href={SRC.coldOpen}>research into complex B2B buying</ExtLink>, and it is a poor fit for a short sale
        with one decision maker. If your reps close in one call, a method built for buying committees will cost more than
        it returns.
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="Seven questions to ask Challenger before you sign">
      <ol className="list-decimal space-y-2 pl-6">
        <li>What is the cost per participant per delivery day, and what is it at renewal?</li>
        <li>Is the Activation license priced per seat per year, and what happens to seats when reps leave?</li>
        <li>Is commercial insight development included, or a separate marketing engagement?</li>
        <li>What reinforcement happens in the 90 days after the workshop, and who runs it?</li>
        <li>Who will deliver the sessions: a Challenger advisor or a Richardson facilitator?</li>
        <li>What does a certified trainer license cost, and what may our trainer deliver with it?</li>
        <li>Can we pilot with one team, and what result would justify the full rollout?</li>
      </ol>
      <p>
        The last question is the one that protects your budget. Agree in writing what a pilot team should do differently
        on real calls, and how you will hear it. Our guide to{' '}
        <Link href="/blog/sales-training-roi" className={LINK}>
          measuring sales training ROI
        </Link>{' '}
        shows how to set that up.
      </p>
    </Section>
  )
}
