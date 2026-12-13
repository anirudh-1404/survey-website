import Link from "next/link";
import { Poll } from "@/types/poll";
import { ArrowRight, Sparkles } from "lucide-react";
import { PollImage } from "@/components/polls/PollImage";

interface FeaturedPollProps {
  polls: Poll[];
}

export function FeaturedPoll({ polls }: FeaturedPollProps) {
  if (!polls || polls.length === 0) {
    return null;
  }

  return (
    <section className="border-b border-white/10 bg-[#0c0e15]/50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-rose-500" />
              <h2 className="text-xs font-bold tracking-widest text-zinc-300 uppercase">
                Featured Editorial Polls
              </h2>
            </div>
            <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Latest Public Inquiries
            </h3>
          </div>

          <Link
            href="/polls"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors shrink-0 group"
          >
            <span>Explore All Polls</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4-Card Featured Polls Grid (No results/bars on homepage) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {polls.slice(0, 4).map((poll) => {
            const isOpen = poll.status === "Open" || poll.status === "Live";
            return (
              <article
                key={poll.id}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#10121a] overflow-hidden transition-all duration-200 hover:border-white/20 hover:bg-[#131522] hover:shadow-lg"
              >
                <div>
                  <Link href={`/polls/${poll.id}`} className="block">
                    <PollImage
                      imageUrl={poll.imageUrl}
                      imageAlt={poll.imageAlt}
                      title={poll.title}
                      category={poll.category}
                      aspectRatio="16/9"
                      objectFit="contain"
                      priority={true}
                      className="!border-0 !border-b !border-white/10"
                    />
                  </Link>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="rounded bg-white/5 px-2 py-0.5 font-semibold tracking-wider text-rose-300 uppercase border border-white/5 truncate max-w-[140px]">
                        {poll.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium shrink-0 ${
                          isOpen
                            ? "border border-emerald-500/30 bg-emerald-950/20 text-emerald-300"
                            : "border border-zinc-700 bg-zinc-800/50 text-zinc-400"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isOpen ? "bg-emerald-400" : "bg-zinc-500"
                          }`}
                        />
                        {poll.status}
                      </span>
                    </div>

                    <h4 className="text-base font-bold tracking-tight text-white transition-colors group-hover:text-rose-100 leading-snug line-clamp-2">
                      <Link href={`/polls/${poll.id}`} className="hover:underline">
                        {poll.title}
                      </Link>
                    </h4>

                    <p className="text-xs leading-relaxed text-zinc-400 line-clamp-2">
                      {poll.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 pt-3 border-t border-white/5 flex items-center justify-end">
                  <Link
                    href={`/polls/${poll.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-400 transition-colors group-hover:text-rose-300"
                  >
                    <span>Vote Now</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
