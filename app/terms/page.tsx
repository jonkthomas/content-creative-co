import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Content Creative Co",
  description:
    "Terms of Service for Content Creative Co - The terms and conditions governing your use of our content creation services.",
};

export default function TermsOfService() {
  const currentYear = new Date().getFullYear();
  const lastUpdated = "January 26, 2026";

  return (
    <main className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-stone-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-stone-900">
                Content Creative Co
              </span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
          Terms of Service
        </h1>
        <p className="text-stone-600 mb-12">Last updated: {lastUpdated}</p>

        <div className="prose prose-stone prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-stone-600 leading-relaxed">
              By accessing or using the Content Creative Co website
              (contentcreativeco.com) and our content creation services, you
              agree to be bound by these Terms of Service. If you do not agree
              to these terms, please do not use our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              2. Description of Services
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              Content Creative Co provides professional content creation and
              writing services including but not limited to:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-2">
              <li>Blog writing and article creation</li>
              <li>Technical content and documentation</li>
              <li>SEO-optimized copywriting</li>
              <li>Brand storytelling and narrative development</li>
              <li>Content strategy and editorial planning</li>
              <li>Thought leadership and industry insights</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              3. Client Responsibilities
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              As a client, you agree to:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-2">
              <li>
                Provide accurate and complete information about your content
                needs and brand guidelines
              </li>
              <li>
                Respond to communications and requests for feedback in a timely
                manner
              </li>
              <li>
                Ensure you have the rights to any materials you provide to us
              </li>
              <li>Use the delivered content in accordance with agreed terms</li>
              <li>Make payments as agreed in your service contract</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              4. Intellectual Property
            </h2>
            <h3 className="text-xl font-semibold text-stone-800 mb-3">
              Content Ownership
            </h3>
            <p className="text-stone-600 leading-relaxed mb-4">
              Upon full payment, you will own all rights to the final delivered
              content. Until payment is received, Content Creative Co retains
              all rights to the work produced.
            </p>

            <h3 className="text-xl font-semibold text-stone-800 mb-3">
              Portfolio Rights
            </h3>
            <p className="text-stone-600 leading-relaxed">
              We reserve the right to display non-confidential work in our
              portfolio and case studies, unless otherwise agreed in writing.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              5. Revisions and Satisfaction Guarantee
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              We are committed to your satisfaction. Our revision policy
              includes:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-2">
              <li>Revisions as specified in your service agreement</li>
              <li>Clear communication of feedback and requested changes</li>
              <li>
                100% satisfaction guarantee - we&apos;ll work with you until
                you&apos;re happy with the result
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              6. Payment Terms
            </h2>
            <ul className="list-disc list-inside text-stone-600 space-y-2">
              <li>
                Payment terms are specified in individual service agreements
              </li>
              <li>
                Late payments may incur additional fees as specified in your
                contract
              </li>
              <li>
                Refunds are handled on a case-by-case basis according to our
                satisfaction guarantee
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              7. Confidentiality
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We treat all client information as confidential. We will not
              disclose your business information, content strategies, or
              proprietary materials to third parties without your express
              consent, except as required by law.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              8. Limitation of Liability
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Content Creative Co shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages resulting
              from your use of our services. Our total liability shall not
              exceed the amount paid for the specific services giving rise to
              the claim.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              9. Indemnification
            </h2>
            <p className="text-stone-600 leading-relaxed">
              You agree to indemnify and hold Content Creative Co harmless from
              any claims, losses, or damages arising from your use of our
              content, your breach of these terms, or your violation of any
              third-party rights.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              10. Termination
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Either party may terminate services with written notice as
              specified in individual service agreements. Upon termination, you
              will be responsible for payment of all work completed up to the
              termination date.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              11. Modifications
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We reserve the right to modify these Terms of Service at any time.
              Changes will be effective immediately upon posting to our website.
              Your continued use of our services constitutes acceptance of any
              modifications.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              12. Governing Law
            </h2>
            <p className="text-stone-600 leading-relaxed">
              These Terms of Service shall be governed by and construed in
              accordance with the laws of the United States, without regard to
              conflict of law principles.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              13. Contact Information
            </h2>
            <p className="text-stone-600 leading-relaxed">
              For questions about these Terms of Service, please contact us:
            </p>
            <div className="mt-4 p-6 bg-white rounded-2xl border border-stone-200">
              <p className="text-stone-900 font-semibold">
                Content Creative Co
              </p>
              <p className="text-stone-600">
                Email: hello@contentcreativeco.com
              </p>
              <p className="text-stone-600">Website: contentcreativeco.com</p>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-stone-900 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-stone-400">
            &copy; {currentYear} Content Creative Co. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
