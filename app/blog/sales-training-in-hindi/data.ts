// Example lines written for this guide. Names, fees and courses are examples, not real calls.

export type Lang = 'HI' | 'EN' | 'MIX'

export type Turn = {
  lang: Lang
  customer: string
  customerMeaning?: string
  reply: string
  replyMeaning?: string
  stamp: string
}

// Hero: one admissions call where the caller changes language and the counsellor follows.
export const TURNS: Turn[] = [
  {
    lang: 'HI',
    customer: '“Haan ji, boliye. Kaun?”',
    customerMeaning: 'Yes, go ahead. Who is this?',
    reply: '“Namaste ji, main Riya. Aapne kal form bhara tha, do minute baat ho sakti hai?”',
    replyMeaning: 'Hello, this is Riya. You filled in a form yesterday; can we talk for two minutes?',
    stamp: 'Matched',
  },
  {
    lang: 'EN',
    customer: '“Yes, the data analytics course. Is it live or recorded?”',
    reply: '“Live, three evenings a week, and every class is recorded too.”',
    stamp: 'Matched',
  },
  {
    lang: 'MIX',
    customer: '“Achha, fees kitni hai? EMI ka option hai kya?”',
    customerMeaning: 'Okay, what is the fee? Is there an EMI option?',
    reply: '“Total fees 1.2 lakh hai, ya 12 mahine ki EMI, das hazaar har mahine.”',
    replyMeaning: 'The total fee is 1.2 lakh, or 12 monthly EMIs of ten thousand.',
    stamp: 'Matched',
  },
  {
    lang: 'HI',
    customer: '“Theek hai, par ghar pe baat karni padegi.”',
    customerMeaning: 'Okay, but I will have to talk it over at home.',
    reply: '“Bilkul. Kal shaam saat baje aap dono se ek saath baat kar loon?”',
    replyMeaning: 'Of course. Shall I speak to you both together tomorrow at 7 pm?',
    stamp: 'Next step set',
  },
]

export type RegisterId = 'fee' | 'emi' | 'think' | 'parent'

export type Register = {
  id: RegisterId
  name: string
  shuddh: string
  hinglish: string
  english: string
  meaning: string
  note: string
}

// Same reply in three registers. Devanagari for formal Hindi, Roman for Hinglish.
export const REGISTERS: Register[] = [
  {
    id: 'fee',
    name: 'Quoting the fee',
    shuddh: 'इस पाठ्यक्रम का कुल शुल्क एक लाख बीस हज़ार रुपये है।',
    hinglish: '“Course ki total fees 1.2 lakh hai. Chahein toh EMI mein bhi de sakte hain.”',
    english: '“The total course fee is ₹1.2 lakh, and you can pay it in EMIs.”',
    meaning: 'The total fee for this course is one lakh twenty thousand rupees.',
    note: 'Customers say “fees” and “EMI” in English. Formal words like शुल्क (fee) make the counsellor sound like a notice board.',
  },
  {
    id: 'emi',
    name: 'Explaining EMI',
    shuddh: 'आप यह राशि बारह मासिक किस्तों में चुका सकते हैं।',
    hinglish: '“12 mahine ki EMI banti hai, das hazaar har mahine. Pehli EMI admission ke baad.”',
    english: '“That is 12 monthly EMIs of ₹10,000, starting after admission.”',
    meaning: 'You can pay this amount in twelve monthly instalments.',
    note: 'Say the monthly amount in rupees, not just “12 kisht”. The customer is doing the maths in their head.',
  },
  {
    id: 'think',
    name: '“Sochke batata hoon”',
    shuddh: 'क्या आप बता सकते हैं कि आपको किस विषय पर विचार करना है?',
    hinglish: '“Bilkul sochiye. Bas itna bata dijiye, fees ka sawaal hai ya timing ka?”',
    english: '“Of course. Is it the fee or the timing you want to think over?”',
    meaning: 'Could you tell me which matter you need to consider?',
    note: 'The question is the same in every register. Only the Hinglish one sounds like it came from a person on a phone.',
  },
  {
    id: 'parent',
    name: 'Parent has to agree',
    shuddh: 'कृपया अपने अभिभावकों से परामर्श करके हमें सूचित करें।',
    hinglish: '“Papa se baat karni hai toh unke saath ek call rakh lein? Kal shaam theek rahega?”',
    english: '“Would it help if I set up a short call with your father tomorrow evening?”',
    meaning: 'Please consult your guardians and inform us.',
    note: 'Formal Hindi also hands the decision away. The Hinglish line books the parent onto the next call.',
  },
]

