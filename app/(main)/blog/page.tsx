import { getSortedPostsData } from "@/lib/blog";
import BlogList from "@/components/BlogList";

export const metadata = {
  title: "Engineering Journal",
  description: "Technical writing on distributed systems, Flutter architecture, Dart performance, AI infrastructure, and production deployments.",
};

export default function Blog() {
  const posts = getSortedPostsData();

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#0C0C0D] text-[#F2EFE9] pt-14 pb-24 px-5 sm:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <header className="mb-14 pb-8 border-b border-[rgba(242,239,233,0.14)]">
          <p className="text-[#D92B1E] text-xs font-mono uppercase tracking-widest mb-3">
            Engineering Journal · 2024 — 2026
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif text-[#F2EFE9] mb-3">
            Technical Writing &amp; Architecture Notes
          </h1>
          <p className="text-base text-[#8E8C86] max-w-2xl leading-relaxed">
            Essays and post-mortems on distributed systems, Flutter internals, Dart backend
            performance, and lessons from production deployments.
          </p>
        </header>

        <BlogList posts={posts} />
      </div>
    </div>
  );
}
