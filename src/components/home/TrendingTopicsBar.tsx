import Link from "next/link";
import { Flame } from "lucide-react";

const TRENDING_TOPICS = [
  { label: "#Politics", href: "/polls?category=Politics+%26+Governance" },
  { label: "#TechnologyAI", href: "/polls?category=Technology+%26+AI" },
  { label: "#Sports", href: "/polls?category=Sports+%26+Games" },
  { label: "#Business", href: "/polls?category=Business+%26+Startups" },
  { label: "#HealthPolicy", href: "/polls?category=Health+%26+Science" },
  { label: "#Culture", href: "/polls?category=Society+%26+Culture" },
];

export function TrendingTopicsBar() {
  return (
    <div className="border-b border-white/10 bg-[#0c0e15]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 overflow-x-auto py-3 text-xs no-scrollbar">
          <div className="flex items-center gap-1.5 font-semibold text-rose-400 shrink-0">
            <Flame className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            <span>Trending Topics:</span>
          </div>

          <div className="flex items-center divide-x divide-white/10">
            {TRENDING_TOPICS.map((topic) => (
              <Link
                key={topic.label}
                href={topic.href}
                className="px-3.5 text-zinc-300 hover:text-white transition-colors shrink-0 font-medium"
              >
                {topic.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
