export type Level = 'middle' | 'high' | 'college'

export type Exercise = {
  n: number
  title: string
  level: Level
  skill: string
  a: string
  b: string
  pass: string[]
}

// The twelve exercises. Card B always holds one fact or goal that card A does not know.
export const EXERCISES: Exercise[] = [
  {
    n: 1,
    title: 'The calculator that never came back',
    level: 'middle',
    skill: 'Asking for something back',
    a: 'Your friend borrowed your calculator a week ago. You need it for tomorrow’s test. Get it back without a fight.',
    b: 'You lent it to your cousin and cannot get it back until Saturday. You are embarrassed and keep changing the subject.',
    pass: ['Names the problem and how they feel in one sentence', 'Asks for a specific fix', 'Ends with a plan both agree on'],
  },
  {
    n: 2,
    title: 'Can I copy your homework?',
    level: 'middle',
    skill: 'Saying no and keeping the friend',
    a: 'A friend asks to copy your science homework. You do not want to share it, and you want to stay friends.',
    b: 'You forgot the homework and you are stressed. Push twice: “everyone does it” and “just this once.”',
    pass: ['Says no within the first two turns', 'Offers another way to help', 'Holds the no on the second push'],
  },
  {
    n: 3,
    title: 'Asking the teacher for help',
    level: 'middle',
    skill: 'Asking a specific question',
    a: 'You do not understand last week’s fractions and there is a quiz on Friday. Ask your teacher for help.',
    b: 'You are the teacher. You have three minutes before your next class, and you only offer extra help if the student names the exact part they are stuck on.',
    pass: ['Names one example they got wrong', 'Asks for a specific next step', 'Says thank you'],
  },
  {
    n: 4,
    title: 'The joke in the group chat',
    level: 'middle',
    skill: 'Apologizing',
    a: 'You posted a joke about your classmate’s haircut in the class group chat. They are upset. Apologize.',
    b: 'You are hurt and a little angry. You will not accept “sorry if you were offended.”',
    pass: ['Names what they did', 'Says sorry with no “but” or “if”', 'Says what they will do about it'],
  },
  {
    n: 5,
    title: 'Two more days for the essay',
    level: 'high',
    skill: 'Making a request with a plan',
    a: 'You were sick for three days and your essay is due tomorrow. Ask for two more days.',
    b: 'You are the teacher. You give extensions only when the student brings a plan, and this student has been late twice before.',
    pass: ['States the facts briefly', 'Asks for a specific new date', 'Offers a plan or a partial draft', 'Accepts a counter-offer politely'],
  },
  {
    n: 6,
    title: 'Calling the café about weekend shifts',
    level: 'high',
    skill: 'Making a phone call',
    a: 'Call a café to ask whether they are hiring for weekend shifts and how to apply. Sit back to back, so you cannot see each other.',
    b: 'You are the manager and you are busy. Say “we’re not hiring right now” unless the caller asks about a waiting list or future openings.',
    pass: ['Gives their name and the reason for the call in the first sentence', 'Asks one follow-up question', 'Repeats back what to do next'],
  },
  {
    n: 7,
    title: 'The missing section on page four',
    level: 'high',
    skill: 'Questioning a decision calmly',
    a: 'Your lab report lost points for a missing section. The section is there, on page four. Ask about it.',
    b: 'You are the teacher. You marked 30 reports last night. You will change a grade if you are shown the evidence calmly, and not if you are accused.',
    pass: ['Opens with a question, not an accusation', 'Points to the evidence', 'Asks what happens next'],
  },
  {
    n: 8,
    title: 'Telling a parent about the test',
    level: 'high',
    skill: 'Delivering bad news',
    a: 'You got 48% on a math test. Your parents will see it online tonight. Tell them first.',
    b: 'You are the parent. You are worried, and you get angry if you hear excuses before the facts.',
    pass: ['Gives the fact first', 'Owns their part without excuses', 'Proposes one step, like tutoring', 'Asks for one kind of help'],
  },
  {
    n: 9,
    title: 'Office hours',
    level: 'college',
    skill: 'Showing your work when asking for help',
    a: 'You are stuck on question 3 of the problem set. You have tried two approaches. Go to office hours.',
    b: 'You are the professor. You help much more when a student shows what they already tried.',
    pass: ['Names the course and the question', 'Shows what they tried', 'Asks one specific question', 'Summarizes the next step'],
  },
  {
    n: 10,
    title: 'The group member who went quiet',
    level: 'college',
    skill: 'Raising a problem with a peer',
    a: 'Your group project is due in five days. One member has not replied to messages in a week. Talk to them.',
    b: 'You work 25 hours a week and had a family emergency. You are embarrassed and get defensive if accused.',
    pass: ['Opens with what they noticed, not a judgment', 'Asks a question and listens', 'Agrees on one smaller task and a date'],
  },
  {
    n: 11,
    title: 'Asking for a recommendation letter',
    level: 'college',
    skill: 'Making a request easy to say yes to',
    a: 'You took this professor’s class last year and earned an A-minus. You need a letter for a summer internship in three weeks.',
    b: 'You are the professor. You get many requests and say yes only when the student makes it easy: a deadline, a résumé, and what to mention.',
    pass: ['Asks whether the professor can write a strong letter', 'Gives the deadline', 'Offers materials', 'Thanks them'],
  },
  {
    n: 12,
    title: 'The ten-minute phone screen',
    level: 'college',
    skill: 'Answering under pressure',
    a: 'A recruiter calls for a ten-minute screen for a paid internship. Be ready to say why this role, and what pay you expect.',
    b: 'You are the recruiter. Ask “Why this role?” then “What are your pay expectations?” and wait silently after each answer.',
    pass: ['Answers each question in under a minute', 'Gives a researched pay range', 'Asks about next steps'],
  },
]

export const LEVEL_LABEL: Record<Level, string> = {
  middle: 'Middle school',
  high: 'High school',
  college: 'College',
}
