import { connectToDatabase } from "@/lib/mongodb";
import { BlogModel, BlogStatus } from "@/models/Blog";
import "@/models/User";
import { BlogPost, BlogListResponse } from "@/types/blog";
import { HINDI_REGEX_STR, PUNJABI_REGEX_STR, INDIC_REGEX_STR } from "@/lib/language";
import mongoose from "mongoose";

import {
  generateSlug,
  calculateReadingTime,
  sanitizeRichTextHtml,
  renderEditorialHtml,
} from "./blog-utils";

export {
  generateSlug,
  calculateReadingTime,
  sanitizeRichTextHtml,
  renderEditorialHtml,
};

/**
 * Transform a Mongoose Blog document into a safe, UI-ready BlogPost object.
 */
export function mapBlogToUI(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  doc: any
): BlogPost {
  const author = doc.authorId;
  const authorObj =
    typeof author === "object" && author !== null
      ? {
          id: author._id ? author._id.toString() : "unknown",
          name: author.name || "SayNow Editorial Staff",
          role: author.role || "admin",
        }
      : {
          id: typeof author === "string" ? author : "unknown",
          name: "SayNow Editorial Staff",
          role: "admin" as const,
        };

  return {
    id: doc._id.toString(),
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt,
    content: doc.content,
    imageUrl: doc.imageUrl || undefined,
    cloudinaryPublicId: doc.cloudinaryPublicId || undefined,
    imageAlt: doc.imageAlt || undefined,
    category: doc.category || "Analysis",
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    status: doc.status as BlogStatus,
    publishedAt: doc.publishedAt ? doc.publishedAt.toISOString() : null,
    createdAt: doc.createdAt ? doc.createdAt.toISOString() : new Date(0).toISOString(),
    updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : new Date(0).toISOString(),
    author: authorObj,
    seoTitle: doc.seoTitle || undefined,
    seoDescription: doc.seoDescription || undefined,
    readingTimeMinutes: calculateReadingTime(doc.content),
    views: typeof doc.views === "number" ? doc.views : 0,
  };
}

/**
 * Retrieve public published blogs for the public /blogs feed.
 * Strictly excludes drafts.
 */
export async function getPublishedBlogs(options?: {
  page?: number;
  limit?: number;
  skip?: number;
  category?: string;
  lang?: string;
}): Promise<BlogListResponse> {
  await connectToDatabase();

  const page = Math.max(1, options?.page || 1);
  const limit = Math.min(Math.max(1, options?.limit || 12), 50);
  const skip =
    typeof options?.skip === "number"
      ? Math.max(0, options.skip)
      : (page - 1) * limit;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const query: Record<string, any> = {
    status: "published",
  };

  if (options?.category && options.category !== "All") {
    query.category = options.category;
  }

  if (options?.lang && options.lang !== "all") {
    if (options.lang === "pa") {
      query.title = { $regex: PUNJABI_REGEX_STR };
    } else if (options.lang === "hi") {
      query.title = { $regex: HINDI_REGEX_STR };
    } else if (options.lang === "en") {
      query.title = { $not: { $regex: INDIC_REGEX_STR } };
    }
  }

  const [totalCount, docs] = await Promise.all([
    BlogModel.countDocuments(query),
    BlogModel.find(query)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("authorId", "name role")
      .lean(),
  ]);

  const blogs = docs.map(mapBlogToUI);
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));

  return {
    blogs,
    totalCount,
    page,
    totalPages,
  };
}

/**
 * Retrieve top active blog categories with live published counts for the homepage bar.
 */
export async function getTopBlogCategories(
  limit = 7
): Promise<{ category: string; count: number }[]> {
  await connectToDatabase();

  const rows = await BlogModel.aggregate<{ _id: string; count: number }>([
    { $match: { status: "published", category: { $exists: true, $ne: "" } } },
    { $group: { _id: "$category", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: limit },
  ]);

  return rows.map((r) => ({ category: r._id, count: r.count }));
}

/**
 * Retrieve a published blog by unique slug.
 * Strictly returns null if draft, unpublished, or nonexistent.
 */
export async function getPublishedBlogBySlug(
  slug: string
): Promise<BlogPost | null> {
  await connectToDatabase();

  const doc = await BlogModel.findOne({
    slug: slug.toLowerCase().trim(),
    status: "published",
  })
    .populate("authorId", "name role")
    .lean();

  if (!doc) {
    return null;
  }

  return mapBlogToUI(doc);
}

/**
 * Increment view count for a published blog post asynchronously.
 */
export async function incrementBlogViews(
  identifier: string | mongoose.Types.ObjectId
): Promise<void> {
  if (!identifier) return;
  try {
    await connectToDatabase();
    const isObjectId = mongoose.Types.ObjectId.isValid(identifier);
    const filter: Record<string, unknown> = isObjectId
      ? { _id: new mongoose.Types.ObjectId(identifier), status: "published" }
      : { slug: String(identifier).toLowerCase().trim(), status: "published" };

    await BlogModel.updateOne(filter, { $inc: { views: 1 } });
  } catch (err) {
    console.error("[incrementBlogViews] Failed to record blog view:", err);
  }
}
