// Philippines LTO driver's licence color-vision practice test and sourced guide.
// Rules below are quoted only from documents we opened. Where those documents disagree or stay silent, the page says so.
const disclaimer = '<p class="note"><strong>Practice screening only, not an LTO medical certificate and not a diagnosis.</strong> Your screen and your room lighting are not a clinic. An accredited physician decides what the certificate says. If your color vision has changed, see an eye doctor.</p>';

export const ltoTestPage = {
  url: '/color-tests/lto-color-blind-test', hub: 'tests', kind: 'test', icon: 'lantern', nav: 'LTO Color Blind Test', extra: true,
  published: '2026-12-17', updated: '2026-12-17', medNote: true, toc: true,
  h1: 'LTO Color Blind Test for a Philippines Driver’s Licence',
  title: 'LTO Color Blind Test – Philippines Driver’s Licence Practice',
  description: 'Free LTO color blind test practice for a Philippines driver’s licence: Ishihara-style plates with a score, plus what the medical certificate and condition codes actually say.',
  card: 'Practice plates for the Philippines licence medical, and the rules we could source.',
  intro: 'Read the number in each plate. Then read what a Philippines driver’s licence medical actually requires. This page is practice on your screen. It is not the LTO exam and it does not issue a medical certificate.',
  widget: '<div class="test-mount" id="test" data-cvtest data-preset="lto" data-limit="3" data-context="lto"></div>',
  scripts: ['/js/cvtest.mjs'],
  body: `<h2 id="what-this-practice-test-is">What this practice test is</h2>
<p>The plates above are original. They are drawn in your browser in the style of the Ishihara test: a number sits in dots that differ from the background along one cone axis, so the figure is hard to see if that cone signal is weak. There are 11 plates, mostly red-green, because red-green deficiency is the common type a screening plate is built to catch. The first plate is a demonstration plate that almost everyone can read. A default of about three seconds matches the timing in the instructions for Ishihara’s 14-plate edition. You can turn the timer off.</p>
<p>We use that style because plate tests are how red-green screening is usually done, and because people search for an “LTO color blind test” expecting plates. <strong>No LTO order we could read names the Ishihara book, any other plate test, or a passing score.</strong> Ask the clinic which test it uses before you treat this score as preparation for that clinic. How printed plates are scored is explained in <a href="/blog/ishihara-test-explained">the Ishihara test explained</a>. Our plates are not Ishihara’s plates, and the score on this page is not his booklet’s score.</p>

<h2 id="what-the-medical-exam-checks">What the LTO medical exam checks</h2>
<p>A driver’s licence application goes through a medical certificate from a physician, not through a color test at the LTO window itself.</p>
<ul>
<li><strong>Republic Act No. 4136, section 22</strong> says the licensing authority shall ascertain that the applicant’s sight and hearing are normal, and may require a certificate to that effect signed by a reputable physician. The same section says no professional driver’s licence shall be issued to a person suffering from highly contagious diseases such as advanced tuberculosis, gonorrhea or syphilis. It does not mention color vision by name. (<a href="https://lawphil.net/statutes/repacts/ra1964/ra_4136_1964.html" rel="noopener" target="_blank">lawphil text</a>)</li>
<li><strong>LTO Administrative Order No. AVT-2015-026</strong> (Supreme Court E-Library: adopted 18 February 2015) is the order that sets the certificate. It says that, as a prior requirement for issuance or renewal, the applicant must submit a medical certificate from a licensed and practicing physician stating that the applicant is physically and mentally fit to drive; “has clear eyesight and is not colorblind or otherwise needs proper corrective glasses”; has clear hearing or otherwise needs a hearing device; and, for professional licence applicants only, is free from highly contagious diseases. The certificate must show the physician’s name, address, Professional Tax Receipt number and PRC number. The order says the certificate is valid for fifteen days. (<a href="https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/71863" rel="noopener" target="_blank">E-Library record</a>; the color-vision sentence is in the <a href="https://ncda.gov.ph/amending-the-rules-and-regulations-governing-accreditation-of-physicians-and-the-issuance-of-medical-certificates-dotc-administrative-order-no-avt-2015-026/" rel="noopener" target="_blank">NCDA copy of the same order</a>.)</li>
<li><strong>LTO’s own eLearning pages</strong> for a student-driver permit, a new driver’s licence and renewal list “physically and mentally fit to drive” and require a medical certificate from an accredited medical clinic. They do not describe a color test. (<a href="https://portal.lto.gov.ph/ords/f?p=ELEARNING:HOME" rel="noopener" target="_blank">LTMS eLearning</a>)</li>
<li>The <strong>2024 citizen’s charter for converting a foreign licence</strong> asks for an “electronically transmitted medical certificate from an LTO accredited medical clinic,” plus a photocopy and the original. That sentence is about conversion, so ask your clinic whether your transaction is transmitted the same way. (<a href="https://www.lto.gov.ph/wp-content/uploads/2023/09/9-CC2024-DL-CONVERSION.pdf" rel="noopener" target="_blank">LTO citizen’s charter PDF</a>)</li>
</ul>
<p>Republic Act No. 10930 tells the LTO to set prerequisites before it issues a licence, and says professional tests must suit the vehicle and the service. It does not set a color-vision standard. (<a href="https://lawphil.net/statutes/repacts/ra2017/ra_10930_2017.html" rel="noopener" target="_blank">RA 10930</a>)</p>

<h2 id="how-clinics-give-the-color-test">How accredited clinics usually give the color test</h2>
<p>The orders above tell you who may sign the certificate and which sentence the certificate must contain. They do not tell the clinic to use a particular book, a particular number of plates, or a particular room. We could not find an LTO manual that says “show these plates” or “this many mistakes is a fail.”</p>
<p>In practice, applicants are examined at an LTO-accredited clinic, and vision is part of that visit. Many clinics elsewhere in the world use Ishihara plates for a red-green screen, which is why this page lets you practice that kind of task. <strong>Whether your clinic uses Ishihara plates, another book, colored lights, or a short naming check is something to ask that clinic.</strong> Bring the glasses you drive with, and do not wear tinted or color-filtering lenses for the color check. Those lenses change the colors a plate test is measuring.</p>
<p>Two official documents also disagree about how long the certificate lasts. AO AVT-2015-026 says fifteen days. The 2021 <em>Filipino Driver’s Manual</em> (2nd edition), hosted by LTO National Capital Region, defines a medical certificate as valid for sixty days from issuance. Use whichever period the clinic and the LTO office apply to your transaction, and do not assume the older number has been replaced until they say so. (<a href="https://www.ltoncr.com/wp-content/uploads/2023/07/FDM-Vol.-1-2nd-Edition.pdf" rel="noopener" target="_blank">Filipino Driver’s Manual, LTO NCR</a>)</p>

<h2 id="if-you-fail">What happens if the clinic says you failed</h2>
<p>AO AVT-2015-026 requires the certificate to state that the applicant “is not colorblind,” or else needs proper corrective glasses. Read literally, a physician who finds a color vision deficiency may be unable to sign that sentence as written. The order does not say what the clinic should do next: refuse the certificate, add a condition, or still certify fitness to drive. We will not invent that step.</p>
<p>What the order does say, clearly, is about a false certificate. If a licence holder is found to have submitted a forged, falsified, fraudulent or fake medical certificate, the licence shall be put on alarm and may be revoked. The applicant shall also be disqualified from being granted a licence, and from driving, for one year from payment of a fine of ₱3,000, without prejudice to other charges. Do not ask a clinic to hide a result.</p>
<p>If a clinic will not issue a certificate, ask for the finding in writing, including which test was used. A second accredited clinic can examine you again. An eye doctor (optometrist or ophthalmologist) can tell you the type and severity with a clinical test, which is separate from the licence certificate. This website’s score is not that finding.</p>

<h2 id="restricted-licences">Condition codes and restricted licences</h2>
<p>The 2021 driver’s manual prints five condition codes. These are the indications in that manual, not a guess about color vision:</p>
<table class="tbl"><thead><tr><th>Code</th><th>What the manual says</th></tr></thead><tbody>
<tr><td>1</td><td>Drive only with corrective lenses. The manual says this is for a licensee certified to be outside 20/40 vision, who will not be allowed to drive without eyeglasses or corrective lenses.</td></tr>
<tr><td>2</td><td>Drive only with special equipment for upper and/or lower limbs.</td></tr>
<tr><td>3</td><td>Drive a customized motor vehicle only, registered with the LTO.</td></tr>
<tr><td>4</td><td>Drive only during daylight. The manual says this includes being partially or totally blind in one eye. It does not mention color vision.</td></tr>
<tr><td>5</td><td>Drive only with a hearing aid.</td></tr>
</tbody></table>
<p>The same page says drivers with condition 2, 3, 4 or 5 are not allowed to operate for-hire, public-utility or commercial vehicles unless a qualified medical specialist expressly allows it in writing.</p>
<p>Some unofficial guides say color blindness is recorded as daytime-only driving. <strong>The manual’s own explanation of code 4 names one-eye blindness, not color vision, and AO AVT-2015-026 does not create a color-vision condition code.</strong> We could not confirm a daylight-only rule for color blindness in those sources. If a clinic offers to put a condition on your certificate, ask which code it is and why, and confirm it with the LTO office before you rely on a blog, including this one. The same caution is on our <a href="/blog/driving/philippines">Philippines driving rules</a> page, which is where this guide started.</p>
<p>Professional and non-professional applicants both need a medical certificate, according to the eLearning tables. The contagious-disease line in AO AVT-2015-026 is marked for professional applicants only. The color-vision sentence in that order is in the list for issuance and renewal generally, not in the professional-only line. That is as far as the text goes.</p>

<h2 id="before-you-go">Before you go to the clinic</h2>
<ul>
<li>Ask which color test the clinic uses, and whether a color-vision finding blocks the certificate or adds a condition.</li>
<li>Ask whether the certificate is valid for 15 days or 60 days for your transaction.</li>
<li>Bring the corrective lenses you drive with. Leave color-filtering glasses off for the plates.</li>
<li>Use the practice test above only to see whether plate-style numbers are hard for you. Then, if they are, book an eye exam and tell the clinic. A miss here is not a fail on the certificate, and a perfect score here is not a pass.</li>
<li>Compare other countries on the <a href="/blog/driving">driving rules index</a>. Signal-light practice, which is a different task from plates, is the <a href="/color-tests/farnsworth-lantern-test">lantern test</a>.</li>
</ul>

<h2 id="glasses">Color blind glasses are not part of the medical</h2>
<p>A filter does not change what the physician is being asked to certify. Do not wear color blind glasses for the plates on this page or at the clinic. Away from the exam, some people with mild to moderate red-green deficiency try an outdoor lens in daylight. EnChroma’s California listing is a wayfarer-style outdoor frame with separate deutan and protan lenses. The listing is not a treatment, it is not accepted as a way to pass a plate test, and it is the wrong tool at night. Check the lens type and the return window on the listing.</p>
{{disclosure}}
{{product:enchroma-california}}
${disclaimer}`,
  faq: [
    ['Is this the official LTO color blind test?', 'No. It is a practice screen on your own device. The medical certificate is issued by a licensed physician under LTO Administrative Order No. AVT-2015-026. That order does not name this website, the Ishihara book, or a passing score.'],
    ['Can you get a Philippines driver’s licence if you are color blind?', 'AO AVT-2015-026 tells the physician to state that the applicant has clear eyesight and is not colorblind, or otherwise needs proper corrective glasses. The order does not say what the clinic should do when that sentence is not true. Confirm with the clinic and the LTO before you apply.'],
    ['What happens if you fail the color check at the clinic?', 'We could not find a published pass mark or an appeal step. Ask the clinic to write down the test it used and whether it will still issue a certificate. Submitting a fake certificate can put the licence on alarm, lead to revocation, and bring a one-year disqualification plus a ₱3,000 fine under the same order.'],
    ['Does color blindness mean you can drive only in daylight?', 'The 2021 LTO NCR driver’s manual defines condition code 4 as daylight-only driving and says that code includes being partially or totally blind in one eye. It does not mention color vision. We could not confirm a daylight rule for color blindness in that manual or in AO AVT-2015-026. Ask the LTO.'],
    ['How long is the LTO medical certificate valid?', 'AO AVT-2015-026 says fifteen days. The 2021 driver’s manual says sixty days. Those sources disagree, so confirm the period that applies to your application with the clinic or the LTO.'],
    ['Can you wear color blind glasses for the LTO medical?', 'No. Tinted or color-filtering lenses change the colors a plate test measures. Take the check with your usual clear glasses, if you need those to drive, and confirm the clinic’s instruction when you book.'],
  ],
  sources: [
    ['Republic Act No. 4136, section 22 (Lawphil)', 'https://lawphil.net/statutes/repacts/ra1964/ra_4136_1964.html'],
    ['Republic Act No. 10930 (Lawphil)', 'https://lawphil.net/statutes/repacts/ra2017/ra_10930_2017.html'],
    ['Supreme Court E-Library – LTO Administrative Order No. AVT-2015-026', 'https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/71863'],
    ['National Council on Disability Affairs – text of AO AVT-2015-026', 'https://ncda.gov.ph/amending-the-rules-and-regulations-governing-accreditation-of-physicians-and-the-issuance-of-medical-certificates-dotc-administrative-order-no-avt-2015-026/'],
    ['LTO NCR – Filipino Driver’s Manual, 2nd edition (2021)', 'https://www.ltoncr.com/wp-content/uploads/2023/07/FDM-Vol.-1-2nd-Edition.pdf'],
    ['LTO – LTMS eLearning', 'https://portal.lto.gov.ph/ords/f?p=ELEARNING:HOME'],
    ['LTO citizen’s charter – conversion of a foreign driver’s licence (2024)', 'https://www.lto.gov.ph/wp-content/uploads/2023/09/9-CC2024-DL-CONVERSION.pdf'],
    ['Ishihara, Tests for Colour-Blindness: 14-plate instructions (Stanford VISTA Lab copy)', 'https://web.stanford.edu/group/vista/wikiupload/0/0a/Ishihara.14.Plate.Instructions.pdf'],
  ],
  related: ['/blog/driving/philippines', '/blog/ishihara-test-explained', '/color-tests/ishihara-test', '/color-tests/farnsworth-lantern-test', '/blog/driving'],
};
