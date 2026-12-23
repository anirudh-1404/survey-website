import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#090a0f]">
      {/* Subtle warm radial glow behind left text */}
      <div
        className="pointer-events-none absolute inset-0 animate-glow-pulse"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 35%, rgba(225, 29, 72, 0.16), transparent 48%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Content */}
          <div className="px-4 py-14 sm:px-6 sm:py-16 lg:col-span-6 lg:py-20 lg:pl-8 lg:pr-6 z-10">
            <div className="animate-fade-up inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.18em] text-rose-400 uppercase mb-4">
              <span className="h-[2px] w-6 bg-rose-500 rounded-full" />
              <span>Independent Analysis &amp; Civic Journalism</span>
            </div>

            <h1 className="animate-fade-up delay-75 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px] leading-[1.08]">
              In-Depth Analysis &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-zinc-300">
                Policy Explainers
              </span>
            </h1>

            <p className="animate-fade-up delay-150 mt-4 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
              Source-backed reporting, civic guides, and policy breakdowns on
              the issues that matter to India — published in English, हिन्दी,
              and ਪੰਜਾਬੀ.
            </p>

            <div className="animate-fade-up delay-225 mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/blogs"
                className="group inline-flex items-center gap-2 rounded-lg bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-900/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-500 hover:shadow-rose-600/30 active:translate-y-0 focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <span>Read Latest Analysis</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/editorial-policy"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white active:translate-y-0"
              >
                <span>Editorial Standards</span>
              </Link>
            </div>
          </div>

          {/* Right Diagonal Visual */}
          <div className="relative h-64 sm:h-80 lg:col-span-6 lg:h-[420px] w-full overflow-hidden">
            <div
              className="relative h-full w-full lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-india-gate.jpg"
                alt="India Gate at sunset in New Delhi"
                className="animate-hero-image h-full w-full object-cover object-center"
              />
              {/* Rose/crimson sunset & dark edge blend */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#090a0f] via-rose-950/25 to-transparent lg:w-1/3" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-rose-950/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
