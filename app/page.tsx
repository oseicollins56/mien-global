import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import Timeline from "@/components/home/Timeline";
import Community from "@/components/home/Community";
import LookbookTeaser from "@/components/home/LookbookTeaser";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <FeaturedCollection />
      <Timeline />
      <LookbookTeaser />
      <Community />
    </>
  );
}
