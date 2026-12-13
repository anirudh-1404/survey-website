import Link from "next/link";
import { Poll } from "@/types/poll";
import { ArrowRight, Calendar } from "lucide-react";
import { PollImage } from "@/components/polls/PollImage";
import { Reveal } from "@/components/ui/Reveal";

interface FeaturedPollProps {
  polls: Poll[];
}

export function FeaturedPoll({ polls }: FeaturedPollProps) {
  if (!polls || polls.length === 0) {
    return null;
  }

  return (
    <section className="py-10 lg:py-12 bg-[#090a0f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header with left pink-red bar */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-6 w-1 rounded-full bg-rose-500" />
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Featured Polls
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

        {/* 4-Card Image-First Polls Grid (No results/bars on homepage) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {polls.slice(0, 4).map((poll, idx) => (
            <Reveal key={poll.id} delayMs={idx * 75} className="h-full">
              <article
                className="card-interactive group flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#10121a] overflow-hidden hover:bg-[#141724]"
              >
              <div>
                <Link href={`/polls/${poll.id}`} className="relative block overflow-hidden">
                  <PollImage
                    imageUrl={poll.imageUrl}
                    imageAlt={poll.imageAlt}
                    title={poll.title}
                    category={poll.category}
                    aspectRatio="16/9"
                    objectFit="cover"
                    priority={true}
                    className="!border-0"
                  />
                </Link>

                <div className="p-4 space-y-2.5">
                  <span className="inline-block rounded bg-rose-600 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
                    {poll.category}
                  </span>

                  <h3 className="text-sm sm:text-[15px] font-bold tracking-tight text-white group-hover:text-rose-100 leading-snug line-clamp-3">
                    <Link href={`/polls/${poll.id}`} className="hover:underline">
                      {poll.title}
                    </Link>
                  </h3>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 flex items-center justify-between text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3 w-3 text-zinc-500" />
                  <span>
                    {new Date(poll.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </span>

                <Link
                  href={`/polls/${poll.id}`}
                  aria-label={`Vote on ${poll.title}`}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-rose-600 shadow-sm transition-transform group-hover:scale-110 group-hover:bg-rose-500 group-hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
