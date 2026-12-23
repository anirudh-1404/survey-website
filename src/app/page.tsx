import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { TrendingTopicsBar } from "@/components/home/TrendingTopicsBar";
import { HowItWorks } from "@/components/home/HowItWorks";
import { LatestPollsSection } from "@/components/polls/LatestPollsSection";
import { FeaturedBlogsSection } from "@/components/home/FeaturedBlogsSection";
import { AboutPulse } from "@/components/home/AboutPulse";
import { RecentBlogsSection } from "@/components/home/RecentBlogsSection";
import { getPublishedPolls } from "@/lib/polls";
import { getPublishedBlogs, getTopBlogCategories } from "@/lib/blogs";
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
  let latestPolls: Poll[] = [];
  let featuredBlogs: BlogPost[] = [];
  let recentBlogs: BlogPost[] = [];
  let topBlogCategories: { category: string; count: number }[] = [];

  try {
    const [dbPublished, blogsRes, dbBlogCategories] = await Promise.all([
      getPublishedPolls({ limit: 9, sort: "latest" }),
      getPublishedBlogs({ limit: 10 }),
      getTopBlogCategories(7),
    ]);

    if (dbPublished && dbPublished.length > 0) {
      latestPolls = dbPublished;
    }

    if (blogsRes && blogsRes.blogs) {
      featuredBlogs = blogsRes.blogs.slice(0, 4);
      recentBlogs = blogsRes.blogs.slice(4, 10);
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
      "An independent, modern public-opinion platform where verified citizens debate and vote on news-shaping issues, policy developments, and global affairs.",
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

        {/* 3. Featured Analysis Section (Asymmetric 4 Latest Blogs) */}
        {featuredBlogs.length > 0 && <FeaturedBlogsSection blogs={featuredBlogs} />}

        {/* 4. Recent Editorial Blogs & Publications */}
        <RecentBlogsSection blogs={recentBlogs} />

        {/* 5. About PULSE Section */}
        <AboutPulse />

        {/* 6. Methodology / How It Works */}
        <HowItWorks />

        {/* 7. Public Opinion Polls Section (At the end of Homepage) */}
        {latestPolls.length > 0 && <LatestPollsSection polls={latestPolls} />}
      </main>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
}
