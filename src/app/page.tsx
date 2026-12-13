import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { TrendingTopicsBar } from "@/components/home/TrendingTopicsBar";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeaturedPoll } from "@/components/polls/FeaturedPoll";
import { LatestOpinionsSection } from "@/components/home/LatestOpinionsSection";
import { LatestPollsSection } from "@/components/polls/LatestPollsSection";
import { MostVotedPollsSection } from "@/components/home/MostVotedPollsSection";
import { FeaturedBlogsSection } from "@/components/home/FeaturedBlogsSection";
import { AboutPulse } from "@/components/home/AboutPulse";
import { RecentBlogsSection } from "@/components/home/RecentBlogsSection";
import { getPublishedPolls, getTopPollCategories } from "@/lib/polls";
import { getPublishedBlogs } from "@/lib/blogs";
import { BlogPost } from "@/types/blog";
import { Poll } from "@/types/poll";
import { AdBanner } from "@/components/ads/AdBanner";
import { connection } from "next/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "SayNow — Public Opinion on Global Issues",
  },
  description:
    "An independent, modern public-opinion platform where verified citizens debate and vote on news-shaping issues, policy developments, and global affairs.",
  alternates: {
    canonical: "https://saynow.in/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "SayNow — Public Opinion on Global Issues",
    description:
      "An independent, modern public-opinion platform where verified citizens debate and vote on news-shaping issues, policy developments, and global affairs.",
    url: "https://saynow.in/",
    siteName: "SayNow",
    type: "website",
  },
  verification: {
    google: "JH-bwIEmWDLC_gWX9_rKyU5DTzSJjLf2ftQoVeewtsM",
  },
};

export const instant = false;

export default async function HomePage() {
  await connection();
  let featuredPolls: Poll[] = [];
  let latestPolls: Poll[] = [];
  let featuredBlogs: BlogPost[] = [];
  let recentBlogs: BlogPost[] = [];
  let topCategories: { category: string; count: number }[] = [];

  try {
    const [dbPublished, blogsRes, dbCategories] = await Promise.all([
      getPublishedPolls({ limit: 16, sort: "latest" }),
      getPublishedBlogs({ limit: 10 }),
      getTopPollCategories(6),
    ]);

    if (dbPublished && dbPublished.length > 0) {
      featuredPolls = dbPublished.slice(0, 4);
      const remaining = dbPublished.slice(4);
      latestPolls = remaining.length > 0 ? remaining : dbPublished;
    }

    if (blogsRes && blogsRes.blogs) {
      featuredBlogs = blogsRes.blogs.slice(0, 4);
      recentBlogs = blogsRes.blogs.slice(4, 10);
    }

    if (dbCategories && dbCategories.length > 0) {
      topCategories = dbCategories;
    }
  } catch {
    // Graceful fallback if database connection is temporarily degraded
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SayNow",
    url: "https://saynow.in/",
    description:
      "An independent, modern public-opinion platform where verified citizens debate and vote on news-shaping issues, policy developments, and global affairs.",
  };

  const mostVotedPolls = [...latestPolls]
    .filter((p) => (p.totalVotes || 0) > 0)
    .sort((a, b) => (b.totalVotes || 0) - (a.totalVotes || 0))
    .slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-[#090a0f] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      {/* 1. Header & Navigation */}
      <Navbar />

      {/* 1.1 Top Sponsored Banner */}
      <AdBanner placement="banner_top" />

      <main className="flex-1">
        {/* 2. Split Hero Section */}
        <Hero />

        {/* 2.5 Active Topics Strip (Real DB Categories & Counts) */}
        <TrendingTopicsBar categories={topCategories} />

        {/* 3. Featured Polls Section (4 Latest Polls, no results on homepage) */}
        {featuredPolls.length > 0 && <FeaturedPoll polls={featuredPolls} />}

        {/* 3.25 Latest Polls Compact Row (Next 4 Polls) */}
        {latestPolls.length > 0 && <LatestOpinionsSection polls={latestPolls} />}

        {/* 3.5 Featured Analysis Section (Asymmetric 4 Latest Blogs) */}
        {featuredBlogs.length > 0 && <FeaturedBlogsSection blogs={featuredBlogs} />}

        {/* 4. Filterable Polls Archive Section (Database-Backed) */}
        <LatestPollsSection polls={latestPolls} />

        {/* 4.5 Most Voted Polls Section */}
        <MostVotedPollsSection polls={mostVotedPolls} />

        {/* 5. About PULSE Section */}
        <AboutPulse />

        {/* 6. Recent Editorial Blogs & Publications Entry */}
        <RecentBlogsSection blogs={recentBlogs} />

        {/* 7. Methodology / How It Works */}
        <HowItWorks />
      </main>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
}
