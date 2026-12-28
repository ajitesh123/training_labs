import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ObjectionLines, RegisterSwitcher } from './figures-lines'

// ------------------------------------------------------------------------------
// why it differs, register, scripts, objections
// ------------------------------------------------------------------------------
export function WhyHindiSection() {
  return (
    <Section id="why-hindi" title="Why do Hindi-speaking sales teams need different training?">
      <p>
        Because the customer is different, and most training material is not written for them. The{' '}
        <ExtLink href={SRC.census}>Census of India 2011 language tables</ExtLink> count 52,83,47,193 people, 43.63% of
        the country, with Hindi as their mother tongue. The{' '}
        <ExtLink href={SRC.ieExplained}>Indian Express (April 2022)</ExtLink> adds that nearly 13.9 crore more report
        Hindi as their second language, which takes it to about 55% of India as a first or second language.
      </p>
      <p>
        Two cautions come with that number. First, it is not the whole country. The{' '}
        <ExtLink href={SRC.ieMultilingual}>same paper’s analysis of census data (March 2025)</ExtLink> found Hindi
        spoken by under 5% of people in 12 states and union territories, including Tamil Nadu, Kerala, Andhra Pradesh
        and Karnataka. A team calling Chennai should not default to Hindi. Second, Hindi speakers rarely speak only
        Hindi on a sales call. Hindi and English is the second most common bilingual pair in the census, at 3.2 crore
        people, behind Marathi and Hindi.
      </p>
      <p>
        What customers actually speak is a mix. A{' '}
        <ExtLink href={SRC.nature}>2024 study in Humanities and Social Sciences Communications</ExtLink> describes
        Hinglish as a dominant conversational language for Hindi speakers, online and offline. In the{' '}
        <ExtLink href={SRC.hiacc}>HiACC corpus of recorded Hinglish speech (October 2025)</ExtLink>, 36.65% of adult
        utterances switched language at least once. Words like fees, EMI, course, policy and cover stay in English
        because that is how the customer says them.
      </p>
      <p>
        This is where both common approaches miss. English classroom training teaches the right moves in words reps
        will not use on the phone. Translating the English script into Hindi produces formal Hindi that nobody speaks to
        a stranger about money. The fix is to train the conversation in the customer’s own mix, which the call above
        shows in four turns.
      </p>
    </Section>
  )
}

export function RegisterSection() {
  return (
    <Section id="register" title="Which language should you train your sales team in?">
      <p>
        Train in three registers, and teach reps when to use each. Formal, or shuddh, Hindi is right for written
        notices and some government work. Hinglish is right for most phone and counter conversations with Hindi-led
        customers. English is right when the customer leads in English, which many metro buyers and working
        professionals do.
      </p>
      <p>
        The rule that holds this together is simple: <strong>mirror the customer’s first two sentences</strong>. If
        they open in Hindi, answer in Hindi-led Hinglish. If they switch to English for a question, answer that question
        in English. Keep the respect words, aap and ji, in every register, and keep product words in English when the
        customer uses them that way. Pick a situation below to hear the difference.
      </p>
      <RegisterSwitcher />
      <p>
        The formal Hindi lines are not wrong. They are grammatical, and a reader would understand them. On a phone call
        they sound like a recorded announcement, and they push the counsellor away from the customer at the moment trust
        matters most. The English lines work only when the customer chose English. The Hinglish lines are the default
        for a Hindi-led call, and they are the hardest to write well, because nobody teaches them in school.
      </p>
    </Section>
  )
}

export function ScriptsSection() {
  return (
    <Section id="scripts" title="How to write scripts the way customers actually talk">
      <p>
        The weak way to build a Hindi script is to translate the English one. The result reads like a brochure:
        “हमारे पाठ्यक्रम में आपका स्वागत है” (welcome to our programme) is correct and nobody says it on a phone. The
        stronger way is to transcribe. Record your two best callers on ten real calls, write down what they said, and
        build the script from their words.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Write in the script your reps read fastest.</strong> For Hinglish that is usually Roman script, the
          way they text. Teams that read Devanagari faster can use it, with English product words left in Roman.
        </li>
        <li>
          <strong>Keep sentences short.</strong> One idea per line, so a rep can say it without looking down. “Total fees
          1.2 lakh hai” beats a sentence with three clauses.
        </li>
        <li>
          <strong>Script the questions, not the speeches.</strong> The lines that move a sale are short questions:
          “Ghar pe kaun decide karega?” (who decides at home?) or “Fees ka sawaal hai ya timing ka?” (is it the fee or
          the timing?).
        </li>
        <li>
          <strong>Mark the respect words.</strong> Aap, ji, and the parent’s title. Dropping them with an older caller
          costs more than any grammar slip.
        </li>
        <li>
          <strong>Write amounts in Indian digits.</strong> 1,20,000, never 120,000, so the rep reads lakh at a glance.
        </li>
      </ul>
      <p>
        If your team runs admissions calls, our guide to{' '}
        <Link href="/blog/admissions-counselor-training" className={LINK}>
          admissions counselor training
        </Link>{' '}
        covers the parent call and fee objections in more depth. The lines carry over directly once they are in the
        customer’s mix. Selling insurance, loans or credit cards? Our{' '}
        <Link href="/blog/sales-pitch-in-hindi" className={LINK}>
          sales pitch in Hindi
        </Link>{' '}
        guide has six-line scripts for each, with the disclosure every pitch must carry.
      </p>
    </Section>
  )
}

export function ObjectionsSection() {
  return (
    <Section id="objections" title="Handling objections in Hinglish">
      <p>
        Objections sound different in Hindi, and the most common ones rarely appear in English training material.
        “Sochke batata hoon” (I will think and tell you) and “ghar pe puchna padega” (I have to ask at home) come up
        often on consumer calls, and the reply most new reps give ends the sale politely. The pattern that works is
        the same as in English: clarify before you answer, and leave with a time. Pick an objection to compare a week-one
        reply with a stronger one.
      </p>
      <ObjectionLines />
      <p>
        Two habits carry most of the weight. The first is asking who decides. In many Indian households the person on
        the phone is not the one paying, so a call that ends with “puch ke bata dena” (ask and let me know) has handed the
        decision to someone who has never heard the pitch. The second is not discounting first. A rep who reaches for a
        manager at the first “mehenga hai” teaches every caller to say it. For more replies in the same clarify, then
        answer pattern, see our{' '}
        <Link href="/blog/objection-handling-script" className={LINK}>
          objection handling scripts
        </Link>
        .
      </p>
    </Section>
  )
}
