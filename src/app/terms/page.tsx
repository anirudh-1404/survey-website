import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { absoluteUrl } from "@/lib/site-url";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Terms of Use – SayNow",
  },
  description:
    "Terms of Use governing access to and participation in polls, live chats, and editorial content on saynow.in.",
  alternates: {
    canonical: absoluteUrl("/terms"),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Terms of Use – SayNow",
    description:
      "Rules and guidelines for participating in polls and discussions on SayNow.",
    url: absoluteUrl("/terms"),
    siteName: "SayNow",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090a0f] text-zinc-100">
      <Navbar />

      <main className="flex-1 py-12 lg:py-16">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <header className="space-y-3 border-b border-white/10 pb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-950/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
              <FileText className="h-3.5 w-3.5" />
              <span>Legal</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Terms of Use
            </h1>
            <p className="text-xs text-zinc-400">Last updated: 3 December 2026</p>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300 pt-2">
              Welcome to SayNow. These Terms of Use (“Terms”) govern your use of{" "}
              <span className="text-white">saynow.in</span> (the “Website”),
              operated by <strong className="text-white">Rishabh Loomba</strong>.
              By accessing or using the Website, you agree to these Terms. If you
              do not agree, please do not use the Website.
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">1. Eligibility</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              You must be at least 18 years old to vote in polls or post comments
              on SayNow.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">2. Using our polls</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <li>
                Vote only once per poll. Do not use bots, scripts, VPN switching,
                multiple devices or any other method to manipulate results.
              </li>
              <li>
                We may remove votes or block access where we detect manipulation,
                without notice.
              </li>
              <li>
                Poll results reflect the views of participating users only. They
                are not scientific surveys and must not be presented as official,
                representative or predictive results.
              </li>
              <li>
                If you share or quote our poll results, you must clearly state
                that they come from an open online poll on SayNow and include a
                link to the poll.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              3. Comments and user content
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              When you post comments or chat messages, you agree not to post
              content that:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <li>
                is abusive, threatening, defamatory, obscene or harassing;
              </li>
              <li>
                promotes hatred or violence against any person, community, caste,
                religion, gender or group;
              </li>
              <li>
                is false or misleading, or impersonates another person;
              </li>
              <li>infringes copyright or other rights;</li>
              <li>contains spam, advertising or malicious links;</li>
              <li>is unlawful under Indian law.</li>
            </ul>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              You remain responsible for what you post. By posting, you grant
              SayNow a non-exclusive, royalty-free licence to display, moderate
              and remove your content on the Website. We may remove any content
              and suspend access at our discretion.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">4. Our content</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              The articles, poll questions, design, logo and other original
              material on SayNow are owned by or licensed to SayNow. You may share
              links and short quotes with credit to SayNow. You may not copy or
              republish full articles without written permission. Some images are
              sourced from Wikimedia Commons or other licensed sources and remain
              subject to their own licences.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">
              5. Accuracy and no professional advice
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              We try to keep our content accurate and up to date, but news
              changes quickly and errors can happen. Content on SayNow is for
              general information only. It is not legal, financial, investment,
              medical or other professional advice. See our{" "}
              <Link
                href="/disclaimer"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                Disclaimer
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">
              6. Third-party links and advertising
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              The Website contains links to other websites and displays
              advertisements, including through Google AdSense. We do not control
              and are not responsible for third-party websites, products or
              advertisements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">
              7. Limitation of liability
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              The Website is provided “as is” and “as available”. To the maximum
              extent permitted by law, SayNow and its operators are not liable for
              any indirect, incidental or consequential loss arising from your use
              of the Website or reliance on its content.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">
              8. Changes to the Website and these Terms
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              We may change, suspend or discontinue any part of the Website, and
              may update these Terms at any time. The “Last updated” date shows
              the latest version. Continued use means you accept the updated
              Terms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">9. Governing law</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              These Terms are governed by the laws of India. Courts at{" "}
              <strong className="text-white">Amritsar, Punjab</strong> shall have
              exclusive jurisdiction over any dispute.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">10. Contact</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Questions about these Terms? Email{" "}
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

