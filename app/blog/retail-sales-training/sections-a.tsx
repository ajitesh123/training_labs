import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { MomentLines } from './figures-moments'

// ------------------------------------------------------------------------------
// the six moments, the lines, why training fades
// ------------------------------------------------------------------------------
export function SixMomentsSection() {
  return (
    <Section id="six-moments" title="What are the six moments of a store visit?">
      <p>
        A store sale is short. The Retail Doctor, Bob Phibbs, describes it as{' '}
        <ExtLink href={SRC.retailDoc101}>one visit of about 20 minutes</ExtLink> with a single decision maker, which
        is why retail sales training looks nothing like training for a B2B rep with a three-month cycle. There is no
        second meeting. Whatever the associate says in those 20 minutes is the whole sale.
      </p>
      <p>
        Most programs split the visit into the same handful of steps.{' '}
        <ExtLink href={SRC.yoobic}>YOOBIC’s guide (updated October 2026)</ExtLink> lists nine skills from greeting to
        omnichannel selling, and <ExtLink href={SRC.disprz}>Disprz’s free template</ExtLink> uses seven modules of 15
        to 25 minutes each. For a new hire, six moments carry the sale, and the hero above shows them in the order a
        shopper meets them:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Greet.</strong> Open within the first minute without a question the shopper can answer with “no”.
        </li>
        <li>
          <strong>Discover.</strong> Find out who the purchase is for and what it has to do, before showing anything.
        </li>
        <li>
          <strong>Recommend.</strong> Show two or three options tied to what the shopper said, not the whole wall.
        </li>
        <li>
          <strong>Price.</strong> Clarify the objection (“cheaper online”, “more than I wanted”) before answering, and
          answer with value before anyone mentions a discount.
        </li>
        <li>
          <strong>Add-on.</strong> Suggest one item that makes the purchase work better, with a reason, once.
        </li>
        <li>
          <strong>Close.</strong> Answer the last worry (usually returns) correctly, then ask for the sale.
        </li>
      </ol>
      <p>
        Product knowledge and till skills sit underneath all six, and you still need to teach them; our{' '}
        <Link href="/blog/retail-training-manual" className={LINK}>
          retail training manual guide
        </Link>{' '}
        covers the till pages. But a new associate
        who knows the range and cannot get past “just looking” will spend the shift tidying shelves. The moments are
        where the money is, and they are the part of onboarding that gets the least rehearsal.
      </p>
    </Section>
  )
}

export function LinesSection() {
  return (
    <Section id="lines" title="What to say in each moment: a weak line and a stronger one">
      <p>
        New associates do not need a script to read. They need one line per moment that they have said out loud enough
        times to say it to a stranger. The fastest way to teach that line is contrast: show the reply most new hires
        give, then a stronger one, and say why the second works. Pick a moment below.
      </p>
      <MomentLines />
      <p>
        Two of these matter more than the rest. The first is the greeting. “Let me know if you need anything” is polite,
        and it ends the conversation, because the shopper has already said they do not. The stronger version accepts
        “just looking” and gives the shopper something useful anyway: where the new range is, where the fitting rooms
        are, and a name. It leaves a door open without a question to refuse. Come back once, later, with a comment about
        what they are holding.
      </p>
      <p>
        The second is price. A new associate who hears “I saw it cheaper online” usually reaches for a manager and a
        discount, which trains every regular to ask for one. The stronger reply clarifies first: is it the same model,
        the same size? Often it is not. When it is, the associate answers with what the store offers that the website
        does not, such as trying it on now and swapping it today. Our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>{' '}
        covers the clarify, then answer pattern in more depth.
      </p>
    </Section>
  )
}

export function WhyItFailsSection() {
  return (
    <Section id="why-it-fails" title="Why retail sales training fades after the first week">
      <p>
        Retail is always onboarding. The US Bureau of Labor Statistics counted{' '}
        <ExtLink href={SRC.blsTable}>3,897,860 retail salespersons in May 2025</ExtLink>, at a median wage of $17.03 an
        hour, and it projects{' '}
        <ExtLink href={SRC.blsOoh}>about 550,600 openings a year</ExtLink> through 2035, most of them to replace people
        who leave. The same BLS page notes that most retail sales workers learn on the job. So the real question is not
        which course to buy. It is how a store with a new face every few weeks gets each one practiced quickly.
      </p>
      <p>
        Associates say the current approach is not working. In{' '}
        <ExtLink href={SRC.yoobic}>YOOBIC’s survey of 1,400 frontline workers</ExtLink>, 49% said onboarding did not
        prepare them well for the job and 58% said their employer had not invested in their development. YOOBIC lists the
        usual causes, and one of them is the subject of this guide: associates can recite the steps of a sale but have
        never rehearsed a tricky conversation.
      </p>
      <p>
        You can see why in a typical first week. Policies, safety, loss prevention, the till and the stockroom fill most
        of it, as{' '}
        <ExtLink href={SRC.deputy}>Deputy’s week-by-week timeline (November 2026)</ExtLink> shows. Shadowing and a few
        supervised greetings fill the rest, and shadowing is watching, not doing. A new hire can finish week one without
        once rehearsing a reply to “just looking” before a real shopper says it to them on a Saturday.
      </p>
    </Section>
  )
}
