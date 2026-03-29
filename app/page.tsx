import { Hero } from "@/components/sections/hero";
import { FeaturedWork } from "@/components/sections/featured-work";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Contact } from "@/components/sections/contact";
// import { TestimonialsMarquee } from "@/components/sections/testimonials-marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Experience />
      {/* <TestimonialsMarquee /> */}
      <About />
      <BlogPreview />
      <Contact />
    </>
  );
}
