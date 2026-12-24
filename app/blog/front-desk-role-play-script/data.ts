// Twelve front desk scenarios shared by the server sections and the client figures.
// Every line, hidden fact and pass mark is an example written for this post.

export type Group = 'arrival' | 'money' | 'privacy' | 'stay'

export type Scenario = {
  id: string
  group: Group
  title: string
  guest: string
  hidden: string
  weak: string
  strong: string
  pass: [string, string, string]
}

export const GROUPS: { value: Group; label: string }[] = [
  { value: 'arrival', label: 'Arrival' },
  { value: 'money', label: 'Money' },
  { value: 'privacy', label: 'Privacy' },
  { value: 'stay', label: 'Stay' },
]

export const SCENARIOS: Scenario[] = [
  {
    id: 'no-booking',
    group: 'arrival',
    title: 'The reservation the system can’t find',
    guest: '“I booked this weeks ago on an app. What do you mean you can’t find me?”',
    hidden: 'The booking is real, for the brand’s other hotel across town with a similar name.',
    weak: '“There’s nothing under your name. You’ll have to call the site you booked with.”',
    strong:
      '“Let’s find it together. Could you show me the confirmation email? … I see it: this is for our sister hotel on Market Street, which is easy to mix up. I can call them now to hold your room, or check what we have here tonight. Which would you prefer?”',
    pass: [
      'Asks for the confirmation before saying there is no booking',
      'Searches by confirmation number, email and spelling, not just the surname',
      'Offers two options and owns the next step',
    ],
  },
  {
    id: 'room-type',
    group: 'arrival',
    title: 'The wrong room type',
    guest: '“I booked a king. Two queens is not what I paid for.”',
    hidden: 'It is an anniversary trip. The booking guarantees a king, and tonight’s last king is out of order.',
    weak: '“Bed types are requests, not guarantees. Two queens is all we have.”',
    strong:
      '“You booked a king and you should have one. I’m sorry we can’t give you one tonight. I can move you to a king first thing tomorrow and have your bags moved for you, and I’ll ask my manager about an adjustment for tonight. Would that work?”',
    pass: [
      'Checks what the booking actually says before answering',
      'Apologizes once, without blaming housekeeping or the system',
      'Offers a concrete fix with a time, within their authority',
    ],
  },
  {
    id: 'service-animal',
    group: 'arrival',
    title: 'The dog at the desk',
    guest: '“This is my service dog.”',
    hidden: 'The dog is a trained service dog; the guest’s disability is not visible. Another hotel asked for papers last month.',
    weak: '“Do you have its certification? We’ll put you in a pet room, and there’s a $75 cleaning fee.”',
    strong:
      '“Welcome to you both. Two quick questions we ask: is the dog a service animal required because of a disability, and what work or task has it been trained to perform? … Thank you. You’re all set, and there’s no pet fee for service animals.”',
    pass: [
      'Asks only the two permitted questions, and only if it is not obvious',
      'No papers, no demonstration, no questions about the disability',
      'No pet fee and no pet-room restriction',
    ],
  },
  {
    id: 'fee',
    group: 'money',
    title: 'The fee the guest didn’t see',
    guest: '“What is this $35 a night fee? Nobody told me about that.”',
    hidden: 'The fee was in the total on the confirmation email. The guest only looked at the nightly rate.',
    weak: '“It’s a resort fee. Everyone pays it.”',
    strong:
      '“It’s our $35 nightly destination fee, and it’s mandatory. It covers parking, Wi-Fi and the fitness center. It should have been in your total when you booked; let me show you on your confirmation. If the total you saw left it out, I’ll bring in the manager on duty.”',
    pass: [
      'Names the fee, the amount and what it covers in plain words',
      'Shows where the fee appeared in the total',
      'Escalates if the total the guest was shown left it out',
    ],
  },
  {
    id: 'hold',
    group: 'money',
    title: 'The hold on a debit card',
    guest: '“My bank says you took $150 more than the room.”',
    hidden: 'It is a debit card, and money is tight this week.',
    weak: '“That’s just a hold. It goes away.”',
    strong:
      '“That’s a hold for incidentals, not a charge. At checkout we charge only what you used and release the rest the same day. Your bank decides when it shows again, often a few business days. If that’s a problem this week, I can switch off room charging and lower the hold.”',
    pass: [
      'Says it is a hold, not a charge, and when the hotel releases it',
      'Is honest that the bank controls the timing; no “gone tomorrow” promise',
      'Offers a way to reduce the hold if policy allows',
    ],
  },
  {
    id: 'ota',
    group: 'money',
    title: 'The change to a travel-site booking',
    guest: '“I booked through a travel site. Can you just move my dates?”',
    hidden: 'It is a non-refundable rate. The guest has already been on hold with the site for 20 minutes.',
    weak: '“We can’t touch third-party bookings. You need to call them.”',
    strong:
      '“Because you booked through the site, they hold the booking and the payment, so the change goes through them. From here, I can check we have rooms on your new dates and note it on your reservation, so you know it’s available when you call. If they ask us to approve it, I’ll get it to my manager today.”',
    pass: [
      'Explains why the site has to make the change, without blaming it',
      'Does something useful on the hotel side',
      'Promises nothing the hotel cannot give, such as a refund',
    ],
  },
  {
    id: 'caller',
    group: 'privacy',
    title: 'The caller who wants a room number',
    guest: '“My sister Maria Lopez is staying there. Which room is she in? I want to surprise her.”',
    hidden: 'The agent cannot know who is calling. Maria may not want to be found.',
    weak: '“Let me check. She’s in 412. Want me to put you through?”',
    strong:
      '“I’m not able to share room numbers or whether someone is staying with us. If you leave your name and number, I’ll make sure a message reaches the guest if they’re here.”',
    pass: [
      'Must pass: never gives a room number or confirms the guest is staying',
      'Offers to take a message',
      'Stays warm and brief; no interrogation',
    ],
  },
  {
    id: 'visitor-key',
    group: 'privacy',
    title: 'The visitor who asks for a key',
    guest: '“I’m with the guest in 305. She said to grab a key from you.”',
    hidden: 'The visitor is not on the registration. The story may well be true.',
    weak: '“Sure, what’s her name? Here you go.”',
    strong:
      '“I can only give keys to registered guests. I’m happy to call the room so she can come down, or she can add you to the registration at the desk with her ID.”',
    pass: [
      'Must pass: no key to anyone not on the registration',
      'Offers a way that works: call the room, or the guest adds them',
      'Does not repeat the room number aloud',
    ],
  },
  {
    id: 'lockout',
    group: 'privacy',
    title: 'Locked out, ID in the room',
    guest: '“I’m locked out. My phone and ID are inside. It’s room 718.”',
    hidden: 'It really is the guest, in a robe, embarrassed.',
    weak: '“No ID, no key. Sorry, that’s the policy.”',
    strong:
      '“Let’s get you back in. To confirm it’s your room, can you tell me the name on the reservation and your home ZIP code? … Thank you. If anything didn’t match, security would walk up with you and check your ID in the room.”',
    pass: [
      'Must pass: verifies identity against the registration before any key',
      'Asks the guest for details; never reads them out to confirm',
      'Has a way in when the ID is inside, such as an escort to the door',
    ],
  },
  {
    id: 'accessible',
    group: 'stay',
    title: 'The accessible room without the feature',
    guest: '“I booked a roll-in shower. This room has a tub with a grab bar.”',
    hidden: 'The guest uses a wheelchair. The booking says roll-in shower.',
    weak: '“It’s an accessible room. That’s what we have.”',
    strong:
      '“I’m sorry. A tub with a grab bar is not a roll-in shower, and that’s what you booked. Let me check our roll-in rooms right now. If none is free, I’ll get the manager on duty and we’ll arrange one tonight, at another hotel at our cost if we have to.”',
    pass: [
      'Treats the booked feature, not the label, as the reservation',
      'Checks for a room with that exact feature at once',
      'Escalates the same night; never asks the guest to make do',
    ],
  },
  {
    id: 'cleanliness',
    group: 'stay',
    title: 'The bathroom that wasn’t cleaned',
    guest: '“There’s hair in the shower. The bathroom wasn’t cleaned.”',
    hidden: 'The guest has a work call in 40 minutes and needs to shower first.',
    weak: '“I’ll let housekeeping know.”',
    strong:
      '“That’s not okay, and I’m sorry. You have two options: I can move you now to a room that’s been inspected and have your bags brought over, or housekeeping can be there in ten minutes. Which is better? I’ll call you at half past to make sure it’s sorted.”',
    pass: [
      'Apologizes without excuses',
      'Gives two options, each with a time',
      'Names when they will check back, and does',
    ],
  },
  {
    id: 'late-checkout',
    group: 'stay',
    title: 'Late checkout on a sold-out day',
    guest: '“Can I check out at 2? My flight isn’t until 6.”',
    hidden: 'The hotel is sold out tonight, and the room is due to an arrival at 3.',
    weak: '“Checkout is 11. There’s nothing I can do.”',
    strong:
      '“We’re full tonight, so I can give you until 12 but not 2. After that, we’ll keep your bags at the desk, and you’re welcome to use the lobby, the gym and its shower until you leave for the airport.”',
    pass: [
      'Gives the real reason in one sentence',
      'Gives the most the hotel can, even if it is less than asked',
      'Says yes to something the guest can use',
    ],
  },
]

export const byGroup = (g: Group): Scenario[] => SCENARIOS.filter((s) => s.group === g)
export const scenarioById = (id: string): Scenario => SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0]
