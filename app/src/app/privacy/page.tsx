import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/v4/Shared";

export const metadata: Metadata = {
  title: "Privacy Policy | RupeeValcore",
  description: "How RupeeValcore handles programme enquiries and recruitment applications.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.rupeevalcore.in/privacy" },
};

export default function PrivacyPolicyPage() {
  return <div className="p4-page">
    <PageIntro label="Legal · Updated 26 December 2026" title="Privacy policy." desc="RupeeValcore uses enquiry and application information for education and recruitment purposes."/>
    <section className="p4-shell p4-block p44-legal">
      <article><h2>1. Information you choose to provide</h2><p>Programme enquiries may include your name, contact details, organisation and programme requirements. Recruitment applications may include your contact details, experience, qualifications and resume. Please provide only information needed for your enquiry or application. Do not submit account credentials, bank or portfolio details, government identity numbers or other unrelated sensitive information.</p></article>
      <article><h2>2. How information is used</h2><p>We use programme enquiry details to discuss and arrange educational programmes and recruitment details to assess applications and communicate with candidates. We do not sell enquiry information to financial product marketers or use it to recommend financial products. You may choose not to submit a form and contact us through our listed channels instead.</p></article>
      <article><h2>3. Service providers and storage</h2><p>Our website is hosted on Vercel. Programme enquiries may be processed using Google Forms and Google Sheets. Recruitment resumes are processed by the website in memory and sent to the recruitment inbox through the configured email provider (Google Workspace/Gmail or Resend). The website does not retain a separate copy of the uploaded resume; the recipient mailbox and provider may retain the email and attachment. External links such as WhatsApp have their own privacy practices.</p><p>Service providers may process technical data needed to operate their services, such as connection or device information. Please review their policies if you use those channels. Access to enquiry and recruitment records should be restricted to authorised personnel.</p></article>
      <article><h2>4. Website tracking and preferences</h2><p>Optional behavioural analytics and session-recording scripts are disabled on this website. Device storage may be used for essential preferences, such as your selected appearance theme. Third-party websites reached through external links may have their own cookies and tracking controls.</p></article>
      <article><h2>5. Learner privacy</h2><p>School and college programmes involving minors must be arranged by an authorised adult or institutional representative. Do not enter identifying information about children, student records or private financial information in the website enquiry form. Learning activities use illustrative examples; pupils should not submit their own account or portfolio information. Where an activity would involve collecting identifiable learner information, the required permissions and handling arrangements must be agreed in advance with the institution and appropriate parent or guardian.</p></article>
      <article><h2>6. Retention and information requests</h2><p>Enquiry and recruitment information is intended to be retained only as necessary for the relevant business purpose and applicable recordkeeping requirements. If you want to withdraw an enquiry, ask about retention, or request access, correction or removal of your information, contact us. We may need to verify your identity and preserve records where required by law.</p></article>
      <article><h2>7. Privacy questions and grievances</h2><p>For privacy questions, complaints or information requests, write to <a href="mailto:contactrupeevalcore@gmail.com">contactrupeevalcore@gmail.com</a> with the subject “Privacy request”, or use the <Link href="/contact">Contact page</Link>. Please do not include unnecessary sensitive information in your message.</p></article>
    </section>
  </div>;
}
