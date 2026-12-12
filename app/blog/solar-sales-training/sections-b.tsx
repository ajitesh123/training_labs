import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { RedlineScript, SubsidyBlocks } from './figures-rules'

// ------------------------------------------------------------------------------
// rules, India, courses, the plan, practice tools
// ------------------------------------------------------------------------------
export function RulesSection() {
  return (
    <Section id="rules" title="What can a solar salesperson not say?">
      <p>
        In September 2026 the Kansas attorney general{' '}
        <ExtLink href={SRC.kansas}>sued a solar company’s owners</ExtLink> and said the case focuses on its
        internal training materials. The state alleges reps were taught to promise no more power bills and to
        mention the local utility’s name for credibility. Michigan filed a{' '}
        <ExtLink href={SRC.michigan}>separate suit in July 2026</ExtLink> over in-home presentations, covering about
        1,700 customers. These are allegations, not findings. The lesson for a trainer holds either way: your script is a
        document, and someone outside the company may read it.
      </p>
      <RedlineScript />
      <p>Four rules to teach by name, because they change what a rep must say or carry:</p>
      <DataTable
        columns={['Where', 'What the rep must do', 'Source']}
        rows={[
          [
            'Everywhere in the US',
            'For sales made at the home, tell the buyer about the right to cancel until midnight of the third business day, and give two copies of the cancellation form',
            <ExtLink key="f" href={SRC.ftcCooling}>FTC Cooling-Off Rule</ExtLink>,
          ],
          [
            'Texas',
            'Register as a solar salesperson ($56 a year, background check, no exam) and work for a registered retailer, since September 1, 2026. Contracts carry a five-day right to cancel',
            <span key="t">
              <ExtLink href={SRC.texasApply}>TDLR registration</ExtLink>, <ExtLink href={SRC.texasNews}>TDLR news</ExtLink>
            </span>,
          ],
          [
            'California',
            'Register as a Home Improvement Salesperson ($200 application). Buyers get three business days to cancel, five if they are 65 or older',
            <span key="c">
              <ExtLink href={SRC.cslbHis}>CSLB</ExtLink>, <ExtLink href={SRC.cslbFees}>fees</ExtLink>,{' '}
              <ExtLink href={SRC.cpuc}>CPUC guide</ExtLink>
            </span>,
          ],
          [
            'Colorado',
            'Knock only between 9 a.m. and 8 p.m. unless a local rule says otherwise, and skip homes with a no-solicitation sign (agreements from July 1, 2026)',
            <ExtLink key="k" href={SRC.knock}>Knock D2D state guide, Nov 2026</ExtLink>,
          ],
        ]}
        note="Read December 2026. A summary for trainers, not legal advice. Check your own state and city before you send anyone out."
      />
      <p>
        The practical habit is to have the rep hand over the cancellation form themselves and explain it, as part of the
        close. It sounds like inviting a cancellation. In practice a homeowner who has been told twice that they can back
        out has one less reason to.
      </p>
    </Section>
  )
}

export function IndiaSection() {
  return (
    <Section id="india" title="How is selling rooftop solar different in India?">
      <p>
        In India the subsidy is alive, and the skill is saying it precisely. Under PM Surya Ghar the central government
        pays <ExtLink href={SRC.pmSurya}>₹30,000 per kW for the first 2 kW and ₹18,000 for the third</ExtLink>, with the
        total capped at ₹78,000. The portal says the scheme closes on March 31, 2027. Two mistakes to drill out: multiplying
        the subsidy by the system size, and talking about it as money off today’s price.
      </p>
      <SubsidyBlocks />
      <p>
        The money is{' '}
        <ExtLink href={SRC.pmDbt}>paid into the household’s bank account after installation and inspection</ExtLink>, so
        a family choosing a 5 kW system needs the full price up front, in cash or as a loan, and gets ₹78,000 back, not
        ₹1,50,000. Say the
        price, then the subsidy, then the difference, in that order. A weak line is “सरकार पैसा दे रही है, almost
        free.” A stronger one is “पूरा price यह है, subsidy ₹78,000 बाद में आपके bank account में आएगी.” Our guide to{' '}
        <Link href="/blog/sales-training-in-hindi" className={LINK}>
          sales training in Hindi and Hinglish
        </Link>{' '}
        has more on writing scripts the way customers talk.
      </p>
    </Section>
  )
}

