import type { Metadata } from "next";
import Link from "next/link";
import {
  Bullets,
  Callout,
  ContactTable,
  EmailLink,
  LegalShell,
  SectionHeading,
} from "@/components/legal-ui";

export const metadata: Metadata = {
  title: "Terms of Service | Betasoft.lk",
  description: "The terms and conditions for using Betasoft.lk and its courses.",
};

const sections = [
  { id: "access-and-account", title: "Access & Account" },
  { id: "courses-and-content", title: "Courses & Content" },
  { id: "enrolment-and-payment", title: "Enrolment & Payment" },
  { id: "prices-and-billing", title: "Prices & Billing" },
  { id: "refunds", title: "Refunds" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "acceptable-use", title: "Acceptable Use" },
  { id: "third-party-services", title: "Third-Party Services & Links" },
  { id: "privacy-policy", title: "Privacy Policy" },
  { id: "feedback", title: "Feedback & Reviews" },
  { id: "errors-and-omissions", title: "Errors & Omissions" },
  { id: "termination", title: "Termination" },
  { id: "disclaimer", title: "Disclaimer of Warranties" },
  { id: "limitation-of-liability", title: "Limitation of Liability" },
  { id: "indemnification", title: "Indemnification" },
  { id: "severability", title: "Severability" },
  { id: "entire-agreement", title: "Entire Agreement" },
  { id: "assignment", title: "Assignment" },
  { id: "governing-law", title: "Governing Law" },
  { id: "changes", title: "Changes to Terms" },
  { id: "contact", title: "Contact Information" },
];

