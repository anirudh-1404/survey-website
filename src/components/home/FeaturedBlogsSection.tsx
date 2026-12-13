import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { BookOpen, Clock, Calendar, ArrowRight, Image as ImageIcon, Sparkles } from "lucide-react";

interface FeaturedBlogsSectionProps {
  blogs: BlogPost[];
}

export function FeaturedBlogsSection({ blogs }: FeaturedBlogsSectionProps) {
  if (!blogs || blogs.length === 0) {
    return null;
  }

  return (
    <section className="border-b border-white/10 py-12 lg:py-16 bg-[#0b0d14]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-rose-500" />
              <h2 className="text-xs font-bold tracking-widest text-zinc-300 uppercase">
                Featured Analysis
              </h2>
            </div>
            <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Latest Editorial Dispatches
            </h3>
          </div>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors shrink-0 group"
          >
            <span>Browse All Analysis</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4-Card Featured Blogs Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {blogs.slice(0, 4).map((blog) => (
            <article
              key={blog.id}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#10121a] overflow-hidden transition-all duration-200 hover:border-white/20 hover:bg-[#131522] hover:shadow-lg"
            >
              <div>
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-[#090a0f] border-b border-white/10 block"
                >
                  {blog.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={blog.imageUrl}
                      alt={blog.imageAlt || blog.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-white/[0.02] text-zinc-600">
                      <ImageIcon className="h-8 w-8 opacity-40" />
                    </div>
                  )}
                  <div className="absolute top-2.5 left-2.5">
                    <span className="rounded bg-black/75 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-300 border border-white/10">
                      {blog.category}
                    </span>
                  </div>
                </Link>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                    <Clock className="h-3 w-3 text-zinc-500" />
                    <span>{blog.readingTimeMinutes || 3} min read</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-zinc-500" />
                      {blog.publishedAt
                        ? new Date(blog.publishedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })
                        : "Recent"}
                    </span>
                  </div>

                  <h4 className="text-base font-bold tracking-tight text-white group-hover:text-rose-100 leading-snug line-clamp-2">
                    <Link href={`/blogs/${blog.slug}`} className="hover:underline">
                      {blog.title}
                    </Link>
                  </h4>

                  <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                    {blog.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500">
                  <BookOpen className="h-3 w-3" />
                  <span>SayNow</span>
                </span>
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                >
                  <span>Read</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
