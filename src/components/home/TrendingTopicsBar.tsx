import Link from "next/link";
import { Layers } from "lucide-react";

interface CategoryCount {
  category: string;
  count: number;
}

interface TrendingTopicsBarProps {
  categories: CategoryCount[];
  basePath?: "/blogs" | "/polls";
  label?: string;
}

export function TrendingTopicsBar({
  categories,
  basePath = "/blogs",
  label = "Analysis Topics:",
}: TrendingTopicsBarProps) {
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div className="border-b border-white/10 bg-[#0c0e15]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 overflow-x-auto py-3 text-xs no-scrollbar">
          <div className="flex items-center gap-1.5 font-semibold text-rose-400 shrink-0">
            <Layers className="h-3.5 w-3.5 text-rose-500" />
            <span>{label}</span>
          </div>

          <div className="flex items-center divide-x divide-white/10">
            {categories.map((item) => (
              <Link
                key={item.category}
                href={`${basePath}?category=${encodeURIComponent(item.category)}`}
                className="px-3.5 text-zinc-300 hover:text-white transition-colors shrink-0 font-medium inline-flex items-center gap-1.5"
              >
                <span>{item.category}</span>
                <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
                  {item.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
