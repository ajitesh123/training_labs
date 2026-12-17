import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { IrsFourYears } from './figures-irs'
import { HundredCalls } from './figures-queue'
import { LessonWait } from './figures-wait'

// ------------------------------------------------------------------------------
// the wait, the IRS years, the call count, the outline
// ------------------------------------------------------------------------------
export function WaitingSection() {
  return (
    <Section id="waiting" title="Why so much of week one is wasted">
      <p>
        Open almost any guide to call center training and you get a list of subjects. <ExtLink href={SRC.nextiva}>Nextiva’s</ExtLink> is a fair
        example: product knowledge, policies and compliance, communication, systems. Each one becomes a block of days, and the phones come
        last.
      </p>
      <p>
        Every subject on that list is worth teaching. The trouble is that no customer calls about a subject. They call about a missing parcel,
        and to help them you need a little of everything at once. So the new hire learns the security check on Tuesday, and first uses it for
        real about a month later.
      </p>
      <LessonWait />
      <p>
        People forget things they do not use. When government auditors talked to{' '}
        <ExtLink href={SRC.gao20}>67 IRS phone staff and managers in 2018 and 2019</ExtLink>, 23 of them brought up the same complaint: they had
        been trained on important skills long before they got to use them. Twenty said they or their staff could not remember what they had
        learned, and wanted a refresher before taking a live call.
      </p>
      <p>Those people had been taught. The teaching just arrived at the wrong time.</p>
    </Section>
  )
}

export function IrsSection() {
  return (
    <Section id="irs" title="The IRS tried it both ways">
      <p>
        There is an unusually good record of what happens when you change this, because the US tax office did it to thousands of people and
        Congress had auditors watching.
      </p>
      <p>
        Until 1999, each IRS call site grouped its own topics, and most people on the phones{' '}
        <ExtLink href={SRC.gao2000}>specialized in one or two</ExtLink>. Then a new national phone system arrived. It needed wider groups, so
        people were suddenly answering questions on five or more tax topics, often without the training.
      </p>
      <IrsFourYears />
      <p>
        Accuracy on account calls <ExtLink href={SRC.gaoHuman}>fell from 87.9% to 81.7%</ExtLink> in a year. The first rewrite of the courses
        came late, and it did not separate the topics. For 2001 the IRS cut the material up so that each course covered one
        topic and could be taught just before someone needed it. That season the share of account calls handled correctly was{' '}
        <ExtLink href={SRC.gao2001}>69%, up from 59%</ExtLink>.
      </p>
      <p>
        Be careful with that last number. The IRS also gave its staff a clearer guide that season, and the auditors scolded it for not
        measuring which change did the work. This is a big organization writing down what happened. It is not an experiment.
      </p>
      <p>
        A smaller one is easier to copy. The <ExtLink href={SRC.gaoCenters}>Illinois Department of Revenue</ExtLink> used to make new hires
        finish training on personal, business and sales tax before they answered a single call. Once its phone system could send one kind of call
        to one person, they learned one tax, took those calls until they were comfortable, and moved to the next.
      </p>
    </Section>
  )
}

export function CountSection() {
  return (
    <Section id="count" title="Start with a count, not a curriculum">
      <p>
        You do not need a training needs analysis. You need 200 calls and two hours. Pull them from last week, at random, and write down what
        each customer wanted in their own words. Put the ones that match in the same pile.
      </p>
      <p>You will probably end up with a few tall piles and a long row of small ones. The tall piles are your program.</p>
      <HundredCalls />
      <p>
        Two warnings. Name the piles the way customers talk: “You charged me twice” is a call, and “billing” is a department. And if your most
        common call is also your hardest, start with the second one. The first call a new hire learns carries the logins, the screens and the
        security check on its back, so it should be simple.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A four-week call center training program outline">
      <p>
        Here is the online shop’s version. It is the same length as many ordinary programs. The US Bureau of Labor Statistics says customer
        service staff typically get <ExtLink href={SRC.bls}>two to four weeks</ExtLink> of training, and{' '}
        <ExtLink href={SRC.seismic}>Seismic puts most onboarding</ExtLink> at three to six. What changes is the day the phone first rings.
      </p>
      <DataTable
        columns={['Days', 'Learning', 'Live on the phone', 'They move on when']}
        rows={[
          [<span key="d" className="whitespace-nowrap">1 to 5</span>, 'Logins, data security, and “Where’s my order?” from hello to the note', 'Nothing yet. Two hours of listening to real ones', 'Five in a row are right, on the real screens'],
          [<span key="d" className="whitespace-nowrap">6 to 8</span>, 'Afternoons: “I want to return this”', 'Mornings: order calls only', 'Five in a row, and yesterday’s live calls checked'],
          [<span key="d" className="whitespace-nowrap">9 to 12</span>, 'Afternoons: “You charged me twice”', 'Orders and returns', 'The same'],
          [<span key="d" className="whitespace-nowrap">13 to 16</span>, 'Afternoons: “I’ve moved house”', 'Plus charges', 'The same'],
          [<span key="d" className="whitespace-nowrap">17 to 20</span>, 'Afternoons: “I want to cancel”, and angrier versions of the first four', 'Plus house moves', 'The same, with a supervisor playing the customer'],
          [<span key="d" className="whitespace-nowrap">21 on</span>, 'The rare calls, one a week', 'All five', 'A short check each month'],
        ]}
        note="An example for five call types. Harder calls need more days each. Keep the order even if you stretch the calendar."
      />
      <p>
        The second call is quicker to teach than the first, and the third quicker again. The greeting, the security check and the note are the
        same every time, so by week three you are only teaching what is new.
      </p>
      <p>
        “Five in a row” is our number. Pick another if you like, but do pick one, and make it a streak. A streak catches the person who
        gets it right every second time, which an average hides. Our guide to{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          scoring role plays
        </Link>{' '}
        will help two supervisors agree on what “right” means.
      </p>
      <p>
        If you run an outsourced center with big batches and a client’s rules to pass, the stages have other names and stricter gates. We
        covered those in our{' '}
        <Link href="/blog/bpo-training-program" className={LINK}>
          BPO training program
        </Link>{' '}
        guide.
      </p>
    </Section>
  )
}
