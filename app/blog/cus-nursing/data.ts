// ------------------------------------------------------------------------------
// eight CUS practice situations, written for this post (not clinical guidance)
// ------------------------------------------------------------------------------
export type CusCase = {
  id: string
  tab: string
  title: string
  to: string
  pushback: string
  c: string
  u: string
  s: string
  hold: string
  next: string
}

export const CASES: CusCase[] = [
  {
    id: 'dose',
    tab: 'Dose',
    title: 'A dose ten times the usual',
    to: 'Nurse to prescriber, by phone',
    pushback: '“That’s what I meant. Give it.”',
    c: 'I’m concerned. The order says 250 of metoprolol, and his home dose is 25.',
    u: 'I’m uncomfortable giving ten times his home dose. His pressure is 100 over 60.',
    s: 'This is a safety issue. I’m holding the dose until we confirm it.',
    hold: 'The dose',
    next: 'Pharmacist, then charge nurse',
  },
  {
    id: 'kidney',
    tab: 'Kidneys',
    title: 'A drug that needs adjusting after a lab change',
    to: 'Nurse to prescriber, at the station',
    pushback: '“Pharmacy will catch it.”',
    c: 'I’m concerned about the vancomycin. Her creatinine went from 0.9 to 1.6 since yesterday.',
    u: 'I’m uncomfortable hanging the same dose before pharmacy has seen today’s level.',
    s: 'This is a safety issue. I’ll hold this dose and page pharmacy now.',
    hold: 'The next dose',
    next: 'Pharmacist, then charge nurse',
  },
  {
    id: 'sterile',
    tab: 'Sterile field',
    title: 'A glove touches the bed rail before a central line',
    to: 'Nurse to physician, at the bedside',
    pushback: '“It barely touched. We’re fine.”',
    c: 'I’m concerned. Your right glove touched the bed rail.',
    u: 'I’m uncomfortable continuing with that glove on a central line.',
    s: 'This is a safety issue. Let’s stop and change gloves before we go on.',
    hold: 'The procedure',
    next: 'Charge nurse, then unit manager',
  },
  {
    id: 'discharge',
    tab: 'Discharge',
    title: 'A discharge with a vital sign that is off',
    to: 'Nurse to hospitalist',
    pushback: '“She’s been fine all week. The ride is here.”',
    c: 'I’m concerned about discharging Ms. Ortiz. Her heart rate is 128, and it was 84 this morning.',
    u: 'I’m uncomfortable sending her home. She says she’s dizzy when she stands.',
    s: 'This is a safety issue. I’m holding the discharge until you’ve seen her.',
    hold: 'The discharge',
    next: 'Charge nurse, then house supervisor',
  },
  {
    id: 'tracing',
    tab: 'Fetal tracing',
    title: 'A fetal heart tracing that worries you',
    to: 'Labor nurse to obstetrician',
    pushback: '“Let’s watch it for another hour.”',
    c: 'I’m concerned about bed 3’s tracing. I’ve seen three late decelerations in 20 minutes.',
    u: 'I’m uncomfortable watching for another hour. Variability is minimal now.',
    s: 'This is a safety issue. I need you to look at the strip now.',
    hold: 'The wait-and-see plan',
    next: 'Charge nurse, then on-call attending',
  },
  {
    id: 'check',
    tab: 'Skipped check',
    title: 'A senior nurse skips the second check on a high-alert drip',
    to: 'Nurse to a senior colleague',
    pushback: '“I’ve hung a thousand of these.”',
    c: 'I’m concerned. We haven’t done the second check on the heparin.',
    u: 'I’m uncomfortable starting it without one. Heparin is a high-alert drug, and we check every bag.',
    s: 'This is a safety issue. I’m not starting it until we check it together.',
    hold: 'The infusion',
    next: 'Charge nurse',
  },
  {
    id: 'interpreter',
    tab: 'Interpreter',
    title: 'Consent with a family member translating',
    to: 'Nurse to surgeon',
    pushback: '“Her son speaks English. Use him.”',
    c: 'I’m concerned the consent isn’t informed. Her son is translating, and she keeps nodding.',
    u: 'I’m uncomfortable witnessing this. I can’t tell what she has understood.',
    s: 'This is a safety issue. I’m calling a medical interpreter before she signs.',
    hold: 'The signature',
    next: 'Charge nurse, then patient advocate',
  },
  {
    id: 'aide',
    tab: 'Aide to nurse',
    title: 'A nursing assistant reports a change in a resident',
    to: 'Nursing assistant to licensed nurse',
    pushback: '“He’s always a bit confused at night.”',
    c: 'I’m concerned about Mr. Hale. He didn’t know my name tonight, and he always does.',
    u: 'I’m uncomfortable leaving it. He’s also stopped drinking his water.',
    s: 'This is a safety issue. Can you come look at him now?',
    hold: 'Leaving him unchecked',
    next: 'Charge nurse',
  },
]
