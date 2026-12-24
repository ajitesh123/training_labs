import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { DialCheck } from './figures-dnc'
import { ScriptBlock } from './script-block'

// ------------------------------------------------------------------------------
// how a script works, the Do Not Call check, expired and FSBO scripts
// ------------------------------------------------------------------------------
export function ShapeSection() {
  return (
    <Section id="shape" title="How each real estate objection handling script works">
      <p>
        Every script below has the same parts: the objection, what is usually behind it, the reply, the second push, what to say then,
        the line never to say, and three pass marks. The second push is what most script lists leave out: the first objection is often a
        reflex, and the second tells you what the person cares about. Each call also has its own idea of a win:
      </p>
      <DataTable
        columns={['Call', 'A win on this call', 'Scripts']}
        rows={[
          ['Expired listing call', 'A short meeting, or permission to send something', '1 to 3'],
          ['FSBO call', 'A resource accepted and a reason to call back', '4 to 6'],
          ['Commission talk', 'A fee tied to a written scope, in dollars', '7 and 8'],
          ['Buyer consultation', 'A signed agreement the buyer understands', '9 to 11'],
          ['Price review with your seller', 'A dated next review, or an agreed cut', '12'],
        ]}
      />
      <p>
        For the general three-line shape of a reply and when to stop pushing, see our{' '}
        <Link href="/blog/objection-handling-script" className={LINK}>
          objection handling script
        </Link>{' '}
        guide. The lines here are specific to real estate, and several are shaped by rules you cannot talk your way around.
      </p>
    </Section>
  )
}

export function DialSection() {
  return (
    <Section id="before-you-dial" title="Before you dial: Do Not Call rules for expired and FSBO calls">
      <p>
        Expired and FSBO owners are the classic real estate cold calls, and both come with federal rules. In a{' '}
        <ExtLink href={SRC.fcc2005}>2005 order</ExtLink>, the FCC said an agent’s call to a property owner offering their services is a
        telephone solicitation, whether the listing has lapsed or not. National Do Not Call rules apply. The same order said a call from an
        agent who represents only a buyer, to a seller advertising the home, about selling to that buyer, is not one.
      </p>
      <p>
        The FTC’s <ExtLink href={SRC.tsr}>Telemarketing Sales Rule guide</ExtLink> sets the routine: check your list against the registry
        at least every 31 days, call homes only between 8 a.m. and 9 p.m. local time, and keep your own list of people who asked not to be
        called. The FTC puts the civil penalty for calling someone who asked not to be called at $53,088 per violation. The FCC’s{' '}
        <ExtLink href={SRC.fccRule}>rule</ExtLink> adds two exceptions that matter to agents: a personal relationship, and the person’s
        signed written permission naming the number.
      </p>
      <DialCheck />
      <p>
        Script 6 exists because of this. Some agents open FSBO calls by hinting at a buyer, because a buyer call is the friendly kind. If
        there is no buyer, the opener is untrue, and the call is the kind the rules treat as a solicitation. Tell the truth, as the script
        does. This is not legal advice: some states keep their own lists and stricter hours, and texts and autodialed calls have separate
        rules.
      </p>
    </Section>
  )
}

export function ExpiredSection() {
  return (
    <Section id="expired" title="Expired listing scripts: three objections and what to say">
      <p>
        An expired listing call reaches someone who just failed to sell, often the day it happened. Do not try to win the listing on this
        call. Try to earn the second conversation: in NAR’s{' '}
        <ExtLink href={SRC.narProfile}>2026 Profile of Home Buyers and Sellers</ExtLink>, 79% of recent sellers contacted only one agent
        before choosing.
      </p>
      <ScriptBlock id="not-interested" />
      <ScriptBlock id="did-nothing" />
      <ScriptBlock id="relisting" />
      <p>
        All three replies ask a question before offering anything, and none says a word against the last agent. Owners who just lost a
        listing chose that agent, and criticism asks them to admit a mistake. Most people would rather defend the choice than hear you.
      </p>
    </Section>
  )
}

export function FsboSection() {
  return (
    <Section id="fsbo" title="FSBO scripts: the fee, the friend who is buying, and the fake-buyer question">
      <p>
        FSBO sellers are rare and specific. NAR’s 2026 profile puts FSBO at 5% of sales, a record low, and found that 62% of FSBO sellers
        knew their buyer. Their reasons map almost one to one onto the scripts:
      </p>
      <Figure
        title="Most important reason for selling FSBO, 2026"
        caption="Share of FSBO sellers giving each as their most important reason. Other reasons, not shown, make up the rest. The note on each bar is the script in this section that answers it."
        source="NAR, 2026 Profile of Home Buyers and Sellers (November 2026), Exhibit 8-6."
      >
        <AnimatedBars
          format="pct"
          items={[
            { label: 'Did not want to pay a commission or fee', value: 37, highlight: true, note: 'Script 4' },
            { label: 'Sold to a relative, friend or neighbor', value: 27, note: 'Script 5' },
            { label: 'Buyer contacted the seller directly', value: 19, note: 'Script 5' },
          ]}
          max={100}
        />
      </Figure>
      <p>
        One number to leave out of these calls: FSBO homes sold at a median of $368,500 against $455,000 for agent-assisted homes. NAR’s{' '}
        <ExtLink href={SRC.narNews}>own write-up</ExtLink> says the lower FSBO price may reflect more lower-cost mobile or manufactured homes and rural
        locations, so the gap is not what an agent adds to any one house. Quoting it as if it were is the “never” line in script 4.
      </p>
      <ScriptBlock id="no-commission" />
      <ScriptBlock id="have-buyer" />
      <ScriptBlock id="have-a-buyer-for-me" />
    </Section>
  )
}
