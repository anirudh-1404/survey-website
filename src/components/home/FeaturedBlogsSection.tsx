import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { Clock, Calendar, ArrowRight, Image as ImageIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

interface FeaturedBlogsSectionProps {
  blogs: BlogPost[];
}

export function FeaturedBlogsSection({ blogs }: FeaturedBlogsSectionProps) {
  if (!blogs || blogs.length === 0) {
    return null;
  }

  const leadBlog = blogs[0];
  const sideBlogs = blogs.slice(1, 4);

  return (
    <section className="py-10 lg:py-14 bg-[#090a0f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-6 w-1 rounded-full bg-rose-500" />
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Featured Analysis
            </h2>
          </div>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors shrink-0 group"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Asymmetric Editorial Grid: 1 Lead Card + 3 Stacked Compact Cards */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            {/* Lead Card (Left 7 cols) */}
            {leadBlog && (
              <article className="card-interactive lg:col-span-7 group rounded-xl border border-white/10 bg-[#10121a] overflow-hidden hover:bg-[#141724] flex flex-col">
                <Link
                  href={`/blogs/${leadBlog.slug}`}
                  className="relative w-full bg-[#07080c] border-b border-white/10 overflow-hidden block"
                >
                  {leadBlog.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={leadBlog.imageUrl}
                      alt={leadBlog.imageAlt || leadBlog.title}
                      className="w-full h-auto max-h-[380px] object-contain mx-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex aspect-[16/9] w-full items-center justify-center bg-white/[0.02] text-zinc-600">
                      <ImageIcon className="h-10 w-10 opacity-40" />
                    </div>
                  )}
                </Link>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="inline-block rounded bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {leadBlog.category}
                    </span>

                    <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-white group-hover:text-rose-200 leading-snug">
                      <Link href={`/blogs/${leadBlog.slug}`} className="hover:underline">
                        {leadBlog.title}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {leadBlog.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center gap-3 text-[11px] text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-zinc-500" />
                      {leadBlog.publishedAt
                        ? new Date(leadBlog.publishedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "Recent"}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-zinc-500" />
                      {leadBlog.readingTimeMinutes || 4} min read
                    </span>
                  </div>
                </div>
              </article>
            )}

            {/* Stacked Side Cards (Right 5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {sideBlogs.map((blog) => (
                <Link
                  key={blog.id}
                  href={`/blogs/${blog.slug}`}
                  className="card-interactive group flex flex-1 items-center gap-3.5 rounded-xl border border-white/10 bg-[#10121a] p-3 hover:bg-[#141724]"
                >
                  <div className="relative aspect-[16/9] w-36 sm:w-44 shrink-0 overflow-hidden rounded-lg bg-[#07080c] flex items-center justify-center">
                    {blog.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={blog.imageUrl}
                        alt={blog.imageAlt || blog.title}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-white/[0.02] text-zinc-600">
                        <ImageIcon className="h-6 w-6 opacity-40" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between py-0.5 min-w-0">
                    <div className="space-y-1.5">
                      <span className="inline-block rounded bg-rose-600/90 px-2 py-0.5 text-[10px] font-bold text-white">
                        {blog.category}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-rose-200 leading-snug line-clamp-2">
                        {blog.title}
                      </h3>
                    </div>

                    <div className="mt-2 flex items-center gap-1.5 text-[10px] text-zinc-400">
                      <Calendar className="h-3 w-3 text-zinc-500" />
                      <span>
                        {blog.publishedAt
                          ? new Date(blog.publishedAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "Recent"}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
