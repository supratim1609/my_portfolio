"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPostMetadata } from "@/lib/blog";

export default function BlogList({ posts }: { posts: BlogPostMetadata[] }) {
  return (
    <div className="flex flex-col border-t border-[rgba(242,239,233,0.12)]">
      {posts.map((post, idx) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          data-cursor="READ"
          className="group block border-b border-[rgba(242,239,233,0.12)] py-7 hover:bg-[#141416] px-2 sm:px-4 transition-colors"
        >
          <article className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8">
            <div className="shrink-0 md:w-40 flex items-baseline gap-3 font-mono text-xs text-[#8E8C86]">
              <span className="text-[#D92B1E]">0{idx + 1}</span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </time>
            </div>

            <div className="flex-1 flex flex-col gap-2">
              <h2 className="text-xl md:text-2xl font-serif text-[#F2EFE9] group-hover:text-[#D92B1E] transition-colors">
                {post.title}
              </h2>
              <p className="text-[#8E8C86] text-sm leading-relaxed max-w-2xl">
                {post.description}
              </p>
            </div>

            <div className="hidden md:flex shrink-0 w-8 justify-end items-center text-[#F2EFE9] group-hover:text-[#D92B1E] transition-colors">
              <ArrowRight size={16} />
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
}
