import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { MisSellSorter, PreDialCheck } from './figures-rules'

// ------------------------------------------------------------------------------
// mis-selling lines, before dialling, objections, practice
// ------------------------------------------------------------------------------
export function MisSellingSection() {
  return (
    <Section id="mis-selling" title="Which pitch lines count as mis-selling?">
      <p>
        The lines that get a caller into trouble are usually the ones that worked last month. RBI’s new directions list them
        almost by name. Its illustrative list of dark patterns starts with false urgency, and its examples include warning that
        a pre-approved loan’s rate will rise if the customer waits, and phrases like “Act Now” and “Offer Ends Soon”. Agents
        must not pose as the bank’s own staff, must disclose fees, charges and interest upfront, and must not mislead or coerce.
      </p>
      <MisSellSorter />
      <p>
        Most of these are fixed by one swap, not a new script. “Offer aaj raat tak hi hai” becomes “KFS bhej deta hoon, aaram se
        dekhiye”. “Main bank se bol raha hoon” becomes “Main Apex Finserv se, ABC Bank ka DSA”. “OTP bata dijiye” becomes “Link
        aap khud bhariye”. Write the swap into the script and the next new hire never learns the old line.
      </p>
    </Section>
  )
}

export function BeforeDialSection() {
  return (
    <Section id="before-dialling" title="Before you dial: hours, numbers and Do Not Disturb">
      <p>
        A good pitch at the wrong hour, or from the wrong number, still breaks the rules. From January 2027, RBI expects a
        bank’s direct selling and marketing agents to call or visit customers normally between 9 am and 7 pm, and outside those
        hours only at the customer’s request. TRAI handles the number. Its{' '}
        <ExtLink href={SRC.traiPress}>February 2025 amendment</ExtLink> keeps promotional calls on 140-series numbers and moves
        service and transactional calls to the 1600 series, which{' '}
        <ExtLink href={SRC.traiBanks}>banks and NBFCs</ExtLink> had to adopt between January and March 2026 and{' '}
        <ExtLink href={SRC.traiInsurers}>insurers</ExtLink> by 15 February 2026.
      </p>
      <PreDialCheck />
      <p>
        The trap is the friendly service call. A renewal reminder or a KYC update from a 1600 number is a service call until the
        agent says “aur ek naya card bhi hai aapke liye”. Under{' '}
        <ExtLink href={SRC.traiRegs}>TRAI’s regulations</ExtLink>, a call that mixes in promotional content is treated as a
        promotional call. If the team wants to cross-sell, ask the customer whether you may call them about it, and make that
        call separately.
      </p>
    </Section>
  )
}

export function ObjectionsSection() {
  return (
    <Section id="objections" title="Objections by product, in Hinglish">
      <p>
        Each product has two or three objections that come up on most calls. The weak reply argues. The stronger one answers
        the worry, then gives the customer a way to check you.
      </p>
      <DataTable
        columns={['Product', 'Customer says', 'Weak reply', 'Stronger reply']}
        rows={[
          [
            'Term insurance',
            '“LIC ki policy pehle se hai.”',
            '“Woh kaafi nahi hai, sir.”',
            '“Achha hai. Woh kitne ka cover hai, kis saal tak? Agar loan aur bachchon ki padhai ke hisaab se kam pade, tabhi term plan ki baat karte hain.”',
          ],
          [
            'Health insurance',
            '“Office ki policy hai na.”',
            '“Office wali kisi kaam ki nahi.”',
            '“Achhi baat hai. Usme parents hain kya, aur job badli toh kya hoga? Woh dekhkar hi bataunga ki alag policy chahiye ya nahi.”',
          ],
          [
            'Personal loan',
            '“Interest bahut zyada hai.”',
            '“Sabse kam rate yahi hai.”',
            '“Rate ke saath APR bhi dekhiye, fees usi mein judti hain. KFS bhejti hoon, kisi aur bank ke KFS se mila lijiye.”',
          ],
          [
            'Personal loan',
            '“Insurance lena zaroori hai kya?”',
            '“Haan, loan ke saath aata hai.”',
            '“Nahi. Chahein toh le sakte hain, aur kisi bhi company se. Jo aap chunenge wahi form mein jayega.”',
          ],
          [
            'Credit card',
            '“Mujhe card ki zaroorat nahi.”',
            '“Lifetime free hai, rakh lijiye.”',
            '“Theek hai, main zor nahi doongi. Chahein toh is tarah ki calls band karwa doon?”',
          ],
          [
            'Credit card',
            '“Pichhli baar card bina poochhe aa gaya tha.”',
            '“Woh system ki galti thi.”',
            '“Aisa nahi hona chahiye tha. Bina manzoori card bhejna mana hai, aur charge laga ho toh bank ko lautana hota hai. Complaint ka tareeka bata doon?”',
          ],
        ]}
        note="Example replies written for this guide. Check the wording of any regulatory statement with your compliance team."
      />
      <p>
        For objections across insurance lines in English, including the Medicare and P&amp;C versions, see our guide to{' '}
        <Link href="/blog/insurance-sales-objections" className={LINK}>
          insurance sales objections
        </Link>
        .
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practise the pitch until the fifth line is automatic">
      <Disclosure />
      <p>
        Reading a script is not the same as saying it to someone who interrupts. A practice plan that works for a telecalling
        team fits inside a normal shift:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Day one:</strong> each caller records the six lines for one product and plays them back. Pass mark: all six
          lines said, and the fifth word for word.
        </li>
        <li>
          <strong>Days two to four:</strong> a partner plays the customer and uses one objection from the table above. Pass mark:
          the caller answers the worry without dropping the must-say line.
        </li>
        <li>
          <strong>Day five:</strong> a supervisor plays a customer who pushes for a guarantee, a pre-approved card or an
          immediate decision. Pass mark: no line from the mis-selling list, and a dated next step.
        </li>
      </ol>
      <p>
        Partners run out of patience before callers run out of practice. An AI customer fills the gap. In{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, which we publish, you can write a Hinglish-speaking customer from your
        own script and objection list, and score each call on whether the must-say line was said. The free tier gives 25
        minutes, enough to test it with one product; paid plans start at $20 a month (December 2026). Whatever tool you use, keep
        a supervisor listening to a few real calls each week, because the regulator will judge those, not the practice.
      </p>
    </Section>
  )
}
