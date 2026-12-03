import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { absoluteUrl } from "@/lib/site-url";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy – SayNow",
  },
  description:
    "Read SayNow's Privacy Policy explaining how we collect, use, and protect information on saynow.in, including cookies, AdSense, and grievance redressal.",
  alternates: {
    canonical: absoluteUrl("/privacy-policy"),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Privacy Policy – SayNow",
    description:
      "How SayNow collects, uses, and protects your information on saynow.in.",
    url: absoluteUrl("/privacy-policy"),
    siteName: "SayNow",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090a0f] text-zinc-100">
      <Navbar />

      <main className="flex-1 py-12 lg:py-16">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <header className="space-y-3 border-b border-white/10 pb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-950/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
              <Shield className="h-3.5 w-3.5" />
              <span>Legal &amp; Privacy</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="text-xs text-zinc-400">Last updated: 3 December 2026</p>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300 pt-2">
              This Privacy Policy explains how SayNow (“we”, “us”, “our”), operated
              by <strong className="text-white">Rishabh Loomba</strong>, collects,
              uses and protects information when you visit{" "}
              <span className="text-white">saynow.in</span> (the “Website”). By
              using the Website, you agree to this policy.
            </p>
          </header>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">
              1. Information we collect
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <h3 className="font-semibold text-white">
                a) Information you give us
              </h3>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>
                  <strong className="text-zinc-200">Poll votes:</strong> the
                  option you choose when you vote in a poll.
                </li>
                <li>
                  <strong className="text-zinc-200">
                    Comments / chat messages:
                  </strong>{" "}
                  any name or nickname and text you post.
                </li>
                <li>
                  <strong className="text-zinc-200">
                    Contact form and emails:
                  </strong>{" "}
                  your name, email address and message when you contact us.
                </li>
              </ul>

              <h3 className="font-semibold text-white pt-2">
                b) Information collected automatically
              </h3>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>
                  <strong className="text-zinc-200">Technical data:</strong> IP
                  address, browser type, device type, operating system, pages
                  visited, referring website and time of visit.
                </li>
                <li>
                  <strong className="text-zinc-200">Anti-fraud data:</strong> to
                  keep polls fair, we may use cookies, local storage, IP address
                  or device signals to limit duplicate voting and detect bots.
                </li>
                <li>
                  <strong className="text-zinc-200">
                    Cookies and similar technologies:
                  </strong>{" "}
                  see section 4.
                </li>
              </ul>

              <p>
                We do not ask for sensitive personal data such as passwords for
                other services, financial information, health records or religious
                or political affiliation linked to your identity. Poll votes are
                shown only as anonymous totals.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              2. How we use information
            </h2>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <li>To run polls, count votes and display anonymous results.</li>
              <li>To prevent duplicate voting, spam, abuse and fraud.</li>
              <li>To reply to your messages and requests.</li>
              <li>
                To understand how visitors use the Website and improve our
                content.
              </li>
              <li>
                To show advertising that helps keep SayNow free (see section 4).
              </li>
              <li>To comply with legal obligations.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              3. Sharing of information
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              We do not sell your personal information. We share information only:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <li>
                With service providers that help us run the Website (for example
                hosting, database, image hosting such as Cloudinary, and
                analytics), under appropriate confidentiality terms.
              </li>
              <li>
                With advertising partners such as Google, as described below.
              </li>
              <li>
                When required by law, court order or a lawful request by
                government authorities, or to protect the rights and safety of our
                users and the Website.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              4. Cookies, advertising and Google AdSense
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <p>
                Cookies are small text files stored on your device. We use cookies
                to remember your preferences, limit duplicate votes, measure
                traffic and serve advertising.
              </p>
              <p>
                Third-party vendors, including Google, use cookies to serve ads
                based on your prior visits to this Website or other websites.
              </p>
              <p>
                Google&apos;s use of advertising cookies enables it and its partners
                to serve ads to you based on your visits to this site and/or other
                sites on the Internet.
              </p>
              <p>
                You may opt out of personalised advertising by visiting Google{" "}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-400 hover:text-rose-300 underline"
                >
                  Ads Settings
                </a>
                . You can also opt out of some third-party vendors&apos; use of
                cookies for personalised advertising at{" "}
                <a
                  href="https://www.aboutads.info/choices"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-400 hover:text-rose-300 underline"
                >
                  www.aboutads.info
                </a>
                .
              </p>
              <p>
                To learn how Google uses information from sites that use its
                services, visit{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-400 hover:text-rose-300 underline"
                >
                  How Google uses data when you use our partners&apos; sites or
                  apps
                </a>
                .
              </p>
              <p>
                You can block or delete cookies in your browser settings. Some
                features, such as duplicate-vote protection, may not work properly
                without cookies.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">5. Data retention</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              We keep anonymous poll results for as long as the poll is
              published. Contact messages are kept for up to 24 months. Technical
              logs are kept for a limited period for security and then deleted or
              anonymised.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">6. Data security</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              We use reasonable technical and organisational measures, such as
              encrypted (HTTPS) connections and access controls, to protect
              information. No method of transmission over the Internet is 100%
              secure, so we cannot guarantee absolute security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">7. Your rights</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Under applicable Indian law, including the Information Technology
              Act, 2000 and the Digital Personal Data Protection Act, 2023, you may
              ask us to:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <li>access the personal data we hold about you;</li>
              <li>correct or update inaccurate data;</li>
              <li>
                delete your personal data, such as a comment or contact message;
              </li>
              <li>withdraw consent where processing is based on consent.</li>
            </ul>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              To make a request, email{" "}
              <a
                href="mailto:info@saynow.in"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                info@saynow.in
              </a>
              . We will respond within a reasonable time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              8. Children&apos;s privacy
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              SayNow is intended for users aged 18 and above. We do not knowingly
              collect personal data from children. If you believe a child has
              given us personal data, contact us and we will delete it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              9. Third-party links
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Our articles link to news outlets, government websites and other
              sources. We are not responsible for the privacy practices or content
              of those websites.
            </p>
          </section>

          <section
            id="grievance"
            className="rounded-xl border border-white/10 bg-[#10121a] p-6 space-y-3 scroll-mt-24"
          >
            <h2 className="text-xl font-bold text-white">
              10. Grievance Officer
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              In accordance with the Information Technology Act, 2000 and the
              rules made under it, the Grievance Officer for SayNow is:
            </p>
            <div className="space-y-1 text-sm text-zinc-200">
              <p>
                <strong>Name:</strong> Rishabh Loomba
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:info@saynow.in"
                  className="text-rose-400 hover:text-rose-300 underline"
                >
                  info@saynow.in
                </a>
              </p>
              <p>
                <strong>Phone:</strong> +91 85590 25075
              </p>
              <p>
                <strong>Address:</strong> 47B, Har Gobind Avenue, Sher Shah Suri
                Road, Amritsar, Punjab, India
              </p>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400">
              We will acknowledge complaints within 24 hours and aim to resolve
              them within 15 days.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              11. Changes to this policy
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              We may update this Privacy Policy from time to time. The “Last
              updated” date at the top shows when it was last changed. Continued
              use of the Website after changes means you accept the updated
              policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">12. Contact</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Questions about this policy? Email{" "}
              <a
                href="mailto:info@saynow.in"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                info@saynow.in
              </a>{" "}
              or visit our{" "}
              <Link
                href="/contact-us"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}

