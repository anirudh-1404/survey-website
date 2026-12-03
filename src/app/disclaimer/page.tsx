import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { absoluteUrl } from "@/lib/site-url";
import { AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Disclaimer – SayNow",
  },
  description:
    "Important disclaimer regarding open online polls, neutrality, informational articles, representational images, user comments, and advertising on SayNow.",
  alternates: {
    canonical: absoluteUrl("/disclaimer"),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Disclaimer – SayNow",
    description:
      "Disclaimer for public opinion polls, articles, and user discussions on SayNow.",
    url: absoluteUrl("/disclaimer"),
    siteName: "SayNow",
    type: "website",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090a0f] text-zinc-100">
      <Navbar />

      <main className="flex-1 py-12 lg:py-16">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <header className="space-y-3 border-b border-white/10 pb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-950/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>Legal</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Disclaimer
            </h1>
            <p className="text-xs text-zinc-400">Last updated: 3 December 2026</p>
          </header>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">Poll results</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Polls on SayNow are open online polls. Anyone visiting the Website
              can take part, so results reflect only the views of participating
              users. They are not scientific surveys, are not weighted to
              represent the population, and are not predictions of elections or
              any other outcome. Poll results do not represent the official
              position of SayNow.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">Neutrality</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              SayNow is not affiliated with, funded by or working for any
              political party, candidate, government body or campaign. Including a
              topic, person or party in a poll or article does not mean we endorse
              or oppose them.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">
              General information only
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Articles on SayNow are for general information and public
              discussion. They are not legal, financial, investment, tax, medical
              or other professional advice. Articles about markets, money or
              economics are not investment advice. Please consult a qualified
              professional before making decisions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">Accuracy</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              News, especially live events such as votes, matches and weather,
              changes quickly. We mark time-sensitive articles with the time they
              reflect and update them when we can, but some information may become
              outdated. We correct verified errors promptly; see our{" "}
              <Link
                href="/editorial-policy#corrections"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                corrections policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">Images</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Unless stated otherwise, images on SayNow are representational and
              sourced from Wikimedia Commons or other licensed sources. They do
              not show the actual people or events described unless the caption
              says so.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">External links</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              We link to news outlets, government websites and other sources for
              reference. We are not responsible for the content, accuracy or
              availability of external websites.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">User comments</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Comments and chat messages are the views of the users who post them,
              not SayNow. We moderate content, but we cannot review every message
              in real time. Report a problem via our{" "}
              <Link
                href="/contact-us"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                Contact page
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">Advertising</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              SayNow may display ads, including through Google AdSense. Ads are
              served by third parties, and their appearance does not mean SayNow
              endorses the advertised products or services.
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}

