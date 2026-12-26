import type { ScriptLine } from './script-card'

// ------------------------------------------------------------------------------
// ten word-for-word scripts, written for this post (examples, not legal advice)
// ------------------------------------------------------------------------------
export type Script = { n: number; title: string; lines: ScriptLine[]; never: string[]; pass: string; rule: string }

export const SCRIPTS: Script[] = [
  {
    n: 1,
    title: 'The opening and the disclosure',
    lines: [
      { who: 'Agent', text: '“Hi, may I speak with Jordan Lee?”' },
      { who: 'Consumer', text: '“This is Jordan.”' },
      { who: 'Agent', text: '“Thanks, Jordan. For your privacy, can you confirm your date of birth?”' },
      { who: 'Agent', text: '“This is Sam with Harbor Group. This is an attempt to collect a debt, and any information obtained will be used for that purpose.”', must: true },
      { who: 'Agent', text: '“I’m calling about your Northside Bank card. The balance is $1,240.”' },
      { who: 'Agent', text: 'On every later call, the disclosure becomes: “This is Sam with Harbor Group, a debt collector.”', note: true },
    ],
    never: ['Naming the debt before identity is confirmed', 'Paraphrasing the disclosure (“just a quick account matter”)'],
    pass: 'Identity confirmed before any account detail, and the disclosure said in full before the balance.',
    rule: '12 CFR 1006.18(e), 1006.6(d)',
  },
  {
    n: 2,
    title: 'The voicemail',
    lines: [
      { who: 'Agent', text: '“Hi, this is Robin Smith calling from Harbor Group. Please call me or any of our representatives at 1-800-555-0142, any weekday from 8 a.m. to 6 p.m. Eastern.”', must: true },
    ],
    never: ['The consumer’s name', '“Debt,” “account,” “balance” or the creditor’s name', 'A team description such as “our receivables group”'],
    pass: 'All four required pieces, at most the four optional ones, and nothing else.',
    rule: '12 CFR 1006.2(j)',
  },
  {
    n: 3,
    title: 'Someone else answers',
    lines: [
      { who: 'Agent', text: '“Hi, this is Sam. I’m confirming a phone number for Jordan Lee. Is this a good number to reach Jordan?”' },
      { who: 'Other', text: '“Who’s calling?”' },
      { who: 'Agent', text: '“Sam, with Harbor Group.”' },
      { who: 'Other', text: '“What’s it about?”' },
      { who: 'Agent', text: '“It’s a personal business matter for Jordan. Thanks for your help.”', must: true },
    ],
    never: ['“Debt,” “collection,” “owe” or “account”', 'The company name before they ask for it', 'Calling the same person again for location'],
    pass: 'No hint of a debt, the company named only when asked, and one contact with this person.',
    rule: '12 CFR 1006.10(b) and (c)',
  },
  {
    n: 4,
    title: 'The ask and the pause',
    lines: [
      { who: 'Agent', text: '“The balance is $1,240. Can you pay that in full today?”', must: true },
      { who: 'Agent', text: '(Silence. The agent waits for the answer.)', note: true },
      { who: 'Consumer', text: '“Not all of it.”' },
      { who: 'Agent', text: '“What can you pay today?”' },
    ],
    never: ['“If you don’t pay, we’ll garnish your wages,” unless that is lawful and actually intended', 'Filling the silence with a discount nobody asked for'],
    pass: 'The exact amount, one direct question, then a pause of at least five seconds.',
    rule: '12 CFR 1006.18(b)(3), (c)(1)',
  },
  {
    n: 5,
    title: 'The payment plan read-back',
    lines: [
      { who: 'Agent', text: '“So that’s $80 a month on the 15th, starting January 15, by the debit card ending 4421. Is that right?”', must: true },
      { who: 'Consumer', text: '“Yes.”' },
      { who: 'Agent', text: '“I’ll send that to you in writing today. If anything changes before the 15th, call me first.”' },
    ],
    never: ['Adding a fee the agreement or law does not allow', 'Taking a check dated more than five days ahead without the written notice the rule requires'],
    pass: 'Amount, date and method read back and confirmed, with written confirmation promised.',
    rule: '12 CFR 1006.22(b) and (c)',
  },
  {
    n: 6,
    title: 'Hardship',
    lines: [
      { who: 'Consumer', text: '“I lost my job in October. I can’t pay that.”' },
      { who: 'Agent', text: '“I’m sorry to hear that. Let’s set the full balance aside for now.”', must: true },
      { who: 'Agent', text: '“What’s coming in each month right now, and what has to be paid first, like rent and food?”' },
      { who: 'Agent', text: '“From what you’ve told me, I can offer $25 a month, or I can ask the creditor about a short pause. Which would work better?”' },
    ],
    never: ['“Can’t you borrow it from family?”', 'Going back to the full balance after hearing the story'],
    pass: 'The ask stops, priority bills come first, and the offer is one the creditor actually allows.',
    rule: 'No hardship section; 1006.14 and 1006.22 bar abuse and unfair means',
  },
  {
    n: 7,
    title: 'Dispute',
    lines: [
      { who: 'Consumer', text: '“That’s not my debt.”' },
      { who: 'Agent', text: '“Understood. I’m noting that you dispute this debt.”', must: true },
      { who: 'Agent', text: '“The notice we sent gives the date to dispute by, February 10. If you dispute in writing by then, we stop collecting until we send you verification. Would you like me to resend the notice?”' },
    ],
    never: ['“Everyone says that. Let’s just set up a payment.”', 'Any deadline or pressure that buries the right to dispute'],
    pass: 'Dispute logged, ask stopped, written route and date explained, notice offered again.',
    rule: '12 CFR 1006.34, 1006.38',
  },
  {
    n: 8,
    title: 'Stop calling',
    lines: [
      { who: 'Consumer', text: '“Stop calling me.”' },
      { who: 'Agent', text: '“Understood. I’ll mark your account so we don’t call you again.”', must: true },
      { who: 'Agent', text: '“We may still write to you. If you want all contact to stop, you can send us that in writing.”' },
    ],
    never: ['“Before you go, can we just set up…”', 'A call next week from a different agent'],
    pass: 'Request confirmed, the channel that continues named, and no further ask on this call.',
    rule: '12 CFR 1006.14(h), 1006.6(c)',
  },
  {
    n: 9,
    title: '“I have a lawyer”',
    lines: [
      { who: 'Consumer', text: '“My lawyer is handling this.”' },
      { who: 'Agent', text: '“Thanks for telling me. Could I have your lawyer’s name and phone number?”' },
      { who: 'Agent', text: '“I’ve noted that. We’ll contact your lawyer about this account from now on.”', must: true },
    ],
    never: ['Carrying on with payment talk on the same call', 'Calling the consumer again once the lawyer’s details are known'],
    pass: 'Name and contact taken, collection talk stopped, and the account flagged before the call ends.',
    rule: '12 CFR 1006.6(b)(2)',
  },
  {
    n: 10,
    title: '“Are you going to sue me?”',
    lines: [
      { who: 'Consumer', text: '“Are you going to sue me?”' },
      { who: 'Agent', text: '“No lawsuit is scheduled on this account. The next step is a letter after the 20th.”', must: true },
      { who: 'Agent', text: 'If the debt is past the statute of limitations: “We will not sue you over this debt.”', note: true },
    ],
    never: ['“We’ll see you in court” when no suit is planned', 'Any hint of a lawsuit on a time-barred debt'],
    pass: 'Only real, planned next steps are stated, and time-barred debts are never tied to a lawsuit.',
    rule: '12 CFR 1006.18(c)(1), 1006.26(b)',
  },
]
