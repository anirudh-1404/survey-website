import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { TrendingTopicsBar } from "@/components/home/TrendingTopicsBar";
import { FeaturedBlogsSection } from "@/components/home/FeaturedBlogsSection";
import { RecentBlogsSection } from "@/components/home/RecentBlogsSection";
import { EditorialTrustStrip } from "@/components/home/EditorialTrustStrip";
import { LatestPollsSection } from "@/components/polls/LatestPollsSection";
import { getPublishedBlogs, getTopBlogCategories } from "@/lib/blogs";
import { getPublishedPolls } from "@/lib/polls";
import { BlogPost } from "@/types/blog";
import { Poll } from "@/types/poll";
import { AdBanner } from "@/components/ads/AdBanner";
import { connection } from "next/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "SayNow — Independent News Analysis, Policy Explainers & Public Opinion",
  },
  description:
    "In-depth, non-partisan policy analysis, data-backed explainers, and public opinion polls for India in English, Hindi, and Punjabi.",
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
    title: "SayNow — Independent News Analysis, Policy Explainers & Public Opinion",
    description:
      "In-depth, non-partisan policy analysis, data-backed explainers, and public opinion polls for India in English, Hindi, and Punjabi.",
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
  let latestPolls: Poll[] = [];
  let featuredBlogs: BlogPost[] = [];
  let recentBlogs: BlogPost[] = [];
  let topBlogCategories: { category: string; count: number }[] = [];

  try {
    const [dbPublishedPolls, blogsRes, dbBlogCategories] = await Promise.all([
      getPublishedPolls({ limit: 6, sort: "latest" }),
      getPublishedBlogs({ limit: 14 }),
      getTopBlogCategories(7),
    ]);

    if (dbPublishedPolls && dbPublishedPolls.length > 0) {
      latestPolls = dbPublishedPolls;
    }

    if (blogsRes && blogsRes.blogs) {
      featuredBlogs = blogsRes.blogs.slice(0, 5);
      recentBlogs = blogsRes.blogs.slice(5, 14);
    }

    if (dbBlogCategories && dbBlogCategories.length > 0) {
      topBlogCategories = dbBlogCategories;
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
      "In-depth, non-partisan policy analysis, data-backed explainers, and civic journalism for India in English, Hindi, and Punjabi.",
  };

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

        {/* 2.5 Blog Categories Strip (Real DB Categories & Counts) */}
        <TrendingTopicsBar
          categories={topBlogCategories}
          basePath="/blogs"
          label="Analysis Topics:"
        />

        {/* 3. Featured Analysis Section (1 Lead + 4 Compact Side Cards) */}
        {featuredBlogs.length > 0 && <FeaturedBlogsSection blogs={featuredBlogs} />}

        {/* 4. Recent Editorial Blogs & Publications */}
        <RecentBlogsSection blogs={recentBlogs} />

        {/* 5. Latest Public Opinion Polls (6 Polls below Analysis) */}
        {latestPolls.length > 0 && <LatestPollsSection polls={latestPolls} />}

        {/* 6. Editorial Standards & Trust Strip */}
        <EditorialTrustStrip />
      </main>

      {/* 6. Footer */}
      <Footer />
    </div>
  );
}
