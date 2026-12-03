import Link from "next/link";
import { Poll } from "@/types/poll";
import { PollCard } from "@/components/polls/PollCard";
import { TrendingUp, ArrowRight } from "lucide-react";

interface MostVotedPollsSectionProps {
  polls: Poll[];
}

export function MostVotedPollsSection({ polls }: MostVotedPollsSectionProps) {
  if (!polls || polls.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-white/10 py-16 lg:py-20 bg-[#0b0d14]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-6 mb-10">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-rose-500" />
              <h2 className="text-xs font-bold tracking-widest text-zinc-300 uppercase">
                High Participation
              </h2>
            </div>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Most Voted Polls
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              The active public opinion inquiries drawing the highest reader participation.
            </p>
          </div>

          <Link
            href="/polls"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors shrink-0 group"
          >
            <span>Explore All Polls</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {polls.map((poll) => (
            <PollCard key={poll.id} poll={poll} />
          ))}
        </div>
      </div>
    </section>
  );
}

