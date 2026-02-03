import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Content Creative Co",
  description:
    "Privacy Policy for Content Creative Co - Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicy() {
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
          Privacy Policy
        </h1>
        <p className="text-stone-600 mb-12">Last updated: {lastUpdated}</p>

        <div className="prose prose-stone prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              1. Introduction
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Content Creative Co (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
              &ldquo;us&rdquo;) is committed to protecting your privacy. This
              Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you visit our website
              contentcreativeco.com, use our content creation and writing
              services, or engage with us in any other way.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              2. Information We Collect
            </h2>
            <h3 className="text-xl font-semibold text-stone-800 mb-3">
              Personal Information
            </h3>
            <p className="text-stone-600 leading-relaxed mb-4">
              When you interact with our content agency services, we may collect
              the following personal information:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-2 mb-4">
              <li>
                Name and contact information (email address, phone number)
              </li>
              <li>Company name and business information</li>
              <li>
                Project details and content requirements you share with us
              </li>
              <li>Payment and billing information</li>
              <li>Communications and correspondence with our team</li>
            </ul>

            <h3 className="text-xl font-semibold text-stone-800 mb-3">
              Automatically Collected Information
            </h3>
            <p className="text-stone-600 leading-relaxed mb-4">
              When you visit our website, we may automatically collect:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-2">
              <li>IP address and device information</li>
              <li>Browser type and operating system</li>
              <li>Pages visited and time spent on our site</li>
              <li>Referring website addresses</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              3. How We Use Your Information
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-2">
              <li>Provide our content writing and creative services to you</li>
              <li>Process your inquiries and waitlist submissions</li>
              <li>Send you updates about our services and projects</li>
              <li>Improve our website and service offerings</li>
              <li>Comply with legal obligations</li>
              <li>Protect our rights and prevent fraud</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              4. Information Sharing
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              We do not sell your personal information. We may share your
              information with:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-2">
              <li>
                Service providers who assist in our content operations (hosting,
                email, payment processing)
              </li>
              <li>Professional advisors (lawyers, accountants) as needed</li>
              <li>
                Law enforcement or regulatory agencies when required by law
              </li>
              <li>Business partners with your explicit consent</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              5. Data Security
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction. However, no method of
              transmission over the Internet is 100% secure, and we cannot
              guarantee absolute security.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              6. Your Rights
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              Depending on your location, you may have the right to:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to or restrict certain processing</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              7. Cookies and Tracking
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We use cookies and similar tracking technologies to enhance your
              browsing experience, analyze site traffic, and understand where
              our visitors come from. You can control cookies through your
              browser settings.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              8. Third-Party Links
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Our website may contain links to third-party websites. We are not
              responsible for the privacy practices of these sites. We encourage
              you to read the privacy policies of any linked websites you visit.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              9. Children&apos;s Privacy
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Our services are not directed to individuals under the age of 18.
              We do not knowingly collect personal information from children. If
              you believe we have collected information from a child, please
              contact us immediately.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              10. Changes to This Policy
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We may update this Privacy Policy from time to time. We will
              notify you of any material changes by posting the new policy on
              this page and updating the &ldquo;Last updated&rdquo; date.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              11. Contact Us
            </h2>
            <p className="text-stone-600 leading-relaxed">
              If you have questions about this Privacy Policy or our privacy
              practices, please contact us at:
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
