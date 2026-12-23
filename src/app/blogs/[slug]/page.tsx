import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlogViewTracker } from "@/components/blogs/BlogViewTracker";
import { getPublishedBlogBySlug, getPublishedBlogs, renderEditorialHtml } from "@/lib/blogs";
import { extractHeadingsAndInjectIds } from "@/lib/blog-utils";
import { BlogSidebarToc } from "@/components/blogs/BlogSidebarToc";
import { getPublishedPolls } from "@/lib/polls";
import {
  Calendar,
  Clock,
  Tag,
  ChevronRight,
  BookOpen,
  Image as ImageIcon,
  User,
  BarChart3,
} from "lucide-react";
import { connection } from "next/server";
import { getSiteUrl, absoluteUrl } from "@/lib/site-url";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getPublishedBlogBySlug(slug);

  if (!blog || blog.status !== "published") {
    return {
      title: "Article Not Found",
      description: "The requested editorial dispatch could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl = absoluteUrl(`/blogs/${blog.slug}`);
  const rawTitle = blog.seoTitle?.trim() || `${blog.title} — Journal`;
  const baseTitle =
    rawTitle.replace(/(?:\s*[|—–-]\s*SayNow(?:\s+Journal)?)+$/i, "").trim() ||
    blog.title;
  const fullTitle = `${baseTitle} | SayNow`;
  const description = blog.seoDescription || blog.excerpt;

  return {
    title: baseTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: "SayNow",
      type: "article",
      publishedTime: blog.publishedAt || blog.createdAt,
      authors: ["SayNow Editorial Staff"],
      ...(blog.imageUrl
        ? {
            images: [
              {
                url: blog.imageUrl,
                alt: blog.imageAlt || blog.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(blog.imageUrl ? { images: [blog.imageUrl] } : {}),
    },
  };
}

export default async function BlogPostDetailPage({ params }: BlogPageProps) {
  await connection();
  const { slug } = await params;
  const blog = await getPublishedBlogBySlug(slug);

  // Drafts, unpublished, or missing blogs strictly return 404
  if (!blog || blog.status !== "published") {
    notFound();
  }

  const rawSanitizedContent = renderEditorialHtml(blog.content);
  const { htmlWithIds: sanitizedContent, headings: tocHeadings } =
    extractHeadingsAndInjectIds(rawSanitizedContent);

  // Fetch 3 related published articles from the same category + 3 active polls
  const [relatedResponse, relatedPolls] = await Promise.all([
    getPublishedBlogs({
      category: blog.category,
      limit: 4,
    }),
    getPublishedPolls({ limit: 3 }).catch(() => []),
  ]);
  const relatedArticles = relatedResponse.blogs
    .filter((b) => b.id !== blog.id)
    .slice(0, 3);

  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/blogs/${blog.slug}`;
  const publishedDate = blog.publishedAt || blog.createdAt;
  const updatedDate = blog.updatedAt || blog.createdAt;
  const showLastUpdated =
    new Date(updatedDate).getTime() - new Date(publishedDate).getTime() >
    24 * 60 * 60 * 1000;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.excerpt,
    articleSection: blog.category,
    datePublished: publishedDate,
    dateModified: updatedDate,
    mainEntityOfPage: articleUrl,
    image: blog.imageUrl ? [blog.imageUrl] : undefined,
    author: {
      "@type": "Person",
      name: "Rishabh Loomba",
      url: `${siteUrl}/about-us#author-rishabh-loomba`,
    },
    publisher: {
      "@type": "Organization",
      name: "SayNow",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/saynow-icon.svg`,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Analysis",
        item: `${siteUrl}/blogs`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: blog.category,
        item: `${siteUrl}/blogs?category=${encodeURIComponent(blog.category)}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: blog.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#090a0f] text-zinc-100">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <BlogViewTracker slug={blog.slug} />
      <Navbar />

      <main className="flex-1 pb-20">
        {/* Navigation Breadcrumb Bar */}
        <nav
          aria-label="Breadcrumb"
          className="border-b border-white/10 bg-[#0c0e15] py-3.5"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" />
            <Link href="/blogs" className="hover:text-white transition-colors">
              Analysis
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" />
            <Link
              href={`/blogs?category=${encodeURIComponent(blog.category)}`}
              className="hover:text-white transition-colors"
            >
              {blog.category}
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" />
            <span className="text-zinc-200 font-medium truncate max-w-[220px] sm:max-w-sm">
              {blog.title}
            </span>
          </div>
        </nav>

        {/* 2-Column Editorial Layout: Main Article + Sticky ToC & Share Sidebar */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Main Article Column */}
            <article className="lg:col-span-8 space-y-8 min-w-0">
          {/* Metadata & Author Byline */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded bg-rose-950/60 px-3 py-1 font-bold tracking-wider text-rose-300 uppercase border border-rose-900/40">
              {blog.category}
            </span>

            <span className="text-zinc-500">•</span>

            <Link
              href="/about-us#author-rishabh-loomba"
              className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-rose-300 font-medium transition-colors"
            >
              <User className="h-3.5 w-3.5 text-rose-400" />
              <span>By Rishabh Loomba, Editor</span>
            </Link>

            <span className="text-zinc-500">•</span>

            <span className="flex items-center gap-1 text-zinc-400">
              <Calendar className="h-3.5 w-3.5 text-zinc-500" />
              <span>
                {new Date(publishedDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </span>

            <span className="text-zinc-500">•</span>

            <span className="flex items-center gap-1 text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>{blog.readingTimeMinutes || 3} min read</span>
            </span>

            {showLastUpdated && (
              <>
                <span className="text-zinc-500">•</span>
                <span className="text-zinc-400">
                  Last updated:{" "}
                  {new Date(updatedDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </>
            )}
          </div>

          {/* Headline */}
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl leading-[1.15]">
            {blog.title}
          </h1>

          {/* Lead Excerpt */}
          <p className="text-lg leading-relaxed text-zinc-300 sm:text-xl font-serif italic border-l-2 border-rose-500 pl-4 py-1">
            {blog.excerpt}
          </p>

          {/* Optional Featured Image */}
          {blog.imageUrl && (
            <figure className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07080c] shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={blog.imageUrl}
                alt={blog.imageAlt || blog.title}
                className="w-full h-auto max-h-[640px] object-contain mx-auto block"
                loading="eager"
              />
              {blog.imageAlt && (
                <figcaption className="absolute bottom-3 right-3 text-[11px] text-zinc-300 bg-black/70 px-3 py-1 rounded backdrop-blur-sm border border-white/10">
                  {blog.imageAlt}
                </figcaption>
              )}
            </figure>
          )}

          {/* Mobile Table of Contents */}
          <BlogSidebarToc
            headings={tocHeadings}
            title={blog.title}
            url={articleUrl}
            mode="mobile"
          />

          {/* Sanitized Rich-Text Body */}
          <div
            className="prose prose-invert max-w-none text-zinc-200 text-base sm:text-lg leading-relaxed space-y-6 pt-4 [&>h2]:text-2xl sm:[&>h2]:text-3xl [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-10 [&>h2]:mb-4 [&>h3]:text-xl sm:[&>h3]:text-2xl [&>h3]:font-bold [&>h3]:text-zinc-100 [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:leading-relaxed [&>p]:text-zinc-300 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2 [&>blockquote]:border-l-4 [&>blockquote]:border-rose-500 [&>blockquote]:pl-5 [&>blockquote]:py-1 [&>blockquote]:italic [&>blockquote]:text-zinc-300 [&>blockquote]:bg-white/[0.02] [&>blockquote]:rounded-r-lg [&>a]:text-rose-400 hover:[&>a]:underline [&>figure]:my-8 [&>figure>img]:rounded-xl [&>figure>img]:border [&>figure>img]:border-white/10 [&>figure>figcaption]:text-center [&>figure>figcaption]:text-xs [&>figure>figcaption]:text-zinc-500 [&>figure>figcaption]:mt-2"
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />

          {/* Tags Section */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="pt-8 border-t border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1 mr-1">
                <Tag className="h-3 w-3 text-rose-500" />
                <span>Indexed Topics:</span>
              </span>
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-white/5 border border-white/5 px-2.5 py-1 text-xs text-zinc-300 font-mono"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
            </article>

            {/* Right Sticky Sidebar: Table of Contents + Share Icons */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <BlogSidebarToc
                headings={tocHeadings}
                title={blog.title}
                url={articleUrl}
                mode="desktop"
              />
            </aside>
          </div>
        </div>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-white/10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xs font-bold tracking-widest text-zinc-400 uppercase flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-rose-500" />
                  <span>Further Reading</span>
                </h2>
                <p className="text-xl font-bold tracking-tight text-white mt-1">
                  More dispatches from {blog.category}
                </p>
              </div>
              <Link
                href="/blogs"
                className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
              >
                Browse all publications →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.id}
                  className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0d0f17] overflow-hidden hover:border-white/20 transition-all duration-200"
                >
                  {/* Article Cover Image */}
                  <Link
                    href={`/blogs/${rel.slug}`}
                    className="relative aspect-[16/9] w-full overflow-hidden bg-[#07080c] flex items-center justify-center"
                  >
                    {rel.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={rel.imageUrl}
                        alt={rel.imageAlt || rel.title}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-white/[0.02]">
                        <ImageIcon className="h-8 w-8 text-zinc-700" />
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      <span className="rounded bg-black/70 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-300 border border-white/10">
                        {rel.category}
                      </span>
                    </div>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-sm font-bold text-white group-hover:text-rose-400 transition-colors line-clamp-2">
                        <Link href={`/blogs/${rel.slug}`}>{rel.title}</Link>
                      </h3>
                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                        {rel.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                      <span>{rel.readingTimeMinutes || 3} min read</span>
                      <Link
                        href={`/blogs/${rel.slug}`}
                        className="text-rose-400 hover:text-rose-300 font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                      >
                        <span>Read</span>
                        <ChevronRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Related Polls Section */}
        {relatedPolls.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14 pt-10 border-t border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xs font-bold tracking-widest text-zinc-400 uppercase flex items-center gap-1.5">
                  <BarChart3 className="h-3.5 w-3.5 text-rose-500" />
                  <span>Have Your Say</span>
                </h2>
                <p className="text-xl font-bold tracking-tight text-white mt-1">
                  Active Public Opinion Polls
                </p>
              </div>
              <Link
                href="/polls"
                className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
              >
                Explore all polls →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPolls.map((poll) => (
                <article
                  key={poll.id}
                  className="group rounded-xl border border-white/10 bg-[#0d0f17] p-5 flex flex-col justify-between space-y-4 hover:border-white/20 transition-colors"
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded bg-rose-950/40 px-2 py-0.5 text-[10px] font-semibold text-rose-300 uppercase tracking-wider border border-rose-900/40">
                      {poll.category}
                    </span>
                    <h3 className="text-sm font-bold text-white group-hover:text-rose-400 transition-colors line-clamp-2">
                      <Link href={`/polls/${poll.id}`}>{poll.title}</Link>
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {poll.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                    <span>{poll.status}</span>
                    <Link
                      href={`/polls/${poll.id}`}
                      className="text-rose-400 hover:text-rose-300 font-semibold inline-flex items-center gap-1"
                    >
                      <span>Vote Now</span>
                      <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