export default function TermsOfServicePage() {
  return (
    <LegalShell
      title="Terms of Service"
      updated="December 23, 2026"
      sections={sections}
      intro={
        <>
          <h2 className="text-xl font-extrabold tracking-tight text-[#1e3a2f] sm:text-2xl">Overview</h2>
          <p>
            Welcome to Betasoft.lk! The terms &quot;we,&quot; &quot;us,&quot; and &quot;our&quot;
            refer to Betasoft.lk. We operate this website and learning platform, including all
            related content, lessons, videos, features, tools, and services (the
            &quot;Services&quot;), with one goal: to make computing simple and help students learn
            every subject in their own language.
          </p>
          <p>
            These terms and conditions, together with any policies referenced here (these
            &quot;Terms of Service&quot; or &quot;Terms&quot;), describe your rights and
            responsibilities when you use the Services.
          </p>
          <p>
            Please read these Terms carefully, as they include important information about your
            legal rights and cover areas such as warranty disclaimers and limitations of liability.
            By visiting, creating an account, or otherwise using our Services, you agree to be bound
            by these Terms and our{" "}
            <Link
              href="/privacy"
              className="font-semibold text-[#1e3a2f] underline underline-offset-2 hover:text-[#f0492e]"
            >
              Privacy Policy
            </Link>
            . If you do not agree, you should not use or access our Services.
          </p>
          <Callout>
            <strong className="font-bold">In short:</strong> learn, practise, and enjoy our lessons.
            Keep your account to yourself, respect our teachers&apos; work by not copying or sharing
            course videos, and treat other learners and our team kindly.
          </Callout>
        </>
      }
    >
      <section className="space-y-3">
        <SectionHeading id="access-and-account" index={1}>
          Access &amp; Account
        </SectionHeading>
        <p>
          If you are under 18, you may use the Services only with the knowledge and permission of
          a parent or guardian, who must agree to these Terms on your behalf. By allowing a student
          to use the Services, a parent or guardian accepts these Terms for them and is responsible
          for the student&apos;s use of the account, including payments.
        </p>
        <p>
          To use the Services, you may be asked to provide information such as your name, email
          address, and payment details. You promise that everything you provide is correct,
          current, and complete, and that you have the right to provide it. Please keep your
          details up to date.
        </p>
        <Bullets
          items={[
            {
              text: "You are responsible for keeping your password secure and for everything that happens under your account.",
            },
            {
              text: "Your account is personal to you. You may not share, sell, transfer, or license it to anyone else, or allow others to watch the courses you have bought through your login.",
            },
            {
              text: "Tell us immediately at the email below if you think someone else has accessed your account.",
            },
          ]}
        />
      </section>

      <section className="space-y-3">
        <SectionHeading id="courses-and-content" index={2}>
          Courses &amp; Content
        </SectionHeading>
        <p>
          Our courses are made up of chapters, lessons, and videos, available in English, Sinhala,
          and Tamil where offered. We try to describe each course accurately, but course content,
          lesson order, descriptions, and video availability may change at any time without notice
          as we improve our material.
        </p>
        <p>
          We may add, update, replace, or withdraw courses and lessons, and we may limit access to
          any course or feature. Some lessons may be offered as free previews; these are marked
          clearly and may be changed or removed at our discretion.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="enrolment-and-payment" index={3}>
          Enrolment &amp; Payment
        </SectionHeading>
        <p>
          Courses are paid for by bank transfer. To enrol, you choose a course, complete the
          payment, and upload your bank payment slip through your account. Your enrolment is
          pending until our team has checked and confirmed your payment. Once confirmed, the course
          is unlocked in your account.
        </p>
        <Bullets
          items={[
            {
              text: "We may accept or decline any enrolment, and we may ask for more proof of payment before unlocking a course.",
            },
            {
              text: "Uploading a slip that is false, altered, or belongs to someone else is a serious breach of these Terms and may lead to account termination and legal action.",
            },
            {
              text: "You must use the payment reference or details we provide so that we can match your payment to your enrolment. We are not responsible for delays caused by incorrect details or by your bank.",
            },
          ]}
        />
      </section>

      <section className="space-y-3">
        <SectionHeading id="prices-and-billing" index={4}>
          Prices &amp; Billing
        </SectionHeading>
        <p>
          Prices are shown in Sri Lankan Rupees (LKR). Prices, discounts, and promotions may change
          without notice. The price you pay is the price shown when you place your enrolment. Any
          bank charges or fees for transferring the money are your responsibility.
        </p>
        <p>
          Promotions may be governed by separate terms. If a promotion&apos;s terms conflict with
          these Terms, the promotion&apos;s terms apply to that promotion.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="refunds" index={5}>
          Refunds
        </SectionHeading>
        <p>
          Because course content becomes available as soon as your payment is confirmed, course
          fees are generally non-refundable once access has been unlocked. If something has gone
          wrong, for example you were charged twice, paid for the wrong course, or cannot access
          what you bought, please contact us and we will review your request fairly and individually.
          Nothing in these Terms limits any refund rights you have under applicable law.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="intellectual-property" index={6}>
          Intellectual Property
        </SectionHeading>
        <p>
          The Services, including all videos, lessons, notes, text, images, graphics, logos,
          trademarks, and the design and arrangement of the platform, are owned by Betasoft.lk, its
          teachers, or its licensors, and are protected by copyright and other intellectual
          property laws.
        </p>
        <p>
          When you enrol in a course, we give you a personal, non-exclusive, non-transferable,
          revocable licence to watch and use that course for your own non-commercial learning. You
          must not:
        </p>
        <Bullets
          items={[
            {
              text: "copy, record, download, screen-capture, reproduce, distribute, publicly display, or republish any lesson, video, or material;",
            },
            {
              text: "share, resell, or re-upload our content on other websites, social media, messaging groups, or file-sharing services;",
            },
            {
              text: "use our content to teach, tutor, or train others, or for any commercial purpose, without our prior written permission.",
            },
          ]}
        />
        <p>
          Betasoft.lk&apos;s name, logo, and slogans are our trademarks. You must not use them
          without our written permission. All rights not expressly granted are reserved.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="acceptable-use" index={7}>
          Acceptable Use
        </SectionHeading>
        <p>You may use the Services for lawful, learning-related purposes only. You must not:</p>
        <Bullets
          items={[
            { text: "use the Services for any unlawful or malicious purpose, or to break any law or regulation;" },
            { text: "harass, abuse, insult, threaten, defame, or discriminate against any teacher, staff member, or other learner;" },
            { text: "impersonate another person or provide false or misleading information;" },
            { text: "share your login, or attempt to access another person’s account or any part of the Services you have not paid for;" },
            { text: "upload or transmit viruses, malware, spam, or any harmful or illegal material;" },
            { text: "scrape, crawl, or collect information about other users or our content using automated means;" },
            { text: "interfere with, bypass, or test the security of the Services, including our video protection and payment confirmation systems." },
          ]}
        />
        <p>
          We may suspend, disable, or terminate your account without notice if we believe you have
          broken any part of these Terms.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="third-party-services" index={8}>
          Third-Party Services &amp; Links
        </SectionHeading>
        <p>
          The Services rely on third-party providers and may link to third-party websites or
          embed third-party functionality. For example, our lesson videos are played through
          YouTube&apos;s embedded player, and our platform is run on third-party hosting and email
          services.
        </p>
        <p>
          We do not control these third parties and are not responsible for their content,
          availability, policies, or practices. If you choose to use or visit them, you do so at
          your own risk and subject to their own terms. Please read their terms and privacy policies
          before you do.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="privacy-policy" index={9}>
          Privacy Policy
        </SectionHeading>
        <p>
          All personal information we collect through the Services is handled in accordance with our{" "}
          <Link
            href="/privacy"
            className="font-semibold text-[#1e3a2f] underline underline-offset-2 hover:text-[#f0492e]"
          >
            Privacy Policy
          </Link>
          . By using the Services, you confirm that you have read it.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="feedback" index={10}>
          Feedback &amp; Reviews
        </SectionHeading>
        <p>
          If you send us ideas, suggestions, questions, reviews, or other content
          (&quot;Feedback&quot;), you give us a perpetual, worldwide, royalty-free licence to use,
          reproduce, modify, publish, and display that Feedback to operate, improve, and promote the
          Services, including for marketing. We are not required to keep Feedback confidential, to
          pay for it, or to respond to it.
        </p>
        <p>
          You promise that your Feedback is yours to share, is accurate, and does not break the law
          or anyone&apos;s rights, and does not contain anything abusive, defamatory, obscene, or
          harmful. We may, but are not obliged to, monitor, edit, or remove any Feedback.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="errors-and-omissions" index={11}>
          Errors &amp; Omissions
        </SectionHeading>
        <p>
          The Services may sometimes contain typing errors, inaccuracies, or omissions about course
          descriptions, prices, lesson counts, offers, or availability. We may correct any such
          errors, update information, or cancel an enrolment if information was wrong, at any time
          and without prior notice. If we cancel a paid enrolment because of our own error, we will
          refund what you paid.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="termination" index={12}>
          Termination
        </SectionHeading>
        <p>
          You may stop using the Services at any time. We may suspend or terminate your account or
          access to all or part of the Services at any time, with or without notice, especially if
          you break these Terms. We will not refund fees where an account is terminated because of
          your breach.
        </p>
        <p>
          Sections that by their nature should continue after termination will continue to apply,
          including Intellectual Property, Feedback, Disclaimer of Warranties, Limitation of
          Liability, Indemnification, Severability, Governing Law, and Privacy Policy.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="disclaimer" index={13}>
          Disclaimer of Warranties
        </SectionHeading>
        <p>
          The Services and all content are provided for general educational purposes. We work hard
          on quality, but we do not promise that the content is complete, error-free, or suitable
          for your particular needs. We do not guarantee any exam result, grade, qualification, job,
          or other outcome from using our courses; your results depend on your own effort and
          circumstances.
        </p>
        <p className="text-[13px] font-medium uppercase leading-relaxed tracking-wide text-slate-500">
          Except as expressly stated by Betasoft.lk, the Services are provided &quot;as is&quot; and
          &quot;as available,&quot; without any warranties or conditions of any kind, either express
          or implied, including implied warranties of merchantability, fitness for a particular
          purpose, and non-infringement. We do not guarantee that the Services will be
          uninterrupted, timely, secure, or error-free, or that videos will always be available.
          Some places do not allow certain disclaimers, so parts of this section may not apply to
          you.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="limitation-of-liability" index={14}>
          Limitation of Liability
        </SectionHeading>
        <p className="text-[13px] font-medium uppercase leading-relaxed tracking-wide text-slate-500">
          To the fullest extent permitted by law, Betasoft.lk and its partners, directors, officers,
          employees, teachers, agents, contractors, service providers, and licensors will not be
          liable for any injury, loss, claim, or any direct, indirect, incidental, punitive,
          special, or consequential damages of any kind, including lost profits, lost revenue, lost
          savings, loss of data, or similar damages, whether in contract, tort (including
          negligence), strict liability, or otherwise, arising from your use of the Services or any
          content, even if we were told they were possible. Our total liability to you for any claim
          relating to the Services will not exceed the amount you paid to us for the course the
          claim relates to.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="indemnification" index={15}>
          Indemnification
        </SectionHeading>
        <p>
          You agree to indemnify and hold harmless Betasoft.lk and its affiliates, partners,
          officers, directors, employees, teachers, agents, contractors, and licensors from any
          losses, damages, liabilities, or claims, including reasonable legal fees, made by a third
          party due to or arising from (1) your breach of these Terms, (2) your violation of any law
          or the rights of a third party, or (3) your access to and use of the Services.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="severability" index={16}>
          Severability
        </SectionHeading>
        <p>
          If any provision of these Terms is found to be unlawful, void, or unenforceable, that
          provision will be enforced to the fullest extent permitted by law and the rest of these
          Terms will remain valid and enforceable.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="entire-agreement" index={17}>
          Entire Agreement
        </SectionHeading>
        <p>
          Our failure to exercise or enforce any right or provision of these Terms is not a waiver
          of that right or provision. These Terms, together with the policies referenced in them,
          are the entire agreement between you and us about the Services and replace any earlier
          agreements, communications, or proposals, whether oral or written.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="assignment" index={18}>
          Assignment
        </SectionHeading>
        <p>
          You may not transfer or assign these Terms or any of your rights or obligations under
          them without our prior written consent, and any attempt to do so is void. We may transfer
          or assign these Terms, and our rights and obligations under them, without notice to you.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="governing-law" index={19}>
          Governing Law
        </SectionHeading>
        <p>
          These Terms, and any separate agreements under which we provide you the Services, are
          governed by the laws of the Democratic Socialist Republic of Sri Lanka. You and
          Betasoft.lk agree to the exclusive jurisdiction of the courts of Sri Lanka for any dispute
          arising out of or relating to these Terms or the Services.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="changes" index={20}>
          Changes to Terms
        </SectionHeading>
        <p>
          You can always review the latest version of these Terms on this page. We may update,
          change, or replace any part of these Terms by posting the changes on our website, and we
          will update the &quot;Last updated&quot; date above. Where required by law, we will tell
          you about material changes. Your continued use of the Services after changes are posted
          means you accept them.
        </p>
      </section>

      <section className="space-y-3">
        <SectionHeading id="contact" index={21}>
          Contact Information
        </SectionHeading>
        <p>
          Questions about these Terms of Service can be sent to us at <EmailLink />.
        </p>
        <ContactTable />
      </section>
    </LegalShell>
  );
}
