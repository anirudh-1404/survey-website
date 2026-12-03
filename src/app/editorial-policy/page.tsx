import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { absoluteUrl } from "@/lib/site-url";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Editorial Policy & Polling Methodology – SayNow",
  },
  description:
    "How SayNow chooses topics, writes balanced articles, designs fair online polls, and corrects factual errors.",
  alternates: {
    canonical: absoluteUrl("/editorial-policy"),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Editorial Policy & Polling Methodology – SayNow",
    description:
      "Learn how SayNow ensures editorial independence, fair polling methodology, and prompt corrections.",
    url: absoluteUrl("/editorial-policy"),
    siteName: "SayNow",
    type: "website",
  },
};

export default function EditorialPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090a0f] text-zinc-100">
      <Navbar />

      <main className="flex-1 py-12 lg:py-16">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <header className="space-y-3 border-b border-white/10 pb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-950/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Standards &amp; Integrity</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Editorial Policy &amp; Polling Methodology
            </h1>
            <p className="text-xs text-zinc-400">Last updated: 3 December 2026</p>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300 pt-2">
              This page explains how SayNow chooses topics, writes articles,
              designs polls and corrects mistakes. Our aim is to be useful, fair
              and transparent.
            </p>
          </header>

          {/* 1. Editorial standards */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              1. Editorial standards
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <li>
                <strong className="text-white">Independence:</strong> no political
                party, government, advertiser or sponsor decides what we publish.
                Advertising is kept separate from editorial decisions.
              </li>
              <li>
                <strong className="text-white">Balance:</strong> on political and
                contested issues we present the main arguments of all relevant
                sides and avoid loaded language.
              </li>
              <li>
                <strong className="text-white">Sourcing:</strong> facts are
                checked against reliable sources such as official documents,
                government websites, court records and established news
                organisations. Every article lists its sources at the end.
              </li>
              <li>
                <strong className="text-white">Clarity about time:</strong>{" "}
                articles on live events say what time they reflect, e.g. “as of
                11 AM, before the vote”, and are updated or followed up once
                results are confirmed.
              </li>
              <li>
                <strong className="text-white">Sensitive topics:</strong> we do
                not run polls that target religions, castes or communities,
                encourage hostility, or concern private individuals.
              </li>
              <li>
                <strong className="text-white">Images:</strong> we use licensed or
                freely licensed images, mainly from Wikimedia Commons.
                Representational images are labelled. We do not use brand logos or
                photos of people without the right to do so.
              </li>
              <li>
                <strong className="text-white">Use of AI tools:</strong> we may
                use AI tools to help with research and first drafts. A human
                editor reviews, fact-checks and approves every article and poll
                before publishing, and is responsible for it.
              </li>
            </ul>
          </section>

          {/* 2. Types of content */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              2. Types of content
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <li>
                <strong className="text-white">Explainers:</strong> background on
                an issue: what happened, why it matters and what comes next.
              </li>
              <li>
                <strong className="text-white">Analysis:</strong> deeper look at
                causes and consequences, clearly based on cited facts.
              </li>
              <li>
                <strong className="text-white">Poll result reports:</strong> what
                SayNow readers said in a poll, with numbers, charts and context.
              </li>
              <li>
                <strong className="text-white">Opinion / Editorial:</strong>{" "}
                clearly labelled when an article expresses a point of view.
              </li>
            </ul>
          </section>

          {/* 3. Polling methodology */}
          <section
            id="polling-methodology"
            className="space-y-5 scroll-mt-24 rounded-xl border border-white/10 bg-[#10121a] p-6"
          >
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              3. Polling methodology
            </h2>

            <div className="space-y-2">
              <h3 className="text-base font-bold text-white">
                How we write poll questions
              </h3>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                <li>
                  Each poll has one clear question and up to four answer options.
                </li>
                <li>
                  Options cover the main realistic views, not only “yes” and “no”,
                  and avoid leading or emotional wording.
                </li>
                <li>
                  Each poll includes a short, neutral background section with
                  sources, so voters understand the issue.
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-bold text-white">Who can vote</h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                SayNow polls are open online polls. Any visitor can vote once per
                poll. Participants choose themselves, so results show the views of
                participating readers, not of all Indians or all residents of a
                state.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-bold text-white">
                Keeping polls fair
              </h3>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                <li>
                  One vote per person per poll, enforced using cookies, device and
                  network signals.
                </li>
                <li>
                  Automated checks to detect bots and unusual voting spikes.
                  Suspicious votes may be removed.
                </li>
                <li>We never edit or invent vote counts.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-bold text-white">
                How results are shown
              </h3>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                <li>
                  Results are displayed as live percentages and total vote counts.
                </li>
                <li>
                  When a poll has fewer than 50 votes, we label results as “Early
                  results” to avoid misleading conclusions.
                </li>
                <li>
                  Polls are closed when the event they relate to is over, and the
                  final result stays visible.
                </li>
                <li>
                  Results are not weighted by age, gender, region or other
                  factors, and they are not predictions.
                </li>
              </ul>
            </div>
          </section>

          {/* 4. Corrections policy */}
          <section id="corrections" className="space-y-3 scroll-mt-24">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              4. Corrections policy
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              If we make a factual error, we correct it as soon as it is verified
              and add a note at the end of the article, e.g. “Correction (3 Dec
              2026): an earlier version stated X; it has been corrected to Y.”
              Minor typo fixes may be made without a note.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              To report an error, email{" "}
              <a
                href="mailto:info@saynow.in"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                info@saynow.in
              </a>{" "}
              with the article link and the correct information.
            </p>
          </section>

          {/* 5. Contact the editors */}
          <section className="rounded-xl border border-white/10 bg-[#10121a] p-6 space-y-2">
            <h2 className="text-xl font-bold text-white">
              5. Contact the editors
            </h2>
            <p className="text-sm sm:text-base text-zinc-300">
              Editor:{" "}
              <Link
                href="/about-us#author-rishabh-loomba"
                className="text-white font-semibold hover:text-rose-300 underline"
              >
                Rishabh Loomba
              </Link>{" "}
              —{" "}
              <a
                href="mailto:info@saynow.in"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                info@saynow.in
              </a>
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}

