import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import SelectedWork from "@/components/SelectedWork";
import TheNumbers from "@/components/TheNumbers";
import JournalPreview from "@/components/JournalPreview";
import AboutSection from "@/components/AboutSection";
import { getSortedPostsData } from "@/lib/blog";

export default function Home() {
  const posts = getSortedPostsData();

  return (
    <main id="main-content" className="bg-[#0C0C0D] text-[#F2EFE9] min-h-dvh w-full">
      <Hero />
      <Experience />
      <SelectedWork />
      <TheNumbers />
      <JournalPreview posts={posts} />
      <AboutSection />
    </main>
  );
}
