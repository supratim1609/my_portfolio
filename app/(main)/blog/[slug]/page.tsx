import { getPostData, getSortedPostsData } from "@/lib/blog";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SystemDiagram from "@/components/mdx/SystemDiagram";
import Readout from "@/components/mdx/Readout";
import ReadingProgress from "@/components/ReadingProgress";
import BackToTop from "@/components/BackToTop";
import Mermaid from "@/components/mdx/Mermaid";

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostData(slug);
  if (!post) return { title: "Post Not Found" };
  
  return {
    title: `${post.metadata.title} | Notes`,
    description: post.metadata.description,
    keywords: post.metadata.tags || [],
    openGraph: {
      title: post.metadata.title,
      description: post.metadata.description,
      url: `https://supratimdev.qzz.io/blog/${slug}`,
      type: "article",
      publishedTime: new Date(post.metadata.date).toISOString(),
      authors: ["Supratim Dhara"],
      tags: post.metadata.tags || [],
      images: [
        {
          url: "https://supratimdev.qzz.io/og-image.png",
          width: 1200,
          height: 630,
          alt: post.metadata.title,
        }
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metadata.title,
      description: post.metadata.description,
      images: ["https://supratimdev.qzz.io/og-image.png"],
    }
  };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
/* Hallmark · genre: editorial · macrostructure: 02-long-document · design-system: none */
const components = {
  h1: (props: any) => <h1 className="text-3xl font-serif mt-14 mb-6 tracking-tight text-[#F2EFE9]" {...props} />,
  h2: (props: any) => <h2 className="text-2xl font-serif mt-12 mb-4 tracking-tight text-[#F2EFE9]" {...props} />,
  h3: (props: any) => <h3 className="text-xl font-medium mt-8 mb-4 tracking-tight text-[#F2EFE9]" {...props} />,
  p: (props: any) => <p className="text-[#B8B5AE] leading-relaxed mb-6" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside text-[#B8B5AE] mb-6 space-y-2" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside text-[#B8B5AE] mb-6 space-y-2" {...props} />,
  li: (props: any) => <li className="leading-relaxed" {...props} />,
  a: (props: any) => <a className="text-[#F2EFE9] underline decoration-[#D92B1E]/60 underline-offset-4 hover:text-[#D92B1E] transition-colors" {...props} />,
  blockquote: (props: any) => <blockquote className="border-l-2 border-[#D92B1E] pl-6 my-8 italic text-[#8E8C86]" {...props} />,
  code: (props: any) => {
    if (props.className === 'language-mermaid') {
      return <Mermaid chart={props.children} />;
    }
    return <code className="bg-[#141416] text-[#F2EFE9] px-1.5 py-0.5 text-[0.85em] font-mono border border-[rgba(242,239,233,0.12)]" {...props} />;
  },
  pre: (props: any) => {
    if (props.children?.props?.className === 'language-mermaid') {
      return <Mermaid chart={props.children.props.children} />;
    }
    return <pre className="bg-[#141416] text-[#F2EFE9] p-6 overflow-x-auto border border-[rgba(242,239,233,0.14)] mb-8 text-[0.85em]" {...props} />;
  },
  strong: (props: any) => <strong className="font-semibold text-[#F2EFE9]" {...props} />,
  SystemDiagram: (props: any) => <SystemDiagram {...props} />,
  Readout: (props: any) => <Readout {...props} />,
};

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostData(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.metadata.title,
    "description": post.metadata.description,
    "datePublished": new Date(post.metadata.date).toISOString(),
    "author": {
      "@type": "Person",
      "name": "Supratim Dhara",
      "url": "https://supratimdev.qzz.io/"
    }
  };

  return (
    <>
      <ReadingProgress />
      <article className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#0C0C0D] text-[#F2EFE9] pt-14 pb-32 px-5 sm:px-8 lg:px-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="max-w-2xl mx-auto">
          
          <Link href="/blog" className="inline-flex items-center text-[#8E8C86] hover:text-[#D92B1E] mb-12 transition-colors text-xs font-mono uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Journal Index
          </Link>
          
          <header className="mb-14 pb-8 border-b border-[rgba(242,239,233,0.14)]">
            <h1 className="text-3xl sm:text-5xl font-serif tracking-tight mb-6 leading-[1.08] text-[#F2EFE9]">
              {post.metadata.title}
            </h1>
            <div className="flex flex-wrap items-center text-xs font-mono text-[#8E8C86] uppercase tracking-widest gap-2">
              <time dateTime={post.metadata.date}>
                {new Date(post.metadata.date).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
              </time>
              {post.metadata.tags && post.metadata.tags.length > 0 && (
                <>
                  <span className="opacity-50">/</span>
                  <span>{post.metadata.tags.join(", ")}</span>
                </>
              )}
            </div>
          </header>

          <div className="max-w-none font-sans w-full break-words">
            <MDXRemote source={post.content} components={components} />
          </div>
          
        </div>
      </article>
      <BackToTop />
    </>
  );
}
