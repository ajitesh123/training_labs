import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { BeforeYouDial } from './figures-prep'
import { WhoPickedUp } from './figures-who'

// ------------------------------------------------------------------------------
// phone or in person, before you dial, the first minute, who answered
// ------------------------------------------------------------------------------
export function PhoneOrInPersonSection() {
  return (
    <Section id="phone-or-in-person" title="Should bad news be given over the phone?">
      <p>
        Sometimes it has to be, and often patients ask for it. The{' '}
        <ExtLink href={SRC.aafp}>American Family Physician guidance</ExtLink> from 2009 states the general rule: results are better given in
        person, and booking the results visit when you order the test avoids most bad-news calls. It treats the phone as right when the news is
        treatable and action has to start now, such as a positive chlamydia test, and prefers a face-to-face visit when the news is grave. In
        practice, grave news often comes by phone anyway. In a survey of 437 cancer patients at the NIH Clinical Center,{' '}
        <ExtLink href={SRC.figg}>Figg and colleagues (2010)</ExtLink> found that 18% had first heard their diagnosis by phone.
      </p>
      <Figure
        title="How 301 skin biopsy patients wanted to get their results"
        caption="Patients surveyed at melanoma clinics at UCSF, the University of Pennsylvania and Duke, July 2012 to July 2013. 40.5% said they would want a different method if the result was malignant."
        source="Choudhry AH and colleagues, JAMA Dermatology, 2015."
      >
        <AnimatedBars
          format="pct1"
          max={70}
          items={[
            { label: 'A phone call from their physician', value: 67.1, highlight: true },
            { label: 'In person, at a clinic visit', value: 19.5 },
            { label: 'A voice message', value: 5.1 },
            { label: 'The online patient portal', value: 5.1 },
          ]}
        />
      </Figure>
      <p>
        Does the channel change how people cope? A 2023 meta-analysis by{' '}
        <ExtLink href={SRC.mueller}>Mueller and colleagues</ExtLink> in the Journal of General Internal Medicine found no difference in anxiety,
        depression or post-traumatic stress between news given by phone and in person, across nine studies in its meta-analyses. The authors
        are careful: the studies were few, small and varied. But satisfaction is another matter. In the NIH survey, patients told by phone
        rated their satisfaction 47.2 on average, against 68.2 for those told in person.
      </p>
      <p>
        Read together, the evidence says the phone is not the problem; a careless phone call is. The 40.5% figure points to the most useful
        habit of all: when you order the test, ask how the patient wants to hear the result if it is bad, and write it down.
      </p>
    </Section>
  )
}

export function BeforeYouDialSection() {
  return (
    <Section id="before-you-dial" title="Before you dial">
      <p>
        On the phone you lose the waiting room, the closed door and the chance to read a face. Preparation has to make up for some of that.
        The AAFP guidance lists the basics: confirm the result and the clinical details, and make sure you have privacy and time, with pagers
        off and staff told not to interrupt. To that we would add the two things specific to a phone: knowing who is allowed to hear it, and
        deciding in advance what you will say to a voicemail.
      </p>
      <BeforeYouDial />
      <p>
        The headline sentence matters most. Write it in the words the patient would use: “The biopsy shows cancer,” not “the pathology is
        consistent with invasive ductal carcinoma.” <ExtLink href={SRC.vitaltalk}>VitalTalk</ExtLink> teaches the same move for any serious
        news: one clear sentence with the most important piece of information. You can add the detail when they ask for it.
      </p>
    </Section>
  )
}

export function FirstMinuteSection() {
  return (
    <Section id="first-minute" title="The first minute, word for word">
      <p>
        The hero at the top of this page plays one call. Here are its steps, with what each one sounds like and what it protects against.
      </p>
      <DataTable
        columns={['Step', 'What to say', 'Why it matters on the phone']}
        rows={[
          ['Name yourself and confirm the person', '“This is Dr. Rao from your surgeon’s office. Am I speaking with Maria? Can you confirm your date of birth?”', 'You cannot see who answered. A relative, a colleague or a child may have the phone.'],
          ['Check the setting', '“Is this a good time, and are you somewhere you can talk privately?”', 'They may be driving, at work or in a shop. If so, agree a time to call back soon.'],
          ['Ask who is with them', '“Is anyone with you, or would you like someone there before we talk?”', 'Nobody can hold their hand through a phone. Someone in the room can.'],
          ['Warn, then say it', '“I’m afraid the results are not what we hoped for.” Pause. “The biopsy shows breast cancer.”', 'The warning gives a second to brace before the words land.'],
          ['Stop talking', 'Silence. Then: “I’m still here. Take your time.”', 'There is no face to read, so silence feels longer. Wait anyway.'],
        ]}
        note="Example wording written for this post. Use your organization’s identity check."
      />
      <p>
        The weak version of this call is usually a fast one. The clinician is between patients, gets the facts out in one breath, fills the
        silence with treatment options and is off the phone in three minutes. Nothing in it is false, and the patient remembers none of it
        except the first sentence. The stronger version is slower in the first minute and often shorter overall, because the questions come
        when the patient is ready to hear the answers. Our guide on{' '}
        <Link href="/blog/difficult-conversations-with-patients" className={LINK}>
          difficult conversations with patients
        </Link>{' '}
        covers the in-person version of the same moves.
      </p>
    </Section>
  )
}

export function WhoAnsweredSection() {
  return (
    <Section id="who-answered" title="Who picks up: the patient, a relative, or voicemail">
      <p>
        Many calls go wrong in the first five words, because the person who answered is not the person you meant to reach. The US rules are
        simpler than many staff think. <ExtLink href={SRC.hhsMessages}>HHS guidance on the HIPAA Privacy Rule</ExtLink> says providers may
        leave messages on an answering machine or with a family member, but should limit what they say, for example only their name and number
        or a request to call back. Sharing with family is allowed when the patient agrees or does not object, and{' '}
        <ExtLink href={SRC.hhsPhone}>HHS confirms</ExtLink> that whatever may be shared face to face may also be shared by phone.
      </p>
      <WhoPickedUp />
      <p>
        The rule underneath all four cases: the result is for the patient, and the patient decides who else hears it. A message that says “your
        biopsy results are back, please call” is not much of a privacy breach, but it is a piece of news, left on a machine for whoever plays
        it, at an hour you did not choose. Leave your name and number, and call again the same day.
      </p>
    </Section>
  )
}
