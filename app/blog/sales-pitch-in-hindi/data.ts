// Example pitch lines written for this guide. Names, companies and amounts are examples, not real offers.

export type ProductId = 'term' | 'health' | 'loan' | 'card'

export type PitchLine = {
  step: string
  line: string
  meaning: string
  must?: boolean
}

export type Product = {
  id: ProductId
  name: string
  lines: PitchLine[]
  rule: string
}

export const PRODUCTS: Product[] = [
  {
    id: 'term',
    name: 'Term insurance',
    rule: 'IRDAI: 30-day free-look on life policies of a year or more; refund less proportionate risk premium, medical and stamp duty costs.',
    lines: [
      {
        step: 'Open',
        line: '“Namaste Amit ji, main Neha, Suraksha Insurance Brokers se. Aapne kal term plan ka form bhara tha. Do minute baat ho sakti hai?”',
        meaning: 'Hello Amit, this is Neha from Suraksha Insurance Brokers. You filled in a term plan form yesterday. Can we talk for two minutes?',
      },
      {
        step: 'Need',
        line: '“Ghar mein kaun-kaun aap par depend karta hai? Koi home loan ya badi EMI chal rahi hai?”',
        meaning: 'Who depends on you at home? Is a home loan or a big EMI running?',
      },
      {
        step: 'Fit',
        line: '“Toh seedha term plan theek rahega: sirf protection, maturity par paisa wapas nahi aata.”',
        meaning: 'Then a plain term plan fits: protection only, no money back at maturity.',
      },
      {
        step: 'Cost',
        line: '“1 crore ka cover, 30 saal ke liye, lagbhag ₹1,100 mahina. Final premium medical ke baad pakka hoga.”',
        meaning: '₹1 crore of cover for 30 years, about ₹1,100 a month. The final premium is fixed after the medical.',
      },
      {
        step: 'Must say',
        line: '“Policy milne ke baad 30 din ka free-look hai. Pasand na aaye toh wapas kijiye, premium lautega, bas thoda risk premium aur medical ka kharcha katega.”',
        meaning: 'You get a 30-day free look after the policy arrives. Return it if you don’t like it and the premium comes back, less a small risk premium and the medical cost.',
        must: true,
      },
      {
        step: 'Next step',
        line: '“Proposal ka link WhatsApp par bhej doon? Kal shaam 6 baje saath mein bharein?”',
        meaning: 'Shall I send the proposal link on WhatsApp? Shall we fill it in together at 6 pm tomorrow?',
      },
    ],
  },
  {
    id: 'health',
    name: 'Health insurance',
    rule: 'IRDAI: waiting period for disclosed existing illnesses capped at 36 months; 30-day free-look on individual policies of a year or more.',
    lines: [
      {
        step: 'Open',
        line: '“Namaste Sunita ji, main Rohit, Suraksha Insurance Brokers se. Health insurance ke liye aapka message aaya tha. Do minute hain?”',
        meaning: 'Hello Sunita, this is Rohit from Suraksha Insurance Brokers. You sent us a message about health insurance. Do you have two minutes?',
      },
      {
        step: 'Need',
        line: '“Cover kis-kis ke liye chahiye, parents bhi? Kisi ko BP, sugar ya koi purani bimari hai?”',
        meaning: 'Who needs cover, your parents too? Does anyone have blood pressure, diabetes or an older illness?',
      },
      {
        step: 'Fit',
        line: '“Chaar logon ke liye 10 lakh ka family floater: sab ke liye ek hi limit.”',
        meaning: 'A ₹10 lakh family floater for four people: one shared limit.',
      },
      {
        step: 'Cost',
        line: '“Saal ka premium lagbhag ₹24,000 hai, chahein toh mahine mein bhi de sakte hain.”',
        meaning: 'The yearly premium is about ₹24,000, and you can pay monthly if you prefer.',
      },
      {
        step: 'Must say',
        line: '“BP aur sugar jaisi pehle se chal rahi bimari ka cover waiting period ke baad shuru hota hai, is plan mein 3 saal. Isliye form mein sab sach likhiye.”',
        meaning: 'Cover for an existing illness such as BP or diabetes starts after the waiting period, three years on this plan. So write everything truthfully on the form.',
        must: true,
      },
      {
        step: 'Next step',
        line: '“Policy wording aur premium WhatsApp par bhejta hoon. Parson subah 11 baje baat karein?”',
        meaning: 'I’ll send the policy wording and premium on WhatsApp. Shall we talk at 11 am the day after tomorrow?',
      },
    ],
  },
  {
    id: 'loan',
    name: 'Personal loan',
    rule: 'RBI: Key Facts Statement with APR for retail loans since 1 Oct 2024; charges missing from it cannot be levied without explicit consent.',
    lines: [
      {
        step: 'Open',
        line: '“Namaste Imran ji, main Pooja, Apex Finserv se. Hum ABC Bank ke loan ke liye DSA hain. Aapne enquiry ki thi, baat kar sakte hain?”',
        meaning: 'Hello Imran, this is Pooja from Apex Finserv. We are a direct selling agent for ABC Bank loans. You made an enquiry; can we talk?',
      },
      {
        step: 'Need',
        line: '“Kitni rakam chahiye, kis kaam ke liye? Har mahine kitni EMI aaram se de payenge?”',
        meaning: 'How much do you need, and for what? What EMI can you pay comfortably each month?',
      },
      {
        step: 'Fit',
        line: '“5 lakh, 3 saal ke liye. Is hisaab se EMI aapke budget mein aati hai.”',
        meaning: '₹5 lakh over three years. On that basis the EMI fits your budget.',
      },
      {
        step: 'Cost',
        line: '“Interest 11% hai, EMI ₹16,369. Processing fee ₹10,000, toh haath mein ₹4,90,000 aayenge.”',
        meaning: 'Interest is 11%, the EMI is ₹16,369. The processing fee is ₹10,000, so ₹4,90,000 reaches you.',
      },
      {
        step: 'Must say',
        line: '“Sign se pehle KFS milega. Usme APR likha hai, fees milakar lagbhag 12.4%. Jo charge KFS mein nahi, woh baad mein nahi lagega.”',
        meaning: 'You get a KFS before you sign. It shows the APR, about 12.4% with fees. A charge that is not in the KFS cannot be added later.',
        must: true,
      },
      {
        step: 'Next step',
        line: '“KFS aaj WhatsApp par bhej doon? Padhkar kal 11 baje baat karein?”',
        meaning: 'Shall I send the KFS on WhatsApp today? Read it and we’ll talk at 11 tomorrow?',
      },
    ],
  },
  {
    id: 'card',
    name: 'Credit card',
    rule: 'RBI: no card without prior explicit consent; billed unsolicited cards cost the issuer twice the charges; OTP consent after 30 days unused.',
    lines: [
      {
        step: 'Open',
        line: '“Namaste Karan ji, main Simran, XYZ Bank ki card team se. Aapne app par card ke liye ‘interested’ dabaya tha. Do minute?”',
        meaning: 'Hello Karan, this is Simran from XYZ Bank’s card team. You tapped ‘interested’ on a card in the app. Two minutes?',
      },
      {
        step: 'Need',
        line: '“Mahine ka zyada kharcha kahan hota hai, online, fuel ya grocery? Bill poora bharte hain ya kabhi minimum?”',
        meaning: 'Where does most of your monthly spend go: online, fuel or groceries? Do you pay the full bill or sometimes the minimum?',
      },
      {
        step: 'Fit',
        line: '“Aapke online kharche ke liye ye cashback card theek rahega.”',
        meaning: 'This cashback card suits your online spending.',
      },
      {
        step: 'Cost',
        line: '“Joining fee ₹500, saalana fee ₹500. Saal mein 1 lakh kharch kiya toh saalana fee maaf.”',
        meaning: 'Joining fee ₹500, annual fee ₹500, waived if you spend ₹1 lakh in a year.',
      },
      {
        step: 'Must say',
        line: '“Bill poora na bharein toh baaki rakam par interest lagta hai, rate main abhi terms se padhkar sunati hoon. Card aapki manzoori ke bina activate nahi hoga.”',
        meaning: 'If you don’t pay the full bill, interest is charged on the rest; I’ll read you the rate from the terms now. The card will not be activated without your approval.',
        must: true,
      },
      {
        step: 'Next step',
        line: '“Application ka link SMS par bhejti hoon. Aap khud bhariye. Main kabhi OTP nahi poochhungi.”',
        meaning: 'I’ll send the application link by SMS. Fill it in yourself. I will never ask for your OTP.',
      },
    ],
  },
]

