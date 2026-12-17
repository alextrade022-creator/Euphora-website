import { Bestsellers } from "@/components/home/Bestsellers";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { Reviews } from "@/components/home/Reviews";
import { Perks, Social, Story, WhyEuphora } from "@/components/home/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Perks />
      <Bestsellers />
      <WhyEuphora />
      <Social />
      <Story />
      <Reviews />
      <Faq />
      <Newsletter />
    </>
  );
}
