// Twelve scripts shared by the server sections and the client figures.
// Every line, reply and pass mark is an example written for this post.

export type Group = 'expired' | 'fsbo' | 'commission' | 'buyer' | 'price'

export type Script = {
  id: string
  group: Group
  title: string
  line: string
  behind: string
  reply: string
  push: string
  second: string
  never: string
  marks: [string, string, string]
  // Index of a mark that fails the round if missed.
  mustPass?: number
}

export const GROUP_LABEL: Record<Group, string> = {
  expired: 'Expired',
  fsbo: 'FSBO',
  commission: 'Commission',
  buyer: 'Buyer',
  price: 'Price',
}

export const GROUP_FILL: Record<Group, string> = {
  expired: 'bg-sky',
  fsbo: 'bg-butter',
  commission: 'bg-peach',
  buyer: 'bg-mint',
  price: 'bg-sky-soft',
}

export const SCRIPTS: Script[] = [
  {
    id: 'not-interested', group: 'expired', title: '“We’re not interested. We’re taking it off the market.”',
    line: '“We’re not interested. We’re taking it off the market.”',
    behind: 'Tired and a little embarrassed. The move may still be happening.',
    reply: '“That’s fair, and I won’t keep you. Can I ask one thing: is the move still happening, or did plans change?”',
    push: '“We still have to move. We’re just done with agents.”',
    second: '“Makes sense. If you list again, what matters is why it didn’t sell. Can I text you the three nearby sales that closed while you were listed? No meeting.”',
    never: '“Your agent clearly didn’t know what they were doing.”',
    marks: ['Asks about the move before pitching', 'Offers one specific thing that needs no meeting', 'Says nothing about the last agent'],
  },
  {
    id: 'did-nothing', group: 'expired', title: '“Our agent did nothing. Why would you be different?”',
    line: '“Our agent did nothing. Why would you be any different?”',
    behind: 'They want a reason it failed and a plan, not a promise.',
    reply: '“I can’t say until I know what happened. How many showings did you get, and what did buyers say?”',
    push: '“A few showings. Nobody made an offer.”',
    second: '“Showings without offers often means buyers liked the photos more than the price. I’d want to see the house before saying more. Could I come by Thursday for twenty minutes?”',
    never: '“I’ll have it sold in 30 days.”',
    marks: ['Asks for showings and feedback first', 'Ties the diagnosis to their facts', 'Asks for a short, dated meeting'],
  },
  {
    id: 'relisting', group: 'expired', title: '“We’re relisting with the same agent.”',
    line: '“We’re going to relist with the same agent.”',
    behind: 'Loyalty, or a new agreement already signed.',
    reply: '“Good, then you have someone who knows the house. Have you already signed with them again?”',
    push: '“Not yet, but we probably will.”',
    second: '“Then ask them one thing: what changes this time, the price, the photos or the marketing? If the answer is nothing, I’m happy to give a free second opinion.”',
    never: '“Don’t sign with them until you’ve seen my plan.”',
    marks: ['Asks whether they have signed, and stops if yes', 'Gives a question to ask, not a pitch', 'Offers a second opinion without pressure'],
  },
  {
    id: 'no-commission', group: 'fsbo', title: '“We don’t want to pay a commission.”',
    line: '“We’re selling it ourselves. We don’t want to pay a commission.”',
    behind: 'The most common FSBO reason in NAR’s 2026 survey.',
    reply: '“That’s the most common reason, so I won’t argue with it. What will you do if a buyer comes with an agent who expects to be paid?”',
    push: '“We’ll just say no.”',
    second: '“You can; that’s your call. Some sellers offer the buyer a closing cost credit instead. Would a one-page list of what sellers handle on their own help?”',
    never: '“You’ll lose more on price than you save on my fee.”',
    marks: ['Accepts their right to decide', 'Asks one practical question about the buyer side', 'Offers a resource, not an appointment'],
  },
  {
    id: 'have-buyer', group: 'fsbo', title: '“We already have a buyer. A friend is buying it.”',
    line: '“We already have a buyer. A friend from church is buying it.”',
    behind: 'Common: in NAR’s survey most FSBO sellers knew their buyer.',
    reply: '“That’s the easiest kind of sale. Do you have the paperwork covered: the contract, disclosures and closing?”',
    push: '“We’ll figure it out.”',
    second: '“Most people do. I can send you two local real estate attorneys, and some agents help with paperwork only, for a flat fee. Want the names?”',
    never: '“Your friend is getting a deal at your expense.”',
    marks: ['Does not pitch a full listing', 'Names the paperwork risk plainly', 'Offers a referral and leaves the door open'],
  },
  {
    id: 'have-a-buyer-for-me', group: 'fsbo', title: '“Are you calling because you have a buyer?”',
    line: '“Are you calling because you have a buyer for my house?”',
    behind: 'They have heard the fake-buyer opener before.',
    reply: '“No, I don’t have a buyer for your home. I help sellers in this neighborhood and wanted to ask how it’s going.”',
    push: '“Then why should I talk to you?”',
    second: '“Fair. I can send you what the three closest homes sold for this year, so you can check your price. No meeting.”',
    never: '“Yes, I may have someone interested.” (when you don’t)',
    marks: ['Tells the truth about having a buyer', 'Offers information they can check', 'Accepts a no without a third push'],
    mustPass: 0,
  },
  {
    id: 'one-percent', group: 'commission', title: '“Can you do it for 1%?”',
    line: '“Can you do it for 1%?”',
    behind: 'A lower total, or less service. You don’t know which yet.',
    reply: '“My fee is negotiable, and I’d rather settle it now than at closing. Which parts of the work matter most to you?”',
    push: '“Just get it on the MLS and do the paperwork.”',
    second: '“Then let’s price that: my fee for full service and for listing plus paperwork, in dollars on your price. You pick.”',
    never: '“Commission is 6% around here. That’s just how it works.”',
    marks: ['Says the fee is negotiable', 'Prices the scope, not a bare discount', 'Shows both options in dollars'],
    mustPass: 0,
  },
  {
    id: 'pay-buyer-agent', group: 'commission', title: '“Do I have to pay the buyer’s agent?”',
    line: '“Do I have to pay the buyer’s agent too?”',
    behind: 'They heard the rules changed and fear a hidden bill.',
    reply: '“No. That’s your decision. If you want to offer anything to a buyer’s agent, I need your written approval first, with the amount.”',
    push: '“So what happens if I offer nothing?”',
    second: '“Some buyers pay their agent themselves; some ask you to help in their offer, or for a closing cost credit. We decide offer by offer. Offers to buyer agents can’t go on the MLS, so we’d share one another way.”',
    never: '“You have to offer 2.5% or no one will show it.”',
    marks: ['Says it is the seller’s choice', 'Mentions written approval with the amount', 'Separates agent pay from buyer concessions'],
  },
  {
    id: 'why-sign', group: 'buyer', title: '“Why do I have to sign before you show me a house?”',
    line: '“Why do I have to sign something before you’ll show me a house?”',
    behind: 'They fear a trap, or a bill for looking.',
    reply: '“Fair question. Agents who use the MLS need a written agreement before touring a home with you, in person or by live video. You don’t need one for an open house on your own, or to ask me questions.”',
    push: '“I still don’t like signing things.”',
    second: '“Then let’s keep it short. The length is negotiable, and it states in plain numbers what I’m paid. Want to read it together before Saturday?”',
    never: '“It’s just a formality. Everyone signs it.”',
    marks: ['Explains when an agreement is and isn’t needed', 'Says the length and fee are negotiable', 'Offers to read it together'],
  },
  {
    id: 'locked-in', group: 'buyer', title: '“I don’t want to be locked in.”',
    line: '“I don’t want to be locked in with one agent.”',
    behind: 'A bad experience, or a friend’s.',
    reply: '“You shouldn’t feel stuck. The services, the length and the pay are all negotiable. What length would feel comfortable?”',
    push: '“And if it’s not working out?”',
    second: '“How it can end depends on our state and our form, so let’s read that clause together before you sign, and talk now if it doesn’t fit.”',
    never: '“Don’t worry, you can cancel any time.” (unless the form says so)',
    marks: ['Says the terms are negotiable', 'Offers a shorter length', 'Reads the ending clause instead of promising'],
    mustPass: 2,
  },
  {
    id: 'pay-you', group: 'buyer', title: '“Do I have to pay you out of my own pocket?”',
    line: '“So do I have to pay you out of my own pocket?”',
    behind: 'Cash at closing, on top of the down payment.',
    reply: '“Not necessarily. The agreement says what I’m paid. You can ask the seller to cover some or all of it in your offer.”',
    push: '“And if the seller says no?”',
    second: '“Then you cover the difference, or we shape the offer differently. That’s why we agree the number now, in writing.”',
    never: '“Don’t worry, the seller always pays.”',
    marks: ['States the fee as a number', 'Explains asking the seller in the offer', 'Makes no promise about the seller'],
  },
  {
    id: 'no-price-cut', group: 'price', title: '“We’re not dropping the price.”',
    line: '“We’re not dropping the price. The right buyer just hasn’t come.”',
    behind: 'Anchored to a number they need or heard.',
    reply: '“It’s your price. Can I show you the four weeks so far: showings, feedback and what sold nearby?”',
    push: '“The market just hasn’t found us yet.”',
    second: '“It can. Here’s the risk: in NAR’s 2026 survey, the longer a home sat, the bigger the discount at sale. If we hold, let’s pick a date and a showing count that means we talk again.”',
    never: '“You need to drop $50,000 today.”',
    marks: ['Brings activity, not opinion', 'Uses market data the seller can check', 'Sets a review date instead of forcing a cut'],
  },
]

export const scriptById = (id: string) => {
  const s = SCRIPTS.find((x) => x.id === id)
  if (!s) throw new Error(`Unknown script: ${id}`)
  return s
}