export type Verdict = 'fair' | 'mis'

export type SortLine = {
  line: string
  meaning: string
  verdict: Verdict
  why: string
}

// Lines a caller might say. Verdicts follow RBI's 2026 definition of mis-selling and its dark-pattern list.
export const SORT_LINES: SortLine[] = [
  {
    line: '“Ye plan FD jaisa hai, guaranteed return milega.”',
    meaning: 'This plan is like an FD; you’ll get a guaranteed return. (Said about a market-linked plan.)',
    verdict: 'mis',
    why: 'Misleading information about a market-linked product.',
  },
  {
    line: '“Interest 11% hai, fees milakar APR 12.4% banta hai, KFS mein likha hoga.”',
    meaning: 'Interest is 11%; with fees the APR is 12.4%, and it will be in the KFS.',
    verdict: 'fair',
    why: 'Correct and complete cost, said upfront.',
  },
  {
    line: '“Offer aaj raat tak hi hai, kal se rate badh jayega.”',
    meaning: 'The offer is only until tonight; the rate goes up tomorrow.',
    verdict: 'mis',
    why: 'False urgency, the first dark pattern on RBI’s list.',
  },
  {
    line: '“Loan ke saath hamari partner company ka insurance lena padega.”',
    meaning: 'You have to take our partner company’s insurance with the loan.',
    verdict: 'mis',
    why: 'Compulsory bundling. Needed cover can come from any provider.',
  },
  {
    line: '“Policy pasand na aaye toh 30 din mein wapas kar sakte hain.”',
    meaning: 'If you don’t like the policy, you can return it within 30 days.',
    verdict: 'fair',
    why: 'States the free-look period correctly.',
  },
  {
    line: '“Card pre-approved hai, bas OTP bata dijiye, main activate kar deti hoon.”',
    meaning: 'The card is pre-approved; just tell me the OTP and I’ll activate it.',
    verdict: 'mis',
    why: 'No explicit consent, and the customer’s OTP is theirs alone.',
  },
  {
    line: '“Main seedha bank se bol raha hoon.” (said by an agency caller)',
    meaning: 'I’m calling directly from the bank. (Said by an outside agent.)',
    verdict: 'mis',
    why: 'Agents may not pose as bank employees.',
  },
  {
    line: '“Abhi time theek nahi? Kal kis samay call karoon?”',
    meaning: 'Not a good time? What time tomorrow should I call?',
    verdict: 'fair',
    why: 'Respects the customer’s time and choice.',
  },
]
