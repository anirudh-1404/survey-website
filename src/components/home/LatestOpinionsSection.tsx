import Link from "next/link";
import { Poll } from "@/types/poll";
import { ArrowRight, Calendar, BarChart3 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

interface LatestOpinionsSectionProps {
  polls: Poll[];
}

export function LatestOpinionsSection({ polls }: LatestOpinionsSectionProps) {
  if (!polls || polls.length === 0) {
    return null;
  }

  return (
    <section className="py-8 lg:py-10 bg-[#090a0f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-6 w-1 rounded-full bg-rose-500" />
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Latest Polls
            </h2>
          </div>

          <Link
            href="/polls"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors shrink-0 group"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4-Column Compact Horizontal Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {polls.slice(0, 4).map((poll, idx) => (
            <Reveal key={poll.id} delayMs={idx * 70} className="h-full">
              <Link
                href={`/polls/${poll.id}`}
                className="card-interactive group flex h-full items-stretch gap-3 rounded-xl border border-white/10 bg-[#10121a] p-2.5 hover:bg-[#141724]"
              >
              {/* Left Thumbnail */}
              <div className="relative w-20 shrink-0 overflow-hidden rounded-lg bg-[#07080c]">
                {poll.imageUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={poll.imageUrl}
                    alt={poll.imageAlt || poll.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-white/[0.03] text-zinc-600">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                )}
              </div>

              {/* Right Content */}
              <div className="flex flex-1 flex-col justify-between py-0.5 min-w-0">
                <div className="space-y-1.5">
                  <span className="inline-block rounded bg-rose-600/90 px-2 py-0.5 text-[10px] font-bold text-white truncate max-w-full">
                    {poll.category}
                  </span>
                  <h3 className="text-xs sm:text-[13px] font-bold text-white group-hover:text-rose-200 leading-snug line-clamp-3">
                    {poll.title}
                  </h3>
                </div>

                <div className="mt-2 flex items-center gap-1 text-[10px] text-zinc-400">
                  <Calendar className="h-3 w-3 text-zinc-500" />
                  <span>
                    {new Date(poll.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

