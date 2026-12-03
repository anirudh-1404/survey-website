import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { absoluteUrl } from "@/lib/site-url";
import {
  Users,
  ShieldCheck,
  BookOpen,
  Globe,
  Scale,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "About SayNow – Independent Public Opinion Polls in English, Hindi & Punjabi",
  },
  description:
    "SayNow is an independent civic-opinion platform for India, with a special focus on Punjab, publishing public opinion polls and explainers in English, Hindi, and Punjabi.",
  alternates: {
    canonical: absoluteUrl("/about-us"),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "About SayNow – Independent Public Opinion Polls in English, Hindi & Punjabi",
    description:
      "Learn about SayNow's mission, editorial principles, and the team behind India's multilingual public opinion platform.",
    url: absoluteUrl("/about-us"),
    siteName: "SayNow",
    type: "website",
  },
};

export default function AboutUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090a0f] text-zinc-100">
      <Navbar />

      <main className="flex-1 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <header className="space-y-4 border-b border-white/10 pb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-950/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
              <Users className="h-3.5 w-3.5" />
              <span>About SayNow</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
              About SayNow
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
              SayNow is an independent civic-opinion platform for India, with a
              special focus on Punjab. We run public opinion polls on the issues
              people are talking about and publish explainers and analysis in{" "}
              <strong className="text-white">English</strong>,{" "}
              <strong className="text-white">हिन्दी</strong> and{" "}
              <strong className="text-white">ਪੰਜਾਬੀ</strong>, so more people can
              understand the news and have their say.
            </p>
          </header>

          {/* Why we started SayNow */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Why we started SayNow
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              Most news tells you what leaders and experts think. Far less often
              does anyone ask ordinary citizens. We believe public opinion should
              be visible, measurable and part of the conversation. SayNow gives
              every reader a simple way to vote on current issues, see what others
              think, and read balanced background information before forming a view.
            </p>
          </section>

          {/* What we do */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              What we do
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#10121a] p-5 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                  <Scale className="h-4 w-4" />
                  <span>Public opinion polls</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Short, neutrally-worded polls on politics, governance, the
                  economy, sports, health, technology and culture, with live
                  results.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#10121a] p-5 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                  <BookOpen className="h-4 w-4" />
                  <span>Explainers and analysis</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Articles that explain what a development means, present the
                  main arguments on each side, and link to the original sources.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#10121a] p-5 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Poll result reports</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Once a poll gathers enough responses, we publish what readers
                  said, with charts and context.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#10121a] p-5 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                  <Globe className="h-4 w-4" />
                  <span>Three languages</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  We publish in English, Hindi and Punjabi because public debate
                  in India happens in many languages.
                </p>
              </div>
            </div>
          </section>

          {/* Our principles */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Our principles
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-zinc-300">
              <li className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
                <strong className="text-white">Non-partisan:</strong> SayNow does
                not support or oppose any political party, candidate or
                government. Poll questions and options are written to be fair to
                all sides.
              </li>
              <li className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
                <strong className="text-white">Transparent:</strong> Every article
                lists its sources, and every poll explains its background.
                Representational images are labelled as such.
              </li>
              <li className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
                <strong className="text-white">Accurate:</strong> We check facts
                against reliable sources and correct mistakes promptly. See our{" "}
                <Link
                  href="/editorial-policy"
                  className="text-rose-400 hover:text-rose-300 underline"
                >
                  Editorial Policy &amp; Polling Methodology
                </Link>
                .
              </li>
              <li className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
                <strong className="text-white">Respectful:</strong> We avoid polls
                that target individuals, communities or religions, and we moderate
                abusive comments.
              </li>
            </ul>
          </section>

          {/* Important: what our polls are and are not */}
          <section className="rounded-xl border border-amber-500/20 bg-amber-950/10 p-6 space-y-2">
            <h2 className="text-lg font-bold text-amber-200">
              Important: what our polls are and are not
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300">
              SayNow polls are open, self-selected online polls. They show what
              participating readers think. They are not scientific surveys and
              should not be read as predictions of election results or as
              representative of the whole population.
            </p>
          </section>

          {/* Who runs SayNow */}
          <section id="editorial-team" className="space-y-5">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Who runs SayNow
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              SayNow is run by <strong className="text-white">Rishabh Loomba</strong>,
              based in <strong className="text-white">Amritsar, Punjab, India</strong>.
            </p>

            {/* Founder & Editor Card */}
            <div
              id="author-rishabh-loomba"
              className="rounded-xl border border-white/10 bg-[#10121a] p-6 flex flex-col sm:flex-row items-start gap-5"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-rose-600/20 border border-rose-500/30 text-lg font-extrabold text-rose-300">
                RL
              </div>
              <div className="space-y-2">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Rishabh Loomba — Founder &amp; Editor
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Amritsar, Punjab, India
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-zinc-300">
                  Founder and Editor of SayNow, focused on independent public
                  affairs, regional Punjab governance, and accessible multilingual
                  civic journalism across English, Hindi, and Punjabi.
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Some articles are researched and drafted with the help of AI writing
              tools. Every article is reviewed, fact-checked and approved by our
              editorial team before publishing.
            </p>
          </section>

          {/* Contact us */}
          <section className="rounded-xl border border-white/10 bg-[#10121a] p-6 space-y-4">
            <h2 className="text-xl font-bold text-white">Contact us</h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Have a suggestion for a poll, spotted an error, or want to work with
              us? Email{" "}
              <a
                href="mailto:info@saynow.in"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                info@saynow.in
              </a>{" "}
              or use our{" "}
              <Link
                href="/contact-us"
                className="text-rose-400 hover:text-rose-300 underline"
              >
                Contact page
              </Link>
              . We aim to reply within 2 working days.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-zinc-400">
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <span>info@saynow.in</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <span>+91 85590 25075</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <span>
                  47B, Har Gobind Avenue, Sher Shah Suri Road, Amritsar, Punjab
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
              >
                <span>Go to Contact Form</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

