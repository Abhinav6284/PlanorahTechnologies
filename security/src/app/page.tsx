import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { SolutionsIndex } from "@/components/sections/SolutionsIndex";
import { DpdpBrief } from "@/components/sections/DpdpBrief";
import { Why } from "@/components/sections/Why";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <SolutionsIndex />
      <DpdpBrief />
      <Why />
      <FinalCta />
    </>
  );
}
