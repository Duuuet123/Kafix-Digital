import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { GrowthStory } from "@/components/sections/GrowthStory";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { Services } from "@/components/sections/Services";
import { WhyKafix } from "@/components/sections/WhyKafix";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Process } from "@/components/sections/Process";
import { Industries } from "@/components/sections/Industries";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { BookCall } from "@/components/sections/BookCall";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <GrowthStory />
        <TrustedBy />
        <Services />
        <WhyKafix />
        <CaseStudies />
        <Process />
        <Industries />
        <Testimonials />
        <FAQ />
        <BookCall />
      </main>
      <Footer />
    </>
  );
}
