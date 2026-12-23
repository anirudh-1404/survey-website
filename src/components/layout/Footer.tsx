import Link from "next/link";
import { SayNowLogo } from "@/components/layout/SayNowLogo";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="mt-auto border-t border-white/10 bg-[#07080c] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-5 lg:gap-10">
          {/* Brand and Mission */}
          <div className="space-y-4 md:col-span-2">
            <SayNowLogo iconClassName="h-7 w-7" textClassName="text-xl" />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              An independent, non-partisan news analysis and civic journalism
              platform for India — publishing source-backed explainers and
              public opinion in English, हिन्दी, and ਪੰਜਾਬੀ.
            </p>
          </div>

          {/* Explore Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blogs" className="transition-colors hover:text-white">
                  Analysis
                </Link>
              </li>
              <li>
                <Link href="/polls" className="transition-colors hover:text-white">
                  Polls
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs?category=Policy"
                  className="transition-colors hover:text-white"
                >
                  Topics
                </Link>
              </li>
            </ul>
          </div>

          {/* About Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              About
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about-us"
                  className="transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/editorial-policy"
                  className="transition-colors hover:text-white"
                >
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/editorial-policy#polling-methodology"
                  className="transition-colors hover:text-white"
                >
                  Polling Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-white">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="transition-colors hover:text-white"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy#grievance"
                  className="transition-colors hover:text-white"
                >
                  Grievance Officer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Disclaimer */}
        <div className="mt-12 border-t border-white/10 pt-8 space-y-4">
          <p className="text-[11px] leading-relaxed text-zinc-400 max-w-4xl">
            <span className="font-semibold text-zinc-300">Disclaimer:</span>{" "}
            Opinions and votes expressed across polls, community chats, and user
            discussions represent individual citizen viewpoints and do not reflect
            the official stance of SayNow. Editorial content is published for
            informational and civic discourse purposes only.
          </p>

          <div className="flex flex-col items-center justify-between pt-4 border-t border-white/5 text-xs text-zinc-400 sm:flex-row gap-2">
            <p>
              © {currentYear} SayNow. All rights reserved. Poll results reflect
              participating users only and are not scientific surveys.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
