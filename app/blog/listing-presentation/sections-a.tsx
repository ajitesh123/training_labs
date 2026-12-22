import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { OrderToggle } from './figures-order'
import { SellerChoiceFigure } from './figures-sellers'

// ------------------------------------------------------------------------------
// how sellers choose, the order, the script
// ------------------------------------------------------------------------------
export function OneAgentSection() {
  return (
    <Section id="one-agent" title="Most sellers call one agent. What does that change?">
      <p>
        It changes what the meeting is for. NAR’s{' '}
        <ExtLink href={SRC.narProfile}>2026 Profile of Home Buyers and Sellers</ExtLink>, which covers sales from July 2025 to June 2026,
        found that 92% of sellers used an agent, a record, and 79% contacted only one agent before choosing. Most were referred or had
        worked with the agent before (63%). So the typical listing presentation is not a contest between three agents. It is a seller
        checking whether the one agent they called is as good as they were told.
      </p>
      <SellerChoiceFigure />
      <p>
        Read the three views together. Sellers pick on reputation (31%) and honesty (24%), not on the fee (4%). What they want from you is
        help marketing the home and pricing it, tied at 20% each. That tells you how to spend the 45 minutes: on their goals, the price and
        the plan, with the fee stated plainly where it belongs. It also tells you how most presentations are lost. Not by losing a
        comparison, but by giving the seller a reason to doubt: a price that sounds like flattery, a fee that arrives as a surprise, or
        an hour of slides about you.
      </p>
    </Section>
  )
}

export function OrderSection() {
  return (
    <Section id="order" title="What order should a listing presentation follow?">
      <p>
        Start with the seller and end with a decision. Templates disagree on the middle. A{' '}
        <ExtLink href={SRC.infina}>common 12-slide outline</ExtLink> opens with a welcome and a slide about the agent, while{' '}
        <ExtLink href={SRC.realai}>RealAI’s eight slides</ExtLink> open with the seller’s goals. At the short extreme, the{' '}
        <ExtLink href={SRC.mikeFerry}>Mike Ferry Organization’s published script</ExtLink> (April 2024) asks three qualifying questions and
        then closes for the signature in a one-minute presentation. Each can work. The question is where the price and the fee come up, and
        how much of the meeting the seller gets to talk.
      </p>
      <OrderToggle />
      <p>
        In the deck-first version, the seller hears the price near minute 27 and the fee near minute 39, after half an hour of listening.
        Both arrive as verdicts. In the seller-first version, the price comes after the seller has said what they need, and the fee shows up
        on the net sheet a few minutes later, next to what they keep. It is the same information, but it lands as part of their plan rather
        than as a hurdle at the end.
      </p>
      <p>Use the tour for four questions. These are ours; reword them in your own voice:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>“Where are you moving, and why now?”</li>
        <li>“Which date matters most: listing, closing, or moving out?”</li>
        <li>“What do you need to walk away with?” (Ask about the net, not the price.)</li>
        <li>“If you’ve sold before, what went well, and what would you change?”</li>
      </ol>
      <p>
        Write the answers down in their words. Reading them back at the table is the moment the seller first feels heard, and the third answer
        is the number your net sheet has to meet.
      </p>
    </Section>
  )
}

export function ScriptSection() {
  return (
    <Section id="script" title="Listing presentation script: what to say, part by part">
      <p>
        A full word-for-word script tends to sound read. What works better is one or two lines per part that you can say without notes, and
        a paper to point at while you say them. Example lines for each part:
      </p>
      <DataTable
        columns={['Part', 'Minutes', 'What to say (example)', 'Paper']}
        rows={[
          ['Tour', '0 to 12', '“Show me the house the way you’d show a friend. I’ll save my opinions for the table.”', 'Notepad'],
          [
            'Goals, read back',
            '12',
            '“So: closer to your daughter, out by June, and you need enough left over for the next place. Did I get that right?”',
            'Your notes',
          ],
          [
            'Comps and range',
            '12 to 22',
            '“These four sold in the last six months, close by. They point to a range, not one number. Here is where your updates and the busy road put you.”',
            'Comparable sales',
          ],
          ['Net sheet', '22 to 28', '“Here is what you’d keep at the low, middle and top of that range, after my fee and the other costs.”', 'Net sheet'],
          ['Marketing plan', '28 to 35', '“Week one: photos Tuesday, live Thursday, first open house Saturday.”', 'One-page plan'],
          [
            'Terms',
            '35 to 42',
            '“Commissions aren’t set by law and are fully negotiable, and the agreement says so. Whether to pay anything toward a buyer’s agent is your decision.”',
            'Listing agreement',
          ],
          ['Decision', '42 to 45', '“Would you like me to sell it? If not tonight, what’s left to decide, and when can we talk?”', 'A pen and your calendar'],
        ]}
        note="Timings are an example plan for a 45-minute meeting. Adjust them to the seller, not the other way round."
      />
      <p>
        The weak version of this meeting is a slideshow with questions at the end. The stronger version uses the same material, but the
        seller has spoken first, every number is on a paper they can hold, and the last line is a question. If the seller says no, the
        dated follow-up is still a result. If they say yes, have the agreement ready, filled in, on the table.
      </p>
    </Section>
  )
}
