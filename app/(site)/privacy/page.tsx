import type { Metadata } from "next";
import {
  Bullets,
  ContactTable,
  EmailLink,
  LegalShell,
  SectionHeading,
  SubHeading,
} from "@/components/legal-ui";

export const metadata: Metadata = {
  title: "Privacy Policy | Betasoft.lk",
  description: "How Betasoft.lk collects, uses and protects your personal information.",
};

const sections = [
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "how-we-use-information", title: "How We Use Information" },
  { id: "payments", title: "Payments & Payment Slips" },
  { id: "cookies", title: "Cookies & Log Files" },
  { id: "third-party-services", title: "Third-Party Services" },
  { id: "data-security", title: "Data Retention & Security" },
  { id: "your-rights", title: "Your Data Rights" },
  { id: "minors", title: "Protection of Minors" },
  { id: "changes", title: "Changes to This Policy" },
  { id: "contact", title: "Contact Us" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalShell
      title="Privacy Policy for Betasoft.lk"
      updated="December 23, 2026"
      sections={sections}
      intro={
        <>
          <p>
            Welcome to Betasoft.lk. Your privacy and the security of your personal information are
            important to us. This Privacy Policy explains how Betasoft.lk (&quot;we,&quot;
            &quot;us,&quot; or &quot;our&quot;) collects, uses, protects, and discloses information
            gathered through our website and learning platform.
          </p>
          <p>
            By accessing or using our website, creating an account, or purchasing a course, you
            consent to the data practices described in this policy.
          </p>
        </>
      }
    >
          <section className="space-y-3">
            <SectionHeading id="information-we-collect" index={1}>
              Information We Collect
            </SectionHeading>
            <p>
              We collect information to deliver our courses, manage your account, confirm payments,
              and improve your learning experience.
            </p>

            <SubHeading>A. Information provided directly by you</SubHeading>
            <Bullets
              items={[
                {
                  label: "Account data",
                  text: "Your name, email address, and password when you join Betasoft.lk. Passwords are stored only in encrypted (hashed) form; we cannot read them.",
                },
                {
                  label: "Payment data",
                  text: "The course you are buying, the amount, and the bank payment slip you upload so we can confirm your enrolment.",
                },
                {
                  label: "Communication data",
                  text: "Messages, feedback, or attachments you send to our team by email or through our contact form.",
                },
              ]}
            />

            <SubHeading>B. Information generated while you learn</SubHeading>
            <Bullets
              items={[
                {
                  label: "Learning activity",
                  text: "The courses you enrol in, the lessons and videos you watch, your watch time and your progress, so we can show your progress and let you continue where you left off.",
                },
              ]}
            />

            <SubHeading>C. Automatically collected information</SubHeading>
            <Bullets
              items={[
                {
                  label: "Technical device data",
                  text: "IP address, browser type, operating system, and internet service provider.",
                },
                {
                  label: "Usage data",
                  text: "Date and time stamps, referring and exit pages, and the pages you interact with.",
                },
              ]}
            />
          </section>

          <section className="space-y-3">
            <SectionHeading id="how-we-use-information" index={2}>
              How We Use Your Information
            </SectionHeading>
            <p>
              We process personal information to perform our agreement with you, to meet legal
              obligations, and for our legitimate business interests.
            </p>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#e5e7eb]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1e3a2f] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Purpose</th>
                    <th className="px-4 py-3 font-semibold">What we do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e7eb]">
                  {[
                    [
                      "Service delivery",
                      "Creating your account, enrolling you in courses, and giving you access to lessons and videos.",
                    ],
                    [
                      "Payment confirmation",
                      "Checking uploaded bank slips and unlocking your course once payment is confirmed.",
                    ],
                    [
                      "Customer support",
                      "Responding to your questions and resolving account or payment issues.",
                    ],
                    [
                      "Learning progress",
                      "Tracking the lessons you have completed and your viewing progress.",
                    ],
                    [
                      "Site improvement",
                      "Understanding how the platform is used so we can fix problems and improve it.",
                    ],
                    [
                      "Account emails",
                      "Sending essential messages such as password-reset links and payment updates.",
                    ],
                    [
                      "Security",
                      "Protecting accounts, preventing fraud and abuse, and keeping our systems safe.",
                    ],
                  ].map(([purpose, action]) => (
                    <tr key={purpose} className="align-top">
                      <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-800">
                        {purpose}
                      </td>
                      <td className="px-4 py-3">{action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeading id="payments" index={3}>
              Payments &amp; Payment Slips
            </SectionHeading>
            <p>
              Courses on Betasoft.lk are paid for by bank transfer. We do not collect or store your
              debit or credit card details on this website.
            </p>
            <Bullets
              items={[
                {
                  text: "Payment slips you upload are stored privately. They can be viewed only by you and by authorised Betasoft.lk staff who confirm payments.",
                },
                {
                  text: "Slips are never published and are not accessible through a public link.",
                },
              ]}
            />
          </section>

          <section className="space-y-3">
            <SectionHeading id="cookies" index={4}>
              Cookies &amp; Log Files
            </SectionHeading>

            <SubHeading>Log files</SubHeading>
            <p>
              Like most websites, we use standard server log files. These record technical
              information such as IP addresses and timestamps solely for server security,
              troubleshooting, and traffic analysis.
            </p>

            <SubHeading>Cookies and local storage</SubHeading>
            <p>We use a small number of cookies that the site needs to work:</p>
            <Bullets
              items={[
                {
                  label: "Session cookie",
                  text: "Keeps you signed in while you use the platform. If you choose “Remember me”, you stay signed in for longer on that device.",
                },
                {
                  label: "Security cookie",
                  text: "Protects your account from cross-site request forgery.",
                },
              ]}
            />
            <p>
              You can clear or block cookies in your browser settings. Blocking the session and
              security cookies will prevent you from signing in.
            </p>
          </section>

          <section className="space-y-3">
            <SectionHeading id="third-party-services" index={5}>
              Third-Party Services
            </SectionHeading>
            <p>
              We work with trusted service providers to run Betasoft.lk. They receive only the
              information needed to provide their service.
            </p>
            <Bullets
              items={[
                {
                  label: "Hosting & infrastructure",
                  text: "Our servers and databases are operated by hosting providers that store and process data on our behalf.",
                },
                {
                  label: "Email delivery",
                  text: "Account emails, such as password-reset messages, are sent through an email service provider.",
                },
                {
                  label: "Video playback",
                  text: "Lesson videos are streamed through YouTube’s embedded player. When a video plays, YouTube (Google) may receive technical information such as your IP address and set its own cookies, under Google’s privacy policy.",
                },
              ]}
            />
            <p>
              We do not sell your personal information. We do not control third-party websites or
              services, and this policy does not apply to them; please read their own privacy
              policies.
            </p>
          </section>

          <section className="space-y-3">
            <SectionHeading id="data-security" index={6}>
              Data Retention &amp; Security
            </SectionHeading>
            <p>
              We use reasonable technical and organisational measures to protect your information,
              including encrypted password storage, secure (HTTPS) connections, restricted access to
              payment slips, and access controls for our staff.
            </p>
            <p>
              We keep your information for as long as your account is active and as needed to provide
              our services, resolve disputes, and meet legal or accounting obligations. You can ask
              us to delete your account and personal data at any time (see section 7). No method of
              transmission or storage is completely secure, so we cannot guarantee absolute security.
            </p>
          </section>

          <section className="space-y-3">
            <SectionHeading id="your-rights" index={7}>
              Your Data Rights
            </SectionHeading>
            <p>
              We respect your privacy rights, including those under Sri Lanka&apos;s Personal Data
              Protection Act, No. 9 of 2022, and, where they apply to you, other data-protection laws
              such as the GDPR and CCPA. You may ask us to:
            </p>
            <Bullets
              items={[
                {
                  label: "Access",
                  text: "Provide a copy of the personal data we hold about you.",
                },
                {
                  label: "Correction",
                  text: "Correct inaccurate or incomplete information.",
                },
                {
                  label: "Deletion",
                  text: "Delete your personal data, subject to records we must keep by law.",
                },
                {
                  label: "Restriction & objection",
                  text: "Limit or stop certain processing of your data.",
                },
                {
                  label: "Portability",
                  text: "Send your data to you in a commonly used format.",
                },
              ]}
            />
            <p>
              To make a request, email us at{" "}
              <EmailLink />
              . We will verify your identity and respond within 30 days.
            </p>
          </section>

          <section className="space-y-3">
            <SectionHeading id="minors" index={8}>
              Protection of Minors
            </SectionHeading>
            <p>
              Protecting children online is important to us. Betasoft.lk does not knowingly collect
              personal information from children under 13 without the consent of a parent or
              guardian.
            </p>
            <p>
              If you believe a child has provided personal information without such consent, please
              contact us immediately. We will take prompt action to verify and permanently remove the
              information.
            </p>
          </section>

          <section className="space-y-3">
            <SectionHeading id="changes" index={9}>
              Changes to This Policy
            </SectionHeading>
            <p>
              We may update this Privacy Policy from time to time. When we do, we will change the
              &quot;Last updated&quot; date at the top of this page. Please review it regularly.
              Continued use of Betasoft.lk after a change means you accept the updated policy.
            </p>
          </section>

          <section className="space-y-3">
            <SectionHeading id="contact" index={10}>
              Contact Us
            </SectionHeading>
            <p>
              If you have questions, need more information, or wish to exercise your data privacy
              rights, please reach out to our team:
            </p>

            <ContactTable />
          </section>
    </LegalShell>
  );
}