export function ProgramsSection() {
  return (
    <Section id="programs" title="Solar sales training courses and what they cost">
      <p>
        These are the programs with a published price that we could read in December 2026. They teach different things:
        some teach doors and closing, some teach the technology, and one is an industry exam.
      </p>
      <DataTable
        columns={['Program', 'Published price', 'What it is', 'Good for']}
        rows={[
          [<ExtLink key="g" href={SRC.gses}>GSES Solar Sales Essentials</ExtLink>, 'A$65', 'About 2 hours online: system basics, site checks, quotes', 'A first look, Australia-based'],
          [<ExtLink key="d" href={SRC.d2du}>Solar.D2DU Apprentice</ExtLink>, '$197', '13 modules: mindset, knocking, door pitch, solar basics', 'New door-to-door reps'],
          [<ExtLink key="f" href={SRC.fior}>Fíor Sales Academy</ExtLink>, '$67 a month or $597 a year', '17 modules, bill reading, scripts, recorded training calls, a closer certification', 'Setters and closers in homes'],
          [<ExtLink key="s" href={SRC.sei}>SEI PVOL206</ExtLink>, '$995', '6 weeks, 60 hours: site assessment, finance, proposals. Needs PV101 or equivalent', 'Technical sales and NABCEP hours'],
          [<ExtLink key="p" href={SRC.d2du}>Solar.D2DU Pro</ExtLink>, '$1,499', '22 modules: advanced pitching, presentations, objections', 'Experienced door-to-door reps'],
          [<ExtLink key="n" href={SRC.mrea}>NABCEP PV Technical Sales</ExtLink>, '$500 in application and exam fees', '70-question exam after 58 training hours, OSHA 10 and documented sales', 'A credential for experienced sellers'],
        ]}
        note="Prices read December 12, 2026. Solar.D2DU also lists an AI coach at $150 a month."
      />
      <p>
        Before you buy any of them, ask three questions. When was the incentives module last updated? The Solar.D2DU FAQ
        still described a 30% federal credit on the day we read it, so ask whether the lessons have caught up. How many
        times will each rep run a full appointment out loud with someone pushing back? And does the program teach your
        state’s rules, or only a national script? Our{' '}
        <Link href="/blog/how-much-does-sales-training-cost" className={LINK}>
          sales training cost guide
        </Link>{' '}
        covers how to compare quotes beyond the sticker price.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A four-week solar sales training plan">
      <p>
        Product knowledge can come from a course. The four weeks below are for the conversation: three 20-minute sessions
        a week, one skill at a time, scored every time. That is 12 sessions, about four hours per rep.
      </p>
      <DataTable
        columns={['Week', 'Skill', 'Drill', 'Pass mark']}
        rows={[
          ['1', 'Read the bill', 'Five real bills from your utility, names removed, against a timer', 'Yearly use, rate, fixed charge and rate plan in under 3 minutes'],
          ['2', 'Say the number', 'One home, three rate assumptions: 0%, 3% and 5%', 'States year-one cost, the crossover year and the assumption, unprompted'],
          ['3', 'Answer the five objections', 'A homeowner who raises three of the five in random order', 'A fact and a question every time; no banned line'],
          ['4', 'Run the appointment', 'Full visit with two decision makers, one skeptical, one late', 'Says the credit is gone, explains cancellation, books a next step'],
        ]}
      />
      <p>
        Make two things automatic fails, whatever the rest of the score: quoting the expired credit, and any promise of
        a zero bill. A manager listens to one recording per rep per week and compares it with the pass mark, not with how
        likable it sounded. If you want a scoring sheet to start from, our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        has templates.
      </p>
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Who plays the homeowner?">
      <Disclosure />
      <p>
        Ride-alongs teach a rep to copy the closer in the passenger seat, including the closer’s bad lines. Morning
        role plays are better, but the same colleague plays the same homeowner, and after a week everyone knows how it
        ends.
      </p>
      <p>
        An AI homeowner fills the gap between those two. In <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you can
        build one from your own market: the $165 bill, the brother who got the credit in 2024, the partner who gets home
        at six. Reps practice by voice, and every session is scored on your pass marks, with the expired credit and the
        zero bill set as automatic fails. In December 2026 it starts with 25 free minutes, and the Business plan is $299
        a month for 15 seats and 2,990 minutes, enough for a 12-rep team to run this plan. Use invented homeowners, never
        a real customer’s bill with their name on it.
      </p>
    </Section>
  )
}
