import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PollCard } from "@/components/polls/PollCard";
import { getPublishedPolls } from "@/lib/polls";
import { Poll } from "@/types/poll";
import { Layers, BarChart3, HelpCircle, Globe } from "lucide-react";
import { absoluteUrl } from "@/lib/site-url";
import { LANGUAGE_OPTIONS, SupportedLanguage } from "@/lib/language";
import { TopicBar, POLL_TOPICS } from "@/components/layout/TopicBar";

interface PollsPageProps {
  searchParams: Promise<{ category?: string; status?: string; lang?: string }>;
}

function buildPollsHref({
  category,
  status,
  lang,
}: {
  category?: string;
  status?: string;
  lang?: string;
}) {
  const params = new URLSearchParams();
  if (category && category !== "All") params.set("category", category);
  if (status && status !== "All") params.set("status", status);
  if (lang && lang !== "all") params.set("lang", lang);
  const qs = params.toString();
  return qs ? `/polls?${qs}` : "/polls";
}

export const instant = false;

export const metadata: Metadata = {
  title: "Public Opinion Polls Archive",
  description:
    "Explore all open and concluded public opinion inquiries on pivotal technologies, socioeconomic policy, and global discourse.",
  alternates: {
    canonical: absoluteUrl("/polls"),
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Public Opinion Polls Archive | SayNow",
    description:
      "Explore all open and concluded public opinion inquiries on pivotal technologies, socioeconomic policy, and global discourse.",
    url: absoluteUrl("/polls"),
    siteName: "SayNow",
    type: "website",
  },
};

export default async function PollsListingPage({ searchParams }: PollsPageProps) {
  const { category: categoryParam, status: statusParam, lang: langParam } = await searchParams;
  const selectedCategory = categoryParam || "All";
  const selectedStatus = statusParam || "All";
  const selectedLang = (langParam?.toLowerCase() || "all") as SupportedLanguage;

  let polls: Poll[] = [];

  try {
    const dbPolls = await getPublishedPolls({
      category: selectedCategory !== "All" ? selectedCategory : undefined,
      lang: selectedLang !== "all" ? selectedLang : undefined,
      limit: 50,
    });

    if (dbPolls && dbPolls.length > 0) {
      polls = dbPolls;
    }
  } catch {
    polls = [];
  }

  // Check if any closed polls exist so we don't show an empty Closed filter
  const hasClosedPolls = polls.some((poll) => poll.status === "Closed");
  const statusOptions = hasClosedPolls
    ? (["All", "Open", "Closed"] as const)
    : (["All", "Open"] as const);

  // Filter by status if requested
  const filteredPolls = polls.filter((poll) => {
    if (selectedStatus === "All") return true;
    return poll.status === selectedStatus;
  });

  const activeTopicIntro =
    selectedCategory !== "All"
      ? POLL_TOPICS.find(
          (t) => t.value.toLowerCase() === selectedCategory.toLowerCase()
        )?.intro
      : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-[#090a0f] text-zinc-100">
      <Navbar />

      <TopicBar
        basePath="/polls"
        selectedCategory={selectedCategory}
        selectedLang={selectedLang}
      />

      <main className="flex-1 pb-20">
        {/* Header Hero Banner */}
        <header className="border-b border-white/10 bg-[#0a0c13] py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="animate-fade-up mx-auto max-w-3xl text-center space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-950/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
                <Layers className="h-3.5 w-3.5" />
                <span>Verified Public Opinion Inquiries</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl leading-tight">
                {selectedCategory !== "All"
                  ? `${selectedCategory} Polls`
                  : "Public Opinion Polls Archive"}
              </h1>

              <p className="text-base text-zinc-400 sm:text-lg leading-relaxed max-w-2xl mx-auto">
                {activeTopicIntro ||
                  "Evidence-backed civic surveys tracking community sentiment on emerging technologies, economic policy, and pivotal global developments."}
              </p>
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <BarChart3 className="h-4 w-4 text-rose-500" />
              <span>
                Showing <strong className="text-zinc-200">{filteredPolls.length}</strong>{" "}
                {selectedCategory !== "All" ? `${selectedCategory} ` : ""}
                {selectedLang !== "all"
                  ? `${LANGUAGE_OPTIONS.find((l) => l.id === selectedLang)?.nativeLabel} `
                  : ""}
                surveys
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
              {/* Language Filter */}
              <div className="flex items-center gap-2">
                <span className="text-zinc-400 flex items-center gap-1 font-medium">
                  <Globe className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Language:</span>
                </span>
                <div className="inline-flex rounded-lg border border-white/10 bg-[#12141f] p-1">
                  {LANGUAGE_OPTIONS.map((lang) => {
                    const isActive = selectedLang === lang.id;
                    return (
                      <Link
                        key={lang.id}
                        href={buildPollsHref({
                          category: selectedCategory,
                          status: selectedStatus,
                          lang: lang.id,
                        })}
                        className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                          isActive
                            ? "bg-rose-600 text-white shadow-sm"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {lang.nativeLabel}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <span className="text-zinc-400 font-medium">Status:</span>
                <div className="inline-flex rounded-lg border border-white/10 bg-[#12141f] p-1">
                  {statusOptions.map((st) => {
                    const isActive = selectedStatus === st;
                    return (
                      <Link
                        key={st}
                        href={buildPollsHref({
                          category: selectedCategory,
                          status: st,
                          lang: selectedLang,
                        })}
                        className={`rounded-md px-3 py-1 font-medium transition-colors ${
                          isActive
                            ? "bg-rose-600 text-white shadow-sm"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {st}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Grid */}
          {filteredPolls.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0d0f17] p-16 text-center space-y-3 max-w-md mx-auto my-12">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-zinc-500">
                <HelpCircle className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold text-white">No Surveys Found</h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                There are currently no polls matching your selected filters.
              </p>
              <Link
                href="/polls"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 mt-2"
              >
                Reset All Filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPolls.map((poll) => (
                <PollCard key={poll.id} poll={poll} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
