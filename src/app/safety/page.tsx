import type { Metadata } from "next";
import LegalPageLayout from "@/components/layouts/LegalPageLayout";
import { pageMetadata } from "@/lib/pageMetadata";
import { CONTACT_INBOX } from "@/lib/links";

export const metadata: Metadata = pageMetadata({
  title: "Safety & AI Verification",
  description:
    "How Drift uses AI to verify completed tasks, the limits of that verification, how appeals work, and how to stay safe.",
  path: "/safety",
});

const sections = [
  { id: "how-ai-works", title: "How It Works" },
  { id: "ai-limits", title: "AI Can Make Mistakes" },
  { id: "sensitive-info", title: "Sensitive Information" },
  { id: "not-professional", title: "Not Professional Help" },
  { id: "appeals", title: "Appeals & Support" },
];

const SafetyPage = () => (
  <LegalPageLayout
    title="Safety & AI Verification"
    intro="A plain explanation of how AI helps verify tasks — and where its limits are."
    lastUpdated="December 25, 2026"
    sections={sections}
  >
    <section id="how-ai-works">
      <h2>How AI Verification Works</h2>
      <p>
        On personal accounts, Drift uses AI to check that a task was done. It is
        never used for children&apos;s accounts, where a parent decides. In
        short:
      </p>
      <ul>
        <li>
          <strong>You show what you did</strong> — a recording of yourself
          working, a photo, a short video, or a written note
        </li>
        <li>
          <strong>AI reviews it</strong> — a few still pictures (never the whole
          video) or your note are checked against the task
        </li>
        <li>
          <strong>You get an answer</strong> — accepted, or a reason why not, so
          you can try again
        </li>
        <li>
          <strong>We don&apos;t keep the pictures</strong> — only the result and
          a short description. See our{" "}
          <a href="/privacy#ai-verification">privacy policy</a>
        </li>
      </ul>
    </section>

    <section id="ai-limits">
      <h2>AI Can Make Mistakes</h2>
      <p>AI is powerful but imperfect. It can misread context or miss genuine work. That&apos;s why:</p>
      <ul>
        <li>
          <strong>We allow appeals.</strong> Disagree? Contact support for a
          manual review.
        </li>
        <li>
          <strong>You can try again</strong> with a clearer photo or a short
          note.
        </li>
      </ul>
    </section>

    <section id="sensitive-info">
      <h2>Don&apos;t Submit Sensitive Information</h2>
      <p>Be thoughtful about task proof. Please don&apos;t include:</p>
      <ul>
        <li>
          <strong>Financial info</strong> — bank accounts, cards, or payment
          details
        </li>
        <li>
          <strong>Medical records</strong> — health information or prescriptions
        </li>
        <li>
          <strong>Personal documents</strong> — IDs, passports, or private
          addresses
        </li>
        <li>
          <strong>Other people</strong> — keep friends, family and classmates out
          of your recordings and photos
        </li>
      </ul>
      <p>
        If you accidentally submit something sensitive, contact support and
        we&apos;ll delete it.
      </p>
    </section>

    <section id="not-professional">
      <h2>Not a Substitute for Professional Help</h2>
      <p>
        Drift is a tool for building better digital habits. It is{" "}
        <strong>not</strong> a replacement for professional help. Do not rely on
        Drift for:
      </p>
      <ul>
        <li>
          <strong>Mental health support</strong> — see a therapist or counselor
        </li>
        <li>
          <strong>Medical advice</strong> — see a doctor
        </li>
        <li>
          <strong>Emergencies</strong> — call your local emergency number
        </li>
        <li>
          <strong>Addiction recovery</strong> — seek professional treatment
        </li>
      </ul>
      <p>
        If you&apos;re struggling, please reach out to someone you trust or a
        professional. Drift can support your journey, but it can&apos;t replace
        real help.
      </p>
    </section>

    <section id="appeals">
      <h2>Appeals and Support</h2>
      <p>
        If you disagree with a verification decision or have a safety concern,
        email{" "}
        <a href={`mailto:${CONTACT_INBOX}`}>{CONTACT_INBOX}</a>.
        We review appeals manually and take your feedback seriously.
      </p>
    </section>
  </LegalPageLayout>
);

export default SafetyPage;
