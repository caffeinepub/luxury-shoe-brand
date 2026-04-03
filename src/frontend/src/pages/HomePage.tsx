import { BrandStory } from "../components/sections/BrandStory";
import { FeaturedProducts } from "../components/sections/FeaturedProducts";
import { HeroSection } from "../components/sections/HeroSection";
import { Testimonials } from "../components/sections/Testimonials";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";

export function HomePage() {
  return (
    <main className="page-enter">
      <HeroSection />
      <FeaturedProducts />
      <BrandStory />
      <WhyChooseUs />
      <Testimonials />
    </main>
  );
}
