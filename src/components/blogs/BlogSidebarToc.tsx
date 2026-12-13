"use client";

import { useEffect, useState } from "react";
import { List, Share2, Link2, Check, ChevronDown } from "lucide-react";
import type { TocHeading } from "@/lib/blog-utils";
import { toast } from "sonner";

interface BlogSidebarTocProps {
  headings: TocHeading[];
  title: string;
  url: string;
  mode?: "mobile" | "desktop";
}

export function BlogSidebarToc({
  headings,
  title,
  url,
  mode = "desktop",
}: BlogSidebarTocProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Article link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link");
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      name: "WhatsApp",
      href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
      hoverClass: "hover:border-emerald-500/40 hover:bg-emerald-950/30 hover:text-emerald-300",
      svg: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12.03 2a9.97 9.97 0 0 0-8.6 15.02L2 22l5.12-1.34A9.97 9.97 0 1 0 12.03 2Zm5.82 14.12c-.25.7-1.44 1.34-1.99 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
        </svg>
      ),
    },
    {
      name: "X (Twitter)",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      hoverClass: "hover:border-zinc-400/50 hover:bg-white/10 hover:text-white",
      svg: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      hoverClass: "hover:border-blue-500/40 hover:bg-blue-950/30 hover:text-blue-300",
      svg: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 9H16l.5-3h-3V4.5c0-.9.3-1.5 1.5-1.5h1.5V.3C16.1.2 15 0 13.8 0 11.3 0 9.6 1.5 9.6 4.3V6H7v3h2.6v9h3.9V9z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      hoverClass: "hover:border-sky-500/40 hover:bg-sky-950/30 hover:text-sky-300",
      svg: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      ),
    },
  ];

  if (mode === "mobile") {
    if (headings.length === 0) return null;
    return (
      <details className="lg:hidden rounded-xl border border-white/10 bg-[#10121a] p-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-200">
          <span className="inline-flex items-center gap-2">
            <List className="h-4 w-4 text-rose-500" />
            <span>Table of Contents</span>
          </span>
          <ChevronDown className="h-4 w-4 text-zinc-400" />
        </summary>
        <nav aria-label="Table of contents" className="mt-3 pt-3 border-t border-white/10 space-y-1.5">
          {headings.map((h) => {
            const isActive = activeId === h.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => scrollToHeading(h.id)}
                className={`flex items-start gap-2 w-full text-left text-xs leading-snug py-1 transition-colors cursor-pointer ${
                  h.level === 3 ? "pl-4" : ""
                } ${
                  isActive
                    ? "text-rose-400 font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <span
                  className={`mt-1.5 shrink-0 rounded-full ${
                    h.level === 3 ? "h-1 w-1" : "h-1.5 w-1.5"
                  } ${isActive ? "bg-rose-400" : "bg-zinc-500"}`}
                />
                <span>{h.text}</span>
              </button>
            );
          })}
        </nav>
      </details>
    );
  }

  return (
    <div className="space-y-5 lg:sticky lg:top-24">
      {/* Table of Contents */}
      {headings.length > 0 && (
        <div className="rounded-xl border border-white/10 bg-[#10121a] p-5 space-y-3">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <List className="h-4 w-4 text-rose-500" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
              Table of Contents
            </h2>
          </div>

          <nav aria-label="Table of contents" className="space-y-1 max-h-[55vh] overflow-y-auto pr-1">
            {headings.map((h) => {
              const isActive = activeId === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => scrollToHeading(h.id)}
                  className={`flex items-start gap-2.5 w-full text-left text-xs leading-relaxed py-1.5 pr-2 border-l-2 transition-all cursor-pointer ${
                    h.level === 3 ? "pl-5" : "pl-3"
                  } ${
                    isActive
                      ? "border-rose-500 text-rose-300 font-semibold bg-rose-950/20 rounded-r-md"
                      : "border-transparent text-zinc-400 hover:text-zinc-200 hover:border-white/20"
                  }`}
                >
                  <span
                    className={`mt-[7px] shrink-0 rounded-full transition-colors ${
                      h.level === 3 ? "h-1 w-1" : "h-1.5 w-1.5"
                    } ${isActive ? "bg-rose-400" : "bg-zinc-500"}`}
                  />
                  <span>{h.text}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Share This Article */}
      <div className="rounded-xl border border-white/10 bg-[#10121a] p-5 space-y-3">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Share2 className="h-4 w-4 text-rose-500" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
            Share Article
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {shareLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${item.name}`}
              title={`Share on ${item.name}`}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-all ${item.hoverClass}`}
            >
              {item.svg}
            </a>
          ))}

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="Copy article link"
            title="Copy link"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-zinc-300 transition-all hover:border-rose-500/40 hover:bg-rose-950/20 hover:text-white cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

