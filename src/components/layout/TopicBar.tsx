import Link from "next/link";

export interface TopicItem {
  label: string;
  value: string;
  intro: string;
}

export const POLL_TOPICS: TopicItem[] = [
  {
    label: "All",
    value: "All",
    intro:
      "Browse all open public opinion polls across politics, governance, technology, sports, and society.",
  },
  {
    label: "Politics",
    value: "Politics & Governance",
    intro:
      "Public sentiment on elections, Punjab and national governance, policy reforms, and legislative accountability across India.",
  },
  {
    label: "Sports",
    value: "Sports & Games",
    intro:
      "Reader views on Indian cricket, IPL strategy, international tournaments, and major sporting milestones.",
  },
  {
    label: "Business",
    value: "Business & Startups",
    intro:
      "Community perspectives on Indian startups, market developments, digital payments, and economic policy.",
  },
  {
    label: "Technology",
    value: "Technology & AI",
    intro:
      "Debates on artificial intelligence, autonomous agents, cybersecurity, semiconductors, and India's digital future.",
  },
  {
    label: "Health",
    value: "Health & Science",
    intro:
      "Public opinion on healthcare policy, food safety, nutrition standards, and scientific developments.",
  },
  {
    label: "Entertainment",
    value: "Entertainment & Cinema",
    intro:
      "Audience reactions to Indian cinema, streaming releases, gaming, and popular culture.",
  },
  {
    label: "Culture",
    value: "Society & Culture",
    intro:
      "Discussions on social trends, work-life policies, civic issues, and everyday cultural debates.",
  },
];

export const BLOG_TOPIC_INTROS: Record<string, string> = {
  Analysis:
    "Deep-dive reporting on causes, policy impacts, and political trajectories backed by cited official sources.",
  Editorial:
    "Clearly labelled editorial perspectives on public interest issues, civic standards, and consumer protection.",
  Policy:
    "Explainers breaking down government bills, regulatory changes, and welfare proposals in plain language.",
  Discourse:
    "Balanced overviews of contested public debates presenting the key arguments from all sides.",
  Technology:
    "Investigations into AI, fintech, UPI infrastructure, and emerging digital platforms shaping India.",
  Economy:
    "Clear breakdowns of tariffs, personal finance rules, retirement schemes, and market shifts.",
  "Global Affairs":
    "Context-rich dispatches on international trade, diplomacy, and global developments affecting India.",
};

interface TopicBarProps {
  basePath: "/polls" | "/blogs";
  selectedCategory: string;
  selectedLang?: string;
}

export function TopicBar({
  basePath,
  selectedCategory,
  selectedLang,
}: TopicBarProps) {
  if (basePath !== "/polls") return null;

  return (
    <div className="border-b border-white/10 bg-[#0c0e16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
          {POLL_TOPICS.map((topic) => {
            const isActive =
              selectedCategory.toLowerCase() === topic.value.toLowerCase();
            const params = new URLSearchParams();
            if (topic.value !== "All") params.set("category", topic.value);
            if (selectedLang && selectedLang !== "all")
              params.set("lang", selectedLang);
            const qs = params.toString();
            const href = qs ? `/polls?${qs}` : "/polls";

            return (
              <Link
                key={topic.label}
                href={href}
                className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-rose-600 text-white shadow-sm"
                    : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {topic.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

