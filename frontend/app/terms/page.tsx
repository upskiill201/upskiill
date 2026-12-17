import type { Metadata } from "next";
import styles from "./terms.module.css";

export const metadata: Metadata = {
  title: "Terms of Service | Teyro",
  description: "The terms for using Teyro, the gamified app for learning coding, AI and money skills.",
  alternates: { canonical: "/terms" },
};

export default function TermsOfService(){
  return (
    <main className={styles.container}>
      <h1>Terms of Service</h1>
      <p className={styles.meta}>
        Last updated: April 18, 2026 &nbsp;|&nbsp; Applies to:{" "}
        <a
          href="https://teyro.app"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://teyro.app
        </a>
      </p>

      <section>
        <h2>Acceptance of Terms</h2>
        <p>
          By accessing or using https://teyro.app (the "Service") operated by
          Teyro.app ("we," "us," or "our"), you agree to be bound by these
          Terms of Service ("Terms"). If you disagree with any part of these
          terms, you may not access the Service.
        </p>
      </section>

      <section>
        <h2>Description of Service</h2>
        <p>
          Teyro.app provides Online Course services through our platform. The
          Service is provided on a One-time purchase basis. We reserve the right
          to modify, suspend, or discontinue the Service at any time with or
          without notice.
        </p>
      </section>

      <section>
        <h2>User Accounts</h2>
        <p>
          When you create an account with us, you must provide accurate,
          complete, and current information. You are responsible for:
        </p>
        <ul>
          <li>Maintaining the confidentiality of your account credentials</li>
          <li>All activities that occur under your account</li>
          <li>
            Notifying us immediately of any unauthorized use of your account
          </li>
        </ul>
        <p>We reserve the right to terminate accounts that violate these Terms.</p>
      </section>

      <section>
        <h2>Age Requirements</h2>
        <p>
          You must be at least 13 years old to use this Service. By using the
          Service, you represent that you meet this age requirement. If we
          become aware that a user does not meet this requirement, we will
          terminate their account.
        </p>
      </section>

      <section>
        <h2>Intellectual Property</h2>
        <p>
          The Service and its original content, features, and functionality are
          and will remain the exclusive property of Teyro.app and its
          licensors. Our trademarks and trade dress may not be used in
          connection with any product or service without the prior written
          consent of Teyro.app.
        </p>
        <p>
          User-generated content remains the property of the user, but you
          grant Teyro.app a non-exclusive, royalty-free license to use,
          display, and distribute such content in connection with the Service.
        </p>
      </section>

      <section>
        <h2>Prohibited Uses</h2>
        <p>You agree not to use the Service:</p>
        <ul>
          <li>In any way that violates applicable laws or regulations</li>
          <li>To transmit unsolicited commercial communications (spam)</li>
          <li>To impersonate any person or entity</li>
          <li>
            To engage in any conduct that restricts or inhibits others' use of
            the Service
          </li>
          <li>
            To attempt to gain unauthorized access to any part of the Service
          </li>
          <li>
            To use automated scripts to collect information from or interact
            with the Service
          </li>
          <li>To upload or transmit viruses or other malicious code</li>
        </ul>
      </section>

      <section>
        <h2>Disclaimer of Warranties</h2>
        <p>
          The Service is provided on an "AS IS" and "AS AVAILABLE" basis
          without any warranties of any kind, whether express or implied.
          Teyro.app expressly disclaims all warranties, including but not
          limited to implied warranties of merchantability, fitness for a
          particular purpose, and non-infringement.
        </p>
        <p>
          We do not warrant that: (a) the Service will function uninterrupted
          or error-free; (b) defects will be corrected; (c) the Service is free
          of viruses or other harmful components.
        </p>
      </section>

      <section>
        <h2>Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, Teyro.app shall
          not be liable for any indirect, incidental, special, consequential,
          or punitive damages, including but not limited to loss of profits,
          data, goodwill, or other intangible losses, resulting from your use
          of or inability to use the Service.
        </p>
        <p>
          In no event shall Teyro.app's total liability to you exceed the
          greater of one hundred dollars ($100) or the amounts paid by you to
          Teyro.app in the past twelve months.
        </p>
      </section>

      <section>
        <h2>Governing Law</h2>
        <p>
          These Terms shall be governed and construed in accordance with the
          laws of Cameroon, without regard to its conflict of law provisions.
        </p>
        <p>
          Any disputes arising under these Terms will be resolved through
          binding arbitration in Cameroon, except that either party may seek
          injunctive relief in any court of competent jurisdiction.
        </p>
      </section>

      <section>
        <h2>Changes to Terms</h2>
        <p>
          We reserve the right to modify these Terms at any time. We will
          notify users of material changes by posting the updated Terms on this
          page with a new effective date. Your continued use of the Service
          after changes are posted constitutes acceptance of the revised Terms.
        </p>
      </section>

      <section>
        <h2>Contact Us</h2>
        <p>
          If you have questions about these Terms, please contact us at{" "}
          <a href="mailto:support@teyro.app">support@teyro.app</a> or visit{" "}
          <a
            href="https://teyro.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://teyro.app
          </a>
          .
        </p>
      </section>
    </main>
  );
}

    
