import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { MomentsTimeline } from './figures-moments'
import { SentenceBuilder } from './figures-sentence'

// ------------------------------------------------------------------------------
// should you ask, the one sentence, the five moments
// ------------------------------------------------------------------------------
export function ShouldYouAskSection() {
  return (
    <Section id="should-you-ask" title="Should financial advisors ask for referrals at all?">
      <p>
        Referrals are still where most advisors find clients. In the{' '}
        <ExtLink href={SRC.kitces}>Kitces Research 2026 marketing study</ExtLink>, published in September 2026, 88% of practices
        used client referrals and they brought in 39% of new client revenue, more than any other tactic. The question is not
        whether referrals matter. It is whether asking for them produces more.
      </p>
      <p>
        The study suggests it does not. Practices that never proactively asked had median referral-driven client growth of 5.4%
        and spent $0.05 to win each $1 of referred revenue. Practices that asked more than once a year grew 3.0% from referrals
        and spent $0.43. We charted the full frequency breakdown in our{' '}
        <Link href="/blog/financial-advisor-sales-training" className={LINK}>
          financial advisor sales training
        </Link>{' '}
        guide. A survey shows association, not cause: advisors who ask often may be the ones whose referrals had dried up. But
        it is hard to read the data as a case for asking more.
      </p>
      <p>Here is what advisors actually do to encourage referrals, from the same study:</p>
      <Figure
        title="What advisors do to encourage client referrals"
        caption="Share of advisors using each practice, Kitces Research 2026. Advisors could choose more than one. Clearly articulating an ideal client profile was associated with 0.7 percentage points more client growth."
        source="Kitces Research, How Financial Planners Actually Market Their Services, 2026, chapter 5."
      >
        <AnimatedBars
          format="pct"
          items={[
            { label: 'Thank the referring client', value: 79 },
            { label: 'Make clients aware, without asking', value: 57 },
            { label: 'Proactively ask for referrals', value: 29 },
            { label: 'Clearly articulate an ideal referral profile', value: 19, highlight: true, note: 'Linked to growth' },
            { label: 'Have a well-defined process', value: 11 },
            { label: 'None of these', value: 5 },
          ]}
        />
      </Figure>
      <p>
        The practice most linked to growth is one of the least used. Only 19% of advisors say they have clearly articulated an
        ideal referral profile, a description of who they help that a client could repeat. The rest of this guide is about
        writing that description, saying it at the right moments, and making the introduction easy, so you rarely need to ask.
      </p>
      <p>
        One more finding explains why this matters as a practice ages. Kitces calls it the referral coasting zone: client
        growth from referrals falls from 11% in practices under five years old to 4% in practices ten or more years old. Long
        relationships do not refer on their own forever. They need something specific to pass on.
      </p>
    </Section>
  )
}

export function OneSentenceSection() {
  return (
    <Section id="one-sentence" title="Write the one sentence clients can repeat">
      <p>
        A client who wants to help you still has to think of someone, and “I help people with their finances” gives them
        nobody to think of. A sentence that names a kind of person, a moment in their life and the decision you help with lets
        a client match you to a friend, a sister or a colleague without being asked.
      </p>
      <SentenceBuilder />
      <p>
        The Kitces numbers support being specific. Practices with a clear niche spent $0.06 per $1 of referred revenue against
        $0.24 for practices without one, and grew slightly faster from referrals, 5.0% against 4.5%. Among niche practices, the
        ones that said so prominently on their website did better still: $0.06 against $0.13, and 5.0% growth against 4.1%.
      </p>
      <p>
        You do not need a formal niche to write the sentence. Look at your ten favourite clients and ask what they had in
        common when they arrived. If three of them were teachers deciding between a pension and a lump sum, that is your
        sentence, even if you also serve everyone else. Say it the same way on the phone, in meetings and on your website, so
        the version a client repeats matches the version a prospect finds.
      </p>
    </Section>
  )
}

export function MomentsSection() {
  return (
    <Section id="moments" title="When to ask a client for a referral, and when to stay quiet">
      <p>
        Timing does most of the work. The sentence lands when the client is already thinking about what you did for them or
        about someone else’s situation. It falls flat, or sounds self-serving, when the client has not seen results yet or is
        worried about their own money.
      </p>
      <MomentsTimeline />
      <p>
        The third moment is the one to practise most. When a client says “my brother is going through the same thing”, many
        advisors either miss it or jump to “give me his number”. The better reply acknowledges the brother’s situation, offers
        a conversation with no obligation, and hands the client something easy to forward. The client stays in control of
        whether and how the introduction happens, which is exactly why they will make it.
      </p>
    </Section>
  )
}