export type ObjectionId = 'costly' | 'think' | 'home' | 'online' | 'policy'

export type Objection = {
  id: ObjectionId
  name: string
  customer: string
  customerMeaning: string
  weak: string
  weakMeaning: string
  weakStamp: string
  strong: string
  strongMeaning: string
  strongStamp: string
  why: string
}

export const OBJECTIONS: Objection[] = [
  {
    id: 'costly',
    name: 'Too expensive',
    customer: '“Bahut mehenga hai yaar.”',
    customerMeaning: 'This is too expensive.',
    weak: '“Sir, main manager se discount ke liye baat karta hoon.”',
    weakMeaning: 'Sir, I will ask my manager for a discount.',
    weakStamp: 'Discount first',
    strong: '“Samajh sakta hoon. Total amount zyada lag raha hai, ya monthly?”',
    strongMeaning: 'I understand. Is it the total that feels high, or the monthly amount?',
    strongStamp: 'Clarified first',
    why: 'It finds out which number is the problem. An EMI answers one of them; a discount answers neither and teaches every caller to ask.',
  },
  {
    id: 'think',
    name: 'Will think',
    customer: '“Sochke batata hoon.”',
    customerMeaning: 'I will think it over and let you know.',
    weak: '“Okay sir, jab time mile call kar lijiyega.”',
    weakMeaning: 'Okay sir, call me whenever you get time.',
    weakStamp: 'Lead goes cold',
    strong: '“Zaroor. Kis baat pe sochna hai, fees ya timing? Kal chhe baje ek baar call kar loon?”',
    strongMeaning: 'Sure. What do you want to think over, fees or timing? Can I call once tomorrow at 6?',
    strongStamp: 'Next step set',
    why: 'It accepts the pause, asks what the pause is about, and leaves with a time instead of a hope.',
  },
  {
    id: 'home',
    name: 'Ask at home',
    customer: '“Ghar pe puchna padega.”',
    customerMeaning: 'I will have to ask at home.',
    weak: '“Theek hai, puch ke bata dena.”',
    weakMeaning: 'Fine, ask and let me know.',
    weakStamp: 'Decider missed',
    strong: '“Bilkul. Ghar pe kaun decide karega? Unke saath ek chhoti call rakh lein, taaki unke sawaal bhi clear ho jaayein?”',
    strongMeaning: 'Of course. Who decides at home? Shall we set a short call with them so their questions are answered too?',
    strongStamp: 'Decider invited',
    why: 'In family decisions the person on the phone is often not the one who pays. The stronger line gets that person onto the next call.',
  },
  {
    id: 'online',
    name: 'Cheaper online',
    customer: '“Online isse sasta mil raha hai.”',
    customerMeaning: 'I am getting it cheaper online.',
    weak: '“Nahi sir, woh fake hoga.”',
    weakMeaning: 'No sir, that must be fake.',
    weakStamp: 'Argued',
    strong: '“Ho sakta hai. Same model hai, same warranty ke saath? Link bhej dijiye, main abhi compare kar deta hoon.”',
    strongMeaning: 'Could be. Is it the same model with the same warranty? Send the link and I will compare it now.',
    strongStamp: 'Checked the facts',
    why: 'It agrees before it checks. Calling the other listing fake starts an argument the caller can win by hanging up.',
  },
  {
    id: 'policy',
    name: 'Already insured',
    customer: '“Mere paas already policy hai.”',
    customerMeaning: 'I already have a policy.',
    weak: '“Sir, hamari policy usse better hai.”',
    weakMeaning: 'Sir, our policy is better than that one.',
    weakStamp: 'Pitched too soon',
    strong: '“Achhi baat hai. Woh kitne ka cover hai, aur family mein kaun kaun covered hai?”',
    strongMeaning: 'Good. How much cover is it, and who in the family is covered?',
    strongStamp: 'Asked first',
    why: 'Two questions show whether there is a gap before any comparison. Often the parents or the spouse are not on the policy.',
  },
]

// Rubric for one Hinglish practice call. Each criterion scores 0, 1 or 2.
export const CRITERIA = [
  { name: 'Language', pass: 'Matched the customer’s language and switched when they did' },
  { name: 'Respect', pass: 'Used aap and ji throughout, including with parents' },
  { name: 'Amounts', pass: 'Said every amount once, correctly, in lakh and hazaar' },
  { name: 'Decider', pass: 'Asked who else decides before talking about payment' },
  { name: 'Objection', pass: 'Clarified the objection before answering; no discount first' },
  { name: 'Next step', pass: 'Ended with a dated next step the customer agreed to' },
] as const
