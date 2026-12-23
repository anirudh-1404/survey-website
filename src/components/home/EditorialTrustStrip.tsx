import Link from "next/link";
import { FileCheck2, Scale, Languages, ArrowRight } from "lucide-react";

export function EditorialTrustStrip() {
  const pillars = [
    {
      title: "Source-Backed Research",
      description:
        "Every explainer cites official government records, parliamentary data, and verified public documents.",
      icon: FileCheck2,
    },
    {
      title: "Independent & Non-Partisan",
      description:
        "Written under a transparent editorial policy focused on neutral framing, clarity, and factual accuracy.",
      icon: Scale,
    },
    {
      title: "Multilingual Coverage",
      description:
        "Original civic analysis and practical guides published in English, हिन्दी, and ਪੰਜਾਬੀ for readers across India.",
      icon: Languages,
    },
  ];

  return (
    <section className="border-t border-white/10 py-14 lg:py-16 bg-[#090a0f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <p className="text-xs font-bold tracking-widest text-rose-400 uppercase">
              Editorial Standards
            </p>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Independent journalism built on verified sources
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link
              href="/editorial-policy"
              className="inline-flex items-center gap-1 text-rose-400 hover:text-rose-300 transition-colors"
            >
              <span>Editorial Policy</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/about-us"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              About Us
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-xl border border-white/10 bg-[#10121a] p-6 transition-colors hover:border-white/20"
              >
                <div className="inline-flex rounded-lg bg-white/5 p-2.5 text-rose-400 border border-white/5 mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
