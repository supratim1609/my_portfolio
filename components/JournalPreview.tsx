import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPostMetadata } from "@/lib/blog";

export default function JournalPreview({ posts }: { posts: BlogPostMetadata[] }) {
  const featured = posts.slice(0, 5);

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-b border-[rgba(242,239,233,0.12)]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-3">
              04 / Writing
            </p>
            <h2
              id="journal-heading"
              className="text-3xl sm:text-5xl font-medium tracking-tight text-[#F2EFE9]"
            >
              An independent technical publication.
            </h2>
          </div>
          <Link
            href="/blog"
            data-cursor="ARCHIVE"
            className="inline-flex items-center gap-2 border-b border-[#F2EFE9] pb-0.5 text-sm font-medium text-[#F2EFE9] hover:text-[#D92B1E] hover:border-[#D92B1E] transition-colors w-fit"
          >
            <span>All {posts.length} articles</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="border-t border-[rgba(242,239,233,0.12)]">
          {featured.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              data-cursor="READ"
              className="group block border-b border-[rgba(242,239,233,0.12)] py-7 hover:bg-[#141416] px-2 sm:px-4 transition-colors"
            >
              <article className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline">
                <div className="md:col-span-2 flex items-baseline gap-3 font-mono text-xs text-[#8E8C86]">
                  <span className="text-[#D92B1E]">0{i + 1}</span>
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>

                <div className="md:col-span-5">
                  <h3 className="text-xl sm:text-2xl font-serif text-[#F2EFE9] group-hover:text-[#D92B1E] transition-colors leading-snug">
                    {post.title}
                  </h3>
                </div>

                <div className="md:col-span-4">
                  <p className="text-sm text-[#8E8C86] leading-relaxed line-clamp-2">
                    {post.description}
                  </p>
                </div>

                <div className="hidden md:flex md:col-span-1 justify-end text-[#F2EFE9] group-hover:text-[#D92B1E] transition-colors">
                  <ArrowRight size={16} />
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
