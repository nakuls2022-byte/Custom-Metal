import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedSystem from "@/components/FeaturedSystem";
import HighlightedSolutions from "@/components/HighlightedSolutions";
import HighlightedProjects from "@/components/HighlightedProjects";
import ReadyToStart from "@/components/ReadyToStart";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <FeaturedSystem />
      <HighlightedSolutions />
      <HighlightedProjects />
      <ReadyToStart />
      <Footer />
    </main>
  );
}
